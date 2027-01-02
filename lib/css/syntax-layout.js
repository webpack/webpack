/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SUBSTITUTION_FUNCTIONS } = require("./data");
const { unescapeIdentifier } = require("./syntax-tokenizer");

/** @type {typeof import("./syntax-core") | undefined} */
let syntaxCore;
/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * @returns {typeof import("./syntax-core")} the parser helpers
 */
const getSyntaxCore = () => {
	if (syntaxCore === undefined) syntaxCore = require("./syntax-core");
	return syntaxCore;
};

/**
 * @returns {typeof import("../util/printDoc")} the document helpers
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

/**
 * @param {number} offset an offset in the current input
 * @param {number[]} moves rewritten ranges and their original starts
 * @returns {number} the original source offset
 */
const formerOffset = (offset, moves) => {
	let at = offset;
	for (let k = moves.length - 3; k >= 0; k -= 3) {
		if (at >= moves[k] && at <= moves[k + 1]) {
			at = moves[k + 2] + at - moves[k];
		}
	}
	return at;
};

/**
 * Read a whitespace gap after an optional CSS statement terminator.
 * @param {string} source the original input
 * @param {number} from the previous item's end
 * @param {number} to the next item's start
 * @returns {boolean} whether the gap contains an empty physical line
 */
const hasEmptyLine = (source, from, to) => {
	if (from < 0 || to <= from || to > source.length) return false;
	if (source.charCodeAt(from) === 59) from++;
	let lines = 0;
	for (let i = from; i < to; i++) {
		const code = source.charCodeAt(i);
		if (code === 13) {
			lines++;
			if (i + 1 < to && source.charCodeAt(i + 1) === 10) i++;
		} else if (code === 10) {
			lines++;
		} else if (code !== 32 && code !== 9 && code !== 12) {
			return false;
		}
	}
	return lines > 1;
};

/**
 * Embed child layouts in their already serialized parent text.
 * @param {import("./syntax-parser").CssPath} path the parent accessor
 * @param {import("./syntax-parser").PrintContext} writer its printed children
 * @param {string} text the serialized range
 * @param {number} from first child index
 * @param {number} to child index past the range
 * @param {import("../util/printDoc").Doc[]=} layouts aligned child layouts
 * @param {string[]=} spellings normalized child spellings
 * @param {number=} offset spellings preceding the first child's
 * @returns {import("../util/printDoc").Doc} the text with matching child documents
 */
const childDocuments = (
	path,
	writer,
	text,
	from,
	to,
	layouts,
	spellings,
	offset = 0
) => {
	if (text.includes("/*")) return text;
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	let end = 0;
	for (let i = from; i < to; i++) {
		const child = path.child(i);
		const printed =
			spellings === undefined ? writer.get(child) : spellings[i + offset];
		if (printed === "" || printed === " ") continue;
		const start = text.indexOf(printed, end);
		if (start === -1) return text;
		documents.push(
			text.slice(end, start),
			layouts !== undefined
				? layouts[i]
				: printed === writer.get(child)
					? writer.getDocument(child)
					: printed
		);
		end = start + printed.length;
	}
	documents.push(text.slice(end));
	return documents;
};

/** @typedef {{ start: number, end: number, text: string }} CommentGap */
/** @typedef {CommentGap & { childIndex: number, previousIndex: number, beforeLine: boolean, afterLine: boolean }} ComponentComment */

/**
 * Claim comments only from an authored whitespace gap, preserving their ownership.
 * @param {string} source original source text
 * @param {number} from gap start
 * @param {number} to gap end
 * @param {import("./syntax-parser").PrintContext | undefined} writer the insert owner, or absent to inspect spans
 * @param {boolean=} statements whether statement terminators can precede comments
 * @param {boolean=} stylesheet whether top-level CDO/CDC tokens can precede comments
 * @returns {CommentGap[]} comments in source order, including already claimed spans
 */
