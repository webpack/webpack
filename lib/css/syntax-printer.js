/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/**
 * Renders source this stylesheet embeds - a `data:` URL's payload today.
 * Returning it unchanged, or anything but text, declines it, and the URL is
 * emitted as written.
 * @typedef {(source: string, info: { type: string, hostType: string, fragment?: string }) => string | undefined} EmbeddedSourceRenderer
 */

/**
 * One embedded source recorded for a caller that can only answer
 * asynchronously, and the text to print once it has.
 * @typedef {GenericDeferredEmbeddedSource} DeferredEmbeddedSource
 */

const {
	CASE_INSENSITIVE_FUNCTIONS,
	CASE_INSENSITIVE_PROPERTIES,
	COLOR_ARGUMENT_FUNCTIONS,
	COLOR_KEYWORDS,
	FAMILY_LIST_PROPERTIES,
	MATH_FUNCTIONS,
	NTH_PSEUDO_FUNCTIONS,
	PREDEFINED_COLOR_SPACES,
	SELECTOR_FUNCTIONS,
	SUBSTITUTION_FUNCTIONS
} = require("./data");
const {
	CUSTOM_PROPERTY_CLOSERS,
	CUSTOM_PROPERTY_OPENERS,
	CUSTOM_PROPERTY_REWRITABLE_RE,
	LONE_BACKSLASH_AT_END_REGEXP,
	NODE_TYPE_AT_RULE,
	NODE_TYPE_BAD_STRING,
	NODE_TYPE_BAD_URL,
	NODE_TYPE_DECLARATION,
	NODE_TYPE_DIMENSION,
	NODE_TYPE_FUNCTION,
	NODE_TYPE_HASH,
	NODE_TYPE_IDENT,
	NODE_TYPE_NUMBER,
	NODE_TYPE_PERCENTAGE,
	NODE_TYPE_QUALIFIED_RULE,
	NODE_TYPE_RAW,
	NODE_TYPE_SIMPLE_BLOCK,
	NODE_TYPE_STRING,
	NODE_TYPE_URL,
	NODE_TYPE_WHITESPACE,
	NodeType,
	Part,
	S,
	SEP,
	T,
	TRIM_COMBINATORS,
	TRIM_CONDITIONS,
	TRIM_MATH,
	TRIM_NOTHING,
	TRIM_SEPARATORS,
	appendChildTexts,
	asciiLowercaseName,
	atKeywordOf,
	attributeFunctionLayout,
	beautifyAttributeSelector,
	beautifyKeyword,
	beautifyLegacyDeclaration,
	beautifyMediaFeature,
	beautifyNumericToken,
	blockTokenOf,
	caseOnlyContents,
	closeAtEof,
	closedSource,
	commentSequenceLayout,
	commentedValueLayout,
	conditionComponentLayout,
	declarationBlockLayout,
	declarationValueLayout,
	declarationsOf,
	delimitedDocument,
	emptyCustomValue,
	endOf,
	featureValueLayout,
	foldFunctionName,
	foldIdent,
	foldIdentText,
	foldPropertyName,
	foldPseudoNames,
	foldSupportsJoiners,
	foldUnit,
	foldUrlName,
	foldsPropertyName,
	formerOffset,
	functionArgumentsLayout,
	getDocumentTools,
	inBrokenValue,
	inFontFamily,
	inScopePrelude,
	isAnPlusB,
	isClosedString,
	isCompositionValue,
	isFirstComponent,
	isIEFilterValue,
	isImportant,
	isOpaqueValue,
	isUnterminatedUrl,
	join,
	joinValueParts,
	junctionText,
	keepKeywordComments,
	lowercaseConditionParts,
	mathValueDocument,
	minifiedFunctionArguments,
	nameEndOf,
	nodeTypeOf,
	noteOpenCustomValue,
	originalComponentRange,
	plainBlockBody,
	preludeFunctionNumericParts,
	printedChildren,
	printedSource,
	rawName,
	rawValue,
	readContext,
	readsAsCondition,
	rulePrelude,
	rulesOf,
	separatorAfter,
	setVerbatimLeafPrinter,
	spaceFunctionUrl,
	spaceNumbers,
	standardSpelling,
	startOf,
	styleQueryText,
	substitutionCallAt,
	takeBodySpelling,
	takeInserts,
	takeNameSpelling,
	takeOwnInserts,
	takeSpelling,
	terminate,
	terminateIdentifier,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace,
	urlValue,
	valueItemDocuments,
	valueParts,
	wouldFuseTokens,
	writtenWhole
} = require("./syntax-core");
const {
	beautifyString,
	commentGapText,
	commentGaps,
	hasBackslashDelimiter,
	hasEmptyLine,
	isFormattingIgnored,
	operatorComponentLayout,
	valueComponentSpace
} = require("./syntax-layout");
const {
	CC_SEMICOLON,
	TokenType,
	Tokenizer,
	asciiCaseInsensitiveMatch,
	isAsciiWhitespace,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { Node, ComponentValue, PrintContext, CssPath } from "./syntax-parser.js" */
/** @import { DeclarationValueLayout } from "./syntax-core.js" */
/** @import { DeferredEmbeddedSource as GenericDeferredEmbeddedSource } from "../util/dataURL.js" */

/**
 * A custom property's value as written, kept comments included.
 * @param {Node} node the declaration whose tokens are printed
 * @param {PrintContext} writer the print context (holds the kept comments)
 * @param {number} from source offset the tokens start at
 * @param {number} to source offset they end at
 * @returns {string} the printed value
 */
const customPropertySource = (node, writer, from, to) => {
	// Straight from source, so the kept comments in it are already there -
	// claim them, or the writer emits them a second time ahead of the next
	// top-level node.
	takeInserts(writer, from, to);
	const input = S._input;
	const i0 = node;
	const first = T._listStarts[i0];
	const last = first + T._listLengths[i0];
	// §4.3.5: the newline ending a bad string is not its own, so a value ending
	// in one carries it, or the string runs on into what is written after.
	// The printer only asks for a value holding at least one token.
	const end = T._listItems[last - 1];
	const tail = nodeTypeOf(end) === NodeType.BadString ? "\n" : "";
	const value = input.slice(from, to);
	return to === S._sourceEnd ? closeAtEof(value) : value + tail;
};

/**
 * A custom property's value, token for token: every token is written back as
 * written, and a run of whitespace and dropped comments between two of them is
 * one boundary - the space they need, or nothing where a comma or a block edge
 * is already one, which leaves every `var()` the same token stream.
 * @param {CssPath} path the accessor positioned on the declaration
 * @param {Node} node the declaration, function or block whose tokens are printed
 * @param {PrintContext} writer the print context (holds the kept comments)
 * @param {number} from source offset the tokens start at
 * @param {number} to source offset they end at
 * @param {boolean=} asWritten keep the boundaries as written too, as beautify does
 * @returns {string} the printed value
 */
const customPropertyValue = (path, node, writer, from, to, asWritten) => {
	if (asWritten) return customPropertySource(node, writer, from, to);
	let out = "";
	// The last piece written, its last two code units and the two before it, so
	// that no read of `out` flattens the rope `+=` builds, once a token.
	let previous = "";
	let tail = -1;
	let tailSecond = -1;
	let prior = -1;
	let priorSecond = -1;
	/**
	 * @param {string} piece what to write after `out`
	 */
	const write = (piece) => {
		if (piece.length === 0) return;
		out += piece;
		previous = piece;
		prior = tail;
		priorSecond = tailSecond;
		tailSecond = piece.length === 1 ? tail : piece.charCodeAt(piece.length - 2);
		tail = piece.charCodeAt(piece.length - 1);
	};
	let at = from;
	// The boundary held back: whether a whitespace token stood in it, whether a
	// dropped comment did, and whether a comma closed it.
	let spaced = false;
	let dropped = false;
	let comma = false;
	// Whether the token last printed was a `+`/`-` operator (see below).
	let operator = false;
	// Whether it was a substitution, whose `)` is not where its value ends.
	let substituted = false;
	// Read where the child list lies, as `appendChildTexts` does, rather than
	// materialized into an array per value only to be walked once.
	const i0 = node;
	const first = T._listStarts[i0];
	const last = first + T._listLengths[i0];
	for (let k = first; k < last; k++) {
		/** @type {ComponentValue} */
		const child = T._listItems[k];
		const start = startOf(child);
		// Every other token is a child of its own, so a gap is comments only.
		if (at !== start) {
			const kept = takeInserts(writer, at, start);
			if (kept === "") {
				dropped = true;
			} else {
				if (spaced && out !== "") write(" ");
				write(kept);
				spaced = false;
				dropped = false;
				comma = false;
				operator = false;
			}
		}
		at = endOf(child);
		const type = path.type(child);
		if (type === NodeType.Whitespace) {
			spaced = true;
			continue;
		}
		if (type === NodeType.Comma) {
			write(",");
			spaced = false;
			dropped = false;
			comma = true;
			operator = false;
			continue;
		}
		const text = customPropertyToken(path, child, writer);
		// WHY: CSS Values 4 §10.1 requires whitespace on both sides of a `+` or `-`
		// in a math function, and this value is a token stream whose consuming
		// context is unknown here - `--tail:(1px) - (2px)` reaches a `calc()` by
		// substitution. So a space beside one of those is the operator's own rather
		// than the delimiter's, and outlives the rule below.
		const operates = type === NodeType.Delim && (text === "+" || text === "-");
		// A comma or a block delimiter is a boundary of its own, so the whitespace
		// beside one says nothing - except before `(`, which an ident in front of
		// makes a function token, and that is what `wouldFuseTokens` answers.
		if (!comma && out !== "") {
			const last = tail;
			const context = readContext(out, previous, prior, priorSecond);
			const fuses = dropped && wouldFuseTokens(last, text, context);
			// The value computes to what a `var()` stands for, which may end in a
			// token the next one fuses with, so the space after one stays.
			const parted =
				!operator &&
				!operates &&
				((!substituted &&
					CUSTOM_PROPERTY_CLOSERS.includes(previous[previous.length - 1])) ||
					CUSTOM_PROPERTY_OPENERS.includes(text[0]));
			// A space there would be that operator's too, so where only a comment
			// parted them, a comment parts them still.
			if (fuses) {
				write(
					(operator || operates) && !spaced ? "/**/" : separatorAfter(context)
				);
			} else if (spaced && !parted) {
				write(" ");
			}
		}
		write(text);
		spaced = false;
		dropped = false;
		comma = false;
		operator = operates;
		if (type === NodeType.Function) {
			const open = text.indexOf("(");
			substituted = open > 0 && substitutionCallAt(text, 0, open);
		} else {
			substituted = false;
		}
	}
	// A trailing boundary separates the last token from a `)` or the value's end,
	// neither of which it can fuse with; only a kept comment in it still prints.
	if (at !== to) {
		const kept = takeInserts(writer, at, to);
		if (kept !== "") {
			if (spaced && out !== "") out += " ";
			out += kept;
			// A kept comment the input ran out in is closed as its end of input
			// closed it, or the `)` and `}` printed after it would be inside it.
			const opened = kept.lastIndexOf("/*");
			if (
				to === S._sourceEnd &&
				S._blockContentsNodes === null &&
				!kept.includes("*/", opened + 2)
			) {
				out += "*/";
				S._eofPrinted = "*/";
				S._eofOpen = "";
			}
		}
	}
	return out;
};

/**
 * One token of a custom property's value, as written - recursing into a
 * function or block so the boundaries nested in one print as they do at the top
 * level. A source holding neither whitespace, a comma nor a comment holds none
 * at any depth, so it is written back whole. The one token not written as it
 * stands is a url or a string the input ran out of inside, which the engine
 * closes there and so does this.
 * @param {CssPath} path the accessor positioned on the declaration
 * @param {ComponentValue} child the token to print
 * @param {PrintContext} writer the print context (holds the kept comments)
 * @returns {string} the printed token
 */
const customPropertyToken = (path, child, writer) => {
	// Rewriting: the token already printed minified, its own nesting included.
	if (S._rewriteCustomProperties) return writer.get(child);
	const source = printedSource(child);
	const type = path.type(child);
	// The newline that made the string bad ends it, so it is carried.
	if (type === NodeType.BadString) return `${source}\n`;
	// WHY: Chromium keeps a value the input ran out inside as written, open, but
	// in a stylesheet the rule's `}` is printed after it, lands inside what is
	// open and loses the whole declaration - so there it is closed. A `style=""`
	// list prints nothing after it, and there it stays as the engine keeps it.
	const closes =
		S._blockContentsNodes === null && endOf(child) === S._sourceEnd;
	if (
		(type !== NodeType.Function && type !== NodeType.SimpleBlock) ||
		!CUSTOM_PROPERTY_REWRITABLE_RE.test(source)
	) {
		if (!closes) return source;
		S._eofPrinted = closeAtEof(source);
		// An escape the input ran out in is a token the engine rewrites, and writes
		// back closed; anything else it keeps as written, open.
		S._eofOpen = LONE_BACKSLASH_AT_END_REGEXP.test(S._input)
			? S._eofPrinted
			: source;
		return S._eofPrinted;
	}
	const start = startOf(child);
	const end = endOf(child);
	let opened = nameEndOf(child) + 1;
	let closer = ")";
	if (type === NodeType.SimpleBlock) {
		const block = blockTokenOf(child);
		opened = start + 1;
		closer = block === "[" ? "]" : block === "{" ? "}" : ")";
	}
	// Closed at EOF, the source has no closer to strip, and one is written only
	// for the reason above. Read off the children, since a string running to EOF
	// can end on the closer's character (`f(")`) without closing anything.
	const i0 = child;
	const count = T._listLengths[i0];
	const lastEnd =
		count === 0 ? opened : endOf(T._listItems[T._listStarts[i0] + count - 1]);
	// Only what follows the last child, less whitespace and closed comments: a
	// comment the input ran out in can end on the closer's character too.
	const closed =
		lastEnd < end &&
		S._input
			.slice(lastEnd, end)
			.replace(/\/\*[\s\S]*?\*\//g, "")
			.trim() === closer;
	const inner = customPropertyValue(
		path,
		child,
		writer,
		opened,
		closed ? end - 1 : end
	);
	const text = `${S._input.slice(start, opened)}${inner}${
		closed || closes ? closer : ""
	}`;
	if (closes) {
		// What it prints left open: its own closer, and what its last token closed.
		const last = S._eofPrinted;
		const innerOpen =
			last !== "" && inner.endsWith(last)
				? inner.slice(0, inner.length - last.length) + S._eofOpen
				: inner;
		S._eofPrinted = text;
		// The engine writes back closed what an escape the input ran out in ends.
		S._eofOpen = LONE_BACKSLASH_AT_END_REGEXP.test(S._input)
			? text
			: `${S._input.slice(start, opened)}${innerOpen}${closed ? closer : ""}`;
	}
	return text;
};

/**
 * Minify a function a plugin gave no spelling: its arguments joined with only
 * the separators they need.
 * @param {CssPath} path the walk's accessors, at the function
 * @param {PrintContext} writer the print context
 * @param {string} written the function's name as written
 * @param {string} name the name its escapes spell
 * @param {string} shown the name to print, its case folded
 * @returns {string} the minified function
 */
const printMinifiedFunctionNode = (path, writer, written, name, shown) => {
	const style = styleQueryText(path, writer, written, name, shown);
	if (style !== null) return style;
	const inner = minifiedFunctionArguments(path, writer, name);
	return `${written === name ? shown : written}(${inner})`;
};

/**
 * The `printer` case for a function.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printFunctionNode = (path, writer, minify) => {
	if (minify) {
		const spelled = takeSpelling(path.node);
		if (spelled !== undefined) return spelled;
	}
	const written = rawName(path.node);
	// An escape spells the same name (§4.3.7): `c\61 lc(` is `calc()`, so
	// every table below reads what it spells.
	const name = written.includes("\\") ? unescapeIdentifier(written) : written;
	const lowerName = asciiLowercaseName(name);
	const shown = foldFunctionName(written, name);
	if (minify) {
		return printMinifiedFunctionNode(path, writer, written, name, shown);
	}
	const numericParts = preludeFunctionNumericParts(path, writer, lowerName);
	const supportsOperator =
		S._inSupportsPrelude &&
		!S._inSupportsSelector &&
		/^(?:not|and|or)$/.test(lowerName);
	if (supportsOperator) {
		const condition = beautifySupportsCondition(path, writer);
		if (condition !== undefined) {
			const prefix = `${shown} `;
			const text = prefix + condition.text;
			writer.printedDocument(path.node, text, [prefix, condition.document]);
			return text;
		}
	}
	if (
		S._inAtRulePrelude &&
		path.parent !== null &&
		path.type(path.parent) === NODE_TYPE_AT_RULE &&
		((lowerName === "supports" &&
			asciiCaseInsensitiveMatch(rawName(path.parent), "import")) ||
			(lowerName === "style" &&
				asciiCaseInsensitiveMatch(rawName(path.parent), "container")))
	) {
		const condition = beautifySupportsCondition(path, writer);
		if (condition !== undefined) {
			const prefix = shown;
			const text = prefix + condition.text;
			writer.printedDocument(path.node, text, [prefix, condition.document]);
			return text;
		}
	}
	if (
		!path.within(NODE_TYPE_DECLARATION) &&
		(!S._inAtRulePrelude ||
			S._beautifySelectorPrelude ||
			S._inSupportsSelector) &&
		!SELECTOR_FUNCTIONS.has(lowerName) &&
		!NTH_PSEUDO_FUNCTIONS.has(lowerName) &&
		lowerName !== "global" &&
		lowerName !== "local" &&
		lowerName !== "lang" &&
		lowerName !== "dir"
	) {
		const whole = writtenWhole(path, writer, ")");
		if (whole !== null) {
			return shown + whole.slice(written.length);
		}
	}
	if (
		lowerName === "url" &&
		((path.parent !== null &&
			path.type(path.parent) === NODE_TYPE_AT_RULE &&
			asciiCaseInsensitiveMatch(rawName(path.parent), "import") &&
			isFirstComponent(path, path.parent)) ||
			(S._inAtRulePrelude &&
				!S._inSupportsPrelude &&
				!S._inMediaConditionPrelude &&
				!S._beautifySelectorPrelude &&
				!S._inSupportsSelector &&
				!S._inCustomProperty &&
				!S._inIcssRule))
	) {
		const tokens = path
			.children()
			.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
		if (tokens.length === 1 && path.type(tokens[0]) === NODE_TYPE_STRING) {
			const parts = path
				.children()
				.map((child) =>
					path.type(child) === NODE_TYPE_STRING && S._transforms.normalizeQuotes
						? beautifyString(writer.get(child))
						: writer.get(child)
				);
			/** @type {string[]} */
			const fragments = [];
			appendChildTexts(path.node, writer, fragments, parts);
			return `${shown}(${trimCssWhiteSpace(join(fragments, true, TRIM_NOTHING))})`;
		}
	}

	if (
		S._inAtRulePrelude &&
		!S._inSupportsPrelude &&
		!S._inMediaConditionPrelude &&
		!S._beautifySelectorPrelude &&
		!S._inSupportsSelector &&
		!S._inCustomProperty &&
		!S._inIcssRule &&
		lowerName !== "url"
	) {
		const tokens =
			numericParts || path.children().map((child) => writer.get(child));

		const layout = require("./syntax-layout").headerComponentLayout(
			path,
			writer,
			tokens
		);

		if (layout !== undefined) {
			const { group, fill, line, join: joinDocuments } = getDocumentTools();
			const opener = `${shown}(`;
			const text = `${opener + layout.text})`;
			writer.printedDocument(
				path.node,
				text,
				delimitedDocument(opener, group(fill(joinDocuments(line, layout.runs))))
			);
			return text;
		}
	}

	const beautifyCase =
		S._transforms.foldCase &&
		!S._inCustomProperty &&
		!S._inSubstitutedValue &&
		!inBrokenValue() &&
		(S._valueDeclaration === null || !isIEFilterValue(S._valueDeclaration));
	const valueFunction =
		path.within(NODE_TYPE_DECLARATION) ||
		S._inSubstitutedValue ||
		SUBSTITUTION_FUNCTIONS.has(lowerName);
	// A beautified at-rule prelude keeps each function as written, as its blocks.
	if (
		S._inAtRulePrelude &&
		!valueFunction &&
		!S._inSupportsSelector &&
		!(
			S._beautifySelectorPrelude &&
			SELECTOR_FUNCTIONS.has(asciiLowercaseName(name))
		)
	) {
		const whole = writtenWhole(path, writer, ")");
		if (whole !== null) {
			if (numericParts !== undefined) {
				let text = "";
				let from = 0;
				for (let i = 0; i < numericParts.length; i++) {
					const child = path.child(i);
					if (numericParts[i] === writer.get(child)) continue;
					const start = path.start(child) - path.start();
					text += whole.slice(from, start) + numericParts[i];
					from = path.end(child) - path.start();
				}
				return text + whole.slice(from);
			}
			if (S._inCustomProperty || S._inSubstitutedValue) return whole;
			const cased =
				S._transforms.foldCase &&
				CASE_INSENSITIVE_FUNCTIONS.has(asciiLowercaseName(name))
					? caseOnlyContents(path, writer, whole, true)
					: whole;
			return (
				shown + (supportsOperator ? " " : "") + cased.slice(written.length)
			);
		}
	}
	let inner;
	/** @type {string[]} */
	let parts;
	/** @type {import("./syntax-layout").ComponentComment[]} */
	const comments = [];
	// A selector function's argument is a selector, so its combinators need
	// no whitespace, as in the enclosing prelude; an `@import`'s
	// `supports()` and a container's `scroll-state()` hold conditions.
	const lower = name.toLowerCase();
	const trim =
		S._mathFunctionDepth !== 0
			? TRIM_MATH
			: path.within(NODE_TYPE_DECLARATION)
				? TRIM_NOTHING
				: SELECTOR_FUNCTIONS.has(lower) ||
					  (S._inSupportsSelector && lower === "selector")
					? TRIM_COMBINATORS
					: (S._inSupportsPrelude && lower === "supports") ||
						  (S._inMediaConditionPrelude && lower === "scroll-state")
						? TRIM_CONDITIONS
						: TRIM_NOTHING;
	parts = numericParts || path.children().map((child) => writer.get(child));
	if (
		beautifyCase &&
		CASE_INSENSITIVE_FUNCTIONS.has(asciiLowercaseName(name))
	) {
		const first = parts.findIndex((part) => part !== "" && part !== SEP);
		for (let i = 0; i < parts.length; i++) {
			if (
				path.type(path.child(i)) === NodeType.Ident &&
				!parts[i].startsWith("--") &&
				(!(i === first && lowerName === "color") ||
					COLOR_KEYWORDS.has(asciiLowercaseName(parts[i])) ||
					PREDEFINED_COLOR_SPACES.has(asciiLowercaseName(parts[i])))
			) {
				parts[i] = beautifyKeyword(parts[i]);
			}
		}
	}
	// A tested selector is kept as written, case included.
	if (trim === TRIM_COMBINATORS && !S._inSupportsPrelude) {
		foldPseudoNames(parts);
	}
	const tokens = parts;
	parts = [];
	appendChildTexts(path.node, writer, parts, tokens, comments);

	// Beautified, a selector's function keeps its tokens as its blocks do.
	inner = join(
		spaceNumbers(path, parts),
		true,
		trim === TRIM_COMBINATORS && !NTH_PSEUDO_FUNCTIONS.has(lower)
			? trim
			: TRIM_NOTHING,
		!path.within(NODE_TYPE_DECLARATION)
	);
	if (
		beautifyCase &&
		!path.within(NODE_TYPE_DECLARATION) &&
		asciiCaseInsensitiveMatch(name, "lang") &&
		/^[\w*,\s-]+$/.test(inner)
	) {
		inner = asciiLowercaseName(inner);
	}
	if (
		S._transforms.foldCase &&
		!path.within(NODE_TYPE_DECLARATION) &&
		asciiCaseInsensitiveMatch(name, "dir") &&
		/^(?:ltr|rtl)$/i.test(inner)
	) {
		inner = asciiLowercaseName(inner);
	}
	if (
		!path.within(NODE_TYPE_DECLARATION) &&
		NTH_PSEUDO_FUNCTIONS.has(asciiLowercaseName(name))
	) {
		const match = /\bof\b/i.exec(inner);
		const prefix = match === null ? inner : inner.slice(0, match.index);
		if (isAnPlusB(prefix)) {
			const formula = (
				S._transforms.foldCase ? asciiLowercaseName(prefix) : prefix
			).replace(/([nN])[ \t\n\r\f]*\+[ \t\n\r\f]*(\d+)/, "$1 + $2");
			inner =
				formula +
				(match === null
					? ""
					: `${S._transforms.foldCase ? "of" : match[0]}${inner.slice(match.index + 2)}`);
		}
	}
	let out = shown;
	if (supportsOperator) out += " ";
	const selector =
		!path.within(NODE_TYPE_DECLARATION) &&
		(!S._inAtRulePrelude ||
			S._inSupportsSelector ||
			S._beautifySelectorPrelude) &&
		(SELECTOR_FUNCTIONS.has(asciiLowercaseName(name)) ||
			name === "global" ||
			name === "local");
	const fontSource =
		lowerName === "local" &&
		path
			.children()
			.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE)
			.every(
				(child, _index, children) =>
					path.type(child) === NODE_TYPE_IDENT ||
					(children.length === 1 && path.type(child) === NODE_TYPE_STRING)
			);
	const quotedUrl =
		lowerName === "url" &&
		path
			.children()
			.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE)
			.every(
				(child, _index, children) =>
					children.length === 1 && path.type(child) === NODE_TYPE_STRING
			);
	const generic =
		valueFunction &&
		lowerName !== "url" &&
		!MATH_FUNCTIONS.has(lowerName) &&
		(S._valueDeclaration === null ||
			!isCompositionValue(asciiLowercaseName(path.name(S._valueDeclaration))));
	if (lowerName === "attr") {
		const layout = attributeFunctionLayout(path, writer, `${out}(`, comments);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	if (
		!S._inIcssRule &&
		(S._valueDeclaration === null || !isIEFilterValue(S._valueDeclaration)) &&
		((selector && !NTH_PSEUDO_FUNCTIONS.has(lowerName)) ||
			(valueFunction &&
				(CASE_INSENSITIVE_FUNCTIONS.has(asciiLowercaseName(name)) ||
					fontSource ||
					quotedUrl ||
					generic) &&
				!asciiCaseInsensitiveMatch(name, "calc")))
	) {
		if (!selector && comments !== undefined && comments.length !== 0) {
			const tokens = path.children().map((child) => writer.get(child));
			const items = commentedValueLayout(path, writer, tokens, comments, "");
			if (items !== undefined) {
				const { line, join: joinDocuments } = getDocumentTools();
				const text = `${out}(${items.groups.map((group) => group.join(" ")).join(", ")})`;
				writer.printedDocument(
					path.node,
					text,
					delimitedDocument(
						`${out}(`,
						joinDocuments([",", line], valueItemDocuments(items, "function"))
					)
				);
				return text;
			}
		}

		const layout = functionArgumentsLayout(
			path,
			writer,
			parts,
			`${out}(`,
			selector
		);
		if (layout !== undefined) {
			const scoped =
				selector &&
				(lowerName === "global" || lowerName === "local") &&
				!/[\r\n]/.test(layout.text) &&
				path.children().every((child) => path.type(child) !== NodeType.Comma);
			writer.printedDocument(
				path.node,
				layout.text,
				scoped ? layout.text : layout.document
			);
			return layout.text;
		}
	}
	const text = `${out}(${inner})`;
	if (asciiCaseInsensitiveMatch(name, "calc")) {
		const layout = mathValueDocument(path, writer, `${out}(`, inner);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	return text;
};

/**
 * The `printer` case for a `url()` token.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printUrlNode = (path, minify) => {
	const source = printedSource(path.node);
	// Closed at EOF: write the `)` back so the url stops where it stopped for
	// the tokenizer rather than swallowing what the printer emits next. Before
	// the rest rather than instead of it, or a second pass is what folds it.
	const unterminated = isUnterminatedUrl(source);
	const raw = foldUrlName(
		unterminated ? terminate(source, ")", "\uFFFD") : source
	);
	if (minify) {
		const spelled = takeSpelling(path.node);
		return spelled === undefined ? raw : spelled;
	}
	// The tokenizer already trimmed the url-token's content, so the padding in
	// `url(  a.png  )` carries nothing.
	const open = raw.indexOf("(");
	const head = raw.slice(0, open);
	if (/\\[()]/.test(raw)) return raw;
	return `${head}(${urlValue(path, unterminated)})`;
};

/**
 * The `printer` case for a string.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printStringNode = (path, minify) => {
	const source = printedSource(path.node);
	// Closed at EOF: write the quote back, for the same reason as `url()`.
	// Written here rather than after the transforms below, or they read a
	// string with no closing quote and decline it, which a second pass undoes.
	const raw = isClosedString(source)
		? source
		: terminate(source, source[0], "");
	// A custom property hands its string back as written, quotes included.
	if (S._inCustomProperty) return raw;
	const spelled = takeSpelling(path.node);
	if (spelled !== undefined) return spelled;
	if (!minify) {
		if (
			S._inSubstitutedValue ||
			(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
		) {
			return raw;
		}
		if (S._inAtRulePrelude) {
			const parent = path.parent;
			if (parent === null || path.type(parent) !== NODE_TYPE_AT_RULE) {
				return raw;
			}
			const name = path.name(parent);
			if (
				!asciiCaseInsensitiveMatch(name, "import") &&
				!asciiCaseInsensitiveMatch(name, "namespace")
			) {
				return raw;
			}
		}
		return beautifyString(raw);
	}
	return raw;
};

/**
 * The `printer` case for an ident.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printIdentNode = (path, minify) => {
	const spelled = takeSpelling(path.node);
	if (spelled !== undefined) return spelled;
	return foldIdent(path, printedSource(path.node), minify);
};

/**
 * Lay out a declaration test or a chain of parenthesized supports conditions.
 * @param {CssPath} path the parenthesized condition
 * @param {PrintContext} writer its printed children
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} its layout, or no answer for opaque syntax
 */
const beautifySupportsCondition = (path, writer) => {
	// What follows a stray backslash is no space to lay out.
	if (hasBackslashDelimiter(path, writer)) return;
	/** @type {number[]} */
	const tokens = [];
	/** @type {string[]} */
	const parts = [];
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		if (type === NodeType.Comment) return;
		parts.push(writer.get(child));
		if (type !== NODE_TYPE_WHITESPACE && parts[i] !== "") tokens.push(i);
	}
	if (tokens.length === 0) return;
	const {
		fill,
		group,
		indent,
		join: joinDocuments,
		line,
		softline
	} = getDocumentTools();
	if (
		tokens.length >= 3 &&
		path.type(path.child(tokens[0])) === NODE_TYPE_IDENT &&
		path.type(path.child(tokens[1])) === NodeType.Colon
	) {
		const property = asciiLowercaseName(unescapeIdentifier(parts[tokens[0]]));
		if (property.startsWith("--")) {
			const colon = tokens[1];
			const authored = printedSource(path.node);
			const source = closedSource(path, authored);
			const last = path.child(tokens[tokens.length - 1]);
			// The space before the end of the input is part of a comment left open.
			const commentLeftOpen =
				path.end() === S._sourceEnd &&
				source !== authored &&
				commentGaps(
					S._originalInput,
					originalComponentRange(path, last)[1],
					S._locConverter.inputLength,
					undefined
				).some(
					(comment) => !S._originalInput.includes("*/", comment.start + 2)
				);
			const from = path.start();
			const head = trimCssWhiteSpace(
				source.slice(
					source.indexOf("(") + 1,
					path.end(path.child(colon)) - from
				)
			);
			let start = path.end(path.child(colon));
			let end = path.end();
			if (S._input.charCodeAt(end - 1) === 41) end--;
			while (start < end && isAsciiWhitespace(S._input.charCodeAt(start))) {
				start++;
			}
			const valueEnd = path.end(path.child(tokens[tokens.length - 1]));
			if (!commentLeftOpen) {
				while (
					end > valueEnd &&
					isAsciiWhitespace(S._input.charCodeAt(end - 1))
				) {
					end--;
				}
			}
			const trailing = commentSequenceLayout(
				commentGaps(
					S._originalInput,
					originalComponentRange(path, last)[1],
					formerOffset(end),
					writer
				)
			);
			if (trailing.text !== "") {
				const prefix = `${trimCssWhiteSpace(head.slice(0, -1))}:`;
				const tail = customValueLayout(
					path,
					writer,
					start,
					path.end(last),
					property
				);
				const text = `(${prefix} ${tail.text} ${trailing.text})`;
				takeOwnInserts(path, writer);
				return {
					text,
					document: delimitedDocument("(", [
						prefix,
						" ",
						tail.document,
						indent([line, trailing.document])
					])
				};
			}
			const tail = customValueLayout(path, writer, start, end, property);
			const text = `(${head} ${tail.text})`;
			takeOwnInserts(path, writer);
			return {
				text,
				document: delimitedDocument("(", [head, " ", tail.document])
			};
		}
		if (S._transforms.foldCase) {
			if (!parts[tokens[0]].includes("\\")) parts[tokens[0]] = property;
			if (CASE_INSENSITIVE_PROPERTIES.has(property)) {
				for (let i = 2; i < tokens.length; i++) {
					const at = tokens[i];
					if (
						path.type(path.child(at)) === NODE_TYPE_IDENT &&
						!parts[at].startsWith("--")
					) {
						parts[at] = beautifyKeyword(parts[at]);
					}
				}
			}
		}
		for (let i = 2; i < tokens.length; i++) {
			const at = tokens[i];
			if (
				path.type(path.child(at)) === NODE_TYPE_STRING &&
				S._transforms.normalizeQuotes
			) {
				parts[at] = beautifyString(parts[at]);
			}
		}

		return featureValueLayout(path, writer, parts, property);
	}
	if (printedSource(path.node).includes("/*")) return;
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	/** @type {string[]} */
	const words = [];
	let expectAtom = true;
	let negated = false;
	let operator = "";
	for (const at of tokens) {
		const child = path.child(at);
		const type = path.type(child);
		const word = asciiLowercaseName(parts[at]);
		if (!expectAtom && type === NODE_TYPE_FUNCTION) {
			const name = asciiLowercaseName(path.name(child));
			if (
				!negated &&
				(name === "and" || name === "or") &&
				(operator === "" || operator === name)
			) {
				operator = name;
				words.push(parts[at]);
				documents.push(writer.getDocument(child));
				continue;
			}
		}
		if (words.length === 0 && type === NODE_TYPE_IDENT && word === "not") {
			negated = true;
			const text = S._transforms.foldCase ? word : parts[at];
			words.push(text);
			documents.push(text);
			continue;
		}
		if (expectAtom) {
			if (
				type !== NODE_TYPE_FUNCTION &&
				(type !== NODE_TYPE_SIMPLE_BLOCK || blockTokenOf(child) !== "(")
			) {
				return;
			}
			words.push(parts[at]);
			documents.push(writer.getDocument(child));
		} else {
			if (
				negated ||
				type !== NODE_TYPE_IDENT ||
				(word !== "and" && word !== "or") ||
				(operator !== "" && operator !== word)
			) {
				return;
			}
			operator = word;
			const text = S._transforms.foldCase ? word : parts[at];
			words.push(text);
			documents.push(text);
		}
		expectAtom = !expectAtom;
	}
	if (expectAtom) return;
	return {
		text: `(${words.join(" ")})`,
		document: group([
			"(",
			indent([
				softline,
				negated
					? [documents[0], " ", documents[1]]
					: indent(fill(joinDocuments(line, documents)))
			]),
			softline,
			")"
		])
	};
};

