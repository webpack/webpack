/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { decodeMarkdownEntities } = require("./decode-entities");
const { Field, Flag, NodeType, Part } = require("./syntax-core");
const {
	atxHeadingDepth,
	columnAt,
	indentEnd,
	indentWidth,
	interruptsParagraph,
	isAsciiPunctuation,
	isBlankLine,
	isBlockQuotePrefix,
	isFootnoteDefinitionLine,
	isHtmlBlockStart,
	isThematicBreak,
	readFenceOpen,
	readHtmlBlockTerminator,
	readListMarker,
	setextDepth
} = require("./syntax-tokenizer");

/** @import { MarkdownPath, Node, PrintContext } from "./syntax-parser.js" */
/** @import { Doc } from "../util/printDoc.js" */

/** @typedef {Pick<MarkdownPath, "checked" | "child" | "childCount" | "field" | "fieldCount" | "flag" | "index" | "loc" | "name" | "node" | "parent" | "range" | "referenceType" | "source" | "textOf" | "type" | "value">} PrintPath */
/** @typedef {Pick<PrintContext, "get" | "getDocument" | "options" | "printedAs" | "printedDocument">} PrintWriter */

/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * @returns {typeof import("../util/printDoc")} beautify's lazily loaded builders
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

/**
 * @param {string} separator a generated block separator
 * @returns {Doc} its required line breaks
 */
const separatorDocument = (separator) => {
	const { hardline } = getDocumentTools();
	if (separator === "\n") return hardline;
	if (separator === "\n\n") return [hardline, hardline];
	if (separator === "\n    ") return [hardline, " ".repeat(4)];
	return hardline;
};

/**
 * Lay out block documents once, after visitors have settled their text.
 * @param {PrintPath} path the root
 * @param {PrintWriter} writer the print context
 * @returns {string} the laid out document
 */
const printBlocks = (path, writer) => {
	/** @type {Doc[]} */
	const documents = [];
	let previous = 0;
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		const child = path.field(i, Field.children);
		const document = writer.getDocument(child);
		if (i > 0) {
			documents.push(
				separatorDocument(
					separatorBefore(
						path,
						writer,
						previous,
						child,
						typeof document === "string" ? document : writer.get(child),
						"\n\n"
					)
				)
			);
		}
		documents.push(document);
		previous = child;
	}
	return getDocumentTools().printDoc(documents);
};

/** @typedef {{ widths: Set<number>, parent: Node | null, tail: number, escaped: boolean }} LiteralCodeRuns */
/** @type {WeakMap<PrintWriter, LiteralCodeRuns>} literal backtick runs in the current inline block */
const literalCodeRuns = new WeakMap();

/** @type {WeakSet<PrintWriter> | undefined} prints where HTML can keep the final newline inside text */
let htmlWriters;

/**
 * @param {string} source text spelling
 * @param {PrintPath} path the text being printed
 * @param {PrintWriter} writer this print's context
 * @returns {void}
 */
const rememberLiteralCodeRuns = (source, path, writer) => {
	let runs = literalCodeRuns.get(writer);
	if (runs === undefined && !source.includes("`") && !source.endsWith("\\")) {
		return;
	}
	const parent = path.parent;
	const adjacent = runs !== undefined && runs.parent === parent;
	if (runs === undefined) {
		runs = { widths: new Set(), parent, tail: 0, escaped: false };
		literalCodeRuns.set(writer, runs);
	}
	let width = adjacent ? runs.tail : 0;
	let escaped = adjacent && runs.escaped;
	let local = 0;
	for (let i = 0; i < source.length; i++) {
		const cc = source.charCodeAt(i);
		if (cc === 96 && !escaped) {
			width++;
			local++;
			continue;
		}
		if (local > 0) runs.widths.add(local);
		if (width > 0) runs.widths.add(width);
		local = width = 0;
		escaped = !escaped && cc === 92;
	}
	if (local > 0) runs.widths.add(local);
	if (width > 0) runs.widths.add(width);
	runs.parent = parent;
	runs.tail = width;
	runs.escaped = escaped;
};

/**
 * @param {string} source unchanged text spelling
 * @returns {string} spelling whose literal backticks cannot join a code fence
 */
const escapeLiteralBackticks = (source) => {
	let out = "";
	let copied = 0;
	for (let i = 0; i < source.length; i++) {
		const cc = source.charCodeAt(i);
		if (cc === 92) {
			i++;
		} else if (cc === 96) {
			out += `${source.slice(copied, i)}\\\``;
			copied = i + 1;
		}
	}
	return copied === 0 ? source : out + source.slice(copied);
};

/**
 * @param {string} value an HTML flow's text
 * @returns {boolean} whether a required HTML closer is absent
 */