const commentGaps = (
	source,
	from,
	to,
	writer,
	statements = false,
	stylesheet = false
) => {
	/** @type {CommentGap[]} */
	const comments = [];
	if (from < 0 || to < from || to > source.length) return comments;
	for (let i = from; i < to; i++) {
		const code = source.charCodeAt(i);
		if (
			stylesheet &&
			code === 60 &&
			i + 4 <= to &&
			source.startsWith("<!--", i)
		) {
			i += 3;
			continue;
		}
		if (
			stylesheet &&
			code === 45 &&
			i + 3 <= to &&
			source.startsWith("-->", i)
		) {
			i += 2;
			continue;
		}
		if (
			code === 32 ||
			code === 9 ||
			code === 10 ||
			code === 13 ||
			code === 12 ||
			(i === 0 && code === 0xfeff) ||
			(statements && code === 59)
		) {
			continue;
		}
		if (code !== 47 || source.charCodeAt(i + 1) !== 42) return [];
		const close = source.indexOf("*/", i + 2);
		const end = close === -1 ? source.length : close + 2;
		if (end > to) return [];
		comments.push({ start: i, end, text: "" });
		i = end - 1;
	}
	if (writer === undefined) return comments;
	for (const comment of comments) {
		comment.text = writer.takeInserts(comment.start, comment.end);
		if (
			comment.text !== "" &&
			(comment.text.length < 4 || !comment.text.endsWith("*/"))
		) {
			comment.text = getSyntaxCore().closeAtEof(comment.text);
		}
	}
	return comments;
};

/**
 * Preserve token-gap comment bytes without introducing whitespace boundaries.
 * @param {string} source original source text
 * @param {number} from gap start
 * @param {number} to gap end
 * @param {import("./syntax-parser").PrintContext} writer the insert owner
 * @param {CommentGap[]=} spans filled with owned comments
 * @returns {string} retained comments and their authored whitespace
 */
const commentGapText = (source, from, to, writer, spans) => {
	const comments = commentGaps(source, from, to, writer);
	if (comments.every((comment) => comment.text === "")) return "";
	let text = "";
	let at = from;
	for (const comment of comments) {
		if (spans !== undefined && comment.text !== "") spans.push(comment);
		text += source.slice(at, comment.start) + comment.text;
		at = comment.end;
	}
	return text + source.slice(at, to);
};

/**
 * Attach list-boundary comments to token documents using their authored lines.
 * @param {import("./syntax-parser").CssPath} path the parent accessor
 * @param {import("./syntax-parser").PrintContext} writer its printed children
 * @param {string[]} parts pure token text
 * @param {ComponentComment[]} comments owned comments
 * @returns {import("../util/printDoc").Doc[] | undefined} aligned layouts, or no answer for interior comments
 */
const listCommentDocuments = (path, writer, parts, comments) => {
	const { hardline, lineSuffix } = getDocumentTools();
	const { NodeType } = getSyntaxCore();

	/** @type {Map<number, import("../util/printDoc").Doc[]>} */
	const prefixes = new Map();

	const documents = parts.map((part, i) =>
		part === writer.get(path.child(i))
			? writer.getDocument(path.child(i))
			: part
	);
	for (const comment of comments) {
		if (
			comment.previousIndex >= 0 &&
			path.type(path.child(comment.previousIndex)) === NodeType.Comma &&
			!comment.beforeLine
		) {
			documents[comment.previousIndex] = [
				documents[comment.previousIndex],
				lineSuffix([" ", comment.text])
			];
		} else if (
			comment.beforeLine &&
			comment.afterLine &&
			comment.childIndex < parts.length
		) {
			let prefix = prefixes.get(comment.childIndex);
			if (prefix === undefined) {
				prefix = [];
				prefixes.set(comment.childIndex, prefix);
			}
			prefix.push(comment.text, hardline);
		} else {
			return;
		}
	}
	for (const [index, prefix] of prefixes) {
		documents[index] = [prefix, documents[index]];
	}
	return documents;
};

/**
 * Whether a component needs the newline spelling a backslash delimiter.
 * @param {import("./syntax-parser").CssPath} path the component list
 * @param {import("./syntax-parser").PrintContext} writer its printed children
 * @returns {boolean} whether token text must bypass whitespace trimming
 */
const hasBackslashDelimiter = (path, writer) => {
	const { NodeType } = getSyntaxCore();

	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		if (path.type(child) === NodeType.Delim && writer.get(child) === "\\\n") {
			return true;
		}
	}
	return false;
};

/**
 * Compose a selector from its atomic compounds and descendant boundaries.
 * @param {import("./syntax-parser").CssPath} path the rule's accessor
 * @param {import("./syntax-parser").PrintContext} writer its printed children
 * @param {string[]} parts the prelude fragments
 * @param {number} from first fragment
 * @param {number} to fragment past the selector
 * @param {number} offset fragments preceding the rule's children
 * @param {import("../util/printDoc").Doc[]=} layouts aligned child layouts
 * @returns {import("../util/printDoc").Doc} its selector layout
 */