/**
 * Minify a `(...)` group of a media or container query.
 * @param {Node} node the block
 * @param {PrintContext} writer the print context
 * @returns {string} the minified group
 */
const minifiedCondition = (node, writer) => {
	const parts = printedChildren(node, writer, 0);
	if (S._transforms.foldCase) lowercaseConditionParts(parts, true);
	return `(${join(parts, false, TRIM_CONDITIONS, false)})`;
};

/**
 * Minify a `(...)`, `[...]` or `{...}` block: its contents joined with only the
 * separators they need.
 * @param {CssPath} path the walk's accessors, at the block
 * @param {PrintContext} writer the print context
 * @param {string} open the block's opening token
 * @param {string} close the token that closes it
 * @returns {string} the minified block
 */
const printMinifiedSimpleBlockNode = (path, writer, open, close) => {
	// Outside a declaration value a `(...)` is a query condition; inside one it
	// is a `calc()` sub-expression, where no condition folding holds.
	const structural = !path.within(NODE_TYPE_DECLARATION);
	const parts = printedChildren(path.node, writer, 0);
	let trim = S._mathFunctionDepth !== 0 ? TRIM_MATH : TRIM_NOTHING;
	if (structural && open === "(") {
		if (S._inMediaConditionPrelude && S._transforms.foldCase) {
			lowercaseConditionParts(parts, true);
		}
		if (S._inSupportsPrelude && S._transforms.foldCase) {
			foldSupportsJoiners(parts);
		}
		if (S._inSupportsPrelude || S._inMediaConditionPrelude) {
			keepKeywordComments(parts);
		}
		// `@scope`'s parentheses hold selector lists, so a `:` there starts a
		// pseudo-class and the whitespace before it is a descendant combinator
		// - `@scope (div :hover)` is not `@scope (div:hover)`.
		trim = inScopePrelude(path) ? TRIM_COMBINATORS : TRIM_CONDITIONS;
		if (trim === TRIM_COMBINATORS) foldPseudoNames(parts);
	}
	return `${open}${join(parts, false, trim, false)}${close}`;
};