const unclosedHtmlFlow = (value) => {
	const raw = /^[ \t]*<(script|pre|style|textarea)(?=[\t\r\n >]|$)/i.exec(
		value
	);
	if (raw !== null) {
		// Another raw closer can end CommonMark flow while HTML keeps this tag open.
		return !new RegExp(`</${raw[1]}>`, "i").test(value);
	}
	const start = value.search(/[^ \t]/);
	if (start < 0) return false;
	if (value.startsWith("<!--", start)) return !value.includes("-->", start + 4);
	if (value.startsWith("<?", start)) return !value.includes("?>", start + 2);
	if (value.startsWith("<![CDATA[", start)) {
		return !value.includes("]]>", start + 9);
	}
	if (/^<![a-z]/i.test(value.slice(start))) {
		return !value.includes(">", start + 3);
	}
	return false;
};

/**
 * @param {PrintPath} path a path in the tree
 * @param {Node} node an inline
 * @returns {boolean} whether what follows it starts a line
 */
const endsLine = (path, node) =>
	path.type(node) === NodeType.Break ||
	(path.type(node) === NodeType.Text &&
		/[\r\n]$/.test(String(path.value(node))));

/** An HTML block's first line whose indent is part of its text. */
const INDENTED_HTML = /^ {1,3}</;

/**
 * Whether a block ends inside HTML still waiting for its closer, which would
 * take in any blank line after it. A quote's lines carry their marker instead.
 * @param {PrintPath} path a path in the tree
 * @param {Node} node a block
 * @returns {boolean} whether the next block has to follow on the next line
 */
const endsInOpenHtml = (path, node) => {
	while (path.childCount(node) > 0) {
		const type = path.type(node);
		if (
			type !== NodeType.List &&
			type !== NodeType.ListItem &&
			type !== NodeType.FootnoteDefinition
		) {
			return false;
		}
		node = path.child(path.childCount(node) - 1, node);
	}
	if (path.type(node) !== NodeType.Html) return false;
	const value = String(path.value(node));
	const terminator = readHtmlBlockTerminator(value.split(/[\r\n]/, 1)[0]);
	return (
		terminator !== null &&
		(typeof terminator === "string"
			? !value.includes(terminator)
			: !terminator.test(value))
	);
};

/**
 * The separator a paragraph needs after a definition when its first line opens
 * an HTML block: it stays inline HTML only as the definition's next line, and
 * indented where that block would interrupt a paragraph.
 * @param {string} printed the printed paragraph
 * @returns {string | null} the separator, null where any one serves
 */
const definitionSeparator = (printed) => {
	const eol = printed.search(/[\r\n]/);
	const line = eol === -1 ? printed : printed.slice(0, eol);
	if (!isHtmlBlockStart(line)) return null;
	return isHtmlBlockStart(line, true) ? "\n    " : "\n";
};

/**
 * Whether a node holds paragraph text: a paragraph or a setext heading.
 * @param {PrintPath} path a path in the tree
 * @param {Node} node the node
 * @returns {boolean} whether its first line is paragraph text
 */
const opensText = (path, node) =>
	path.type(node) === NodeType.Paragraph ||
	(path.type(node) === NodeType.Heading && path.flag(Flag.setext, node));

/**
 * The separator printed between two sibling blocks: a definition keeps on its
 * line the text that continues its paragraph and only reads as that paragraph.
 * @param {PrintPath} path a path in the tree
 * @param {PrintWriter} writer the print context
 * @param {Node} previous the block before
 * @param {Node} child the block after
 * @param {string} printed the printed block after
 * @param {string} sep the container's separator
 * @returns {string} the separator to print
 */
const separatorBefore = (path, writer, previous, child, printed, sep) => {
	if (previous === 0 || path.type(previous) !== NodeType.Definition) {
		return sep !== "" && previous !== 0 && endsInOpenHtml(path, previous)
			? "\n"
			: sep;
	}
	if (
		writer.options.dialect === "gfm" &&
		path.type(child) === NodeType.Definition &&
		isFootnoteDefinitionLine(`[${path.value(child)}]:`)
	) {
		// WHY: a definition spelling a footnote label only reads as a link
		// definition indented on a line continuing the one before; standing
		// alone, GFM reads it as a footnote definition.
		return "\n    ";
	}
	return (opensText(path, child) && definitionSeparator(printed)) || sep;
};

/**
 * Join a container's printed children.
 * @param {PrintPath} path the path on the container
 * @param {PrintWriter} writer the print context
 * @param {string} sep separator between children
 * @returns {string} the joined text
 */
const joinChildren = (path, writer, sep) => {
	let out = "";
	let previous = 0;
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		const child = path.field(i, Field.children);
		const printed = writer.get(child);
		if (i > 0) {
			out += separatorBefore(path, writer, previous, child, printed, sep);
		}
		out += printed;
		previous = child;
	}
	return out;
};