const selectorDocument = (path, writer, parts, from, to, offset, layouts) => {
	const { NodeType, S: state, SEP } = getSyntaxCore();

	if (
		state._beautifyLineBreak !== "" &&
		from === 0 &&
		offset === 0 &&
		parts[0] === "\uFEFF" &&
		path.start(path.child(0)) === 0
	) {
		let next = 1;
		while (next < to && /^[ \t\r\n\f]*$/.test(parts[next])) next++;
		return [
			parts[0],
			selectorDocument(path, writer, parts, next, to, offset, layouts)
		];
	}

	const { group, indent, join, line } = getDocumentTools();

	const spellings = layouts === undefined ? undefined : parts;

	/** @type {import("../util/printDoc").Doc[]} */
	const runs = [];
	let start = from;
	let operator = false;
	for (let i = from; i <= to; i++) {
		const combinator =
			i < to &&
			path.type(path.child(i - offset)) === NodeType.Delim &&
			/^[>+~]$/.test(parts[i]);
		if (combinator && operator) {
			return childDocuments(
				path,
				writer,
				joinSelectorFragments(parts.slice(from, to)),
				from - offset,
				to - offset,
				layouts,
				spellings,
				offset
			);
		}
		if (i < to && parts[i] !== SEP && !combinator) {
			operator = false;
			continue;
		}
		if (i < to && parts[i] === SEP && operator) continue;
		if (i > start) {
			const text = joinSelectorFragments(parts.slice(start, i));
			const run = childDocuments(
				path,
				writer,
				text,
				start - offset,
				i - offset,
				layouts,
				spellings,
				offset
			);
			// A hex escape takes the space after it as its terminator.
			runs.push(
				i < to && getSyntaxCore().terminateIdentifier(text) !== text
					? [run, " "]
					: run
			);
		}
		start = combinator ? i : i + 1;
		if (combinator) operator = true;
	}
	if (operator) {
		return childDocuments(
			path,
			writer,
			joinSelectorFragments(parts.slice(from, to)),
			from - offset,
			to - offset,
			layouts,
			spellings,
			offset
		);
	}
	return runs.length === 1 ? runs[0] : group(indent(join(line, runs)));
};

/**
 * Join selector tokens with their existing combinator spacing.
 * @param {string[]} parts the selector tokens
 * @returns {string} the serialized selector
 */
const joinSelectorFragments = (parts) => {
	const { TRIM_COMBINATORS: trim, join } = getSyntaxCore();

	return join(parts, true, trim);
};

/** @type {WeakMap<import("./syntax-parser").PrintContext, Set<number>> | undefined} */
let formattingIgnoreEnds;

/**
 * Record a complete, retained formatting directive without claiming its comment.
 * @param {import("./syntax-parser").PrintContext} writer its print context
 * @param {string} source the authored source
 * @param {number} from comment start
 * @param {number} to comment end
 * @returns {void}
 */
const registerFormattingIgnore = (writer, source, from, to) => {
	if (
		source.charCodeAt(to - 2) !== 42 ||
		source.charCodeAt(to - 1) !== 47 ||
		!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*-ignore$/.test(
			source.slice(from + 2, to - 2).trim()
		)
	) {
		return;
	}
	if (formattingIgnoreEnds === undefined) formattingIgnoreEnds = new WeakMap();
	let ends = formattingIgnoreEnds.get(writer);
	if (ends === undefined) {
		ends = new Set();
		formattingIgnoreEnds.set(writer, ends);
	}
	ends.add(to);
};

/**
 * Match a retained directive immediately before one structural node.
 * @param {import("./syntax-parser").PrintContext} writer its print context
 * @param {string} source the authored source
 * @param {number} start the node's authored start
 * @returns {boolean} whether only CSS whitespace follows the directive
 */
const isFormattingIgnored = (writer, source, start) => {
	const ends =
		formattingIgnoreEnds === undefined
			? undefined
			: formattingIgnoreEnds.get(writer);
	if (ends === undefined || start < 0 || start > source.length) return false;
	while (start > 0) {
		const code = source.charCodeAt(start - 1);
		if (
			code !== 32 &&
			code !== 9 &&
			code !== 10 &&
			code !== 13 &&
			code !== 12
		) {
			break;
		}
		start--;
	}
	return ends.has(start);
};

/**
 * Prefer double quotes unless single quotes need fewer escapes.
 * @param {string} raw the closed string token, including its quotes
 * @returns {string} its preferred wrapper with all other escapes preserved
 */