/**
 * The `printer` case for a simple block.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printSimpleBlockNode = (path, writer, minify) => {
	const open = blockTokenOf(path.node);
	const close = open === "(" ? ")" : open === "[" ? "]" : "}";
	if (minify) {
		const spelled = takeSpelling(path.node);
		return spelled === undefined
			? printMinifiedSimpleBlockNode(path, writer, open, close)
			: spelled;
	}
	if (open === "{" && path.within(NODE_TYPE_DECLARATION)) {
		const layout = declarationBlockLayout(path, writer);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	if (
		open === "[" &&
		!path.within(NODE_TYPE_DECLARATION) &&
		(!S._inAtRulePrelude || S._inSupportsSelector || S._beautifySelectorPrelude)
	) {
		const attribute = beautifyAttributeSelector(path, writer);
		if (attribute !== undefined) return attribute;
	}
	const supportsCondition =
		S._inSupportsPrelude &&
		!S._inSupportsSelector &&
		!path.within(NODE_TYPE_DECLARATION) &&
		open === "(";
	if (supportsCondition) {
		const condition = beautifySupportsCondition(path, writer);
		if (condition !== undefined) {
			writer.printedDocument(path.node, condition.text, condition.document);
			return condition.text;
		}
	}
	if (S._beautifyMediaPrelude && open === "(") {
		const feature = beautifyMediaFeature(path, writer);
		if (typeof feature === "string") return feature;
		if (feature !== undefined) {
			writer.printedDocument(path.node, feature.text, feature.document);
			return feature.text;
		}
	}
	if (
		open === "(" &&
		!path.within(NODE_TYPE_DECLARATION) &&
		(supportsCondition || S._beautifyMediaPrelude)
	) {
		const layout = conditionComponentLayout(path, writer);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	if (open === "(" && (supportsCondition || S._beautifyMediaPrelude)) {
		const raw = printedSource(path.node);
		if (raw.includes("/*")) {
			const whole = closedSource(path, raw);
			takeOwnInserts(path, writer);
			const children = path.children();
			const first = children.find(
				(node) =>
					path.type(node) !== NODE_TYPE_WHITESPACE &&
					path.type(node) !== NodeType.Comment
			);
			const property =
				first === undefined
					? ""
					: asciiLowercaseName(unescapeIdentifier(printedSource(first)));
			if (!S._transforms.foldCase || property.startsWith("--")) return whole;
			const colon = children.findIndex(
				(node) => path.type(node) === NodeType.Colon
			);
			return caseOnlyContents(
				path,
				writer,
				whole,
				(S._beautifyMediaPrelude ||
					CASE_INSENSITIVE_PROPERTIES.has(property)) &&
					readsAsCondition(path),
				colon === -1 ? undefined : first
			);
		}
	}
	if (
		S._inAtRulePrelude &&
		!S._inSupportsPrelude &&
		!S._inMediaConditionPrelude &&
		!S._beautifySelectorPrelude &&
		!S._inSupportsSelector &&
		!S._inCustomProperty &&
		!S._inIcssRule
	) {
		const tokens = path.children().map((child) => writer.get(child));

		const layout = require("./syntax-layout").headerComponentLayout(
			path,
			writer,
			tokens
		);

		if (layout !== undefined) {
			const { group, fill, line, join: joinDocuments } = getDocumentTools();
			const text = open + layout.text + close;
			writer.printedDocument(
				path.node,
				text,
				delimitedDocument(
					open,
					group(fill(joinDocuments(line, layout.runs))),
					false,
					close
				)
			);
			return text;
		}
	}

	const foldingQuery =
		S._transforms.foldCase &&
		open === "(" &&
		(S._inMediaConditionPrelude || S._inSupportsPrelude);
	if (foldingQuery) {
		const whole = writtenWhole(path, writer, close);
		if (whole !== null) {
			const children = path.children();
			const first = children.find(
				(node) =>
					path.type(node) !== NodeType.Whitespace &&
					path.type(node) !== NodeType.Comment
			);
			const property =
				first === undefined
					? ""
					: asciiLowercaseName(unescapeIdentifier(printedSource(first)));
			if (property.startsWith("--")) return whole;
			const colon = children.findIndex(
				(node) => path.type(node) === NodeType.Colon
			);
			const values =
				(S._inMediaConditionPrelude ||
					CASE_INSENSITIVE_PROPERTIES.has(property)) &&
				readsAsCondition(path);
			return caseOnlyContents(
				path,
				writer,
				whole,
				values,
				colon === -1 ? undefined : first
			);
		}
	}
	// Beautified, an at-rule prelude's block prints as written: an engine keeps the
	// text of a condition it does not know, whitespace and comments included.
	if (
		S._inAtRulePrelude &&
		!S._inSupportsSelector &&
		!S._beautifySelectorPrelude &&
		!foldingQuery
	) {
		const whole = writtenWhole(path, writer, close);
		if (whole !== null) return whole;
	}
	/** @type {string[]} */
	let parts = path.children().map((child) => writer.get(child));
	if (foldingQuery) {
		const first = parts.findIndex((part) => part !== SEP && part !== "");
		const property =
			first === -1 ? "" : asciiLowercaseName(unescapeIdentifier(parts[first]));
		const colon = parts.indexOf(":");
		const values =
			(S._inMediaConditionPrelude ||
				CASE_INSENSITIVE_PROPERTIES.has(property)) &&
			readsAsCondition(path);
		if (!property.startsWith("--")) {
			for (let i = 0; i < parts.length; i++) {
				if (
					path.type(path.child(i)) === NodeType.Ident &&
					!parts[i].startsWith("--") &&
					(values || (colon !== -1 && i === first))
				) {
					parts[i] = beautifyKeyword(parts[i]);
				}
			}
		}
	}
	if (inScopePrelude(path)) foldPseudoNames(parts);
	const tokens = parts;
	parts = [];
	appendChildTexts(path.node, writer, parts, tokens);

	if (
		open === "(" &&
		path.within(NODE_TYPE_DECLARATION) &&
		S._mathFunctionDepth === 0
	) {
		const operators = operatorComponentLayout(
			path,
			writer,
			parts,
			0,
			parts.length,
			valueComponentSpace,
			inFontFamily() ||
				(path.type() === NODE_TYPE_DECLARATION &&
					FAMILY_LIST_PROPERTIES.has(asciiLowercaseName(path.name())))
		);
		if (operators !== undefined) {
			const text = `${open}${operators.text}${close}`;
			writer.printedDocument(path.node, text, [
				open,
				operators.document,
				close
			]);
			return text;
		}
	}
	// Beautified, a selector's block keeps its tokens: no space where a comment was.
	const inner = join(
		spaceNumbers(path, parts),
		true,
		TRIM_NOTHING,
		!path.within(NODE_TYPE_DECLARATION)
	);
	const text = `${open}${inner}${close}`;
	if (open === "(" && S._mathFunctionDepth !== 0) {
		const layout = mathValueDocument(path, writer, open, inner);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	return text;
};