/**
 * Longest run of `cc` that could close a fence on any content line.
 * @param {string[]} lines the fenced body lines
 * @param {number} cc the fence marker code point
 * @returns {number} the longest eligible run, or 0
 */
const longestClosingRun = (lines, cc) => {
	let longest = 0;
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		let indent = 0;
		while (
			indent < line.length &&
			(line.charCodeAt(indent) === 32 || line.charCodeAt(indent) === 9)
		) {
			indent++;
		}
		if (indent > 3) continue;
		let n = 0;
		let p = indent;
		while (p < line.length && line.charCodeAt(p) === cc) {
			n++;
			p++;
		}
		if (n === 0) continue;
		while (p < line.length) {
			const c = line.charCodeAt(p);
			if (c !== 32 && c !== 9) break;
			p++;
		}
		if (p === line.length && n > longest) longest = n;
	}
	return longest;
};

/**
 * A fence marker and length that no content line can close.
 * @param {string} value the fenced body
 * @param {string=} info the info string (language and meta)
 * @returns {string} the opening/closing fence sequence
 */
const chooseFence = (value, info = "") => {
	const fence = info.includes("`") ? "~~~" : "```";
	if (!value.includes(fence)) return fence;
	const marker = fence.charCodeAt(0);
	const lines = value.split(/\r\n?|\n/);
	const longest = longestClosingRun(lines, marker);
	const length = Math.max(3, longest + 1);
	return String.fromCharCode(marker).repeat(length);
};

/**
 * Destination text that stays a valid link/image target when printed.
 * @param {string} value the destination
 * @returns {string} bare or angle-bracketed destination
 */
const formatDestination = (value) => {
	let url = "";
	let needsWrap = value.length === 0;
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === 38) url += "&amp;";
		else if (cc === 10 || cc === 13) url += `&#${cc};`;
		else if (cc === 92 || cc === 60 || cc === 62) url += `\\${value.charAt(i)}`;
		else url += value.charAt(i);
		// A bare destination ends at a space and holds no control character.
		if (
			(cc <= 32 && cc !== 10 && cc !== 13) ||
			cc === 127 ||
			cc === 40 ||
			cc === 41
		) {
			needsWrap = true;
		}
	}
	return needsWrap ? `<${url}>` : url;
};

/**
 * A link or image title that stays inside double quotes when reprinted.
 * @param {string} value the title text
 * @returns {string} the quoted title
 */
const formatTitle = (value) => {
	const title = value
		.replace(/&/g, "&amp;")
		.replace(/\n/g, "&#10;")
		.replace(/\r/g, "&#13;");
	if (!title.includes('"') && !title.includes("\\")) {
		return `"${title}"`;
	}
	if (!title.includes("'") && !title.includes("\\")) {
		return `'${title}'`;
	}
	let escaped = "";
	for (let i = 0; i < title.length; i++) {
		const cc = title.charCodeAt(i);
		if (cc === 34 || cc === 92) escaped += `\\${title.charAt(i)}`;
		else escaped += title.charAt(i);
	}
	return `"${escaped}"`;
};

/**
 * Preserve decoded whitespace inside a fence's language or metadata.
 * @param {string} value the decoded info part
 * @param {boolean} language whether every space separates a language from metadata
 * @returns {string} its source spelling
 */
const formatFenceInfo = (value, language) => {
	let out = "";
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === 38) {
			out += "&amp;";
		} else if (cc === 92) {
			out += "\\\\";
		} else if (
			cc === 10 ||
			cc === 13 ||
			((cc === 32 || cc === 9) &&
				(language || i === 0 || i === value.length - 1))
		) {
			out += `&#${cc};`;
		} else {
			out += value.charAt(i);
		}
	}
	return out;
};

/**
 * @param {PrintPath} path the current accessor
 * @param {Node} node a container or HTML node
 * @param {number=} offset source offset within the node's first line
 * @returns {number} the original visual column
 */
const sourceColumn = (path, node, offset = 0) => {
	const start = path.range(node)[0];
	const prefix = path.source(start - path.loc(node)[1], start + offset);
	return columnAt(prefix, prefix.length);
};

/**
 * The item prefix that keeps its last line lazy: inline HTML before the content
 * column, which some readers take for a block once it is indented.
 * @param {PrintPath} path the path on the list
 * @param {Node} item an item
 * @param {string} marker its printed marker
 * @returns {string | null} the prefix, null for an item ending otherwise
 */