const beautifyString = (raw) => {
	let doubleQuotes = 0;
	let singleQuotes = 0;
	for (let i = 1; i < raw.length - 1; i++) {
		const code = raw.charCodeAt(i);
		if (code === 34) doubleQuotes++;
		else if (code === 39) singleQuotes++;
	}
	const quote = doubleQuotes > singleQuotes ? 39 : 34;
	const original = raw.charCodeAt(0);
	if (quote === original) return raw;
	const wrapper = String.fromCharCode(quote);
	let out = wrapper;
	for (let i = 1; i < raw.length - 1; i++) {
		const code = raw.charCodeAt(i);
		if (code === 92) {
			out +=
				raw.charCodeAt(i + 1) === original ? raw[i + 1] : raw.slice(i, i + 2);
			i++;
		} else {
			out += code === quote ? `\\${raw[i]}` : raw[i];
		}
	}
	return out + wrapper;
};

/**
 * Separate complete value components without inspecting their token payloads.
 * @param {number} left previous component type
 * @param {number} right following component type
 * @param {boolean=} header whether strings also take punctuation gaps, and numbers stay as written
 * @returns {boolean} whether these components take a readable space
 */
const valueComponentSpace = (left, right, header = false) => {
	const { NodeType } = getSyntaxCore();

	if (header && (left === NodeType.String || right === NodeType.String)) {
		return right !== NodeType.Comma && right !== NodeType.Semicolon;
	}
	return (
		isValueAtom(left, NodeType) &&
		isValueAtom(right, NodeType) &&
		(left === NodeType.String ||
			right === NodeType.String ||
			(!header &&
				isNumericComponent(left, NodeType) &&
				isNumericComponent(right, NodeType)) ||
			((left === NodeType.Function || left === NodeType.Url) &&
				(right === NodeType.Function || right === NodeType.Url)))
	);
};

/**
 * @param {number} type a component node type
 * @param {typeof import("./syntax-parser").NodeType} nodeTypes the component kinds
 * @returns {boolean} whether the node is a number, with or without a unit
 */
const isNumericComponent = (type, nodeTypes) =>
	type === nodeTypes.Number ||
	type === nodeTypes.Dimension ||
	type === nodeTypes.Percentage;

/**
 * @param {number} type a component node type
 * @param {typeof import("./syntax-parser").NodeType} nodeTypes the component kinds
 * @returns {boolean} whether the node is an atomic value component
 */
const isValueAtom = (type, nodeTypes) =>
	type === nodeTypes.String ||
	type === nodeTypes.Ident ||
	type === nodeTypes.Hash ||
	type === nodeTypes.Number ||
	type === nodeTypes.Dimension ||
	type === nodeTypes.Percentage ||
	type === nodeTypes.Function ||
	type === nodeTypes.Url ||
	type === nodeTypes.SimpleBlock;

/**
 * @param {number} left previous header component type
 * @param {number} right following header component type
 * @returns {boolean} whether the header components take a readable space
 */
const headerComponentSpace = (left, right) =>
	valueComponentSpace(left, right, true);

/**
 * A `+` or `-` reads the space beside it, so one written against a string stays there.
 * @param {{ type: number, text: string }} left previous header component
 * @param {{ type: number, text: string }} right following header component
 * @returns {boolean} whether a sign and a string meet
 */
const signMeetsString = (left, right) => {
	const { NodeType } = getSyntaxCore();

	return (
		(left.type === NodeType.Delim &&
			/^[+-]$/.test(left.text) &&
			right.type === NodeType.String) ||
		(left.type === NodeType.String &&
			right.type === NodeType.Delim &&
			/^[+-]$/.test(right.text))
	);
};

/** @typedef {{ type: number, text: string, document: import("../util/printDoc").Doc, before: string }} OperatorComponent */

/**
 * @param {{ type: number, text: string }} component a value component
 * @returns {boolean} whether it is a call that another value replaces
 */
const substitutes = (component) => {
	if (component.type !== getSyntaxCore().NodeType.Function) return false;
	const name = unescapeIdentifier(
		component.text.slice(0, component.text.indexOf("("))
	);
	return (
		name.startsWith("--") || SUBSTITUTION_FUNCTIONS.has(name.toLowerCase())
	);
};