/**
 * Keep authored layout around escaped parentheses in untouched URL values.
 * @param {CssPath} path the declaration's accessor
 * @param {PrintContext} writer its printed children
 * @returns {string | undefined} the unchanged value, when its layout is opaque
 */
const authoredEscapedUrlValue = (path, writer) => {
	const from = path.start(path.child(0));
	let end = from;
	let escaped = false;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		// Copying a changed token or a removed comment would undo the printer.
		if (path.start(child) !== end) return;
		const type = path.type(child);
		const text = writer.get(child);
		if (type !== NODE_TYPE_WHITESPACE) {
			const source = printedSource(child);
			if (
				text !== source &&
				(type !== NODE_TYPE_URL ||
					isUnterminatedUrl(source) ||
					text !==
						`${source.slice(0, source.indexOf("(") + 1)}${rawValue(child)})`)
			) {
				return;
			}
		}
		if (type === NODE_TYPE_URL && /\\[()]/.test(text)) escaped = true;
		end = path.end(child);
	}
	return escaped ? S._input.slice(from, end) : undefined;
};

/**
 * Retain custom-value tokens while composing their formatted function and block children.
 * @param {CssPath} path the component-list accessor
 * @param {PrintContext} writer its printed children
 * @param {number} from first value token offset
 * @param {number} to last value token end
 * @param {string=} property the owning property name
 * @returns {{ text: string, document: import("../util/printDoc").Doc }} the value layout
 */