const lazyHtmlPrefix = (path, item, marker) => {
	let parent = item;
	let last = item;
	while (path.childCount(last) > 0) {
		if (path.type(last) === NodeType.Blockquote) return null;
		parent = last;
		last = path.child(path.childCount(last) - 1, last);
	}
	const before = path.childCount(parent) - 2;
	if (
		path.type(last) !== NodeType.Html ||
		path.type(parent) !== NodeType.Paragraph ||
		before < 0 ||
		!endsLine(path, path.child(before, parent))
	) {
		return null;
	}
	const firstLine = path.source(item).split(/[\r\n]/, 1)[0];
	const itemMarker = readListMarker(firstLine);
	if (itemMarker === null) return null;
	const contentColumn = sourceColumn(path, item, itemMarker.contentIndex);
	if (sourceColumn(path, last) >= contentColumn) return null;
	const prefix = `${firstLine.slice(0, indentEnd(firstLine))}${marker}${
		firstLine.slice(itemMarker.markerEnd, itemMarker.contentIndex) || " "
	}`;
	const printedColumn = columnAt(
		prefix,
		prefix.length,
		sourceColumn(path, item)
	);
	return prefix + " ".repeat(Math.max(0, contentColumn - printedColumn));
};

/**
 * Print list markers and continuation indentation.
 * @param {PrintPath} path the current node
 * @param {PrintWriter} writer the print context
 * @returns {string} the printed text
 */
const printList = (path, writer) => {
	const ordered = path.flag(Flag.ordered);
	const original = readListMarker(path.source().split(/\r?\n/, 1)[0]);
	const delimiter = original === null ? (ordered ? "." : "-") : original.marker;
	const raw = path.value();
	let start = typeof raw === "number" ? raw : 1;
	// Indented HTML after the list stays out of its items' content.
	const next =
		path.parent === null ? 0 : path.child(path.index + 1, path.parent);
	const column =
		next !== 0 && path.type(next) === NodeType.Html
			? indentEnd(String(path.value(next))) + 1
			: 0;
	const spread = path.flag(Flag.spread) ? "\n\n" : "\n";
	const beautify = writer.options.mode === "beautify";
	/** @type {Doc[]} */
	const documents = [];
	let out = "";
	let previous = 0;
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		const item = path.field(i, Field.children);
		const text = writer.get(item);
		const marker = ordered
			? `${Math.min(start++, 999999999)}${delimiter}`
			: delimiter;
		// On the marker's own line, HTML's indent would be the marker's padding.
		const own = INDENTED_HTML.test(text);
		const padding = " ".repeat(Math.max(0, column - marker.length - 1));
		const lazy = lazyHtmlPrefix(path, item, marker);
		// Padding would read as part of an indent that belongs to the content.
		const prefix =
			lazy !== null
				? lazy
				: own || text.startsWith(" ".repeat(4))
					? `${padding}${marker} `
					: `${marker}${padding} `;
		const indent = prefix.replace(/[^ \t]/g, " ");
		const lines = text.split(/(\r\n?|\n)/);
		const printed = lines
			.map((line, index) => {
				if (index % 2 !== 0) return line;
				if (index !== 0) {
					// What an open HTML block's final newline ends is no line.
					return index === lines.length - 1 && (line === "" || lazy !== null)
						? line.replace(/^ +/, "")
						: `${indent}${line}`;
				}
				if (own) return `${padding}${marker}\n${indent}${line}`;
				if (!ordered && isThematicBreak(`${marker} ${line}`)) {
					return `${prefix}${marker === "*" ? "---" : "***"}`;
				}
				return `${prefix}${line}`;
			})
			.join("");
		if (i > 0) {
			const separator = endsInOpenHtml(path, previous) ? "\n" : spread;
			out += separator;
			if (beautify) documents.push(separatorDocument(separator));
		}
		out += printed;
		if (beautify) documents.push(printed);
		previous = item;
	}
	if (beautify) writer.printedDocument(path.node, out, documents);
	return out;
};

/**
 * @param {PrintPath} path the path on a text
 * @param {Node} parent its parent
 * @param {string} source its spelling
 * @returns {boolean} whether nothing follows it on its line
 */
const endsItsLine = (path, parent, source) => {
	const next = path.child(path.index + 1, parent);
	return (
		next === 0 ||
		path.type(next) === NodeType.Break ||
		/[\r\n]$/.test(source) ||
		(path.type(next) === NodeType.Text &&
			/^[\r\n]/.test(String(path.value(next))))
	);
};

/**
 * Check whether the source spelling would open a block when printed.
 * @param {PrintPath} path the text node
 * @param {Node | null} parent the enclosing node
 * @param {Node} previous the preceding sibling, or zero
 * @param {string} source the original spelling
 * @returns {boolean} whether the spelling needs escaping
 */