/**
 * Compose typed operators and preserve complete component payloads.
 * The same boundaries feed flat text, child documents, and optional fill runs.
 * @param {import("./syntax-parser").CssPath} path the component accessor
 * @param {import("./syntax-parser").PrintContext | undefined} writer its print context
 * @param {string[]} parts aligned component text
 * @param {number=} from first component index
 * @param {number=} to component index past the range
 * @param {((left: number, right: number) => boolean)=} separate ordinary component spacing
 * @param {boolean=} retainSlashes whether the owning grammar retains slash boundaries
 * @returns {{ text: string, document: import("../util/printDoc").Doc, runs: import("../util/printDoc").Doc[] } | undefined} its shared text and layout
 */
const operatorComponentLayout = (
	path,
	writer,
	parts,
	from = 0,
	to = parts.length,
	separate = undefined,
	retainSlashes = false
) => {
	const {
		NodeType,
		S: state,
		SEP: separator,
		TRIM_NOTHING: trim,
		join
	} = getSyntaxCore();

	if (
		writer === undefined ||
		writer.options.mode !== "beautify" ||
		state._inCustomProperty ||
		state._inSubstitutedValue ||
		state._inIcssRule ||
		parts.length !== path.childCount() ||
		parts.every((part) => !/^[+*/-]/.test(part))
	) {
		return;
	}
	const source = state._originalInput;
	/**
	 * @param {import("./syntax-parser").Node} node the component
	 * @returns {[number, number]} its authored boundaries
	 */
	const range = (node) => {
		const saved =
			state._originalSpans === null
				? undefined
				: state._originalSpans.get(node);
		return saved === undefined
			? [
					formerOffset(path.start(node), state._moves),
					formerOffset(path.end(node), state._moves)
				]
			: [saved[0], saved[1]];
	};
	/** @type {OperatorComponent[]} */
	const events = [];
	let previous = -1;
	for (let i = from; i < to; i++) {
		const node = path.child(i);
		const type = path.type(node);
		if (type === NodeType.Whitespace || parts[i] === "") continue;
		if (
			type === NodeType.Comment ||
			type === NodeType.BadString ||
			type === NodeType.BadUrl ||
			type === NodeType.Raw
		) {
			return;
		}
		const span = range(node);
		const gap = previous === -1 ? "" : source.slice(previous, span[0]);
		if (span[0] < previous || !/^[ \t\r\n\f]*$/.test(gap)) return;
		events.push({
			type,
			text: parts[i],
			document:
				parts[i] === writer.get(node) ? writer.getDocument(node) : parts[i],
			before: gap === "" ? "" : " "
		});
		previous = span[1];
	}
	let changed = false;
	/**
	 * @param {OperatorComponent | undefined} event the adjacent component
	 * @returns {boolean} whether it fills this operand role
	 */
	const numeric = (event) =>
		event !== undefined &&
		(event.type === NodeType.Number ||
			event.type === NodeType.Dimension ||
			event.type === NodeType.Percentage);
	/**
	 * @param {OperatorComponent | undefined} event the adjacent component
	 * @returns {boolean} whether it fills this operand role
	 */
	const functionOperand = (event) =>
		event !== undefined && event.type === NodeType.Function;
	/**
	 * @param {OperatorComponent | undefined} event the adjacent component
	 * @returns {boolean} whether it fills this operand role
	 */
	const blockOperand = (event) =>
		event !== undefined &&
		event.type === NodeType.SimpleBlock &&
		event.text.charAt(0) === "(";
	/**
	 * @param {OperatorComponent | undefined} event the adjacent component
	 * @returns {boolean} whether it fills this operand role
	 */
	const operator = (event) =>
		event !== undefined &&
		event.type === NodeType.Delim &&
		/^[+*/-]$/.test(event.text);
	// A separated unary plus at the start of an item belongs to its number.
	for (let i = 0; i + 1 < events.length; i++) {
		const event = events[i];
		const next = events[i + 1];
		const before = events[i - 1];
		if (
			event.type === NodeType.Delim &&
			event.text === "+" &&
			numeric(next) &&
			/^[\d.]/.test(next.text) &&
			before !== undefined &&
			before.type === NodeType.Comma
		) {
			event.text += next.text;
			event.document = event.text;
			event.type = next.type;
			events.splice(i + 1, 1);
			changed = true;
		}
	}
	for (let i = 0; i < events.length; i++) {
		const event = events[i];
		const before = events[i - 1];
		const after = events[i + 1];
		if (numeric(event) && /^\+/.test(event.text) && functionOperand(before)) {
			event.text = `${event.text.charAt(0)} ${event.text.slice(1)}`;
			event.document = event.text;
			event.before = " ";
			changed = true;
		}
		if (
			event.type !== NodeType.Delim ||
			before === undefined ||
			after === undefined
		) {
			continue;
		}
		// A header keeps the space beside a sign, or beside a `var()` that may
		// stand for one, as written.
		const authored =
			(path.type() === NodeType.AtRule || state._inAtRulePrelude) &&
			(event.text === "+" ||
				event.text === "-" ||
				(event.text === "*" && (substitutes(before) || substitutes(after))));
		const pad =
			(event.text === "*" &&
				!authored &&
				!operator(before) &&
				(!operator(after) ||
					(!state._inAtRulePrelude &&
						path.type() !== NodeType.AtRule &&
						(after.text === "+" || after.text === "-") &&
						blockOperand(events[i + 2])))) ||
			(!authored &&
				(event.text === "+" ||
					event.text === "-" ||
					(event.text === "/" && !retainSlashes)) &&
				(functionOperand(before) || functionOperand(after))) ||
			(event.text === "+" &&
				blockOperand(after) &&
				!operator(before) &&
				// Sass arithmetic, which no browser reads: `$a+($b)`.
				(!authored || (i > 1 && events[i - 2].text === "$")));
		if (pad) {
			event.before = " ";
			after.before = " ";
			changed = true;
		}
	}
	// A delimiter plus a string/block remains one typed, unmodified token range.
	for (let i = 0; i + 1 < events.length; i++) {
		const event = events[i];
		const after = events[i + 1];
		const before = events[i - 1];
		if (event.type !== NodeType.Delim || event.text !== "-") continue;
		if (after.type === NodeType.String && numeric(before)) {
			before.text += event.before + event.text + after.before + after.text;
			before.document = [
				before.document,
				event.before,
				event.document,
				after.before,
				after.document
			];
			events.splice(i, 2);
			changed = true;
			i--;
		} else if (blockOperand(after)) {
			const boundary = operator(before) ? after.before : " ";
			event.text += boundary + after.text;
			event.document = [event.document, boundary, after.document];
			event.type = -1;
			events.splice(i + 1, 1);
			changed = true;
		}
	}
	for (let i = 1; i < events.length; i++) {
		const before = events[i - 1];
		const event = events[i];
		const gluedSign =
			!state._inAtRulePrelude &&
			path.type() !== NodeType.AtRule &&
			before.type === NodeType.String &&
			numeric(event) &&
			/^[+-]/.test(event.text) &&
			event.before === "";
		if (gluedSign) changed = true;
		if (
			!gluedSign &&
			((separate !== undefined &&
				separate(before.type, event.type) &&
				!signMeetsString(before, event) &&
				// A custom property reads as written, as does a block in a header no
				// grammar is known for, and a substitution may be a sign.
				!(
					(state._inCustomProperty ||
						(state._inAtRulePrelude && path.type() !== NodeType.AtRule)) &&
					(substitutes(before) || substitutes(event))
				)) ||
				before.type === NodeType.Comma)
		) {
			event.before = " ";
		}
	}
	if (!changed) return;
	/** @type {string[]} */
	const fragments = [];
	for (const event of events) {
		if (event.before !== "") fragments.push(separator);
		fragments.push(event.text);
	}
	const text = join(fragments, true, trim);
	/** @type {import("../util/printDoc").Doc[]} */
	const document = [];
	/** @type {import("../util/printDoc").Doc[]} */
	const runs = [];
	let end = 0;
	for (const event of events) {
		const start = text.indexOf(event.text, end);
		if (start === -1) return;
		const gap = text.slice(end, start);
		document.push(
			gap,
			separate !== undefined && event.type === NodeType.Function
				? event.text
				: event.document
		);
		if (runs.length === 0) {
			runs.push(event.document);
		} else if (
			gap === " " &&
			event.type === NodeType.Delim &&
			/^[+*/-]$/.test(event.text)
		) {
			runs[runs.length - 1] = [runs[runs.length - 1], gap, event.document];
		} else if (gap === " ") {
			runs.push(event.document);
		} else {
			runs[runs.length - 1] = [runs[runs.length - 1], gap, event.document];
		}
		end = start + event.text.length;
	}
	document.push(text.slice(end));
	return { text, document, runs };
};