const customValueLayout = (path, writer, from, to, property = path.name()) => {
	const authored = customPropertyValue(path, path.node, writer, from, to, true);
	const source = authored.slice(0, to - from);
	/** @type {string[]} */
	const parts = [];
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		const document = writer.getDocument(child);
		const source = printedSource(child);
		parts.push(
			type === NODE_TYPE_FUNCTION ||
				(type === NODE_TYPE_SIMPLE_BLOCK && typeof document !== "string")
				? writer.get(child)
				: source
		);
	}
	const normalized = valueParts(path, parts, property);
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	let text = "";
	let at = from;
	let structured = false;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const start = path.start(child);
		if (start < from || path.end(child) > to) continue;
		const gap = source.slice(at - from, start - from);
		const part = normalized[i];
		const document =
			part === writer.get(child) ? writer.getDocument(child) : part;
		text += gap + part;
		documents.push(gap, document);
		structured = structured || typeof document !== "string";
		at = path.end(child);
	}
	const tail = source.slice(at - from);
	text += tail;
	documents.push(tail);
	const closed =
		to === S._sourceEnd ? closeAtEof(text) : text + authored.slice(to - from);
	if (!closed.startsWith(text)) return { text: closed, document: closed };
	documents.push(closed.slice(text.length));
	return { text: closed, document: structured ? documents : closed };
};

/**
 * Minify a declaration: the name a plugin spelled, or its own, and its value
 * with only the separators its tokens need.
 * @param {CssPath} path the walk's accessors, at the declaration
 * @param {PrintContext} writer the print context
 * @param {string} name the property name as written
 * @param {string} meaning the property name its escapes spell
 * @param {number} count how many component values the declaration holds
 * @returns {string} the minified declaration, or "" when it goes
 */