const textStartsBlock = (path, parent, previous, source) => {
	if (parent === null || !opensText(path, parent)) return false;
	// A paragraph that continued a definition may stand alone once printed.
	const first = previous === 0;
	if (!first && !endsLine(path, previous)) return false;
	if (
		atxHeadingDepth(source) !== 0 ||
		isBlockQuotePrefix(source) ||
		// Escaped, a later line's `<` could be a definition's destination.
		(first && isHtmlBlockStart(source)) ||
		(isThematicBreak(source) && endsItsLine(path, parent, source)) ||
		// Escaped, a later line's backticks could close an earlier literal run.
		((first || source.charCodeAt(0) !== 96) && readFenceOpen(source) !== null)
	) {
		return true;
	}
	const marker = readListMarker(source);
	if (marker === null) return false;
	const rest = source.slice(marker.contentIndex);
	if (!first) {
		return !isBlankLine(rest) && (!marker.ordered || marker.value === 1);
	}
	if (!isBlankLine(rest) || marker.contentIndex > marker.markerEnd) return true;
	// An empty item opens a list only where nothing follows on its line.
	const next = path.child(path.index + 1, parent);
	return (
		/[\r\n]/.test(rest) ||
		next === 0 ||
		path.type(next) === NodeType.Break ||
		(path.type(next) === NodeType.Text &&
			/^[\r\n]/.test(String(path.value(next))))
	);
};

/**
 * @param {string} line a paragraph's continuation line
 * @returns {boolean} whether it could make the line before a GFM table's header
 */
const isTableDelimiterRow = (line) =>
	/[|:]/.test(line) &&
	/^ {0,3}(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?$/.test(
		line
	);

/**
 * Indents each continuation line left that would open a block, or a table: HTML
 * cannot be escaped, and its own indent kept it text in the source.
 * @param {string} body a paragraph's or setext heading's printed inlines
 * @param {PrintWriter} writer the print context
 * @returns {string} the lines that read back as one paragraph
 */
const keepContinuationLines = (body, writer) => {
	if (!/[\r\n]/.test(body)) return body;
	const { dialect } = writer.options;
	const lines = body.split(/(\r\n?|\n)/);
	for (let i = 2; i < lines.length; i += 2) {
		if (
			interruptsParagraph(lines[i], true, dialect) ||
			setextDepth(lines[i]) !== 0 ||
			(dialect === "gfm" && isTableDelimiterRow(lines[i]))
		) {
			lines[i] = `    ${lines[i]}`;
		}
	}
	return lines.join("");
};

/**
 * Keep the source spelling when it still reads as the same text.
 * @param {PrintPath} path the current node
 * @param {PrintWriter} writer the print context
 * @returns {string} the printed text
 */
const printText = (path, writer) => {
	const value = String(path.value());
	const source = path.source();
	if (value === "\n" && /^(?:\r\n?|\n)$/.test(source)) {
		rememberLiteralCodeRuns(source, path, writer);
		return source;
	}
	const parent = path.parent;
	const previous =
		parent !== null && path.index > 0 ? path.child(path.index - 1, parent) : 0;
	// WHY: source keeps backslash escapes on one line; a soft-joined
	// range can include container prefixes (`> `, list markers) that
	// must not be reprinted; use the stored logical spelling then.
	if (
		decodeMarkdownEntities(source, true) === value &&
		!(
			parent !== null &&
			opensText(path, parent) &&
			(previous === 0 || endsLine(path, previous)) &&
			/^[=-]+[ \t]*$/.test(source)
		) &&
		!textStartsBlock(path, parent, previous, source)
	) {
		let printed =
			source.charCodeAt(0) === 96 &&
			previous !== 0 &&
			path.type(previous) === NodeType.InlineCode
				? escapeLiteralBackticks(source)
				: source;
		// A backslash ending the line would break it, or escape a break's own.
		if (parent !== null && /(?:^|[^\\])(?:\\\\)*\\$/.test(printed)) {
			const next = path.child(path.index + 1, parent);
			if (
				next !== 0 &&
				(path.type(next) === NodeType.Break ||
					(path.type(next) === NodeType.Text &&
						/^[\r\n]/.test(String(path.value(next)))))
			) {
				printed += "\\";
			}
		}
		rememberLiteralCodeRuns(printed, path, writer);
		return printed;
	}
	const following = parent === null ? 0 : path.child(path.index + 1, parent);
	// A `www.` link stands after a space, not after the `;` of one spelled out.
	// Alone at the start of a line, the space would be an indent instead.
	const beforeBareLink =
		(value.length > 1 || (previous !== 0 && !endsLine(path, previous))) &&
		following !== 0 &&
		path.type(following) === NodeType.Link &&
		path.flag(Flag.autolink, following);
	let escaped = "";
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (
			cc === 10 ||
			cc === 13 ||
			((cc === 9 || (cc === 32 && (i === 0 || i === value.length - 1))) &&
				!(beforeBareLink && i === value.length - 1))
		) {
			escaped += `&#${cc};`;
		} else if (cc === 38) {
			escaped += "&amp;";
		} else {
			escaped +=
				(isAsciiPunctuation(cc) && cc !== 59 ? "\\" : "") + value.charAt(i);
		}
	}
	rememberLiteralCodeRuns(escaped, path, writer);
	return escaped;
};