/** @typedef {{ from: number, to: number, spans: CommentGap[], text: string }} HeaderGap */

/**
 * Compose source-aligned header components without assigning punctuation a grammar.
 * @param {import("./syntax-parser").CssPath} path the header accessor
 * @param {import("./syntax-parser").PrintContext} writer its print context
 * @param {string[]} parts aligned printed children
 * @param {ComponentComment[]=} owned comments already claimed by the parent
 * @returns {{ text: string, document: import("../util/printDoc").Doc, runs: import("../util/printDoc").Doc[] } | undefined} its shared text and layout
 */
const headerComponentLayout = (path, writer, parts, owned) => {
	const {
		NodeType,
		Part,
		S: state,
		SEP: separator,
		TRIM_NOTHING: trim,
		isClosedString: closedString,
		join,
		trimCssWhiteSpace: trimText
	} = getSyntaxCore();

	const genericHeader =
		state._inAtRulePrelude &&
		!path.within(NodeType.Declaration) &&
		!state._inSupportsPrelude &&
		!state._inMediaConditionPrelude &&
		!state._beautifySelectorPrelude &&
		!state._inSupportsSelector &&
		state._beautifyHeaderName !== "charset";
	if (
		parts.length !== path.childCount() ||
		hasBackslashDelimiter(path, writer) ||
		state._inCustomProperty ||
		state._inIcssRule ||
		(state._inSubstitutedValue && !genericHeader)
	) {
		return;
	}
	const source = state._originalInput;
	/**
	 * @param {import("./syntax-parser").Node} node the component
	 * @returns {[number, number, number, number] | undefined} its saved source boundaries
	 */
	const savedRange = (node) =>
		state._originalSpans === null ? undefined : state._originalSpans.get(node);
	/**
	 * @param {import("./syntax-parser").Node} node the component
	 * @returns {[number, number]} its authored boundaries
	 */
	const range = (node) => {
		const saved = savedRange(node);
		return saved === undefined
			? [
					formerOffset(path.start(node), state._moves),
					formerOffset(path.end(node), state._moves)
				]
			: [saved[0], saved[1]];
	};
	const kind = path.type();
	const own = range(path.node);
	const saved = savedRange(path.node);
	const named = kind === NodeType.AtRule || kind === NodeType.Function;
	const start = named
		? (saved === undefined
				? formerOffset(path.endOf(Part.name), state._moves)
				: saved[2]) + (kind === NodeType.Function ? 1 : 0)
		: own[0] + 1;
	let end = own[1];
	const last =
		path.childCount() === 0
			? start
			: range(path.child(path.childCount() - 1))[1];
	if (kind === NodeType.AtRule) {
		const block = saved === undefined ? path.startOf(Part.block) : saved[3];
		if (block !== -1) {
			end = saved === undefined ? formerOffset(block, state._moves) : block;
		} else if (source.charCodeAt(end - 1) === 59 && last < end) {
			end--;
		}
	} else {
		const closer =
			kind === NodeType.Function || source[own[0]] === "("
				? ")"
				: source[own[0]] === "["
					? "]"
					: "}";
		if (source[end - 1] === closer && last < end) end--;
	}
	if (start < 0 || end < start || end > source.length) return;
	/** @type {HeaderGap[]} */
	const gaps = [];
	/** @type {{ type: number, text: string, document: import("../util/printDoc").Doc, gap: HeaderGap }[]} */
	const events = [];
	let previous = start;
	let normalized = parts;
	/**
	 * @param {number} from the gap start
	 * @param {number} to the gap end
	 * @returns {HeaderGap | undefined} its validated boundaries and comment spans
	 */
	const readGap = (from, to) => {
		if (to < from) return;
		const spans = commentGaps(source, from, to, undefined);
		if (spans.length === 0 && !/^[ \t\r\n\f]*$/.test(source.slice(from, to))) {
			return;
		}
		const gap = { from, to, spans, text: "" };
		gaps.push(gap);
		return gap;
	};
	for (let i = 0; i < parts.length; i++) {
		const node = path.child(i);
		const type = path.type(node);
		if (type === NodeType.Whitespace || parts[i] === "") continue;
		if (
			type === NodeType.BadString ||
			type === NodeType.BadUrl ||
			type === NodeType.Raw
		) {
			return;
		}
		const span = range(node);
		if (span[0] < start || span[1] > end) return;
		const gap = readGap(previous, span[0]);
		if (gap === undefined) return;
		let text = parts[i];
		if (type === NodeType.String) {
			if (!closedString(text)) return;
			if (state._transforms.normalizeQuotes) text = beautifyString(text);
		}
		if (text !== parts[i]) {
			if (normalized === parts) normalized = [...parts];
			normalized[i] = text;
		}
		events.push({
			type,
			text,
			document: text === writer.get(node) ? writer.getDocument(node) : text,
			gap
		});
		previous = span[1];
	}
	let tail = readGap(previous, end);
	if (tail === undefined && end === own[1] - 1 && own[1] === source.length) {
		tail = readGap(previous, own[1]);
	}
	if (tail === undefined) return;
	/** @type {Map<string, string> | undefined} */
	const owners =
		owned === undefined
			? undefined
			: new Map(
					owned.map((comment) => [
						`${comment.start}:${comment.end}`,
						comment.text
					])
				);
	if (owners !== undefined) {
		for (const comment of owned || []) {
			if (
				gaps.every((gap) =>
					gap.spans.every(
						(span) =>
							!(span.start === comment.start && span.end === comment.end)
					)
				)
			) {
				return;
			}
		}
	}
	let commented = events.some((event) => event.type === NodeType.Comment);
	for (const gap of gaps) {
		if (gap.spans.length === 0) {
			gap.text = source.slice(gap.from, gap.to);
			continue;
		}
		let texts = owners;
		if (texts === undefined) {
			/** @type {CommentGap[]} */
			const retained = [];
			if (gap.spans.length !== 0) {
				commentGapText(source, gap.from, gap.to, writer, retained);
			}
			texts = new Map(
				retained.map((comment) => [
					`${comment.start}:${comment.end}`,
					comment.text
				])
			);
		}
		let at = gap.from;
		for (const span of gap.spans) {
			const text = texts.get(`${span.start}:${span.end}`) || "";
			gap.text += source.slice(at, span.start) + text;
			if (text !== "") commented = true;
			at = span.end;
		}
		gap.text += source.slice(at, gap.to);
	}
	if (!commented) {
		const operators = operatorComponentLayout(
			path,
			writer,
			normalized,
			0,
			normalized.length,
			headerComponentSpace
		);
		if (operators !== undefined) return operators;
	}
	/** @type {string[]} */
	const fragments = [];
	for (let i = 0; i < events.length; i++) {
		const event = events[i];
		const before = events[i - 1];
		const gap = event.gap.text;
		if (gap.includes("/*")) {
			if (
				i !== 0 &&
				headerComponentSpace(before.type, NodeType.Comment) &&
				!/^[ \t\r\n\f]/.test(gap)
			) {
				fragments.push(separator);
			}
			fragments.push(gap);
			if (
				headerComponentSpace(NodeType.Comment, event.type) &&
				!/[ \t\r\n\f]$/.test(gap)
			) {
				fragments.push(separator);
			}
		} else if (
			i !== 0 &&
			event.type !== NodeType.Comma &&
			(gap !== "" ||
				before.type === NodeType.Comma ||
				(headerComponentSpace(before.type, event.type) &&
					!signMeetsString(before, event) &&
					// In a block no grammar is known for, either may stand for a sign.
					(path.type() === NodeType.AtRule ||
						(!substitutes(before) && !substitutes(event)))))
		) {
			fragments.push(separator);
		}
		fragments.push(event.text);
	}
	if (
		events.length !== 0 &&
		tail.text.includes("/*") &&
		headerComponentSpace(events[events.length - 1].type, NodeType.Comment) &&
		!/^[ \t\r\n\f]/.test(tail.text)
	) {
		fragments.push(separator);
	}
	fragments.push(tail.text);
	const text = trimText(join(fragments, true, trim));
	// Retained comments stay atomic when their layout cannot be split safely.
	if (commented) {
		return { text, document: text, runs: text === "" ? [] : [text] };
	}
	/** @type {import("../util/printDoc").Doc[]} */
	const document = [];
	/** @type {import("../util/printDoc").Doc[]} */
	const runs = [];
	let at = 0;
	for (const event of events) {
		const start = text.indexOf(event.text, at);
		if (start === -1) return;
		const gap = text.slice(at, start);
		document.push(gap, event.document);
		if (gap === " " || runs.length === 0) runs.push(event.document);
		else runs[runs.length - 1] = [runs[runs.length - 1], gap, event.document];
		at = start + event.text.length;
	}
	document.push(text.slice(at));
	return { text, document, runs };
};

module.exports = {
	beautifyString,
	childDocuments,
	commentGapText,
	commentGaps,
	formerOffset,
	hasBackslashDelimiter,
	hasEmptyLine,
	headerComponentLayout,
	isFormattingIgnored,
	isNumericComponent,
	joinSelectorFragments,
	listCommentDocuments,
	operatorComponentLayout,
	registerFormattingIgnore,
	selectorDocument,
	valueComponentSpace
};