const printMinifiedDeclarationNode = (path, writer, name, meaning, count) => {
	const spelled = takeSpelling(path.node);
	if (spelled !== undefined) return spelled;
	let value = "";
	if (count !== 0 && isOpaqueValue(path, meaning, count)) {
		// `getPropertyValue()` hands this text back, so a rewritten token
		// would be a different CSSOM; only the boundaries between them go.
		const to = path.end(path.child(count - 1));
		value = customPropertyValue(
			path,
			path.node,
			writer,
			path.start(path.child(0)),
			to
		);
		noteOpenCustomValue(value, to);
	} else if (count !== 0) {
		// A declaration's value is one component 92 times in 100.
		value =
			count === 1
				? writer.get(path.child(0))
				: join(printedChildren(path.node, writer, 0), false, TRIM_SEPARATORS);
	}
	const important = isImportant(path.node) ? "!important" : "";
	const spelledName = takeNameSpelling(path.node);
	const printed =
		spelledName === undefined ? foldPropertyName(name, meaning) : spelledName;
	return `${printed}:${value}${important};`;
};

/**
 * The `printer` case for a declaration.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @param {string} soft `""` minifying, `" "` beautifying
 * @returns {string} the node's serialized text
 */
const printDeclarationNode = (path, writer, minify, soft) => {
	const name = rawName(path.node);
	// WHY: a property is matched by what its name means, not by how it was
	// spelled - §4.3.7 lets any of its letters be written as an escape - so
	// every lookup below reads the unescaped name while the printed one
	// keeps the source's. It costs an `indexOf` where nothing is escaped.
	const meaning = path.name();
	// Counted rather than listed: a declaration's value is one component 92
	// times in 100, and the list would be built only to be indexed twice.
	const count = path.childCount();
	if (minify) {
		return printMinifiedDeclarationNode(path, writer, name, meaning, count);
	}
	const icss = S._inIcssRule;
	const custom = icss || isOpaqueValue(path, meaning, count);
	// The name folded to lowercase, where the value below needed it; `name`
	// itself where it did not, which is what the printed name reads as
	// "nothing to fold".
	let lowered = name;
	let value = "";
	let nameComments = "";
	let valueSpace = soft;
	let importantSpace = soft;
	let insideImportant = "";
	let afterImportant = "";
	let afterDeclaration = "";
	/** @type {import("../util/printDoc").Doc} */
	let afterDocument = "";
	/** @type {DeclarationValueLayout | undefined} */
	let valueLayout;
	/** @type {import("../util/printDoc").Doc | undefined} */
	let valueDocument;
	if (count !== 0) {
		// Property names match ASCII case-insensitively and a custom property's
		// does not, so skipping it skips the lowercasing. One fold serves both
		// which value rules apply and how the name prints.
		lowered = custom ? meaning : toLowerCaseIfNeeded(meaning);
		const property = custom ? meaning : standardSpelling(lowered);
		if (custom) {
			// `getPropertyValue()` hands this text back, so a rewritten token
			// would be a different CSSOM; only the boundaries between them go.
			const from = path.start(path.child(0));
			const to = path.end(path.child(count - 1));
			const layout = customValueLayout(path, writer, from, to);
			value = layout.text;
			if (typeof layout.document !== "string") {
				valueDocument = layout.document;
			}
			noteOpenCustomValue(value, to);
		} else if (property === "unicode-range") {
			// `U+...` tokenizes as numbers, so the generic value layout would part
			// it; each range is written whole, as the urange it is.
			/** @type {string[]} */
			const pieces = [];
			for (let at = 0; at < count; at++) {
				const child = path.child(at);
				const text = printedSource(child);
				// A dropped comment parted these two in source; where they would fuse
				// (`/` + `*` opens a comment), an empty one has to part them still.
				if (at !== 0 && path.start(child) !== path.end(path.child(at - 1))) {
					const retained = commentGapText(
						S._originalInput,
						originalComponentRange(path, path.child(at - 1))[1],
						originalComponentRange(path, child)[0],
						writer
					);
					if (retained !== "") {
						pieces.push(retained, text);
						continue;
					}
					const before = junctionText(pieces);
					pieces.push(
						join([before, text], false, TRIM_NOTHING, true).slice(before.length)
					);
				} else {
					pieces.push(text);
				}
			}
			value = pieces.join("");
		} else {
			/** @type {import("./syntax-layout").ComponentComment[]} */
			const comments = [];
			/** @type {string[]} */
			let fragments = [];
			appendChildTexts(path.node, writer, fragments, undefined, comments);
			fragments = valueParts(path, fragments, property);
			value =
				isCompositionValue(property) || isIEFilterValue(path.node)
					? join(fragments, true, TRIM_NOTHING)
					: joinValueParts(path, fragments);
			if (count === 1 && value === writer.get(path.child(0))) {
				const document = writer.getDocument(path.child(0));
				if (typeof document !== "string") valueDocument = document;
			}
			const authored = authoredEscapedUrlValue(path, writer);
			if (authored === undefined) {
				const tokens = valueParts(
					path,
					path.children().map((child) => writer.get(child)),
					property
				);
				valueLayout =
					commentedValueLayout(path, writer, tokens, comments, property) ||
					declarationValueLayout(path, writer, fragments, property);
			} else {
				value = authored;
			}
			const operators = operatorComponentLayout(
				path,
				writer,
				fragments,
				0,
				fragments.length,
				valueComponentSpace,
				inFontFamily() ||
					(path.type() === NODE_TYPE_DECLARATION &&
						FAMILY_LIST_PROPERTIES.has(asciiLowercaseName(path.name())))
			);
			if (
				operators !== undefined &&
				(valueLayout === undefined || !("rows" in valueLayout))
			) {
				valueDocument = operators.document;
				valueLayout = undefined;
			}
		}
	}
	const spans = S._originalSpans;
	const own = spans === null ? undefined : spans.get(path.node);
	const firstSpan =
		spans === null || count === 0 ? undefined : spans.get(path.child(0));
	const lastSpan =
		spans === null || count === 0
			? undefined
			: spans.get(path.child(count - 1));
	const end = own === undefined ? formerOffset(path.end()) : own[1];
	const nameEnd =
		own === undefined ? formerOffset(path.endOf(Part.name)) : own[2];
	let colon = nameEnd;
	while (colon < end) {
		if (isAsciiWhitespace(S._originalInput.charCodeAt(colon))) {
			colon++;
			continue;
		}
		if (S._originalInput.slice(colon, colon + 2) !== "/*") break;
		const close = S._originalInput.indexOf("*/", colon + 2);
		if (close === -1) break;
		colon = close + 2;
	}
	nameComments = commentGapText(
		S._originalInput,
		nameEnd,
		colon,
		writer
	).replace(/^[ \t\r\n\f]+/, "");
	const from = colon + 1;
	const empty =
		count === 0 && meaning.startsWith("--")
			? emptyCustomValue(from, end)
			: undefined;
	if (empty !== undefined) {
		valueSpace = importantSpace = "";
		value = empty.before;
		if (isImportant(path.node)) {
			insideImportant = empty.inside;
			afterImportant = empty.after;
		} else {
			value += empty.inside + empty.after;
		}
	} else {
		const first =
			count === 0
				? end
				: firstSpan === undefined
					? formerOffset(path.start(path.child(0)))
					: firstSpan[0];
		const start =
			count === 0
				? from
				: lastSpan === undefined
					? formerOffset(path.end(path.child(count - 1)))
					: lastSpan[1];
		const leadingText = commentGapText(S._originalInput, from, first, writer);
		let leading = leadingText.replace(/^[ \t\r\n\f]+/, "");
		const leadingSpace = leadingText.slice(
			0,
			leadingText.length - leading.length
		);
		let trailing = "";
		let trailingTerminator = "";
		/** @type {import("../util/printDoc").Doc | undefined} */
		let trailingDocument;
		if (custom && !isImportant(path.node)) {
			trailing = commentGapText(S._originalInput, start, end, writer);
		} else if (S._originalInput.slice(start, end).includes("/*")) {
			let bang = -1;
			let keyword = -1;
			let keywordEnd = -1;
			const tokens = new Tokenizer(S._originalInput.slice(0, end), start);
			for (
				let token = tokens.consume();
				token.type !== TokenType.EOF;
				token = tokens.consume()
			) {
				if (
					token.type === TokenType.Whitespace ||
					token.type === TokenType.Comment
				) {
					continue;
				}
				const text = S._originalInput.slice(token.start, token.end);
				if (text === "!") {
					bang = token.start;
				} else if (
					bang !== -1 &&
					token.type === TokenType.Ident &&
					asciiCaseInsensitiveMatch(unescapeIdentifier(text), "important")
				) {
					keyword = token.start;
					keywordEnd = token.end;
				}
			}
			const before = keyword === -1 ? end : bang;
			const owned = commentGaps(S._originalInput, start, before, writer);
			if (custom) {
				trailing = owned.map((comment) => comment.text).join("");
			} else {
				const layout = commentSequenceLayout(owned);
				trailing = layout.text;
				trailingDocument = layout.document;
			}
			if (keyword !== -1) {
				insideImportant = commentGapText(
					S._originalInput,
					bang + 1,
					keyword,
					writer
				);
				if (
					!custom &&
					isImportant(path.node) &&
					S._originalInput.charCodeAt(end) !== CC_SEMICOLON
				) {
					const layout = commentSequenceLayout(
						commentGaps(S._originalInput, keywordEnd, end, writer)
					);
					if (layout.text !== "") {
						afterDeclaration = ` ${layout.text}`;
						const { lineSuffix } = getDocumentTools();
						afterDocument = lineSuffix(afterDeclaration);
					}
				} else {
					afterImportant = commentGapText(
						S._originalInput,
						keywordEnd,
						end,
						writer
					);
				}
				if (!isImportant(path.node)) {
					trailing += insideImportant + afterImportant;
					insideImportant = afterImportant = "";
				}
			}
		}
		if (custom && /[ \t\r\n\f]$/.test(trailing)) importantSpace = "";
		if (!custom) {
			if (leading !== "") {
				leading = `${leading.replace(/[ \t\r\n\f]+$/, "")} `;
			}
			if (trailing !== "") {
				trailingTerminator = terminateIdentifier(value).slice(value.length);
				trailing = `${trailingTerminator} ${trimCssWhiteSpace(trailing)}`;
			}
		}

		if (!custom && leading !== "") {
			valueSpace = leadingSpace;
		}

		if (leading !== "" || trailing !== "") {
			const {
				group,
				indent,
				line,
				hardline,
				fill,
				join: joinDocuments
			} = getDocumentTools();
			let startsWithLine = false;
			if (valueLayout !== undefined && "groups" in valueLayout) {
				const count = valueLayout.groups.length;
				const items = valueItemDocuments(valueLayout).map((document, i) => [
					document,
					i + 1 < count ? "," : ""
				]);
				startsWithLine = items.length > 1;
				valueDocument = !startsWithLine
					? items[0]
					: valueLayout.forceBreak
						? indent([hardline, joinDocuments(hardline, items)])
						: group(indent([line, fill(joinDocuments(line, items))]));
			}
			if (startsWithLine) leading = leading.replace(/[ \t\r\n\f]+$/, "");
			if (startsWithLine && leading === "") valueSpace = "";
			const surroundedDocument = [
				leading,
				valueDocument === undefined
					? value
					: leading !== "" && !startsWithLine && !custom
						? indent(valueDocument)
						: valueDocument,
				trailingTerminator,
				trailing === ""
					? ""
					: custom
						? trailing
						: indent(
								startsWithLine
									? indent([
											line,
											trailingDocument === undefined
												? trimCssWhiteSpace(trailing)
												: trailingDocument
										])
									: [
											line,
											trailingDocument === undefined
												? trimCssWhiteSpace(trailing)
												: trailingDocument
										]
							)
			];
			valueDocument = /[\r\n]/.test(leading)
				? surroundedDocument
				: group(surroundedDocument);
			valueLayout = undefined;
			value = leading + value + trailing;
		}
	}
	let important = "";
	if (isImportant(path.node)) {
		// A hex escape ending the value takes the space before `!` as its
		// terminator, so beautifying writes it one of its own.
		const previous = value;
		value = terminateIdentifier(value);
		if (valueDocument !== undefined && previous !== value) {
			valueDocument = [valueDocument, value.slice(previous.length)];
		}
		if (valueLayout !== undefined) {
			const last =
				"rows" in valueLayout
					? valueLayout.rows
					: valueLayout.groups[valueLayout.groups.length - 1];
			const before = last[last.length - 1];
			last[last.length - 1] = terminateIdentifier(before);
			if ("groups" in valueLayout) {
				const documents =
					valueLayout.documents[valueLayout.documents.length - 1];
				if (typeof documents[documents.length - 1] === "string") {
					documents[documents.length - 1] = last[last.length - 1];
				}
				if (
					valueLayout.flows !== undefined &&
					before !== last[last.length - 1]
				) {
					const flow = valueLayout.flows[valueLayout.flows.length - 1];
					flow[flow.length - 1] = [
						flow[flow.length - 1],
						last[last.length - 1].slice(before.length)
					];
				}
			}
		}
		important = `${importantSpace}!${insideImportant}important${afterImportant}`;
	}
	const printedName = foldPropertyName(name, meaning) + nameComments;
	const text = `${printedName}:${valueSpace}${value}${important};${afterDeclaration}`;
	const fragment = S._inStyleAttribute && path.parent === null;
	const terminator = fragment ? "" : ";";
	/**
	 * @param {import("../util/printDoc").Doc} document the declaration layout
	 * @returns {void}
	 */
	const setDocument = (document) =>
		writer.printedDocument(
			path.node,
			text,
			// The fragment composer owns this terminator; value and comment strings
			// can contain semicolons of their own.
			fragment ? [document, ";", afterDeclaration] : [document, afterDocument]
		);
	if (fragment || afterDeclaration !== "") {
		setDocument(
			`${printedName}:${valueSpace}${value}${important}${terminator}`
		);
	}
	if (valueDocument !== undefined) {
		setDocument([
			`${printedName}:${valueSpace}`,
			valueDocument,
			`${important}${terminator}`
		]);
	}
	if (valueLayout !== undefined) {
		const {
			fill,
			group,
			hardline,
			indent,
			join: joinDocuments,
			line
		} = getDocumentTools();

		if ("rows" in valueLayout) {
			setDocument([
				`${printedName}:`,
				indent([hardline, joinDocuments(hardline, valueLayout.rows)]),
				`${important}${terminator}`
			]);
			return text;
		}
		const { documents: groups, forceBreak, flows } = valueLayout;
		if (groups.length === 1) {
			setDocument([
				`${printedName}:${soft}`,
				group(
					indent(
						fill(
							flows === undefined ? joinDocuments(line, groups[0]) : flows[0]
						)
					)
				),
				`${important}${terminator}`
			]);
		} else {
			const items = valueItemDocuments(valueLayout).map((document, i) => [
				document,
				i + 1 < groups.length ? "," : ""
			]);
			setDocument(
				forceBreak
					? [
							`${printedName}:`,
							indent([hardline, joinDocuments(hardline, items)]),
							`${important}${terminator}`
						]
					: group([
							`${printedName}:`,
							indent([line, fill(joinDocuments(line, items))]),
							`${important}${terminator}`
						])
			);
		}
	}
	return text;
};