/**
 * Whether respelling a hard break would change what comes before it: a bare
 * link takes a backslash in, and a delimiter run closes by what follows it.
 * @param {PrintPath} path the path on the break
 * @param {PrintWriter} writer the print context
 * @returns {boolean} whether the break has to keep its source spelling
 */
const keepsBreakSpelling = (path, writer) => {
	const { parent } = path;
	if (parent === null || path.index === 0) return false;
	const before = writer.get(path.child(path.index - 1, parent));
	// A backslash after `]:` would be a definition's destination.
	if (/(?:(?:^|[^\\])(?:\\\\)*[*_~]|\]:)$/.test(before)) return true;
	for (let i = path.index - 1; i >= 0; i--) {
		let node = path.child(i, parent);
		const text = writer.get(node);
		while (path.type(node) !== NodeType.Link && path.childCount(node) > 0) {
			node = path.child(path.childCount(node) - 1, node);
		}
		if (path.type(node) === NodeType.Link) {
			return path.flag(Flag.autolink, node) && !/^[<[]/.test(writer.get(node));
		}
		if (/\s/.test(text)) return false;
	}
	return false;
};

/**
 * Reconstruct markdown for one finished node from its children.
 * @experimental exposed as `webpack.markdown.syntax.printer.printer`; unstable API
 * @param {PrintPath} path the accessor positioned on the finished node
 * @param {PrintWriter} writer the print context
 * @returns {string} the node's serialized text
 */
const printer = (path, writer) => {
	const type = path.type();
	if (type !== NodeType.Text) {
		const runs = literalCodeRuns.get(writer);
		if (runs !== undefined) {
			runs.parent = null;
			runs.tail = 0;
			runs.escaped = false;
		}
	}
	switch (type) {
		case NodeType.Root: {
			const body =
				writer.options.mode === "beautify"
					? printBlocks(path, writer)
					: joinChildren(path, writer, "\n\n");
			const preserveFinalLineFeed =
				htmlWriters !== undefined && htmlWriters.delete(writer);
			literalCodeRuns.delete(writer);
			return preserveFinalLineFeed &&
				!/[\r\n]$/.test(body) &&
				/[\r\n]$/.test(path.source())
				? `${body}\n`
				: body;
		}
		case NodeType.Paragraph: {
			const body = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
			return keepContinuationLines(body, writer);
		}
		case NodeType.Heading: {
			const depth = /** @type {number} */ (path.value());
			const inlines = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
			const body = keepContinuationLines(inlines, writer);
			if (path.flag(Flag.setext)) {
				const underline = depth === 1 ? "===" : "---";
				const text = `${body}\n${underline}`;
				if (writer.options.mode === "beautify") {
					writer.printedDocument(path.node, text, [
						body,
						getDocumentTools().hardline,
						underline
					]);
				}
				return text;
			}
			// A trailing run after a space would read as the closing sequence.
			return `${"#".repeat(depth)} ${body.replace(/(^|[ \t])(#+)$/, "$1\\$2")}`;
		}
		case NodeType.ThematicBreak:
			return "***";
		case NodeType.Code: {
			const value = String(path.value());
			const previous =
				path.parent !== null && path.index > 0
					? path.child(path.index - 1, path.parent)
					: 0;
			if (
				path.flag(Flag.indented) &&
				(previous === 0 || path.type(previous) !== NodeType.List)
			) {
				const body = value.replace(/(?:\r\n?|\n)$/, "");
				return body.replace(/(^|\r\n?|\n)(?=[^\r\n])/g, "$1    ");
			}

			const lang = formatFenceInfo(path.name(), true);
			const meta = path.textOf(Part.meta);
			const info =
				meta !== null && meta !== ""
					? `${lang} ${formatFenceInfo(meta, false)}`
					: lang;
			const fence = chooseFence(value, info);
			// WHY: an empty fence must stay empty; a nonempty body needs a
			// trailing newline so the closing fence is on its own line.
			const body =
				value.length === 0 || /[\r\n]$/.test(value) ? value : `${value}\n`;
			const text = `${fence}${info}\n${body}${fence}`;
			if (writer.options.mode === "beautify") {
				writer.printedDocument(path.node, text, [
					fence,
					info,
					getDocumentTools().hardline,
					body,
					fence
				]);
			}
			return text;
		}
		case NodeType.Blockquote: {
			const body = joinChildren(path, writer, "\n\n");
			const end = path.range()[1];
			const endsSource =
				path.source(end, end + 1) === "" && /[\r\n]$/.test(path.source());
			return body
				.split(/(\r\n?|\n)/)
				.map((line, index, lines) => {
					if (index % 2 !== 0) return line;
					if (line.length !== 0) return `> ${line}`;
					// What an open HTML block's final newline ends is no line.
					return endsSource && index !== 0 && index === lines.length - 1
						? ""
						: ">";
				})
				.join("");
		}
		case NodeType.List:
			return printList(path, writer);
		case NodeType.ListItem: {
			const checked = path.checked();
			const marker = checked === null ? "" : checked ? "[x] " : "[ ] ";
			let body = marker;
			for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
				const child = path.field(i, Field.children);
				const printed = writer.get(child);
				if (i > 0) {
					const previous = path.field(i - 1, Field.children);
					body += separatorBefore(
						path,
						writer,
						previous,
						child,
						printed,
						path.flag(Flag.spread) ? "\n\n" : "\n"
					);
				}
				body += printed;
			}
			return body;
		}
		case NodeType.Text:
			return printText(path, writer);
		case NodeType.Emphasis: {
			const d = path.flag(Flag.underscore) ? "_" : "*";
			return `${d}${joinChildren(path, writer, "")}${d}`;
		}
		case NodeType.Strong: {
			const d = path.flag(Flag.underscore) ? "__" : "**";
			return `${d}${joinChildren(path, writer, "")}${d}`;
		}
		case NodeType.Delete: {
			const source = path.source();
			const marker =
				source.startsWith("~") && !source.startsWith("~~") ? "~" : "~~";
			return `${marker}${joinChildren(path, writer, "")}${marker}`;
		}
		case NodeType.Frontmatter: {
			const marker = path.name() === "toml" ? "+++" : "---";
			const body = String(path.value());
			const text =
				body.length > 0
					? `${marker}\n${body}\n${marker}`
					: `${marker}\n${marker}`;
			if (writer.options.mode === "beautify") {
				const { hardline } = getDocumentTools();
				writer.printedDocument(
					path.node,
					text,
					body.length > 0
						? [marker, hardline, body, hardline, marker]
						: [marker, hardline, marker]
				);
			}
			return text;
		}
		case NodeType.Table: {
			/** @type {string[]} */
			const rows = [];
			for (let i = 0; i < path.childCount(); i++) {
				rows.push(writer.get(path.child(i)));
			}
			const align = String(path.value()).split(",");
			const delimiter = align.map((one) =>
				one === "left"
					? ":---"
					: one === "right"
						? "---:"
						: one === "center"
							? ":---:"
							: "---"
			);
			rows.splice(1, 0, `| ${delimiter.join(" | ")} |`);
			const text = rows.join("\n");
			if (writer.options.mode === "beautify") {
				const { join, hardline } = getDocumentTools();
				writer.printedDocument(path.node, text, join(hardline, rows));
			}
			return text;
		}
		case NodeType.TableRow:
			return `| ${joinChildren(path, writer, " | ")} |`;
		case NodeType.TableCell: {
			const body = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
			if (!body.includes("|")) return body;
			let escaped = "";
			let slashes = 0;
			for (let i = 0; i < body.length; i++) {
				const ch = body.charAt(i);
				if (ch === "|" && slashes % 2 === 0) escaped += "\\";
				escaped += ch;
				slashes = ch === "\\" ? slashes + 1 : 0;
			}
			return escaped;
		}
		case NodeType.InlineCode: {
			const value = String(path.value());
			const previous =
				path.parent !== null && path.index > 0
					? path.child(path.index - 1, path.parent)
					: 0;
			if (previous !== 0 && path.type(previous) === NodeType.Text) {
				const text = writer.get(previous);
				if (text.endsWith("`")) {
					writer.printedAs(previous, escapeLiteralBackticks(text));
				}
			}
			const literals = literalCodeRuns.get(writer);
			let width = 1;
			for (let i = value.indexOf("`"); i !== -1;) {
				let end = i + 1;
				while (end < value.length && value.charCodeAt(end) === 96) end++;
				width = Math.max(width, end - i + 1);
				i = value.indexOf("`", end);
			}
			if (literals !== undefined) {
				while (literals.widths.has(width)) width++;
			}
			const fence = "`".repeat(width);
			const endsWithTick =
				value.length > 0 &&
				(value.charCodeAt(0) === 96 ||
					value.charCodeAt(value.length - 1) === 96);
			const hasEdgeSpace = value.startsWith(" ") || value.endsWith(" ");
			const pad =
				endsWithTick || (hasEdgeSpace && /[^ ]/.test(value)) ? " " : "";
			return fence + pad + value + pad + fence;
		}
		case NodeType.Link: {
			let url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			let body = joinChildren(path, writer, "");
			if (path.flag(Flag.autolink)) {
				const raw = path.source();
				const angle = raw.charAt(0) === "<";
				const label = angle ? raw.slice(1, -1) : raw;
				const href = path.textOf(Part.url) || "";
				const originalHref = angle
					? label
					: path.flag(Flag.email)
						? `mailto:${label}`
						: /^www\./i.test(label)
							? `http://${label}`
							: label;
				const child = path.field(0, Field.children);
				const parent = path.parent;
				const next = parent === null ? 0 : path.child(path.index + 1, parent);
				// Escaping trailing entity text must not extend a literal URL.
				const joinsEntity =
					raw.charAt(0) !== "<" &&
					next !== 0 &&
					path.type(next) === NodeType.Text &&
					String(path.value(next)).startsWith("&");
				if (
					!joinsEntity &&
					title === null &&
					href === originalHref &&
					path.fieldCount(Field.children) === 1 &&
					path.type(child) === NodeType.Text &&
					String(path.value(child)) === label
				) {
					return raw;
				}
				if (angle && path.flag(Flag.email) && href === label) {
					url = formatDestination(`mailto:${href}`);
				}
				if (body === label) {
					let literal = true;
					for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
						const child = path.field(i, Field.children);
						if (path.type(child) !== NodeType.Text) {
							literal = false;
							break;
						}
					}
					if (literal) {
						// An escaped backtick still closes a lone one read before it.
						const runs = literalCodeRuns.get(writer);
						const tick = runs !== undefined && runs.widths.has(1);
						body = body.replace(/[\\`*_[\]~<&>]/g, (character) =>
							character === "&"
								? "&amp;"
								: character === "`" && tick
									? "&#96;"
									: `\\${character}`
						);
					}
				}
			}
			// A bare link printed with brackets joins what stands before them.
			const before =
				path.flag(Flag.autolink) && path.parent !== null && path.index > 0
					? path.child(path.index - 1, path.parent)
					: 0;
			if (before !== 0) {
				const text = writer.get(before);
				if (path.type(before) === NodeType.Text) {
					const run = /(?:^|[^\\])(?:\\\\)*([![\\]|[*_~]+)$/.exec(text);
					if (run !== null) {
						writer.printedAs(
							before,
							text.slice(0, -run[1].length) + run[1].replace(/./g, "\\$&")
						);
					}
				} else if (
					path.referenceType(before) === "shortcut" &&
					// One whose text changed already prints its label.
					text.replace(/^!/, "") === `[${path.value(before)}]`
				) {
					writer.printedAs(before, `${text}[]`);
				}
			}
			if (title !== null) return `[${body}](${url} ${formatTitle(title)})`;
			return `[${body}](${url})`;
		}
		case NodeType.Image: {
			const url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			const alt = joinChildren(path, writer, "");
			if (title !== null) return `![${alt}](${url} ${formatTitle(title)})`;
			return `![${alt}](${url})`;
		}
		case NodeType.Definition: {
			const title = path.textOf(Part.title);
			return `[${path.value()}]: ${formatDestination(
				path.textOf(Part.url) || ""
			)}${title === null ? "" : ` ${formatTitle(title)}`}`;
		}
		case NodeType.LinkReference:
		case NodeType.ImageReference: {
			const prefix = path.type() === NodeType.ImageReference ? "!" : "";
			const body = joinChildren(path, writer, "");
			let kind = path.referenceType();
			if (kind !== "full" && body !== String(path.value())) kind = "full";
			const suffix =
				kind === "full"
					? `[${path.value()}]`
					: kind === "collapsed"
						? "[]"
						: "";
			return `${prefix}[${body}]${suffix}`;
		}
		case NodeType.FootnoteReference: {
			const label = String(path.value());
			return `[^${label}]`;
		}
		case NodeType.FootnoteDefinition: {
			const label = String(path.value());
			const body = joinChildren(path, writer, "\n\n");
			if (body.length === 0) return `[^${label}]:`;
			const indented = body
				.split(/(\r\n?|\n)/)
				.map((line, index) => {
					if (index === 0 || index % 2 !== 0) return line;
					return line.length === 0 ? "" : `    ${line}`;
				})
				.join("");
			// On the label's line, the indent of HTML or code would be dropped.
			return INDENTED_HTML.test(body) || indentWidth(body) >= 4
				? `[^${label}]:\n    ${indented}`
				: `[^${label}]: ${indented}`;
		}
		case NodeType.Break:
			return path.source().startsWith(" ") && keepsBreakSpelling(path, writer)
				? "  \n"
				: "\\\n";
		case NodeType.Html: {
			const value = String(path.value());
			const sourceEnd = path.range()[1];
			if (htmlWriters === undefined) htmlWriters = new WeakSet();
			htmlWriters.add(writer);
			if (
				path.source(sourceEnd, sourceEnd + 1) === "" &&
				unclosedHtmlFlow(value)
			) {
				return value;
			}
			return value.replace(/(?:\r\n?|\n)$/, "");
		}
		default:
			return path.source();
	}
};

module.exports = {
	printer
};