/**
 * Minify a rule: a plugin's spelling where it gave one, else its prelude and
 * block written with only the separators they need.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {PrintContext} writer the print context
 * @returns {string} the minified rule
 */
const printMinifiedRuleNode = (path, writer) => {
	const spelled = takeSpelling(path.node);
	if (spelled !== undefined) return spelled;
	const prelude = rulePrelude(path, writer, true, undefined, undefined);
	const decls = declarationsOf(path.node);
	if (decls === null) return `${prelude};`;
	return `${prelude}{${plainBlockBody(decls, rulesOf(path.node), writer, "").body}}`;
};

/**
 * The `printer` case for an at-rule or a qualified rule.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @param {string} soft `""` minifying, `" "` beautifying
 * @returns {string} the node's serialized text
 */
const printRuleNode = (path, writer, minify, soft) => {
	if (minify) return printMinifiedRuleNode(path, writer);
	const decls = declarationsOf(path.node);
	/** @type {import("../util/printDoc").Doc[] | undefined} */
	const preludeDocuments = [];
	const written = rulePrelude(path, writer, false, undefined, preludeDocuments);
	// A hex escape ending the prelude takes the space before `{` as its
	// terminator, so beautifying writes it one of its own.
	const prelude = decls === null ? written : terminateIdentifier(written);
	const preludeDocument =
		preludeDocuments.length !== 0
			? [preludeDocuments[0], prelude.slice(written.length)]
			: undefined;
	// A qualified rule always has a block; an at-rule has one only when its
	// declaration list is non-null - else it is `@...;`.
	if (decls === null) {
		const text = `${prelude};`;
		if (preludeDocument !== undefined) {
			writer.printedDocument(path.node, text, [preludeDocument, ";"]);
		}
		return text;
	}
	// A plugin's body where it gave one, else the children in source order.
	const composed = takeBodySpelling(path.node);
	const { body, items, texts } =
		composed === undefined
			? plainBlockBody(decls, rulesOf(path.node), writer, "\n")
			: composed;
	const {
		hardline,
		indent,
		join: joinDocuments,
		lineSuffix
	} = getDocumentTools();
	const header =
		preludeDocument === undefined
			? `${prelude} {`
			: [
					preludeDocument,
					path.type(path.node) === NODE_TYPE_AT_RULE &&
					atKeywordOf(path.node) === "supports"
						? lineSuffix(" {")
						: " {"
				];
	/** @type {import("../util/printDoc").Doc[]} */
	const contents = [];
	const spans = S._originalSpans;
	const own = spans === null ? undefined : spans.get(path.node);
	let end =
		(own === undefined ? formerOffset(path.startOf(Part.block)) : own[3]) + 1;
	/**
	 * @param {number} to the next item's original source start
	 * @returns {void}
	 */
	const appendComments = (to) => {
		const comments = commentGaps(S._originalInput, end, to, writer, true);
		let previousComment = false;
		// Whether the last comment waits for the line's end, as the next then must.
		let suffixed = false;
		for (const comment of comments) {
			if (comment.text !== "") {
				const inline =
					contents.length !== 0 &&
					!/[\r\n]/.test(S._originalInput.slice(end, comment.start)) &&
					(previousComment || !/[\r\n]/.test(comment.text));
				if (inline) {
					suffixed = suffixed || !previousComment;
					contents[contents.length - 1] = [
						contents[contents.length - 1],
						suffixed ? lineSuffix([" ", comment.text]) : [" ", comment.text]
					];
				} else {
					suffixed = false;
					if (
						contents.length !== 0 &&
						hasEmptyLine(S._originalInput, end, comment.start)
					) {
						contents.push("");
					}
					contents.push(comment.text);
				}
				previousComment = true;
			}
			if (comment.text !== "") end = comment.end;
		}
	};
	for (let i = 0; i < items.length; i++) {
		if (texts[i].length !== 0) {
			const span = spans === null ? undefined : spans.get(items[i]);
			const start =
				span === undefined ? formerOffset(path.start(items[i])) : span[0];
			appendComments(start);
			if (contents.length !== 0 && hasEmptyLine(S._originalInput, end, start)) {
				contents.push("");
			}
			contents.push(writer.getDocument(items[i]));
			end = span === undefined ? formerOffset(path.end(items[i])) : span[1];
		}
	}
	const sourceEnd = own === undefined ? formerOffset(path.end()) : own[1];
	appendComments(sourceEnd - (S._originalInput[sourceEnd - 1] === "}" ? 1 : 0));
	if (contents.length === 0) {
		const text = `${prelude} {\n}`;
		writer.printedDocument(path.node, text, [header, hardline, "}"]);
		return text;
	}
	const text = `${prelude} {${body}\n}`;
	writer.printedDocument(path.node, text, [
		header,
		indent([hardline, joinDocuments(hardline, contents)]),
		hardline,
		"}"
	]);
	return text;
};

/**
 * The `printer` case for a hash.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printHashNode = (path, minify) => {
	const raw = printedSource(path.node);
	if (minify) {
		const spelled = takeSpelling(path.node);
		return spelled === undefined ? raw : spelled;
	}
	if (
		!S._transforms.foldCase ||
		S._inCustomProperty ||
		S._inSubstitutedValue ||
		!path.within(NODE_TYPE_DECLARATION) ||
		inBrokenValue() ||
		(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
	) {
		return raw;
	}
	// Inside a function only the known color functions take color hashes, and a
	// substitution's fallback, being the property's value. `paint()` is the
	// exception: its arguments reach a worklet rather than a declaration.
	const parent = path.parent;
	if (parent !== null && path.type(parent) === NODE_TYPE_FUNCTION) {
		const fn = unescapeIdentifier(rawName(parent)).toLowerCase();
		if (
			!COLOR_ARGUMENT_FUNCTIONS.has(fn) &&
			(!SUBSTITUTION_FUNCTIONS.has(fn) || fn === "paint")
		) {
			return raw;
		}
	}
	return /^#[\da-f]{3,8}$/i.test(raw) ? asciiLowercaseName(raw) : raw;
};

/**
 * The default CSS node printer - passed to the `SourceProcessor` and fired once a
 * node's visitors and children are done (a developer could supply their own).
 * It takes the same `path` a visitor gets plus the print context as its `writer`,
 * and knows nothing of the walk: it switches on `path.type()`, reads the node's
 * name / children through `path`, pulls its children's already-printed text from
 * `writer.get`, composes this node's text (with the CSS-local `join` / `SEP` /
 * spacing) and **returns** it. Structure keeps it safe: a declaration's
 * `name:value` drops the space around `:` a flat token stream could not, and
 * custom-property (`--*`) values stay verbatim. A node a plugin's print visitor
 * spelled prints as it spelled it. Minifying, the printer writes only the
 * separators the grammar needs; beautifying, it lays the tree out as Prettier
 * does, numbers and quotes included.
 * @experimental exposed as `webpack.css.syntax.printer`; unstable API
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @returns {string} the node's serialized text
 */

const printer = (path, writer) => {
	const minify = writer.options.mode === "minify";
	// `""` minifying / `" "` beautifying (a "soft" space, e.g. after a `:`).
	const soft = minify ? "" : " ";
	const type = path.type();
	if (
		!minify &&
		(type === NODE_TYPE_DECLARATION ||
			type === NODE_TYPE_AT_RULE ||
			type === NODE_TYPE_QUALIFIED_RULE)
	) {
		const span = originalComponentRange(path, path.node);
		if (isFormattingIgnored(writer, S._originalInput, span[0])) {
			writer.takeInserts(span[0], span[1]);
			const semicolon =
				(type === NODE_TYPE_DECLARATION ||
					(type === NODE_TYPE_AT_RULE && declarationsOf(path.node) === null)) &&
				S._originalInput.charCodeAt(span[1]) === 59;
			let raw = printedSource(path.node);
			if (
				!semicolon &&
				(type === NODE_TYPE_DECLARATION ||
					(type === NODE_TYPE_AT_RULE && declarationsOf(path.node) === null))
			) {
				let tokenEnd = path.start();
				let badString = false;
				for (let i = path.childCount() - 1; i >= 0; i--) {
					const child = path.child(i);
					if (path.type(child) !== NODE_TYPE_WHITESPACE) {
						tokenEnd = path.end(child);
						badString = path.type(child) === NODE_TYPE_BAD_STRING;
						break;
					}
				}
				let end = path.end();
				while (
					end > tokenEnd &&
					isAsciiWhitespace(S._input.charCodeAt(end - 1))
				) {
					end--;
				}
				raw = raw.slice(0, end - path.start());
				if (badString && end === tokenEnd) raw += "\n";
			}
			const text = closedSource(path, raw) + (semicolon ? ";" : "");
			writer.printedDocument(path.node, text, text);
			return text;
		}
	}

	switch (type) {
		case NODE_TYPE_DECLARATION:
			return printDeclarationNode(path, writer, minify, soft);
		case NODE_TYPE_AT_RULE:
		case NODE_TYPE_QUALIFIED_RULE:
			return printRuleNode(path, writer, minify, soft);
		case NODE_TYPE_IDENT:
			return printIdentNode(path, minify);
		case NODE_TYPE_FUNCTION:
			return printFunctionNode(path, writer, minify);
		case NODE_TYPE_NUMBER:
		case NODE_TYPE_PERCENTAGE:
		case NODE_TYPE_DIMENSION: {
			const spelled = takeSpelling(path.node);
			if (spelled !== undefined) return spelled;
			const raw = printedSource(path.node);
			// A declaration value, a media feature or a `@supports` test - elsewhere a
			// prelude number is An+B, as it is in a tested `selector()`.
			if (
				!path.within(NODE_TYPE_DECLARATION) &&
				!S._inMediaConditionPrelude &&
				(!S._inSupportsPrelude || S._inSupportsSelector)
			) {
				return raw;
			}
			const text = foldUnit(raw, false);
			return minify ? text : beautifyNumericToken(text, path);
		}
		case NODE_TYPE_HASH:
			return printHashNode(path, minify);
		case NODE_TYPE_WHITESPACE: {
			const spelled = takeSpelling(path.node);
			return spelled === undefined ? SEP : spelled;
		}
		case NODE_TYPE_STRING:
			return printStringNode(path, minify);
		case NODE_TYPE_URL:
			return printUrlNode(path, minify);
		case NODE_TYPE_SIMPLE_BLOCK:
			return printSimpleBlockNode(path, writer, minify);
		// Only a newline makes a string bad, and the tokenizer leaves it unconsumed
		// - so carry it, or the string closes and the declaration an engine threw
		// away runs.
		case NODE_TYPE_BAD_STRING:
			return `${printedSource(path.node)}\n`;
		// Its remnants run to the next `)`, so one the input ran out in is closed
		// as a url is, or it swallows what the printer writes next.
		case NODE_TYPE_BAD_URL: {
			let raw = printedSource(path.node);
			if (
				!minify &&
				!S._inCustomProperty &&
				!S._inIcssRule &&
				S._valueDeclaration !== null &&
				path.parent === S._valueDeclaration &&
				path.index + 1 < path.childCount(S._valueDeclaration) &&
				path.start(path.child(path.index + 1, S._valueDeclaration)) ===
					path.end() &&
				printedSource(path.child(path.index + 1, S._valueDeclaration)) ===
					")" &&
				!isIEFilterValue(S._valueDeclaration) &&
				!isCompositionValue(asciiLowercaseName(path.name(S._valueDeclaration)))
			) {
				raw = spaceFunctionUrl(raw);
			}
			return isUnterminatedUrl(raw) ? terminate(raw, ")", "\uFFFD") : raw;
		}
		case NODE_TYPE_RAW: {
			// Off-spec passthrough (see `NodeType.Raw`). It sits in a declaration
			// list, so it carries the `;` parting it from the next item.
			const raw = printedSource(path.node);
			// Written whole, comments included, so the queued copies are claimed.
			takeOwnInserts(path, writer);
			let rest = path.end();
			while (
				rest !== S._sourceEnd &&
				isAsciiWhitespace(S._input.charCodeAt(rest))
			) {
				rest++;
			}
			// Where the input ran out inside it, what it left open - a comment, a
			// string, a bracket - would swallow the `;` and `}` written after it.
			const closed = rest === S._sourceEnd ? closeAtEof(raw) : raw;
			return `${minify ? closed : beautifyLegacyDeclaration(closed)};`;
		}
		default: {
			const spelled = takeSpelling(path.node);
			if (spelled !== undefined) return spelled;
			// Any remaining leaf token (ident, string, url, delim, ...) prints verbatim
			// from its source slice.
			const raw = printedSource(path.node);
			// WHY: §4.3.8 makes a `\` a delim only where a newline follows it -
			// before anything else it escapes that character, the `;`, `}` and `{`
			// this printer writes included, and no other token is a lone `\` (one
			// the input ran out of reads as `U+FFFD` above). So the newline is not
			// whitespace around the token, it is how the token is spelled.
			return raw === "\\" ? "\\\n" : raw;
		}
	}
};

setVerbatimLeafPrinter(printer);

module.exports.foldFunctionName = foldFunctionName;
module.exports.foldIdent = foldIdent;
module.exports.foldIdentText = foldIdentText;
module.exports.foldUnit = foldUnit;
module.exports.foldUrlName = foldUrlName;
module.exports.foldsPropertyName = foldsPropertyName;
module.exports.minifiedCondition = minifiedCondition;
module.exports.minifiedFunctionArguments = minifiedFunctionArguments;
module.exports.printer = printer;
module.exports.styleQueryText = styleQueryText;
