/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * @returns {typeof import("../util/printDoc")} the document helpers
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

/**
 * Renders source this stylesheet embeds - a `data:` URL's payload today.
 * Returning it unchanged, or anything but text, declines it, and the URL is
 * emitted as written.
 * @typedef {(source: string, info: { type: string, hostType: string }) => string | undefined} EmbeddedSourceRenderer
 */

/**
 * One embedded source recorded for a caller that can only answer
 * asynchronously, and the text to print once it has.
 * @typedef {GenericDeferredEmbeddedSource} DeferredEmbeddedSource
 */

const {
	ALPHA_VALUE_PROPERTIES,
	ANIMATION_KEYWORD_SLOTS,
	AUTO_SECOND_VALUE_PROPERTIES,
	CALC_CONSTANTS,
	CANONICAL_NAMES,
	CASE_INSENSITIVE_FUNCTIONS,
	CASE_INSENSITIVE_PROPERTIES,
	COLOR_ARGUMENT_FUNCTIONS,
	COLOR_KEYWORDS,
	COUNTER_SYSTEM_KEYWORDS,
	CSS_MODULES_KEYWORD_OPTIONS,
	CSS_WIDE_KEYWORDS,
	DROPPABLE_WHEN_EMPTY_AT_RULES,
	FAMILY_LIST_PROPERTIES,
	FONT_KEYWORDS,
	FONT_SIZE_KEYWORDS,
	GENERIC_FONT_FAMILIES,
	KNOWN_UNITS,
	LENGTH_UNITS,
	MATH_FUNCTIONS,
	MEDIA_FEATURES,
	MERGEABLE_AT_RULES,
	NTH_PSEUDO_FUNCTIONS,
	PREDEFINED_COLOR_SPACES,
	RATIO_PROPERTIES,
	REPEAT_COUNT_KEYWORDS,
	SELECTOR_FUNCTIONS,
	SUBSTITUTION_FUNCTIONS,
	getCssModulesKeywords
} = require("./data");
const {
	A,
	DARK_PROPERTY,
	EXPONENT_LIKE_UNIT_RE,
	KEYFRAMES_AT_RULE_RE,
	LIGHT_PROPERTY,
	LIST_KIND_KEYFRAME,
	LIST_KIND_NESTED,
	LIST_KIND_SELECTOR,
	LIST_NO,
	LIST_UNKNOWN,
	NO_RULE_SPANS,
	NodeType,
	OWN_PRELUDE,
	PREFERS_DARK,
	Part,
	S,
	SEP,
	T,
	TRIM_COMBINATORS,
	TRIM_CONDITIONS,
	TRIM_MATH,
	TRIM_NOTHING,
	TRIM_SEPARATORS,
	anyUnordered,
	appendChildTexts,
	asciiLowercaseName,
	atKeywordOf,
	blockTokenOf,
	closeAtEof,
	composeBlockBody,
	declarationsOf,
	dropImpliedUniversalSelector,
	endOf,
	escapeName,
	foldPseudoNames,
	formerOffset,
	getCompressionPlugin,
	getCustomMediaPlugin,
	getCustomSelectorPlugin,
	inFontFamily,
	inIntegerProperty,
	isAttributeSelector,
	isClosedString,
	isIEFilterValue,
	isImportant,
	isLoneFamilyName,
	isUnterminatedUrl,
	join,
	junctionText,
	keepKeywordComments,
	lowercaseConditionParts,
	minifyNth,
	nodeTypeOf,
	numberEnd,
	opaqueEntry,
	openerKey,
	prefixScope,
	printedSource,
	rawName,
	rawValue,
	readContext,
	ruleEntryOf,
	rulePrelude,
	rulesOf,
	separatorAfter,
	setRuleEntry,
	setVerbatimLeafPrinter,
	standardSpelling,
	startOf,
	substitutionCallAt,
	takeUnusedRule,
	terminate,
	terminateIdentifier,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace,
	urlValue,
	wouldFuseTokens
} = require("./syntax-core");
const {
	beautifyString,
	childDocuments,
	commentGapText,
	commentGaps,
	hasBackslashDelimiter,
	hasEmptyLine,
	isFormattingIgnored,
	operatorComponentLayout,
	selectorDocument,
	valueComponentSpace
} = require("./syntax-layout");
const {
	ALLOWS_IS_SELECTOR,
	ALLOWS_RANGE_SPELLING
} = require("./syntax-targets");
const {
	TokenType,
	Tokenizer,
	asciiCaseInsensitiveMatch,
	isAsciiWhitespace,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/**
 * `writer.takeInserts`, for source an edit may have written anew: the kept
 * comments are queued where the source was first read.
 * @param {PrintContext} writer the print context
 * @param {number} from the first offset
 * @param {number} to the offset past the last
 * @returns {string} the kept comments' text
 */
const takeInserts = (writer, from, to) => {
	if (S._moves.length === 0) return writer.takeInserts(from, to);
	const start = formerOffset(from);
	const end = formerOffset(to);
	// A range that is no longer one copy holds none of them.
	return end - start === to - from ? writer.takeInserts(start, end) : "";
};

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

// An input ending on an escape that escapes nothing: an odd run of backslashes.
const LONE_BACKSLASH_AT_END_REGEXP = /(?:^|[^\\])(?:\\\\)*\\$/;

/** What makes a token worth reading through rather than writing back whole. */
const CUSTOM_PROPERTY_REWRITABLE_RE = /[\t\n\f\r ,]|\/\*/;

// Block delimiters a token cannot fuse across, so whitespace beside one goes.
// `(` is not among the openers: an ident in front of it makes a function token.
const CUSTOM_PROPERTY_CLOSERS = ")]}";
const CUSTOM_PROPERTY_OPENERS = "[{";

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

/** @type {(n: Node) => number} */
const nameEndOf = (n) => T._aux0[n];

/**
 * Done with the rule the walk looked a block up for: keep the body it composed
 * where the walk asked for one, and forget the rule - node ids are reused.
 * @param {Node} node the rule
 * @param {string | null} body its composed body, null to keep none
 * @returns {void}
 */
const memoizeBlockBody = (node, body) => {
	if (
		S._blockMemoNode === node &&
		body !== null &&
		S._blockMemoKey !== "" &&
		S._blockMemo !== null
	) {
		S._blockMemoKeyTable.set(S._blockMemoKey, body);
	}
	S._blockMemoNode = null;
	S._blockMemoBody = undefined;
	S._blockMemoKey = "";
};
/**
 * The body a reused block composes to, for the rule being printed.
 * @param {Node} node the rule
 * @returns {string | undefined} the body, or undefined to compose it
 */
const memoizedBlockBody = (node) =>
	S._blockMemoNode === node ? S._blockMemoBody : undefined;
/** @import { Node, ComponentValue, BlockSpans, PrintContext, RuleEntry, CssPath } from "./syntax-parser.js" */
/** @import { DeferredEmbeddedSource as GenericDeferredEmbeddedSource } from "../util/dataURL.js" */

const CC_SEMICOLON = ";".charCodeAt(0);
// The node types `printer` switches on, commonest first, and the print paths
// test: unoptimized code loads a `NodeType` member per read, a constant none.
const NODE_TYPE_WHITESPACE = NodeType.Whitespace;
const NODE_TYPE_BAD_STRING = NodeType.BadString;
const NODE_TYPE_BAD_URL = NodeType.BadUrl;
const NODE_TYPE_NUMBER = NodeType.Number;
const NODE_TYPE_PERCENTAGE = NodeType.Percentage;
const NODE_TYPE_DIMENSION = NodeType.Dimension;
const NODE_TYPE_FUNCTION = NodeType.Function;
const NODE_TYPE_URL = NodeType.Url;
const NODE_TYPE_STRING = NodeType.String;
const NODE_TYPE_IDENT = NodeType.Ident;
const NODE_TYPE_SIMPLE_BLOCK = NodeType.SimpleBlock;
const NODE_TYPE_DECLARATION = NodeType.Declaration;
const NODE_TYPE_AT_RULE = NodeType.AtRule;
const NODE_TYPE_QUALIFIED_RULE = NodeType.QualifiedRule;
const NODE_TYPE_RAW = NodeType.Raw;
const NODE_TYPE_HASH = NodeType.Hash;
// Stands in for a block node that carries no rules of its own, so a parent
// still takes exactly one entry off for each of its non-declaration children.
/** @type {BlockSpans} */
const NO_BLOCK_ENTRY = Object.freeze({
	bodyAt: -1,
	prelude: "",
	keyPrelude: "",
	qualified: false,
	spans: NO_RULE_SPANS,
	parts: null,
	query: null,
	anchors: null
});
// The same for a qualified rule, which is still one rule of its own however
// little it can say about what it nests.
/** @type {BlockSpans} */
const NO_BLOCK_ENTRY_QUALIFIED = Object.freeze({
	bodyAt: -1,
	prelude: "",
	keyPrelude: "",
	qualified: true,
	spans: NO_RULE_SPANS,
	parts: null,
	query: null,
	anchors: null
});

/**
 * @param {number[]} values numbers
 * @returns {number} their sum
 */
const sum = (values) => {
	let total = 0;
	for (const value of values) total += value;
	return total;
};

/**
 * The entry a qualified rule records when it prints as more than its own text.
 * Where that is the prefix copies written in front of it, each is a rule a
 * later one can take back, so the entry names where each ends.
 * @param {string} out what the rule printed
 * @param {string} text the rule's own text
 * @param {string} prelude the rule's printed prelude
 * @param {string} own the rule's own text where a dark-scheme query follows it
 * @param {string} copyBlock the block each copy carries
 * @param {string} schemeCopy the dark-scheme rules written with it, if any
 * @returns {BlockSpans} the entry
 */
const copiedRuleEntry = (out, text, prelude, own, copyBlock, schemeCopy) => {
	if (
		(schemeCopy === "" || own === "") &&
		(out === text || S._prefixCopyPreludes.length === 0)
	) {
		return NO_BLOCK_ENTRY_QUALIFIED;
	}
	/** @type {number[]} */
	const parts = [];
	let at = 0;
	for (const copy of S._prefixCopyPreludes) {
		const len = copy.length + copyBlock.length;
		if (!out.startsWith(copy + copyBlock, at)) return NO_BLOCK_ENTRY_QUALIFIED;
		parts.push(len);
		at += len;
	}
	if (schemeCopy === "") {
		if (out.length !== at + text.length || !out.endsWith(text)) {
			return NO_BLOCK_ENTRY_QUALIFIED;
		}
		parts.push(text.length);
		return { ...NO_BLOCK_ENTRY_QUALIFIED, parts };
	}
	// The copies and the rule, then one query holding each one's dark rule.
	if (!out.startsWith(own, at)) return NO_BLOCK_ENTRY_QUALIFIED;
	parts.push(own.length);
	at += own.length;
	const opens = schemeCopy.indexOf(OWN_PRELUDE);
	const query = schemeCopy.slice(0, schemeCopy.lastIndexOf("{", opens));
	const dark = schemeCopy.slice(opens + OWN_PRELUDE.length, -1);
	if (!out.startsWith(`${query}{`, at)) return NO_BLOCK_ENTRY_QUALIFIED;
	/** @type {number[]} */
	const rules = Array.from(
		S._prefixCopyPreludes,
		(copy) => copy.length + dark.length
	);
	rules.push(prelude.length + dark.length);
	if (out.length !== at + query.length + 1 + sum(rules) + 1) {
		return NO_BLOCK_ENTRY_QUALIFIED;
	}
	return {
		...NO_BLOCK_ENTRY_QUALIFIED,
		parts,
		query: { prelude: query, rules }
	};
};

// === Safe (meaning-preserving) value transforms, applied by `printer`
// when minifying. Each is value-identical - the same computed style - so they
// never change what the stylesheet means.

/**
 * Spell a numeric token for beautify without rounding or changing its unit.
 * @param {string} text the number, dimension or percentage token
 * @param {CssPath} path the current numeric token's accessor
 * @param {boolean=} fallback whether a parsed fallback requires its numeric kind
 * @returns {string} its normalized spelling, preserving required numeric kinds
 */
const beautifyNumericToken = (text, path, fallback = false) => {
	if (S._inCustomProperty || (S._inSubstitutedValue && !fallback)) return text;
	const end = numberEnd(text);
	const raw = text.slice(0, end);
	const writtenUnit = text.slice(end);
	const lowerUnit = asciiLowercaseName(writtenUnit);
	const unit =
		S._transforms.foldCase && KNOWN_UNITS.has(lowerUnit)
			? CANONICAL_NAMES.get(lowerUnit) || lowerUnit
			: writtenUnit;
	const parent = path.parent;
	if (
		!path.within(NODE_TYPE_DECLARATION) &&
		parent !== null &&
		path.type(parent) === NODE_TYPE_FUNCTION &&
		NTH_PSEUDO_FUNCTIONS.has(
			asciiLowercaseName(unescapeIdentifier(rawName(parent)))
		)
	) {
		return raw + unit;
	}
	if (S._inAtRulePrelude && !S._inSupportsPrelude && !S._beautifyMediaPrelude) {
		return raw + unit;
	}
	if (raw.length === 1) return raw + unit;
	// An exponent-like unit must not become part of the normalized number.
	if (EXPONENT_LIKE_UNIT_RE.test(unit) || unit === "e" || unit === "E") {
		return text;
	}
	let number = raw
		.toLowerCase()
		.replace(/^([+-]?[\d.]+e)(?:\+|(-))?0*(?=\d)/, "$1$2")
		.replace(/^([+-]?[\d.]+)e[+-]?0+$/, "$1")
		.replace(/^([+-])?\./, "$10.")
		.replace(/(\.\d+?)0+(?=e|$)/, "$1")
		.replace(/\.(?=e|$)/, "")
		.replace(/\.0(?=$|e)/, "");
	// An exponent, like a fraction, makes a Number token non-integer.
	// At-rule descriptors can require integers beyond the property grammars.
	if (
		end === text.length &&
		(fallback ||
			S._inSupportsPrelude ||
			inIntegerProperty() ||
			(path.within(NODE_TYPE_AT_RULE) &&
				!path.within(NODE_TYPE_QUALIFIED_RULE))) &&
		/[.eE]/.test(raw) &&
		/^[+-]?\d+$/.test(number)
	) {
		number += ".0";
	}
	return number + unit;
};

/**
 * What `composeBlockBody` hands back for a block of declarations alone whose
 * body was composed before.
 * @param {string} body the body
 * @returns {ReturnType<typeof composeBlockBody>} the composition
 */
const memoizedComposition = (body) => ({
	body,
	items: [],
	texts: [],
	superseded: null,
	droppedPrefix: null,
	addedPrefix: null,
	deadPrefixed: null,
	spans: null,
	anchors: null
});

/**
 * Whether a `(...)` block is one of `@scope`'s two selector lists - its scope root
 * or its limit - rather than a query condition. Both sit directly in the
 * at-rule's prelude, so the immediate parent settles it.
 * @param {CssPath} path the accessor positioned on the `(...)` block
 * @returns {boolean} true inside a `@scope` prelude
 */
const inScopePrelude = (path) => {
	const parent = path.parent;
	return (
		parent !== null &&
		path.type(parent) === NodeType.AtRule &&
		atKeywordOf(parent) === "scope"
	);
};

/**
 * Lay out an attribute matcher from its component tokens.
 * @param {CssPath} path the bracketed selector
 * @param {PrintContext} writer its printed children
 * @returns {string | undefined} the selector, or no answer for opaque syntax
 */
const beautifyAttributeSelector = (path, writer) => {
	if (
		S._transforms.comments !== false &&
		printedSource(path.node).includes("/*")
	) {
		return;
	}
	const children = path.children();
	/** @type {number[]} */
	const tokens = [];
	for (let i = 0; i < children.length; i++) {
		if (path.type(children[i]) !== NODE_TYPE_WHITESPACE) tokens.push(i);
	}
	const parts = children
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE)
		.map((child) => writer.get(child));
	const candidate = join(parts, false, TRIM_NOTHING);
	if (!isAttributeSelector(candidate)) {
		const flag = tokens[tokens.length - 1];
		if (
			flag === undefined ||
			path.type(children[flag]) !== NODE_TYPE_IDENT ||
			!/^[a-z]$/i.test(writer.get(children[flag])) ||
			!isAttributeSelector(join(parts.slice(0, -1), false, TRIM_NOTHING))
		) {
			return;
		}
	}
	let equals = -1;
	for (let i = 0; i < tokens.length; i++) {
		const at = tokens[i];
		const text = writer.get(children[at]);
		if (text === "=") {
			equals = i;
			if (
				i > 0 &&
				/^[~|^$*]$/.test(writer.get(children[tokens[i - 1]])) &&
				at !== tokens[i - 1] + 1
			) {
				return;
			}
			break;
		}
	}
	if (equals === -1) return `[${candidate}]`;
	if (tokens.length > equals + 3) return;
	const value = tokens[equals + 1];
	if (value === undefined) return;
	const valueNode = children[value];
	const type = path.type(valueNode);
	let text = writer.get(valueNode);
	if (type === NODE_TYPE_STRING && S._transforms.normalizeQuotes) {
		text = beautifyString(text);
	}
	if (
		type === NODE_TYPE_IDENT &&
		S._transforms.normalizeQuotes &&
		!text.includes("\\")
	) {
		text = `"${text}"`;
	}
	const head = join(
		children
			.slice(0, value)
			.map((child) => writer.get(child))
			.filter((part) => part !== SEP),
		false,
		TRIM_NOTHING
	);
	let flag = "";
	if (tokens.length > equals + 2) {
		flag = writer.get(children[tokens[equals + 2]]);
	}
	return `[${head}${text}${flag === "" ? "" : ` ${flag}`}]`;
};

/**
 * A block or function as written, its comments' queued copies claimed, where its
 * source closes it; one the input ran out in prints as usual, so the walk closes it.
 * @param {CssPath} path the accessor positioned on the node
 * @param {PrintContext} writer the print context
 * @param {string} close the token that closes it
 * @returns {string | null} the source, or null where the input left it open
 */
const writtenWhole = (path, writer, close) => {
	const source = printedSource(path.node);
	if (!source.endsWith(close)) return null;
	// That closer may sit inside a comment or string the input ran out in.
	if (path.end() === S._input.length && closeAtEof(source) !== source) {
		return null;
	}
	// A last child ending where the node does holds the closing token that is there.
	const count = path.childCount();
	if (count !== 0 && path.end(path.child(count - 1)) === path.end()) {
		return null;
	}
	writer.takeInserts(path.start(), path.end());
	return source;
};

/**
 * Spell a case-insensitive name without changing escapes or custom names.
 * @param {string} name the authored name
 * @returns {string} its canonical spelling when case folding is enabled
 */
const beautifyName = (name) => {
	if (!S._transforms.foldCase || name.startsWith("--") || name.includes("\\")) {
		return name;
	}
	const lower = asciiLowercaseName(name);
	return CANONICAL_NAMES.get(lower) || lower;
};

/**
 * Fold value keywords while retaining the authored current-color spelling.
 * @param {string} raw the keyword spelling
 * @returns {string} its readable spelling
 */
const beautifyKeyword = (raw) => {
	if (
		S._inIcssRule ||
		(S._moduleValueNames !== null &&
			S._moduleValueNames.has(unescapeIdentifier(raw)))
	) {
		return raw;
	}
	const lower = asciiLowercaseName(raw);
	return lower === "currentcolor" ? raw : lower;
};

/**
 * Whether the token is the first non-layout component of its parent.
 * @param {CssPath} path the current token
 * @param {Node} parent its parent
 * @returns {boolean} whether no component precedes it
 */
const isFirstComponent = (path, parent) => {
	for (let i = 0; i < path.index; i++) {
		const type = path.type(path.child(i, parent));
		if (type !== NodeType.Whitespace && type !== NodeType.Comment) return false;
	}
	return true;
};

/**
 * Replace case-only child spellings while retaining a block's exact layout.
 * @param {CssPath} path the block or function
 * @param {PrintContext} writer its printed children
 * @param {string} whole its authored source
 * @param {boolean} identifiers whether bare identifiers are keywords
 * @param {Node=} property a tested property name to fold
 * @returns {string} the source with safe spelling changes
 */
const caseOnlyContents = (path, writer, whole, identifiers, property) => {
	const from = path.start();
	let end = from;
	let text = "";
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const raw = printedSource(child);
		let value = writer.get(child);
		if (path.type(child) === NodeType.Ident) {
			value =
				(identifiers || child === property) && !raw.startsWith("--")
					? child === property
						? asciiLowercaseName(raw)
						: beautifyKeyword(raw)
					: raw;
		} else if (
			S._transforms.foldCase &&
			path.type(child) === NodeType.Dimension
		) {
			const end = numberEnd(raw);
			const unit = asciiLowercaseName(raw.slice(end));
			if (KNOWN_UNITS.has(unit)) {
				value = raw.slice(0, end) + (CANONICAL_NAMES.get(unit) || unit);
			}
		}
		if (
			value !== raw &&
			asciiLowercaseName(value) === asciiLowercaseName(raw)
		) {
			text += whole.slice(end - from, path.start(child) - from) + value;
			end = path.end(child);
		}
	}
	return text + whole.slice(end - from);
};

/**
 * Whether an animation identifier fills a keyword slot rather than the name.
 * @param {CssPath} path the current identifier
 * @returns {boolean} whether this token can safely fold
 */
const isAnimationKeyword = (path) => {
	const declaration = /** @type {Node} */ (path.parent);
	/** @type {Node[]} */
	const layer = [];
	let contains = false;
	for (let i = 0; i < path.childCount(declaration); i++) {
		const child = path.child(i, declaration);
		if (path.type(child) === NodeType.Comma) {
			if (contains) break;
			layer.length = 0;
		} else if (
			path.type(child) !== NodeType.Whitespace &&
			path.type(child) !== NodeType.Comment
		) {
			layer.push(child);
			if (child === path.node) contains = true;
		}
	}
	/** @type {Set<string>} */
	const occupied = new Set();
	for (const child of layer) {
		const type = path.type(child);
		const slot =
			type === NodeType.Number
				? "iteration"
				: type === NodeType.Function
					? "animation-timing-function"
					: "";
		if (
			type === NodeType.Function &&
			!["steps", "cubic-bezier", "linear"].includes(
				asciiLowercaseName(rawName(child))
			)
		) {
			return false;
		}
		if (slot !== "") {
			if (occupied.has(slot)) return false;
			occupied.add(slot);
		}
	}
	let named = false;
	let folds = false;
	for (const child of layer) {
		if (path.type(child) === NodeType.String) {
			if (named) return false;
			named = true;
			continue;
		}
		if (path.type(child) !== NodeType.Ident) continue;
		const word = asciiLowercaseName(printedSource(child));
		let slot =
			word === "infinite" && !occupied.has("iteration") ? "iteration" : "";
		for (const [name, keywords] of ANIMATION_KEYWORD_SLOTS) {
			if (slot === "" && !occupied.has(name) && keywords.includes(word)) {
				slot = name;
			}
		}
		if (slot !== "") {
			occupied.add(slot);
			if (child === path.node) folds = true;
		} else {
			if (named) return false;
			named = true;
		}
	}
	return folds;
};

/**
 * Whether an identifier is a font keyword outside an authored family name.
 * @param {CssPath} path the current identifier
 * @param {string} lower its ASCII lowercase spelling
 * @returns {boolean} whether this token can safely fold
 */
const isFontKeyword = (path, lower) => {
	const declaration = /** @type {Node} */ (path.parent);
	const items = path
		.children(declaration)
		.filter(
			(node) =>
				path.type(node) !== NodeType.Whitespace &&
				path.type(node) !== NodeType.Comment
		);
	if (items.length === 1) return FONT_KEYWORDS.has(lower);
	const size = items.findIndex((node) => {
		const type = path.type(node);
		const text = printedSource(node);
		return (
			(type === NodeType.Ident &&
				FONT_SIZE_KEYWORDS.has(asciiLowercaseName(text))) ||
			type === NodeType.Percentage ||
			(type === NodeType.Number && Number(text) === 0) ||
			(type === NodeType.Dimension &&
				LENGTH_UNITS.has(asciiLowercaseName(text.slice(numberEnd(text)))))
		);
	});
	if (size === -1) return false;
	if (
		items.slice(0, size).some((node) => path.type(node) === NodeType.Function)
	) {
		return false;
	}
	const self = items.indexOf(path.node);
	if (self <= size) return true;
	let family = size + 1;
	if (items[family] !== undefined && printedSource(items[family]) === "/") {
		family += 2;
		if (self === family - 1) return lower === "normal";
	}
	let start = family;
	for (let i = family; i <= items.length; i++) {
		if (i === items.length || path.type(items[i]) === NodeType.Comma) {
			if (self >= start && self < i) {
				return i - start === 1 && GENERIC_FONT_FAMILIES.has(lower);
			}
			start = i + 1;
		}
	}
	return false;
};

/**
 * Fold an identifier only where its grammar cannot read an author's name.
 * @param {CssPath} path the current identifier
 * @param {string} raw its spelling
 * @returns {string} the safe keyword spelling
 */
const beautifyIdent = (path, raw) => {
	if (
		!S._transforms.foldCase ||
		S._inCustomProperty ||
		S._inSubstitutedValue ||
		raw.startsWith("--") ||
		(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
	) {
		return raw;
	}
	if (S._moduleValueNames !== null && S._originalSpans !== null) {
		const original = S._originalSpans.get(path.node);
		if (
			original !== undefined &&
			S._moduleValueNames.has(
				unescapeIdentifier(S._originalInput.slice(original[0], original[1]))
			)
		) {
			S._moduleValueNames.add(unescapeIdentifier(raw));
		}
	}
	const parent = path.parent;
	if (parent === null) return raw;
	const lower = beautifyKeyword(raw);
	if (lower === raw) return raw;
	if (path.type(parent) === NODE_TYPE_FUNCTION) {
		const fn = asciiLowercaseName(rawName(parent));
		if (
			fn === "color" &&
			isFirstComponent(path, parent) &&
			!COLOR_KEYWORDS.has(lower) &&
			!PREDEFINED_COLOR_SPACES.has(lower)
		) {
			return raw;
		}
		if (
			fn === "repeat" &&
			REPEAT_COUNT_KEYWORDS.has(lower) &&
			isFirstComponent(path, parent)
		) {
			return lower;
		}
		return CASE_INSENSITIVE_FUNCTIONS.has(fn) ? lower : raw;
	}
	if (parent !== S._valueDeclaration) return raw;
	const property = standardSpelling(asciiLowercaseName(A.name(parent)));
	if (lower === "none") {
		const keywords = getCssModulesKeywords().get(property);
		if (keywords !== undefined && keywords.has(lower)) return lower;
	}
	if (
		CSS_MODULES_KEYWORD_OPTIONS.get(property) === "grid" &&
		(lower === "auto" || lower === "span")
	) {
		return lower;
	}
	if (property === "container") {
		for (let i = 0; i < path.index; i++) {
			const child = path.child(i, parent);
			if (path.type(child) === NodeType.Delim && printedSource(child) === "/") {
				return lower;
			}
		}
	}
	if (
		property === "system" &&
		COUNTER_SYSTEM_KEYWORDS.has(lower) &&
		isFirstComponent(path, parent)
	) {
		return lower;
	}
	if (
		CASE_INSENSITIVE_PROPERTIES.has(property) ||
		property === "transition" ||
		property === "transition-property"
	) {
		return lower;
	}
	if (CSS_WIDE_KEYWORDS.has(lower) && isLoneFamilyName(path)) return lower;
	if (
		property === "font-family" &&
		GENERIC_FONT_FAMILIES.has(lower) &&
		isLoneFamilyName(path)
	) {
		return lower;
	}
	if (property === "animation" && isAnimationKeyword(path)) return lower;
	if (property === "font" && isFontKeyword(path, lower)) return lower;
	return raw;
};

/**
 * Compose a delimited body with the same indentation in every CSS grammar.
 * @param {string} opener the name and opening delimiter
 * @param {import("../util/printDoc").Doc} contents the body's layout
 * @param {boolean=} forced whether authored blank lines require a broken body
 * @param {string=} closer the closing delimiter
 * @returns {import("../util/printDoc").Doc} the delimited layout
 */
const delimitedDocument = (opener, contents, forced = false, closer = ")") => {
	const { group, hardline, indent, softline } = getDocumentTools();
	const boundary = forced ? hardline : softline;
	return group([opener, indent([boundary, contents]), boundary, closer]);
};

/**
 * Lay out direct function arguments without inspecting nested token payloads.
 * @param {CssPath} path the function accessor
 * @param {PrintContext} writer its printed children
 * @param {string[]} parts the serialized children
 * @param {string} opener the name and opening parenthesis
 * @param {boolean} selector whether the arguments contain selectors
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} the argument layout
 */
const functionArgumentsLayout = (path, writer, parts, opener, selector) => {
	if (
		parts.length !== path.childCount() ||
		hasBackslashDelimiter(path, writer)
	) {
		return;
	}
	if (!selector) {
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
			return {
				text: `${opener}${operators.text})`,
				document: delimitedDocument(opener, operators.document)
			};
		}
	}
	if (!selector) {
		let blankLines = false;
		for (let i = 0; i < path.childCount(); i++) {
			const child = path.child(i);
			if (path.type(child) !== NODE_TYPE_WHITESPACE) continue;
			const span = originalComponentRange(path, child);
			if (hasEmptyLine(S._originalInput, span[0], span[1])) {
				blankLines = true;
				break;
			}
		}
		const values = blankLines
			? undefined
			: declarationValueLayout(path, writer, parts, "");
		if (values !== undefined && "groups" in values) {
			const { line, join: joinDocuments } = getDocumentTools();
			return {
				text: `${opener}${values.groups.map((item) => item.join(" ")).join(", ")})`,
				document: delimitedDocument(
					opener,
					joinDocuments([",", line], valueItemDocuments(values, "function"))
				)
			};
		}
	}
	const { group, hardline, line } = getDocumentTools();
	/** @type {string[]} */
	const texts = [];
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	let from = 0;
	let forced = false;
	let previous = -1;
	for (let i = 0; i <= parts.length; i++) {
		if (i !== parts.length && path.type(path.child(i)) !== NodeType.Comma) {
			continue;
		}
		const joined = selector
			? join(
					parts.slice(from, i === parts.length ? i : i + 1),
					true,
					TRIM_COMBINATORS,
					true
				)
			: joinValueParts(path, parts, from, i === parts.length ? i : i + 1);
		const argument = i === parts.length ? joined : joined.slice(0, -1);
		let text = trimCssWhiteSpace(argument);
		let last = i - 1;
		while (
			last >= from &&
			path.type(path.child(last)) === NODE_TYPE_WHITESPACE
		) {
			last--;
		}
		if (last >= from) {
			const tail = writer.get(path.child(last));
			let end = tail.length;
			while (end > 0 && isAsciiWhitespace(tail.charCodeAt(end - 1))) end--;
			if (end < tail.length && argument.endsWith(tail)) text += tail.slice(end);
		}
		if (text === "") {
			if (selector || (from === 0 && i === parts.length)) return;
			if (i === parts.length) {
				texts[texts.length - 1] += ",";
				documents.push(",");
				break;
			}
		}
		let first = from;
		while (first < i && path.type(path.child(first)) === NODE_TYPE_WHITESPACE) {
			first++;
		}
		const blank = hasEmptyLine(
			S._originalInput,
			previous,
			first === i ? previous : formerOffset(path.start(path.child(first)))
		);
		if (documents.length !== 0) {
			documents.push(",", blank ? [hardline, hardline] : line);
		}
		forced = forced || blank;
		texts.push(text);
		documents.push(
			group(
				selector
					? selectorDocument(path, writer, parts, from, i, 0)
					: childDocuments(path, writer, text, from, i)
			)
		);
		previous = i === parts.length ? -1 : formerOffset(path.end(path.child(i)));
		from = i + 1;
	}
	return {
		text: `${opener}${texts.join(", ")})`,
		document: delimitedDocument(
			opener,
			documents,
			forced ||
				(selector &&
					S._inSupportsSelector &&
					asciiCaseInsensitiveMatch(rawName(path.node), "selector") &&
					texts.length > 1)
		)
	};
};

/**
 * Test whether a slash directly follows a potential font-size component.
 * @param {CssPath} path the parsed value's parent
 * @param {number} slash direct slash child index
 * @returns {boolean} whether its authored left boundary is compact
 */
const compactFontSlash = (path, slash) => {
	if (slash === 0) return false;
	const before = path.child(slash - 1);
	const type = path.type(before);
	return (
		(type === NODE_TYPE_NUMBER ||
			type === NODE_TYPE_DIMENSION ||
			type === NODE_TYPE_PERCENTAGE ||
			type === NODE_TYPE_FUNCTION) &&
		path.end(before) === path.start(path.child(slash))
	);
};

/**
 * Normalize authored font slash boundaries.
 * @param {CssPath} path the parsed value's parent
 * @param {string[]} parts aligned component spellings
 * @param {string} property the parsed property name
 * @returns {string[]} its aligned component spellings
 */
const valueParts = (path, parts, property) => {
	if (
		(property !== "font" && !property.startsWith("--")) ||
		parts.length !== path.childCount()
	) {
		return parts;
	}
	const normalized = [...parts];
	for (let i = 0; i < parts.length; i++) {
		if (parts[i] !== "/" || path.type(path.child(i)) !== NodeType.Delim) {
			continue;
		}
		let before = i - 1;
		while (
			before >= 0 &&
			path.type(path.child(before)) === NODE_TYPE_WHITESPACE
		) {
			before--;
		}
		if (before < 0) continue;
		const type = path.type(path.child(before));
		if (
			type !== NODE_TYPE_NUMBER &&
			type !== NODE_TYPE_DIMENSION &&
			type !== NODE_TYPE_PERCENTAGE &&
			type !== NODE_TYPE_FUNCTION
		) {
			continue;
		}
		for (let at = before + 1; at < i; at++) {
			normalized[at] = at === before + 1 ? SEP : "";
		}
		const compact = compactFontSlash(path, i);
		let after = i + 1;
		while (
			after < parts.length &&
			path.type(path.child(after)) === NODE_TYPE_WHITESPACE
		) {
			normalized[after] = compact ? "" : SEP;
			after++;
		}
		if (
			!compact &&
			type === NODE_TYPE_FUNCTION &&
			after === i + 1 &&
			after < parts.length
		) {
			normalized[i] = "/ ";
		}
	}
	return normalized;
};

/**
 * Join parsed value children with the same boundaries their documents use.
 * @param {CssPath} path the value's parent
 * @param {string[]} parts aligned child spellings
 * @param {number=} from first child index
 * @param {number=} to child index past the range
 * @returns {string} the flat value
 */
const joinValueParts = (path, parts, from = 0, to = parts.length) => {
	const operators = operatorComponentLayout(
		path,
		S._stream.writer,
		parts,
		from,
		to,
		valueComponentSpace,
		inFontFamily() ||
			(path.type() === NODE_TYPE_DECLARATION &&
				FAMILY_LIST_PROPERTIES.has(asciiLowercaseName(path.name())))
	);
	if (operators !== undefined) return operators.text;
	/** @type {string[]} */
	const spaced = [];
	for (let i = from; i < to; i++) {
		if (
			i > from &&
			parts[i - 1] !== "" &&
			parts[i] !== "" &&
			(valueComponentSpace(
				path.type(path.child(i - 1)),
				path.type(path.child(i))
			) ||
				path.type(path.child(i - 1)) === NodeType.Comma ||
				(i === from + 1 &&
					path.type() === NODE_TYPE_FUNCTION &&
					path.type(path.child(i - 1)) === NodeType.Delim &&
					parts[i - 1] === "*"))
		) {
			spaced.push(SEP);
		}
		spaced.push(parts[i]);
	}
	return join(spaced, true, TRIM_NOTHING);
};

/** Identity of a validated math layout, reused instead of rechecking its descendants. */
const MATH_LAYOUT_GROUP = Symbol("css math layout");

/**
 * Lay out recognized math operators without repairing invalid expressions.
 * @param {CssPath} path the function or parenthesized expression
 * @param {PrintContext} writer its printed children
 * @param {string} opener its name and opening parenthesis
 * @param {string} inner its existing printed contents
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} the expression layout, or no answer for opaque syntax
 */
const mathValueDocument = (path, writer, opener, inner) => {
	if (
		S._inCustomProperty ||
		S._inIcssRule ||
		S._inAtRulePrelude ||
		(S._valueDeclaration !== null &&
			asciiCaseInsensitiveMatch(path.name(S._valueDeclaration), "font")) ||
		inner.includes("/*") ||
		!path.within(NODE_TYPE_DECLARATION) ||
		(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
	) {
		return;
	}
	/** @type {import("../util/printDoc").Doc[]} */
	const chunks = [];
	/** @type {string[]} */
	const words = [];
	/** @type {import("../util/printDoc").Doc} */
	let operand = "";
	let expectOperand = true;
	let valid =
		S._within[NODE_TYPE_FUNCTION] +
			(path.type() === NODE_TYPE_FUNCTION ? 1 : 0) ===
		S._mathFunctionDepth;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		const text = writer.get(child);
		if (type === NODE_TYPE_WHITESPACE || text === "") continue;
		if (expectOperand) {
			if (
				type !== NODE_TYPE_NUMBER &&
				type !== NODE_TYPE_DIMENSION &&
				type !== NodeType.Percentage &&
				type !== NODE_TYPE_IDENT &&
				type !== NODE_TYPE_FUNCTION &&
				(type !== NODE_TYPE_SIMPLE_BLOCK || blockTokenOf(child) !== "(")
			) {
				return;
			}
			operand = writer.getDocument(child);
			if (
				type === NODE_TYPE_IDENT &&
				!CALC_CONSTANTS.has(asciiLowercaseName(unescapeIdentifier(text)))
			) {
				valid = false;
			}
			if (type === NODE_TYPE_FUNCTION) {
				const name = asciiLowercaseName(unescapeIdentifier(rawName(child)));
				if (!MATH_FUNCTIONS.has(name) && !SUBSTITUTION_FUNCTIONS.has(name)) {
					valid = false;
				}
			}
			if (
				(type === NODE_TYPE_SIMPLE_BLOCK ||
					(type === NODE_TYPE_FUNCTION &&
						asciiCaseInsensitiveMatch(
							unescapeIdentifier(rawName(child)),
							"calc"
						))) &&
				(typeof operand === "string" ||
					!("type" in operand) ||
					operand.type !== "group" ||
					operand.id !== MATH_LAYOUT_GROUP)
			) {
				valid = false;
			}
		} else {
			if (type !== NodeType.Delim || !/^[+*/-]$/.test(text)) return;
			if (
				(text === "+" || text === "-") &&
				(i === 0 ||
					i + 1 === path.childCount() ||
					path.type(path.child(i - 1)) !== NODE_TYPE_WHITESPACE ||
					path.type(path.child(i + 1)) !== NODE_TYPE_WHITESPACE)
			) {
				return;
			}
			chunks.push([operand, ` ${text}`]);
		}
		words.push(text);
		expectOperand = !expectOperand;
	}
	const normalized = words.join(" ");
	if (expectOperand || (!valid && normalized !== inner)) return;
	chunks.push(operand);
	const { fill, group, indent, join: joinDocuments, line } = getDocumentTools();
	const document = delimitedDocument(
		opener,
		group(indent(fill(joinDocuments(line, chunks))))
	);
	return {
		text: `${opener}${normalized})`,
		document: valid ? group(document, { id: MATH_LAYOUT_GROUP }) : document
	};
};

/**
 * Format a typed attribute lookup while retaining its fallback token stream.
 * @param {CssPath} path the attribute function
 * @param {PrintContext} writer its printed children
 * @param {string} opener its name and opening parenthesis
 * @param {import("./syntax-layout").ComponentComment[]=} comments retained comments
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} the layout, or no answer for opaque syntax
 */
const attributeFunctionLayout = (path, writer, opener, comments) => {
	if (
		path.parent !== S._valueDeclaration ||
		S._inCustomProperty ||
		S._inIcssRule ||
		S._valueDeclaration === null ||
		isIEFilterValue(S._valueDeclaration) ||
		(comments !== undefined && comments.length !== 0)
	) {
		return;
	}
	const values = path
		.children(S._valueDeclaration)
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
	if (values.length !== 1 || values[0] !== path.node) return;
	const children = path.children();
	const comma = children.findIndex(
		(child) => path.type(child) === NodeType.Comma
	);
	if (comma === -1) return;
	const head = children
		.slice(0, comma)
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
	if (
		head.length === 0 ||
		head.length > 2 ||
		path.type(head[0]) !== NODE_TYPE_IDENT
	) {
		return;
	}
	if (head.length === 2) {
		const unit = writer.get(head[1]);
		if (
			!(
				path.type(head[1]) === NODE_TYPE_IDENT &&
				(KNOWN_UNITS.has(asciiLowercaseName(unit)) ||
					asciiCaseInsensitiveMatch(unit, "raw-string"))
			) &&
			!(path.type(head[1]) === NodeType.Delim && unit === "%")
		) {
			return;
		}
		if (path.start(head[1]) === path.end(head[0])) return;
	}
	const fallback = children
		.slice(comma + 1)
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
	if (fallback.length === 0) return;
	const parts = children.map((child) => writer.get(child));
	if (fallback.length === 1) {
		const type = path.type(fallback[0]);
		if (
			type === NODE_TYPE_NUMBER ||
			type === NODE_TYPE_DIMENSION ||
			type === NODE_TYPE_PERCENTAGE
		) {
			const index = children.indexOf(fallback[0]);
			parts[index] = beautifyNumericToken(parts[index], path, true);
		}
	}
	const header = join(parts.slice(0, comma), true, TRIM_NOTHING);
	const tail = join(parts.slice(comma + 1), true, TRIM_NOTHING);
	const { line } = getDocumentTools();
	return {
		text: `${opener}${header}, ${tail})`,
		document: delimitedDocument(opener, [
			childDocuments(path, writer, header, 0, comma, undefined, parts),
			",",
			line,
			childDocuments(
				path,
				writer,
				tail,
				comma + 1,
				parts.length,
				undefined,
				parts
			)
		])
	};
};

/**
 * Add leading zeros to aligned numeric arguments of a plain prelude function.
 * @param {CssPath} path the function accessor
 * @param {PrintContext} writer its printed children
 * @param {string} name the decoded lowercase function name
 * @returns {string[] | undefined} aligned spellings, or no numeric change
 */
const preludeFunctionNumericParts = (path, writer, name) => {
	if (
		!S._inAtRulePrelude ||
		S._inSupportsPrelude ||
		S._beautifyMediaPrelude ||
		S._beautifySelectorPrelude ||
		S._inCustomProperty ||
		S._inIcssRule ||
		path.parent === null ||
		path.type(path.parent) !== NODE_TYPE_AT_RULE ||
		name.includes("--") ||
		name === "url" ||
		SUBSTITUTION_FUNCTIONS.has(name) ||
		MATH_FUNCTIONS.has(name)
	) {
		return;
	}
	const prelude = path
		.children(path.parent)
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
	if (prelude.length !== 1 || prelude[0] !== path.node) return;
	const children = path.children();
	const parts = children.map((child) => writer.get(child));
	let changed = false;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		const type = path.type(child);
		if (type === NODE_TYPE_WHITESPACE || type === NodeType.Comma) continue;
		const raw = printedSource(child);
		if (type === NODE_TYPE_IDENT) {
			if (unescapeIdentifier(raw).startsWith("--")) return;
		} else if (
			type === NODE_TYPE_NUMBER ||
			type === NODE_TYPE_DIMENSION ||
			type === NODE_TYPE_PERCENTAGE
		) {
			const text = raw.replace(/^([+-]?)\.(?=\d)/, "$10.");
			parts[i] = text;
			changed = changed || text !== raw;
			continue;
		} else if (type !== NODE_TYPE_STRING && type !== NODE_TYPE_HASH) {
			return;
		}
		// Other child transforms must not enter this numeric-only overlay.
		if (
			parts[i] !== raw &&
			!(
				type === NODE_TYPE_STRING &&
				path.end(child) === S._sourceEnd &&
				!isClosedString(raw) &&
				parts[i] === terminate(raw, raw[0], "")
			)
		) {
			return;
		}
	}
	return changed ? parts : undefined;
};

/**
 * The `printer` case for a function.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printFunctionNode = (path, writer, minify) => {
	const written = rawName(path.node);
	// An escape spells the same name (§4.3.7): `c\61 lc(` is `calc()`, so
	// every table below reads what it spells.
	const name = written.includes("\\") ? unescapeIdentifier(written) : written;
	const lowerName = asciiLowercaseName(name);
	const numericParts = minify
		? undefined
		: preludeFunctionNumericParts(path, writer, lowerName);
	const supportsOperator =
		!minify &&
		S._inSupportsPrelude &&
		!S._inSupportsSelector &&
		/^(?:not|and|or)$/.test(lowerName);
	if (supportsOperator) {
		const condition = beautifySupportsCondition(path, writer);
		if (condition !== undefined) {
			const prefix = `${beautifyName(written)} `;
			const text = prefix + condition.text;
			writer.printedDocument(path.node, text, [prefix, condition.document]);
			return text;
		}
	}
	if (
		!minify &&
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
			const prefix = beautifyName(written);
			const text = prefix + condition.text;
			writer.printedDocument(path.node, text, [prefix, condition.document]);
			return text;
		}
	}
	if (
		!minify &&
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
			return beautifyName(written) + whole.slice(written.length);
		}
	}
	if (
		!minify &&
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
			return `${beautifyName(written)}(${trimCssWhiteSpace(join(fragments, true, TRIM_NOTHING))})`;
		}
	}

	if (
		!minify &&
		S._inAtRulePrelude &&
		!S._inSupportsPrelude &&
		!S._inMediaConditionPrelude &&
		!S._beautifySelectorPrelude &&
		!S._inSupportsSelector &&
		!S._inCustomProperty &&
		!S._inIcssRule &&
		lowerName !== "url" &&
		(path.end() === S._sourceEnd ||
			(printedSource(path.node).endsWith(")") &&
				closeAtEof(printedSource(path.node)) === printedSource(path.node)))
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
			const opener = `${beautifyName(written)}(`;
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
		!minify &&
		S._transforms.foldCase &&
		!S._inCustomProperty &&
		!S._inSubstitutedValue &&
		(S._valueDeclaration === null || !isIEFilterValue(S._valueDeclaration));
	const valueFunction =
		path.within(NODE_TYPE_DECLARATION) ||
		(!minify &&
			(S._inSubstitutedValue || SUBSTITUTION_FUNCTIONS.has(lowerName)));
	// A style query compares token streams as written (CSS Conditional 5 §5), and a
	// beautified at-rule prelude keeps each function as written, as its blocks.
	if (
		minify
			? !path.within(NODE_TYPE_DECLARATION) &&
				S._inMediaConditionPrelude &&
				asciiCaseInsensitiveMatch(name, "style")
			: S._inAtRulePrelude &&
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
			if (minify || S._inCustomProperty || S._inSubstitutedValue) return whole;
			const cased =
				S._transforms.foldCase &&
				CASE_INSENSITIVE_FUNCTIONS.has(asciiLowercaseName(name))
					? caseOnlyContents(path, writer, whole, true)
					: whole;
			return (
				beautifyName(written) +
				(supportsOperator ? " " : "") +
				cased.slice(written.length)
			);
		}
	}
	let inner;
	/** @type {string[]} */
	let parts;
	/** @type {import("./syntax-layout").ComponentComment[] | undefined} */
	const comments = minify ? undefined : [];
	if (path.childCount() === 1 && minify) {
		// Half of all functions take one argument, which `join` would hand
		// straight back - and a trim only ever parts two of them, so no
		// universal a compound implies can stand beside anything here either.
		const only = writer.get(path.child(0));
		parts = [only];
		inner = only === SEP ? "" : only;
		if (
			beautifyCase &&
			CASE_INSENSITIVE_FUNCTIONS.has(asciiLowercaseName(name)) &&
			path.type(path.child(0)) === NodeType.Ident &&
			!inner.startsWith("--")
		) {
			inner = asciiLowercaseName(inner);
		}
	} else {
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
						  (!minify && S._inSupportsSelector && lower === "selector")
						? TRIM_COMBINATORS
						: (S._inSupportsPrelude && lower === "supports") ||
							  (S._inMediaConditionPrelude && lower === "scroll-state")
							? TRIM_CONDITIONS
							: TRIM_NOTHING;
		parts = minify
			? []
			: numericParts || path.children().map((child) => writer.get(child));
		if (minify) appendChildTexts(path.node, writer, parts);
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
		if (!minify && trim === TRIM_COMBINATORS) foldPseudoNames(parts, false);
		if (!minify) {
			const tokens = parts;
			parts = [];
			appendChildTexts(path.node, writer, parts, tokens, comments);
		}

		if (minify && trim === TRIM_CONDITIONS) keepKeywordComments(parts);
		// A selector function's argument is a selector like the prelude's, so
		// the universal a compound implies says nothing there either - except
		// under test in a `@supports` condition, where only whitespace goes.
		if (minify && trim === TRIM_COMBINATORS && !S._inSupportsPrelude) {
			if (foldPseudoNames(parts) && S._transforms.shortenSelectors) {
				getCompressionPlugin().unwrapLoneIs(parts);
			}
			dropImpliedUniversalSelector(parts);
		}
		// Beautified, a selector's function keeps its tokens as its blocks do.
		inner = join(
			parts,
			!minify,
			minify || (trim === TRIM_COMBINATORS && !NTH_PSEUDO_FUNCTIONS.has(lower))
				? trim
				: TRIM_NOTHING,
			!minify && !path.within(NODE_TYPE_DECLARATION)
		);
		// A leading `+` in An+B is a sign, not a combinator: `+ n` is no
		// argument an engine reads, and `+n` would be one.
		if (minify && NTH_PSEUDO_FUNCTIONS.has(lower)) {
			const at = parts.findIndex((part) => part.length !== 0 && part !== SEP);
			if (parts[at] === "+" && parts[at + 1] === SEP) {
				inner = `+ ${inner.slice(1)}`;
			}
		}
		// Chrome throws out `attr( name unit )` where `attr( name unit)`
		// parses, so the space before the `)` decides whether the declaration
		// runs - `join` drops a trailing one like any other.
		if (
			minify &&
			parts[parts.length - 1] === SEP &&
			asciiCaseInsensitiveMatch(name, "attr")
		) {
			inner += " ";
		}
	}
	if (!minify) {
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
			if (minifyNth(prefix) !== null) {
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
		let out =
			S._inCustomProperty ||
			S._inSubstitutedValue ||
			(!path.within(NODE_TYPE_DECLARATION) &&
				asciiCaseInsensitiveMatch(name, "import")) ||
			(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
				? written
				: beautifyName(written);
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
				!isCompositionValue(
					asciiLowercaseName(path.name(S._valueDeclaration))
				));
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
	}
	return getCompressionPlugin().functionNode(
		path,
		writer,
		written,
		name,
		inner
	);
};

/**
 * Space argument commas in a single function-shaped malformed URL payload.
 * @param {string} raw the unchanged BadUrl token
 * @returns {string} the token with only missing comma spaces inserted
 */
const spaceFunctionUrl = (raw) => {
	// Escaped addresses stay atomic, including escaped parentheses.
	if (raw.includes("\\")) return raw;
	const open = raw.indexOf("(");
	if (open === -1) return raw;
	const contents = raw.slice(open + 1);
	const stream = new Tokenizer(contents);
	/** @type {number[]} */
	const commas = [];
	let depth = 0;
	let started = false;
	let closed = false;
	for (
		let token = stream.consume();
		token.type !== TokenType.EOF;
		token = stream.consume()
	) {
		if (token.type === TokenType.Whitespace) continue;
		if (closed) return raw;
		if (!started) {
			if (token.type !== TokenType.Function) return raw;
			started = true;
		}
		if (
			token.type === TokenType.BadString ||
			token.type === TokenType.BadUrl ||
			token.type === TokenType.Comment ||
			token.type === TokenType.Colon ||
			token.type === TokenType.LeftParenthesis ||
			token.type === TokenType.LeftSquareBracket ||
			token.type === TokenType.LeftCurlyBracket ||
			token.type === TokenType.RightSquareBracket ||
			token.type === TokenType.RightCurlyBracket
		) {
			return raw;
		}
		if (token.type === TokenType.Function) {
			const name = contents.slice(token.start, token.end - 1);
			if (asciiCaseInsensitiveMatch(name, "url")) return raw;
			depth++;
		} else if (token.type === TokenType.RightParenthesis) {
			if (--depth < 0) return raw;
			closed = depth === 0;
		} else if (token.type === TokenType.String) {
			if (contents[token.end - 1] !== contents[token.start]) return raw;
		} else if (token.type === TokenType.Comma && depth !== 0) {
			const next = contents[token.end];
			if (
				next !== undefined &&
				next !== ")" &&
				next !== "," &&
				!/^[ \t\r\n\f]$/.test(next)
			) {
				commas.push(open + 1 + token.end);
			}
		}
	}
	if (!started || !closed || depth !== 0 || commas.length === 0) return raw;
	let text = "";
	let from = 0;
	for (const at of commas) {
		text += `${raw.slice(from, at)} `;
		from = at;
	}
	return text + raw.slice(from);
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
	const raw = unterminated ? terminate(source, ")", "\uFFFD") : source;
	// The tokenizer already trimmed the url-token's content, so the padding in
	// `url(  a.png  )` carries nothing.
	if (!minify) {
		const open = raw.indexOf("(");
		const head =
			S._inSubstitutedValue || S._inCustomProperty
				? raw.slice(0, open)
				: beautifyName(raw.slice(0, open));
		if (/\\[()]/.test(raw)) return head + raw.slice(open);
		return `${head}(${urlValue(path, unterminated)})`;
	}
	return getCompressionPlugin().urlNode(path, raw, unterminated);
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
	return getCompressionPlugin().stringNode(path, raw);
};

/**
 * The `printer` case for an ident.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {boolean} minify whether minifying
 * @returns {string} the node's serialized text
 */
const printIdentNode = (path, minify) => {
	const raw = printedSource(path.node);
	if (!minify) return beautifyIdent(path, raw);
	return getCompressionPlugin().identNode(path, raw);
};

/**
 * Lay out a parsed name-colon-value test with owned comments and atomic tokens.
 * @param {CssPath} path the condition accessor
 * @param {PrintContext} writer its printed children
 * @param {string[]} parts normalized, aligned child spellings
 * @param {string} property the feature or property name
 * @param {string=} opener its opening text
 * @returns {{ text: string, document: import("../util/printDoc").Doc }} its layout
 */
const featureValueLayout = (path, writer, parts, property, opener = "(") => {
	parts = valueParts(path, parts, property);
	if (
		S._beautifyMediaPrelude &&
		S._beautifyHeaderName === "media" &&
		printedSource(path.node).includes("/*")
	) {
		/** @type {string[]} */
		const fragments = [];
		/** @type {import("./syntax-layout").ComponentComment[]} */
		const owned = [];
		const authored = parts.map((part, i) =>
			path.type(path.child(i)) === NODE_TYPE_WHITESPACE
				? printedSource(path.child(i))
				: part
		);
		appendChildTexts(path.node, writer, fragments, authored, owned);
		if (owned.some((comment) => comment.text !== "")) {
			let body = "";
			for (let i = 0; i < fragments.length; i++) {
				if (path.type(path.child(i)) === NodeType.Colon) {
					body = `${(body + fragments[i].slice(0, -1)).replace(
						/[ \t\r\n\f]+$/,
						""
					)}:`;
				} else {
					body += fragments[i];
				}
			}
			const text = `${opener + trimCssWhiteSpace(body)})`;
			return { text, document: text };
		}
	}
	/** @type {string[]} */
	const fragments = [];
	/** @type {import("./syntax-layout").ComponentComment[]} */
	const comments = [];
	appendChildTexts(path.node, writer, fragments, parts, comments);
	const items = commentedValueLayout(
		path,
		writer,
		parts,
		comments,
		property,
		true
	);
	if (items !== undefined) {
		const { line, join: joinDocuments } = getDocumentTools();
		return {
			text: `${opener}${items.groups.map((group) => group.join(" ")).join(", ")})`,
			document: delimitedDocument(
				opener,
				joinDocuments([",", line], valueItemDocuments(items, "condition"))
			)
		};
	}
	const colon = path
		.children()
		.findIndex((child) => path.type(child) === NodeType.Colon);
	const head = trimCssWhiteSpace(
		join(fragments.slice(0, colon), true, TRIM_NOTHING)
	);
	const value = joinValueParts(path, fragments, colon + 1);
	const text = `${opener}${head}: ${value})`;
	return { text, document: delimitedDocument(opener, `${head}: ${value}`) };
};

/**
 * Format a documented media feature, leaving unfamiliar token streams opaque.
 * @param {CssPath} path the parenthesized feature
 * @param {PrintContext} writer its printed children
 * @returns {string | { text: string, document: import("../util/printDoc").Doc } | undefined} its layout, or no answer for opaque syntax
 */
const beautifyMediaFeature = (path, writer) => {
	/** @type {number[]} */
	const tokens = [];
	/** @type {string[]} */
	const parts = [];
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		if (type === NodeType.Comment) return;
		parts.push(writer.get(child));
		if (type !== NODE_TYPE_WHITESPACE) tokens.push(i);
	}
	if (
		tokens.length === 0 ||
		path.type(path.child(tokens[0])) !== NODE_TYPE_IDENT
	) {
		return;
	}
	const lower = asciiLowercaseName(parts[tokens[0]]);
	if (lower.startsWith("--") && tokens.length === 1) {
		/** @type {string[]} */
		const fragments = [];
		appendChildTexts(path.node, writer, fragments, parts);
		return `(${trimCssWhiteSpace(join(fragments, true, TRIM_NOTHING))})`;
	}
	if (!MEDIA_FEATURES.has(lower)) return;
	if (S._transforms.foldCase) lowercaseConditionParts(parts, true);
	if (tokens.length === 1) {
		/** @type {string[]} */
		const fragments = [];
		appendChildTexts(path.node, writer, fragments, parts);
		const text = `(${trimCssWhiteSpace(join(fragments, true, TRIM_NOTHING))})`;
		if (printedSource(path.node).includes("/*")) return text;
		const { group } = getDocumentTools();
		return { text, document: group(text, { id: CONDITION_LAYOUT_GROUP }) };
	}
	if (tokens.length === 3 || tokens.length === 4) {
		const operator = tokens.slice(1, -1);
		const last = path.type(path.child(tokens[tokens.length - 1]));
		const validOperator =
			operator.length === 1
				? /^[<>=]$/.test(parts[operator[0]])
				: /^[<>]$/.test(parts[operator[0]]) &&
					parts[operator[1]] === "=" &&
					operator[1] === operator[0] + 1 &&
					path.end(path.child(operator[0])) ===
						path.start(path.child(operator[1]));
		if (
			validOperator &&
			(last === NODE_TYPE_NUMBER ||
				last === NODE_TYPE_DIMENSION ||
				last === NODE_TYPE_PERCENTAGE)
		) {
			/** @type {string[]} */
			const fragments = [];
			appendChildTexts(path.node, writer, fragments, parts);
			return `(${trimCssWhiteSpace(join(fragments, true, TRIM_NOTHING))})`;
		}
	}

	if (
		tokens.length < 3 ||
		path.type(path.child(tokens[1])) !== NodeType.Colon
	) {
		return;
	}
	const valueNode = path.child(tokens[2]);
	const type = path.type(valueNode);
	const single =
		tokens.length === 3 &&
		(type === NODE_TYPE_IDENT ||
			type === NODE_TYPE_NUMBER ||
			type === NODE_TYPE_DIMENSION ||
			(type === NODE_TYPE_FUNCTION &&
				MATH_FUNCTIONS.has(asciiLowercaseName(rawName(valueNode)))));
	const ratio =
		tokens.length === 5 &&
		type === NODE_TYPE_NUMBER &&
		parts[tokens[3]] === "/" &&
		path.type(path.child(tokens[4])) === NODE_TYPE_NUMBER;
	if (!single && !ratio) return;
	return featureValueLayout(path, writer, parts, lower);
};

/**
 * Lay out a declaration test or a chain of parenthesized supports conditions.
 * @param {CssPath} path the parenthesized condition
 * @param {PrintContext} writer its printed children
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} its layout, or no answer for opaque syntax
 */
const beautifySupportsCondition = (path, writer) => {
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
			const source = closeAtEof(authored);
			const last = path.child(tokens[tokens.length - 1]);
			if (
				path.end() === S._sourceEnd &&
				source !== authored &&
				commentGaps(
					S._originalInput,
					originalComponentRange(path, last)[1],
					S._originalInput.length,
					undefined
				).some((comment) => !S._originalInput.includes("*/", comment.start + 2))
			) {
				return;
			}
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
			while (
				end > valueEnd &&
				isAsciiWhitespace(S._input.charCodeAt(end - 1))
			) {
				end--;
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
				writer.takeInserts(path.start(), path.end());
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
			writer.takeInserts(path.start(), path.end());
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

/** Identity of a whitespace-only conditional layout, shared with its parent. */
const CONDITION_LAYOUT_GROUP = Symbol("css condition layout");

/**
 * Wrap unknown conditions only at their existing whitespace boundaries.
 * @param {CssPath} path the parenthesized condition
 * @param {PrintContext} writer its printed children
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} its layout, or no answer for protected syntax
 */
const conditionComponentLayout = (path, writer) => {
	const raw = printedSource(path.node);
	const from = path.start();
	const end = path.end() - 1;
	let at = from + 1;
	/** @type {Node | undefined} */
	let property;
	let colon = false;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		if (
			path.end(child) > end ||
			!/^[ \t\r\n\f]*$/.test(raw.slice(at - from, path.start(child) - from))
		) {
			return;
		}
		if (
			type === NODE_TYPE_BAD_STRING ||
			type === NODE_TYPE_BAD_URL ||
			type === NODE_TYPE_RAW ||
			type === NODE_TYPE_STRING ||
			type === NODE_TYPE_FUNCTION
		) {
			return;
		}
		if (
			type === NODE_TYPE_IDENT &&
			unescapeIdentifier(printedSource(child)).startsWith("--")
		) {
			return;
		}
		if (type === NODE_TYPE_SIMPLE_BLOCK) {
			const document = writer.getDocument(child);
			if (
				typeof document === "string" ||
				"length" in document ||
				document.type !== "group" ||
				document.id !== CONDITION_LAYOUT_GROUP
			) {
				return;
			}
		}
		if (property === undefined && type !== NODE_TYPE_WHITESPACE) {
			property = child;
		}
		if (type === NodeType.Colon) colon = true;
		at = path.end(child);
	}
	if (!/^[ \t\r\n\f]*$/.test(raw.slice(at - from, end - from))) return;
	const source = writtenWhole(path, writer, ")");
	if (source === null) return;
	const name =
		property === undefined
			? ""
			: asciiLowercaseName(unescapeIdentifier(printedSource(property)));
	const whole = S._transforms.foldCase
		? caseOnlyContents(
				path,
				writer,
				source,
				S._inMediaConditionPrelude || CASE_INSENSITIVE_PROPERTIES.has(name),
				colon ? property : undefined
			)
		: source;
	/** @type {string[]} */
	const words = [];
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	let word = "";
	/** @type {import("../util/printDoc").Doc[]} */
	let components = [];
	/** @returns {void} finish a contiguous token run */
	const flush = () => {
		if (word === "") return;
		words.push(word);
		documents.push(components);
		word = "";
		components = [];
	};
	at = from + 1;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		if (path.start(child) > at || path.type(child) === NODE_TYPE_WHITESPACE) {
			flush();
		}
		at = path.end(child);
		if (path.type(child) === NODE_TYPE_WHITESPACE) continue;
		let text = whole.slice(path.start(child) - from, path.end(child) - from);
		let document = writer.getDocument(child);
		if (
			typeof document !== "string" &&
			!("length" in document) &&
			document.type === "group" &&
			document.id === CONDITION_LAYOUT_GROUP
		) {
			text = writer.get(child);
			const childCount = path.childCount(child);
			const before =
				childCount !== 0 &&
				path.type(path.child(0, child)) === NODE_TYPE_WHITESPACE
					? " "
					: "";
			const after =
				childCount !== 0 &&
				path.type(path.child(childCount - 1, child)) === NODE_TYPE_WHITESPACE
					? " "
					: "";
			text = `(${before}${text.slice(1, -1)}${after})`;
			document = text;
		} else {
			document = text;
		}
		word += text;
		components.push(document);
	}
	flush();
	if (words.length === 0) return;
	const { group, indent, fill, line, join: joinDocuments } = getDocumentTools();
	return {
		text: `(${words.join(" ")})`,
		document: group(
			delimitedDocument(
				"(",
				group(indent(fill(joinDocuments(line, documents))))
			),
			{ id: CONDITION_LAYOUT_GROUP }
		)
	};
};

/**
 * Lay out declaration-shaped brace values without reparsing their token payloads.
 * @param {CssPath} path the brace block
 * @param {PrintContext} writer its printed children
 * @returns {{ text: string, document: import("../util/printDoc").Doc } | undefined} its declaration layout
 */
const declarationBlockLayout = (path, writer) => {
	if (
		path.parent !== null &&
		path.type(path.parent) === NODE_TYPE_DECLARATION &&
		path
			.children(path.parent)
			.some(
				(child) =>
					child !== path.node && path.type(child) !== NODE_TYPE_WHITESPACE
			)
	) {
		return;
	}
	const count = path.childCount();
	/** @type {{ name: number, colon: number, end: number }[]} */
	const declarations = [];
	let from = 0;
	for (let i = 0; i <= count; i++) {
		if (i < count && path.type(path.child(i)) !== NodeType.Semicolon) continue;
		/** @type {number[]} */
		const tokens = [];
		for (let at = from; at < i; at++) {
			if (path.type(path.child(at)) !== NODE_TYPE_WHITESPACE) tokens.push(at);
		}
		if (tokens.length !== 0) {
			if (
				tokens.length < 2 ||
				path.type(path.child(tokens[0])) !== NODE_TYPE_IDENT ||
				path.type(path.child(tokens[1])) !== NodeType.Colon
			) {
				return;
			}
			declarations.push({ name: tokens[0], colon: tokens[1], end: i });
		}
		from = i + 1;
	}
	if (declarations.length === 0) return;
	const parts = path.children().map((child) => writer.get(child));
	/** @type {import("./syntax-layout").ComponentComment[]} */
	const comments = [];
	/** @type {string[]} */
	const fragments = [];
	appendChildTexts(path.node, writer, fragments, parts, comments);
	const {
		hardline,
		indent,
		group,
		join: joinDocuments,
		line,
		lineSuffix
	} = getDocumentTools();
	/** @type {{ text: string, document: import("../util/printDoc").Doc }[]} */
	const rows = [];
	let commentIndex = 0;
	/**
	 * Attach a brace-block comment to its owning row.
	 * @param {import("./syntax-layout").ComponentComment} comment an owned block comment
	 * @returns {void}
	 */
	const appendComment = (comment) => {
		if (comment.text === "") return;
		if (rows.length !== 0 && !comment.beforeLine) {
			const previous = rows[rows.length - 1];
			previous.text += ` ${comment.text}`;
			previous.document = [previous.document, lineSuffix(` ${comment.text}`)];
		} else {
			rows.push({ text: comment.text, document: comment.text });
		}
	};
	for (const declaration of declarations) {
		const nameNode = path.child(declaration.name);
		const nameSpan = originalComponentRange(path, nameNode);
		const colonSpan = originalComponentRange(
			path,
			path.child(declaration.colon)
		);
		const end =
			declaration.end === count
				? originalComponentRange(path, path.node)[1]
				: originalComponentRange(path, path.child(declaration.end))[0];
		while (
			commentIndex < comments.length &&
			comments[commentIndex].end <= nameSpan[0]
		) {
			appendComment(comments[commentIndex++]);
		}
		let head = parts[declaration.name];
		let headEnd = nameSpan[1];
		let headIndex = declaration.name + 1;
		/**
		 * Append a name-boundary token without changing comment bodies.
		 * @param {string} text its printed text
		 * @param {number} start its original start
		 * @param {number} end its original end
		 * @returns {void}
		 */
		const appendHead = (text, start, end) => {
			let spaced = false;
			while (headIndex < declaration.colon) {
				const child = path.child(headIndex);
				const span = originalComponentRange(path, child);
				if (span[0] >= start) break;
				headIndex++;
				if (
					path.type(child) === NODE_TYPE_WHITESPACE &&
					span[0] >= headEnd &&
					span[1] <= start &&
					span[1] > span[0]
				) {
					spaced = true;
				}
			}
			head += (spaced ? " " : "") + text;
			headEnd = end;
		};
		while (
			commentIndex < comments.length &&
			comments[commentIndex].end <= colonSpan[0]
		) {
			const comment = comments[commentIndex++];
			appendHead(comment.text, comment.start, comment.end);
		}
		appendHead(":", colonSpan[0], colonSpan[1]);
		head += " ";
		/** @type {import("./syntax-layout").ComponentComment[]} */
		const owned = [];
		while (
			commentIndex < comments.length &&
			comments[commentIndex].end <= end
		) {
			owned.push(comments[commentIndex++]);
		}
		const property = asciiLowercaseName(
			unescapeIdentifier(writer.get(nameNode))
		);
		const values = valueParts(path, parts, property);
		const start = declaration.colon + 1;
		const layout =
			commentedValueLayout(
				path,
				writer,
				values,
				owned,
				property,
				false,
				start,
				declaration.end
			) ||
			declarationValueLayout(
				path,
				writer,
				values,
				property,
				start,
				declaration.end
			);
		let value = joinValueParts(path, values, start, declaration.end);
		/** @type {import("../util/printDoc").Doc} */
		let document = childDocuments(
			path,
			writer,
			value,
			start,
			declaration.end,
			undefined,
			values
		);
		if (layout !== undefined && "groups" in layout) {
			value = layout.groups.map((item) => item.join(" ")).join(", ");
			document = group(joinDocuments([",", line], valueItemDocuments(layout)));
		}
		rows.push({ text: `${head}${value};`, document: [head, document, ";"] });
	}
	while (commentIndex < comments.length) {
		appendComment(comments[commentIndex++]);
	}
	return {
		text: `{\n${rows.map((row) => `  ${row.text}`).join("\n")}\n}`,
		document: [
			"{",
			indent([
				hardline,
				joinDocuments(
					hardline,
					rows.map((row) => row.document)
				)
			]),
			hardline,
			"}"
		]
	};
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
	if (!minify && open === "{" && path.within(NODE_TYPE_DECLARATION)) {
		const layout = declarationBlockLayout(path, writer);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	if (
		!minify &&
		open === "[" &&
		!path.within(NODE_TYPE_DECLARATION) &&
		(!S._inAtRulePrelude || S._inSupportsSelector || S._beautifySelectorPrelude)
	) {
		const attribute = beautifyAttributeSelector(path, writer);
		if (attribute !== undefined) return attribute;
	}
	const supportsCondition =
		!minify &&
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
	if (!minify && S._beautifyMediaPrelude && open === "(") {
		const feature = beautifyMediaFeature(path, writer);
		if (typeof feature === "string") return feature;
		if (feature !== undefined) {
			writer.printedDocument(path.node, feature.text, feature.document);
			return feature.text;
		}
	}
	if (
		!minify &&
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
	if (
		!minify &&
		open === "(" &&
		(supportsCondition || S._beautifyMediaPrelude)
	) {
		const raw = printedSource(path.node);
		if (raw.includes("/*")) {
			const whole = closeAtEof(raw);
			writer.takeInserts(path.start(), path.end());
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
				S._beautifyMediaPrelude || CASE_INSENSITIVE_PROPERTIES.has(property),
				colon === -1 ? undefined : first
			);
		}
	}
	if (
		!minify &&
		S._inAtRulePrelude &&
		!S._inSupportsPrelude &&
		!S._inMediaConditionPrelude &&
		!S._beautifySelectorPrelude &&
		!S._inSupportsSelector &&
		!S._inCustomProperty &&
		!S._inIcssRule &&
		(path.end() === S._sourceEnd ||
			(printedSource(path.node).endsWith(close) &&
				closeAtEof(printedSource(path.node)) === printedSource(path.node)))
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
		!minify &&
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
				S._inMediaConditionPrelude || CASE_INSENSITIVE_PROPERTIES.has(property);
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
		!minify &&
		S._inAtRulePrelude &&
		!S._inSupportsSelector &&
		!S._beautifySelectorPrelude &&
		!foldingQuery
	) {
		const whole = writtenWhole(path, writer, close);
		if (whole !== null) return whole;
	}
	// Outside a declaration value a `[...]` is an attribute selector and a `(...)`
	// a query condition. Inside one they are a grid line-name list and a
	// `calc()` sub-expression, where neither of those rewrites holds.
	const structural = minify && !path.within(NODE_TYPE_DECLARATION);
	/** @type {string[]} */
	let parts;
	if (
		structural &&
		open === "[" &&
		(!S._inAtRulePrelude || S._inSupportsSelector || S._beautifySelectorPrelude)
	) {
		parts = getCompressionPlugin().printAttributeSelector(
			path,
			path.children(),
			writer
		);
	} else {
		// One array, rather than a child list and a mapped copy of it.
		parts = minify ? [] : path.children().map((child) => writer.get(child));
		if (minify) appendChildTexts(path.node, writer, parts);
	}
	if (foldingQuery) {
		const first = parts.findIndex((part) => part !== SEP && part !== "");
		const property =
			first === -1 ? "" : asciiLowercaseName(unescapeIdentifier(parts[first]));
		const colon = parts.indexOf(":");
		if (!property.startsWith("--")) {
			for (let i = 0; i < parts.length; i++) {
				if (
					path.type(path.child(i)) === NodeType.Ident &&
					!parts[i].startsWith("--") &&
					(S._inMediaConditionPrelude ||
						CASE_INSENSITIVE_PROPERTIES.has(property) ||
						(colon !== -1 && i === first))
				) {
					parts[i] = beautifyKeyword(parts[i]);
				}
			}
		}
	}
	if (!minify && inScopePrelude(path)) foldPseudoNames(parts, false);

	if (!minify) {
		const tokens = parts;
		parts = [];
		appendChildTexts(path.node, writer, parts, tokens);
	}

	if (structural && open === "(" && S._inMediaConditionPrelude) {
		if (S._transforms.foldCase) lowercaseConditionParts(parts);
		if ((S._targetAllows & ALLOWS_RANGE_SPELLING) !== 0) {
			getCompressionPlugin().useRangeSpelling(parts);
		}
	}
	if (
		minify &&
		structural &&
		open === "(" &&
		(S._inSupportsPrelude || S._inMediaConditionPrelude)
	) {
		keepKeywordComments(parts);
	}
	let trim = minify && S._mathFunctionDepth !== 0 ? TRIM_MATH : TRIM_NOTHING;
	if (structural && open === "(") {
		// `@scope`'s parentheses hold selector lists, so a `:` there starts a
		// pseudo-class and the whitespace before it is a descendant combinator
		// - `@scope (div :hover)` is not `@scope (div:hover)`.
		trim = inScopePrelude(path) ? TRIM_COMBINATORS : TRIM_CONDITIONS;
		if (trim === TRIM_COMBINATORS) foldPseudoNames(parts);
	}
	if (
		!minify &&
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
		parts,
		!minify,
		trim,
		!minify && !path.within(NODE_TYPE_DECLARATION)
	);
	const text = `${open}${inner}${close}`;
	if (!minify && open === "(" && S._mathFunctionDepth !== 0) {
		const layout = mathValueDocument(path, writer, open, inner);
		if (layout !== undefined) {
			writer.printedDocument(path.node, layout.text, layout.document);
			return layout.text;
		}
	}
	return text;
};

/** @typedef {{ groups: string[][], documents: import("../util/printDoc").Doc[][], forceBreak: boolean, flows?: import("../util/printDoc").Doc[][], prefixFlows?: import("../util/printDoc").Doc[][] } | { rows: string[] }} DeclarationValueLayout */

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
 * Keep grid tracks on their authored rows without splitting atomic children.
 * @param {CssPath} path the declaration's accessor
 * @param {string[]} fragments its printed child tokens
 * @returns {string[] | undefined} rows when component starts cross physical lines
 */
const gridValueRows = (path, fragments) => {
	/** @type {string[]} */
	const rows = [];
	const from = formerOffset(path.start());
	const to = formerOffset(path.end());
	let rowStart = 0;
	let previous = -1;
	for (let i = 0; i < fragments.length; i++) {
		const child = path.child(i);
		const type = path.type(child);
		// Comma lists and multiline child documents keep their existing layout.
		if (type === NodeType.Comma || /[\r\n]/.test(fragments[i])) return;
		if (type === NODE_TYPE_WHITESPACE || fragments[i] === "") continue;
		const start = formerOffset(path.start(child));
		// Inserted or moved components cannot borrow this declaration's source rows.
		if (start < from || start >= to || start < previous) return;
		if (
			previous >= 0 &&
			/[\r\n]/.test(S._originalInput.slice(previous, start))
		) {
			rows.push(joinValueParts(path, fragments, rowStart, i));
			rowStart = i;
		}
		previous = start;
	}
	if (rows.length === 0) return;
	rows.push(joinValueParts(path, fragments, rowStart));
	return rows;
};

/**
 * @param {string} property the declaration name
 * @returns {boolean} whether a CSS Modules composition reads this value
 */
const isCompositionValue = (property) =>
	property === "composes" || property === "compose-with";

/**
 * Keep adjacent tokens together and split comma items only at direct children.
 * @param {CssPath} path the declaration's accessor
 * @param {PrintContext} writer its printed children
 * @param {string[]} fragments its printed child tokens
 * @param {string} property the lowercased property name
 * @param {number=} from first value child
 * @param {number=} to value child past the range
 * @returns {DeclarationValueLayout | undefined} source rows or whitespace-separated comma items
 */
const declarationValueLayout = (
	path,
	writer,
	fragments,
	property,
	from = 0,
	to = fragments.length
) => {
	if (isCompositionValue(property)) return;
	if (property === "grid" || property.startsWith("grid-template")) {
		if (from !== 0 || to !== fragments.length) return;
		const rows = gridValueRows(path, fragments);
		return rows === undefined ? undefined : { rows };
	}
	/** @type {string[][]} */
	const groups = [];
	/** @type {import("../util/printDoc").Doc[][]} */
	const documents = [];
	/** @type {string[]} */
	let runs = [];
	/** @type {import("../util/printDoc").Doc[]} */
	let runDocuments = [];
	let start = from;
	let components = 0;
	let forceBreak = false;
	for (let i = from; i <= to; i++) {
		const end = i === to;
		const type = end ? -1 : path.type(path.child(i));
		// Operators need their own grouping before they can wrap.
		if (
			(type === NodeType.Delim &&
				!(property === "font" && fragments[i] === "/")) ||
			type === NODE_TYPE_BAD_STRING ||
			type === NODE_TYPE_BAD_URL
		) {
			return;
		}
		if (!end && /[\r\n\u2028\u2029]/.test(fragments[i])) {
			return;
		}
		const comma = type === NodeType.Comma;
		if (!end && !comma && type !== NODE_TYPE_WHITESPACE) {
			components++;
		}
		const boundary =
			!end &&
			i > from &&
			valueComponentSpace(
				path.type(path.child(i - 1)),
				path.type(path.child(i))
			);
		if (!end && !comma && fragments[i] !== SEP && !boundary) continue;
		if (i > start) {
			const text = join(fragments.slice(start, i), true, TRIM_NOTHING);
			let position = 0;
			let runStart = 0;
			for (let child = start; child < i; child++) {
				const fragment = fragments[child];
				if (fragment === "") continue;
				const next = text.indexOf(fragment, position);
				const gap = text.slice(position, next);
				if (gap === " " || gap === "  ") {
					// One space terminates a hex escape; the last one may wrap.
					const run = text.slice(runStart, next - 1);
					runs.push(run);
					runDocuments.push(run);
					runStart = next;
				}
				position = next + fragment.length;
			}
			const run = text.slice(runStart);
			runs.push(run);
			runDocuments.push(
				i === start + 1 && fragments[start] === writer.get(path.child(start))
					? writer.getDocument(path.child(start))
					: run
			);
		}
		start = boundary ? i : i + 1;
		if (end || comma) {
			if (runs.length === 0) return;
			groups.push(runs);
			documents.push(runDocuments);
			if (components > 1) forceBreak = true;
			runs = [];
			runDocuments = [];
			components = 0;
		}
	}
	return groups.length !== 0 && (groups.length > 1 || groups[0].length > 1)
		? { groups, documents, forceBreak }
		: undefined;
};

/**
 * Read an original component range even after a visitor changes its spelling.
 * @param {CssPath} path its accessor
 * @param {Node} node the component
 * @returns {[number, number]} the authored endpoints
 */
const originalComponentRange = (path, node) => {
	const span =
		S._originalSpans === null ? undefined : S._originalSpans.get(node);
	return span === undefined
		? [formerOffset(path.start(node)), formerOffset(path.end(node))]
		: [span[0], span[1]];
};

/**
 * Accept whitespace and comments omitted by the active retention policy.
 * @param {PrintContext} writer the comment owner
 * @param {number} from original gap start
 * @param {number} to original gap end
 * @returns {boolean} whether no retained token occupies the gap
 */
const emptyValueGap = (writer, from, to) => {
	if (from > to) return false;
	if (/^[ \t\r\n\f]*$/.test(S._originalInput.slice(from, to))) return true;
	const comments = commentGaps(S._originalInput, from, to, writer);
	return (
		comments.length !== 0 && comments.every((comment) => comment.text === "")
	);
};

/**
 * Pack comment-bearing values using source gaps outside the comment bodies.
 * @param {CssPath} path the value's parent
 * @param {PrintContext} writer its printed children
 * @param {string[]} parts pure component spellings
 * @param {import("./syntax-layout").ComponentComment[]} comments owned comments
 * @param {string} property the declaration property, or empty for a function
 * @param {boolean=} feature whether the parent holds a parsed name-colon-value test
 * @param {number=} from first value child
 * @param {number=} to value child past the range
 * @returns {Exclude<DeclarationValueLayout, { rows: string[] }> | undefined} the comma items, or no answer for opaque seams
 */
const commentedValueLayout = (
	path,
	writer,
	parts,
	comments,
	property,
	feature = false,
	from = 0,
	to = parts.length
) => {
	if (
		(comments.length === 0 && !feature) ||
		((S._inCustomProperty || S._inSubstitutedValue) &&
			path.type() === NODE_TYPE_DECLARATION) ||
		S._inIcssRule ||
		isCompositionValue(property) ||
		property === "grid" ||
		property.startsWith("grid-template")
	) {
		return;
	}
	const functional = path.type() !== NODE_TYPE_DECLARATION || feature;
	/** @type {{ start: number, end: number, text: string, document: import("../util/printDoc").Doc, type: number, comment: boolean, childIndex: number }[]} */
	const events = [];
	let index = 0;
	for (let i = from; i <= to; i++) {
		while (index < comments.length && comments[index].childIndex <= i) {
			const comment = comments[index++];
			events.push({
				...comment,
				document: comment.text,
				type: NodeType.Comment,
				comment: true
			});
		}
		if (
			i === to ||
			parts[i] === "" ||
			path.type(path.child(i)) === NODE_TYPE_WHITESPACE
		) {
			continue;
		}
		const child = path.child(i);
		const type = path.type(child);
		if (
			(type === NodeType.Delim &&
				!((property === "font" || feature) && parts[i] === "/")) ||
			type === NODE_TYPE_BAD_STRING ||
			type === NODE_TYPE_BAD_URL
		) {
			return;
		}
		const span = originalComponentRange(path, child);
		events.push({
			start: span[0],
			end: span[1],
			text: parts[i],
			document:
				parts[i] === writer.get(child) ? writer.getDocument(child) : parts[i],
			type,
			childIndex: i,
			comment: false
		});
	}
	if (index !== comments.length) return;
	const { line } = getDocumentTools();
	/** @type {string[][]} */
	const groups = [];
	/** @type {import("../util/printDoc").Doc[][]} */
	const documents = [];
	/** @type {import("../util/printDoc").Doc[][]} */
	const flows = [];
	/** @type {import("../util/printDoc").Doc[][]} */
	const prefixFlows = [];
	/** @type {string[]} */
	let texts = [];
	/** @type {import("../util/printDoc").Doc[]} */
	let flow = [];
	/** @type {import("../util/printDoc").Doc[]} */
	let prefix = [];
	let components = 0;
	let forceBreak = false;
	for (let i = 0; i <= events.length; i++) {
		const event = events[i];
		if (event === undefined || event.type === NodeType.Comma) {
			if (components === 0 && texts.every((text) => text === "")) return;
			groups.push(texts);
			documents.push(flow.filter((_part, at) => at % 2 === 0));
			prefixFlows.push(prefix);
			flows.push(flow);
			forceBreak = forceBreak || components > 1;
			texts = [];
			flow = [];
			prefix = [];
			components = 0;
			continue;
		}
		const previous = events[i - 1];
		const next = events[i + 1];
		const gap =
			previous === undefined
				? ""
				: S._originalInput.slice(previous.end, event.start);
		const cleanGap =
			previous === undefined ||
			emptyValueGap(writer, previous.end, event.start);
		const cleanAfter =
			next === undefined || emptyValueGap(writer, event.end, next.start);
		if (
			(previous !== undefined && event.start < previous.end) ||
			!cleanGap ||
			!cleanAfter
		) {
			return;
		}
		if (event.comment && components === 0 && flow.length === 0) {
			if (prefix.length !== 0) {
				prefix.push(line);
			}
			prefix.push(event.document);
			texts.push(event.text);
			continue;
		}
		if (flow.length === 0 && prefix.length !== 0) {
			prefix.push(line);
		}
		const boundary =
			(feature && event.type === NodeType.Colon) ||
			(property === "font" &&
				previous !== undefined &&
				!previous.comment &&
				!event.comment &&
				((event.text === "/" && compactFontSlash(path, event.childIndex)) ||
					(previous.text === "/" &&
						compactFontSlash(path, previous.childIndex))))
				? false
				: gap !== "" ||
					(feature &&
						previous !== undefined &&
						previous.type === NodeType.Colon) ||
					(previous !== undefined &&
						!event.comment &&
						!previous.comment &&
						valueComponentSpace(previous.type, event.type)) ||
					(functional &&
						(event.comment || (previous !== undefined && previous.comment)));
		if (flow.length === 0) {
			flow.push(event.document);
			texts.push(event.text);
		} else if (boundary) {
			flow.push(line, event.document);
			texts.push(event.text);
		} else {
			flow[flow.length - 1] = [flow[flow.length - 1], event.document];
			texts[texts.length - 1] += event.text;
		}
		if (!event.comment) components++;
	}
	return { groups, documents, flows, prefixFlows, forceBreak };
};

/**
 * Compose comma items with comment prefixes outside each continuation indent.
 * @param {{ documents: import("../util/printDoc").Doc[][], flows?: import("../util/printDoc").Doc[][], prefixFlows?: import("../util/printDoc").Doc[][] }} layout the value's items
 * @param {"function" | "condition"=} context where leading comments can pack with value components
 * @returns {import("../util/printDoc").Doc[]} item layouts without commas
 */
const valueItemDocuments = (layout, context) => {
	const { group, indent, fill, join: joinDocuments, line } = getDocumentTools();
	return layout.documents.map((runs, i) => {
		if (
			context !== undefined &&
			layout.flows !== undefined &&
			layout.prefixFlows !== undefined
		) {
			const parts = [
				...layout.prefixFlows[i],
				...(context === "function"
					? layout.flows[i].map(indent)
					: layout.flows[i])
			];
			return group(context === "function" ? fill(parts) : indent(fill(parts)));
		}
		if (context === "function") {
			const body = fill(joinDocuments(line, runs));
			return group(runs.length > 1 ? indent(body) : body);
		}
		const body = group(
			indent(
				fill(
					layout.flows === undefined
						? joinDocuments(line, runs)
						: layout.flows[i]
				)
			)
		);
		return layout.prefixFlows === undefined
			? body
			: group(fill([...layout.prefixFlows[i], body]));
	});
};

/**
 * Pack owned comment tokens without carrying their surrounding source lines.
 * @param {import("./syntax-layout").CommentGap[]} comments owned comment spans
 * @returns {{ text: string, document: import("../util/printDoc").Doc }} their flat text and flow
 */
const commentSequenceLayout = (comments) => {
	const texts = comments
		.map((comment) => comment.text)
		.filter((text) => text !== "");
	const { fill, line, join: joinDocuments } = getDocumentTools();
	return { text: texts.join(" "), document: fill(joinDocuments(line, texts)) };
};

/**
 * Recover an empty custom value's whitespace without resurrecting edited tokens.
 * @param {number} from original colon end
 * @param {number} to original declaration end
 * @returns {{ before: string, inside: string, after: string, important: boolean } | undefined} the validated empty stream
 */
const emptyCustomValue = (from, to) => {
	if (S._originalInput.slice(from, to).includes("/*")) return;
	const tokens = new Tokenizer(S._originalInput.slice(0, to), from);
	/** @type {{ start: number, end: number, type: number }[]} */
	const significant = [];
	for (
		let token = tokens.consume();
		token.type !== TokenType.EOF;
		token = tokens.consume()
	) {
		if (token.type !== TokenType.Whitespace) {
			significant.push({
				start: token.start,
				end: token.end,
				type: token.type
			});
			if (significant.length > 2) return;
		}
	}
	const important =
		significant.length === 2 &&
		S._originalInput.slice(significant[0].start, significant[0].end) === "!" &&
		significant[1].type === TokenType.Ident &&
		asciiCaseInsensitiveMatch(
			unescapeIdentifier(
				S._originalInput.slice(significant[1].start, significant[1].end)
			),
			"important"
		);
	if (significant.length !== 0 && !important) return;
	return important
		? {
				before: S._originalInput.slice(from, significant[0].start),
				inside: S._originalInput.slice(
					significant[0].end,
					significant[1].start
				),
				after: S._originalInput.slice(significant[1].end, to),
				important
			}
		: {
				before: S._originalInput.slice(from, to),
				inside: "",
				after: "",
				important
			};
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
	// `@property`'s `initial-value` is read against the sibling `syntax`
	// descriptor, so it is as opaque as a custom property's own value.
	const icss = !minify && S._inIcssRule;
	const custom =
		icss ||
		meaning.startsWith("--") ||
		(S._inPropertyRule &&
			asciiCaseInsensitiveMatch(meaning, "initial-value")) ||
		// `@function`'s `result` is the token stream the call substitutes, so
		// it is opaque the same way - and empty when the function returns the
		// guaranteed-invalid value.
		(S._inFunctionRule && asciiCaseInsensitiveMatch(meaning, "result")) ||
		// A `{}` block standing as the whole value is a token stream the
		// engine holds as written too - no grammar reads it, so a rewrite of
		// it builds a different CSSOM from the same document.
		(count === 1 &&
			path.type(path.child(0)) === NODE_TYPE_SIMPLE_BLOCK &&
			blockTokenOf(path.child(0)) === "{");
	// A value-less declaration is invalid, so it is already ignored - except
	// on a custom property, where the empty value is the guaranteed-invalid
	// one a `var()` fallback reads.
	if (minify && S._transforms.removeDeadRules && count === 0 && !custom) {
		return "";
	}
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
			if (minify) {
				value = customPropertyValue(path, path.node, writer, from, to);
			} else {
				const layout = customValueLayout(path, writer, from, to);
				value = layout.text;
				if (typeof layout.document !== "string") {
					valueDocument = layout.document;
				}
			}
			// Closed as printed, since a `}` may still follow; the grammar leaves it
			// open where nothing does, as the engine keeps it.
			const last = S._eofPrinted;
			if (
				to === S._sourceEnd &&
				last !== "" &&
				value.endsWith(last) &&
				last !== S._eofOpen
			) {
				S._openCustomValue = {
					printed: value,
					source: value.slice(0, value.length - last.length) + S._eofOpen
				};
			}
		} else if (property === "unicode-range") {
			// `U+...` tokenizes as numbers, so the generic numeric normalization
			// would corrupt it; each range is shortened as the urange it is.
			/** @type {string[]} */
			const pieces = [];
			for (let at = 0; at < count; at++) {
				const child = path.child(at);
				const text = printedSource(child);
				// A dropped comment parted these two in source; where they would fuse
				// (`/` + `*` opens a comment), an empty one has to part them still.
				if (at !== 0 && path.start(child) !== path.end(path.child(at - 1))) {
					const retained = minify
						? ""
						: commentGapText(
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
			const raw = pieces.join("");
			value = minify
				? raw
						.split(",")
						.map((one) => getCompressionPlugin().minifyUnicodeRange(one.trim()))
						.join(",")
				: raw;
		} else {
			// Value hashes were already shortened by the hash printer, printing in a
			// value context, so this joins the children's text. A shorthand whose
			// value repeats what the notation implies collapses.
			const shorthand = minify
				? getCompressionPlugin().collapseShorthand(
						path,
						property,
						path.node,
						writer
					)
				: null;
			if (shorthand === null && count === 1 && minify) {
				// What a value is 98 times in 100, and `join` hands a lone fragment
				// back, so it is rewritten without an array. §5.4.6 step 7 pops a
				// trailing whitespace, so that child is never the `""` case.
				value = getCompressionPlugin().valueFragment(
					writer.get(path.child(0)),
					property
				);
			} else {
				/** @type {import("./syntax-layout").ComponentComment[]} */
				const comments = [];
				/** @type {string[]} */
				let fragments;
				if (shorthand === null) {
					fragments = [];
					appendChildTexts(path.node, writer, fragments, undefined, comments);
				} else {
					fragments = shorthand;
				}
				// In place: a `map` per transform would allocate an array each.
				if (minify) {
					const compression = getCompressionPlugin();
					for (let i = 0; i < fragments.length; i++) {
						fragments[i] = compression.valueFragment(fragments[i], property);
					}
				}
				// The string transforms below read space-separated components, so
				// only a value none of them covers loses the separators its tokens
				// do not need - a substitution's tokens included.
				const separatorsOnly =
					minify &&
					!AUTO_SECOND_VALUE_PROPERTIES.has(property) &&
					!ALPHA_VALUE_PROPERTIES.has(property) &&
					!RATIO_PROPERTIES.has(property);
				if (!minify) fragments = valueParts(path, fragments, property);
				value = minify
					? join(
							fragments,
							false,
							separatorsOnly ? TRIM_SEPARATORS : TRIM_NOTHING
						)
					: isCompositionValue(property) || isIEFilterValue(path.node)
						? join(fragments, true, TRIM_NOTHING)
						: joinValueParts(path, fragments);
				if (!minify) {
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
			if (minify) {
				const compression = getCompressionPlugin();
				value = compression.dropDefaultSecondValue(property, value);
				value = compression.numberAlphaValue(property, value);
				value = compression.dropRatioDenominator(property, value);
			}
		}
	}
	if (!minify) {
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
	}
	let important = "";
	if (isImportant(path.node)) {
		// A hex escape ending the value takes the space before `!` as its
		// terminator, so beautifying writes it one of its own.
		if (!minify) {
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
		}
		important = `${importantSpace}!${insideImportant}important${afterImportant}`;
	}
	// Property names match ASCII case-insensitively; a custom property's
	// does not, which is what `custom` already stands for - nor does an
	// `@font-feature-values` sub-rule's, which names a feature value.
	const folds =
		S._transforms.foldCase &&
		(minify ? !custom : !meaning.startsWith("--") && !icss) &&
		!S._inFeatureValuesRule;
	let printedName = folds ? asciiLowercaseName(name) : name;
	// An escape spells the same name, so the name is written the shortest way.
	if (minify && S._transforms.rewriteEscapes && meaning !== name) {
		const spelled = escapeName(folds ? asciiLowercaseName(meaning) : meaning);
		if (spelled.length <= printedName.length) printedName = spelled;
	}
	printedName += nameComments;
	const text = `${printedName}:${valueSpace}${value}${important};${afterDeclaration}`;
	if (minify) return text;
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
 * The `printer` case for an at-rule or a qualified rule.
 * @param {CssPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {boolean} minify whether minifying
 * @param {string} soft `""` minifying, `" "` beautifying
 * @returns {string} the node's serialized text
 */
const printRuleNode = (path, writer, minify, soft) => {
	// Prefixing reads the prelude's tokens, not its joined text.
	const preludeParts =
		S._prefixing !== null ? /** @type {string[]} */ ([]) : undefined;
	const decls = declarationsOf(path.node);
	/** @type {import("../util/printDoc").Doc[] | undefined} */
	const preludeDocuments = !minify ? [] : undefined;
	const written = rulePrelude(
		path,
		writer,
		minify,
		preludeParts,
		preludeDocuments
	);
	// A hex escape ending the prelude takes the space before `{` as its
	// terminator, so beautifying writes it one of its own.
	const prelude =
		minify || decls === null ? written : terminateIdentifier(written);
	const preludeDocument =
		preludeDocuments !== undefined && preludeDocuments.length !== 0
			? [preludeDocuments[0], prelude.slice(written.length)]
			: undefined;
	// A qualified rule always has a block; an at-rule has one only when its
	// declaration list is non-null - else it is `@...;`.
	if (decls === null) {
		if (minify) S._blockSpans.push(NO_BLOCK_ENTRY);
		// `@charset` names the encoding the *source* was read in, and the output
		// is UTF-8 whatever it said: dead bytes at best, a wrong label at worst,
		// and a second one where the print opens with its own.
		if (
			minify &&
			(S._transforms.removeDeadRules || S._charsetPiece !== -1) &&
			asciiCaseInsensitiveMatch(rawName(path.node), "charset")
		) {
			return "";
		}
		// The rule only goes where no target reads one: a condition this has
		// not come to yet still needs it, and so does an engine that reads it.
		if (
			minify &&
			S._transforms.customMedia &&
			atKeywordOf(path.node) === "custom-media" &&
			getCustomMediaPlugin().rule(prelude)
		) {
			return "";
		}
		// No engine reads `@custom-selector`, so the rule always goes once its
		// name is down - but only where `:is()` can carry what it stands for.
		if (
			minify &&
			S._transforms.customSelectors &&
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			atKeywordOf(path.node) === "custom-selector" &&
			getCustomSelectorPlugin().rule(prelude)
		) {
			return "";
		}
		const text = `${prelude};`;
		if (preludeDocument !== undefined) {
			writer.printedDocument(path.node, text, [preludeDocument, ";"]);
		}
		return text;
	}
	// Read before the body: composing it is what leaves the block empty, and
	// the drop below asks the same question again.
	const unusedRule = takeUnusedRule(S._walkNode);
	const rules = rulesOf(path.node);
	// `nl` prefixes each item: nothing minifying, a line break beautifying
	// (declarations end in `;`, rules don't).
	const nl = minify ? "" : "\n";
	const memoized = memoizedBlockBody(S._walkNode);
	const {
		body,
		items,
		texts,
		superseded,
		droppedPrefix,
		addedPrefix,
		deadPrefixed,
		spans,
		anchors
	} =
		memoized === undefined
			? composeBlockBody(
					path,
					decls,
					rules,
					writer,
					minify,
					nl,
					S._walkNode,
					unusedRule
				)
			: // A rule its selector made unused writes nothing, whatever its block.
				memoizedComposition(unusedRule ? "" : memoized);
	memoizeBlockBody(
		S._walkNode,
		memoized === undefined && !unusedRule ? body : null
	);
	if (!minify) {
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
						atKeywordOf(path.node) === "supports" ? lineSuffix(" {") : " {"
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
			for (const comment of comments) {
				if (comment.text !== "") {
					const inline =
						contents.length !== 0 &&
						!/[\r\n]/.test(S._originalInput.slice(end, comment.start)) &&
						(previousComment || !/[\r\n]/.test(comment.text));
					if (inline) {
						contents[contents.length - 1] = [
							contents[contents.length - 1],
							previousComment
								? [" ", comment.text]
								: lineSuffix([" ", comment.text])
						];
					} else {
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
				if (
					contents.length !== 0 &&
					hasEmptyLine(S._originalInput, end, start)
				) {
					contents.push("");
				}
				contents.push(writer.getDocument(items[i]));
				end = span === undefined ? formerOffset(path.end(items[i])) : span[1];
			}
		}
		const sourceEnd = own === undefined ? formerOffset(path.end()) : own[1];
		appendComments(
			sourceEnd - (S._originalInput[sourceEnd - 1] === "}" ? 1 : 0)
		);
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
	}
	if (
		minify &&
		// An empty rule paints nothing, so dropping it leaves the cascade as it
		// was - but only where the block means nothing (`_streamClose` agrees).
		S._transforms.removeDeadRules &&
		body.length === 0 &&
		// See `_streamClose`: a rule taken out while a `@namespace` after it
		// could still be read would move one up into a live position.
		!(path.parent === null && S._namespacePrologueOpen) &&
		(path.type() === NODE_TYPE_QUALIFIED_RULE ||
			DROPPABLE_WHEN_EMPTY_AT_RULES.has(atKeywordOf(path.node)) ||
			unusedRule)
	) {
		// The rules written in it are not empty for its being so, and what the
		// hoist writes for them is rules a later copy can take back.
		S._blockSpans.push(
			path.type() === NODE_TYPE_QUALIFIED_RULE
				? NO_BLOCK_ENTRY_QUALIFIED
				: NO_BLOCK_ENTRY
		);
		// Not lowered, a rule its selector made unused drops its block whole, so
		// the rules written in it go with it rather than out as rules of their own.
		if (unusedRule) {
			if (S._lowering !== null && S._loweringNesting) {
				S._lowering.dropNested(S._walkNode);
			}
			return "";
		}
		{
			// A prefix copy of the rule carries its nested rules, though it writes
			// no block of its own. Asked against a scope of its own, so a rule that
			// prints nothing is never one a later rule's copy reads as written.
			/** @type {string[] | undefined} */
			let copies;
			if (
				S._prefixing !== null &&
				path.type() === NODE_TYPE_QUALIFIED_RULE &&
				S._lowering !== null &&
				S._lowering.holdsNested(S._walkNode)
			) {
				const candidate = S._prefixDropCandidate;
				S._prefixing.qualifiedRule(
					`${prelude}${soft}{}`,
					/** @type {string[]} */ (preludeParts),
					`${soft}{${body}}`,
					{
						seen: new Set(),
						retractable: null,
						pending: null,
						dead: null,
						covering: null
					},
					false
				);
				S._prefixDropCandidate = candidate;
				if (S._prefixCopyPreludes.length !== 0) {
					copies = S._prefixCopyPreludes;
				}
			}
			const lowering = S._loweringNesting ? S._lowering : null;
			if (lowering === null) return "";
			const written =
				lowering.nested(
					path,
					S._walkNode,
					prelude,
					null,
					true,
					copies,
					undefined,
					deadPrefixed
				) || "";
			if (minify && written.length !== 0) {
				lowering.recordHoistedRule(written, null, 0);
			}
			return written;
		}
	}
	// A rule that says which color scheme it is in says it again as the pair
	// a lowered `light-dark()` reads, and - where it hands the choice to the
	// user's own preference - once more under the query that asks for it.
	let scheme = body;
	let schemeCopy = "";
	if (
		S._lowering !== null &&
		S._loweringLightDark &&
		S._sourceNamesLightDark &&
		path.type() === NODE_TYPE_QUALIFIED_RULE &&
		body.includes("color-scheme:")
	) {
		const toggle = S._lowering.colorSchemeToggle(body);
		if (toggle !== null) {
			scheme = toggle.body;
			if (toggle.flip) {
				schemeCopy = `${PREFERS_DARK}${soft}{${OWN_PRELUDE}${soft}{${LIGHT_PROPERTY}:;${DARK_PROPERTY}:initial}}`;
			}
		}
	}
	// The hoist's copy names the prelude as the run settles it, since one
	// taken out is resolved against its parent and may be joined into a list.
	const ownRest = `${soft}{${scheme}${nl}}${schemeCopy}`;
	// A copy is read on its own by an engine knowing only its spelling, so it
	// carries the scheme toggles too.
	const copyBlock = `${soft}{${scheme}}`;
	const rest =
		schemeCopy === "" ? ownRest : ownRest.replace(OWN_PRELUDE, () => prelude);
	const text = `${prelude}${rest}`;
	// Prefix copies turn one rule into several, so a rewritten rule is not
	// offered for joining: its text no longer describes a single block. Each
	// block's rules are their own siblings, pairing within their scope.
	let out = text;
	// The rule's own text where a dark-scheme query follows its copies.
	let schemeOwn = "";
	// One empty rule closes the namespace prologue; prefix copies add nothing.
	if (
		S._prefixing !== null &&
		(!(
			body.length === 0 &&
			path.parent === null &&
			S._namespacePrologueOpen &&
			path.type() === NODE_TYPE_QUALIFIED_RULE
		) ||
			(S._lowering !== null && S._lowering.holdsNested(S._walkNode)))
	) {
		// Read and clear here, so the lookahead is the one rule the writer
		// holds - which only a top-level rule ever is - and never a rule
		// further back.
		const parent = path.parent;
		const top = parent === null;
		const scope = prefixScope(parent);
		if (path.type() === NODE_TYPE_AT_RULE) {
			out = S._prefixing.atRule(
				path,
				text,
				prelude,
				/** @type {string[]} */ (preludeParts)[0],
				scope,
				top
			);
		} else if (schemeCopy === "") {
			out = S._prefixing.qualifiedRule(
				text,
				/** @type {string[]} */ (preludeParts),
				copyBlock,
				scope,
				top
			);
		} else {
			// Every copy's dark-scheme rule goes in the one query the rule's own
			// is in, as a second pass would join them.
			const own = `${prelude}${soft}{${scheme}${nl}}`;
			schemeOwn = own;
			const prefixed = S._prefixing.qualifiedRule(
				own,
				/** @type {string[]} */ (preludeParts),
				copyBlock,
				scope,
				top
			);
			if (prefixed !== own && prefixed !== "") {
				const dark = schemeCopy.slice(
					schemeCopy.indexOf(OWN_PRELUDE) + OWN_PRELUDE.length,
					-1
				);
				let rules = "";
				for (const copy of S._prefixCopyPreludes) rules += copy + dark;
				out = `${prefixed}${schemeCopy.replace(
					OWN_PRELUDE,
					() => rules + prelude
				)}`;
			} else if (prefixed !== own) {
				out = prefixed;
			}
		}
	}
	// WHY: pushed whatever it holds, since the parent takes one off per child
	// with a body, so a block carrying no rule still has to be there. A
	// rewritten rule records no nesting - those spans name `text` rather than
	// `out` - but is still the one rule its text says it is. Only a block that
	// recorded something needs an entry of its own, a leaf rule taking the
	// shared one, and nothing is pushed while not minifying.
	if (minify) {
		S._blockSpans.push(
			spans === null || out !== text
				? path.type() === NODE_TYPE_QUALIFIED_RULE
					? copiedRuleEntry(
							out,
							text,
							prelude,
							schemeOwn,
							copyBlock,
							schemeCopy
						)
					: NO_BLOCK_ENTRY
				: {
						bodyAt: prelude.length + soft.length + 1,
						prelude,
						keyPrelude: openerKey(`${prelude}{`),
						qualified: path.type() === NODE_TYPE_QUALIFIED_RULE,
						spans,
						parts: null,
						query: null,
						anchors
					}
		);
	}
	// A rewritten rule is several rules with preludes of their own, and each
	// carries this rule's block - so the hoist takes them out. Only where
	// it holds no rule of its own, those naming one prelude of the several.
	const copies =
		out === text || S._prefixCopyPreludes.length === 0
			? undefined
			: S._prefixCopyPreludes;
	const lowering = S._loweringNesting ? S._lowering : null;
	const nested =
		lowering === null
			? ""
			: lowering.nested(
					path,
					S._walkNode,
					prelude,
					ownRest,
					out === text || copies !== undefined,
					copies,
					copyBlock + schemeCopy,
					deadPrefixed
				);
	if (nested === null) return "";
	if (out !== text) return out + nested;
	// The run wrote this rule's selectors into itself, so what it returns is
	// the whole of both - `text` being this rule's own `prelude` and `rest`.
	// Only a minifying print lowers nesting, so only one has a run to write.
	if (lowering !== null && nested.length !== 0) {
		if (S._nestedTookParent) {
			lowering.recordHoistedRule(nested, null, 0);
			return nested;
		}
		lowering.recordHoistedRule(nested, text, prelude.length);
		return text + nested;
	}
	// Where the block is what a sibling is compared against, remember the rule
	// so the parent parts it without re-scanning for the `{`. An at-rule
	// remembers its block's entries too, so a sibling's rules can join them.
	if (
		minify &&
		path.type() === NODE_TYPE_AT_RULE &&
		MERGEABLE_AT_RULES.has(atKeywordOf(path.node))
	) {
		/** @type {RuleEntry[]} */
		const children = [];
		for (let i = 0; i < texts.length; i++) {
			if (texts[i].length === 0) continue;
			if (superseded !== null && superseded.has(i)) continue;
			// The entries have to spell the block this rule printed, prefixes and
			// all: a join rebuilds the body from them, and one built from the
			// unprefixed texts would restore what was dropped.
			if (droppedPrefix !== null && droppedPrefix.has(i)) continue;
			if (deadPrefixed !== null && deadPrefixed.has(items[i])) continue;
			const added = addedPrefix === null ? undefined : addedPrefix.get(i);
			children.push(
				added === undefined
					? ruleEntryOf(items[i], texts[i])
					: opaqueEntry(added + texts[i])
			);
		}
		let head = "";
		for (let i = 0; i < children.length - 1; i++) head += children[i].text;
		setRuleEntry(S._walkNode, {
			text,
			prelude: prelude.length,
			atRule: true,
			plain: false,
			listable: LIST_NO,
			listKind: LIST_KIND_SELECTOR,
			children,
			head,
			// The block's own merges have run and settled what they grew, so the
			// text above and the children agree; a list one of them still carries
			// concatenated is one this block says is there to settle.
			unordered: anyUnordered(children),
			list: null,
			block: null,
			declarations: null
		});
	}
	if (minify && path.type() === NODE_TYPE_QUALIFIED_RULE) {
		// Only a block of declarations lends its selectors to another's list: a
		// nested rule's `&` stands for the whole list and `:is(...)` takes its most
		// specific selector. One that printed nothing is none, so the text decides.
		const plain =
			rules === null ||
			rules.length === 0 ||
			!text.includes("{", prelude.length + 1);
		const parent = path.parent;
		// Which shape a join would read the prelude with - the parent is gone by
		// then. A keyframe selector is a list of its own shape, which
		// `rulePrelude` has already rewritten `from` in.
		let listKind = LIST_KIND_SELECTOR;
		if (parent !== null) {
			const parentType = path.type(parent);
			if (parentType === NODE_TYPE_QUALIFIED_RULE) {
				listKind = LIST_KIND_NESTED;
			} else if (
				parentType === NODE_TYPE_AT_RULE &&
				KEYFRAMES_AT_RULE_RE.test(atKeywordOf(parent))
			) {
				listKind = LIST_KIND_KEYFRAME;
			}
		}
		setRuleEntry(S._walkNode, {
			text,
			prelude: prelude.length,
			atRule: false,
			plain,
			listable: plain ? LIST_UNKNOWN : LIST_NO,
			listKind,
			children: null,
			head: "",
			unordered: false,
			list: null,
			block: null,
			declarations: null
		});
	}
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
	if (
		!minify &&
		(!S._transforms.foldCase ||
			S._inCustomProperty ||
			S._inSubstitutedValue ||
			!path.within(NODE_TYPE_DECLARATION) ||
			(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration)))
	) {
		return raw;
	}
	// A hash is a hex color in a value and an id in a selector, and ids are
	// case-sensitive, so only the former shortens - at any value depth. An id's
	// escapes still shorten, the `#` held back so its first code point is one.
	if (!path.within(NODE_TYPE_DECLARATION)) {
		return S._transforms.rewriteEscapes
			? `#${getCompressionPlugin().minifyIdentEscapes(raw.slice(1))}`
			: raw;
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
	if (!minify) {
		return /^#[\da-f]{3,8}$/i.test(raw) ? asciiLowercaseName(raw) : raw;
	}
	return getCompressionPlugin().hashNode(raw);
};

/**
 * Space a legacy declaration head without interpreting its value tokens.
 * @param {string} raw its source text
 * @returns {string} the head and its unchanged value payload
 */
const beautifyLegacyDeclaration = (raw) => {
	if (raw[0] !== "+" && raw[0] !== "*") return raw;
	const parseError = S._parseError;
	const openComment = S._openCommentStart;
	S._parseError = undefined;
	try {
		const tokens = new Tokenizer(raw);
		let token = tokens.consume();
		if (token.type !== TokenType.Delim) return raw;
		let end = token.end;
		token = tokens.consume();
		if (
			raw[0] === "*" &&
			token.type === TokenType.Delim &&
			token.start === end &&
			raw.slice(token.start, token.end) === "+"
		) {
			end = token.end;
			token = tokens.consume();
		}
		if (token.type !== TokenType.Ident || token.start !== end) return raw;
		if (
			unescapeIdentifier(raw.slice(token.start, token.end)).startsWith("--")
		) {
			return raw;
		}
		const nameEnd = token.end;
		token = tokens.consume();
		while (token.type === TokenType.Whitespace) token = tokens.consume();
		if (token.type !== TokenType.Colon) return raw;
		const colon = token.start;
		const afterColon = token.end;
		let value = afterColon;
		let commentEnd = -1;
		for (;;) {
			while (value < raw.length && isAsciiWhitespace(raw.charCodeAt(value))) {
				value++;
			}
			if (raw.slice(value, value + 2) !== "/*") break;
			const close = raw.indexOf("*/", value + 2);
			if (close === -1) return raw;
			value = commentEnd = close + 2;
		}
		if (value === raw.length) return raw;
		const head = `${
			raw.slice(0, nameEnd) +
			raw.slice(nameEnd, colon).replace(/[ \t\r\n\f]+$/, "")
		}:`;
		return `${
			head + (commentEnd === -1 ? "" : raw.slice(afterColon, commentEnd))
		} ${raw.slice(value)}`;
	} finally {
		S._parseError = parseError;
		S._openCommentStart = openComment;
	}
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
 * custom-property (`--*`) values stay verbatim. When minifying it also applies the
 * safe value transforms (number normalization, hex / rgb() color minification,
 * `cubic-bezier()` / `steps()` easing keywords, string / attribute-selector /
 * `url()` quote normalization, identifier escape shortening, `{1,4}` box and
 * `flex` shorthand collapsing), drops the
 * whitespace a query condition does not need, and drops rules whose block ends
 * up empty - each value-identical, so meaning never changes.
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
			const text = closeAtEof(raw) + (semicolon ? ";" : "");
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
			const raw = printedSource(path.node);
			if (
				minify &&
				S._zIndexRenames !== null &&
				path.type() === NODE_TYPE_NUMBER &&
				S._valueDeclaration !== null &&
				path.parent === S._valueDeclaration &&
				!S._inSupportsPrelude &&
				!S._inCustomProperty &&
				asciiCaseInsensitiveMatch(A.name(S._valueDeclaration), "z-index")
			) {
				const rebased = S._zIndexRenames.get(Number(raw));
				if (rebased !== undefined) return rebased;
			}
			// A declaration value, a media feature or a `@supports` test - elsewhere a
			// prelude number is An+B, as it is in a tested `selector()`.
			return path.within(NODE_TYPE_DECLARATION) ||
				S._inMediaConditionPrelude ||
				(S._inSupportsPrelude && !S._inSupportsSelector)
				? minify
					? getCompressionPlugin().numericToken(raw, path)
					: beautifyNumericToken(raw, path)
				: raw;
		}
		case NODE_TYPE_HASH:
			return printHashNode(path, minify);
		case NODE_TYPE_WHITESPACE:
			return SEP;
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
		case NODE_TYPE_RAW:
			// Off-spec passthrough (see `NodeType.Raw`). It sits in a declaration list,
			// so it carries the `;` parting it from the next item, and leaves an entry
			// saying it carries no rule, without which the rules after read the next's.
			if (minify) S._blockSpans.push(NO_BLOCK_ENTRY);
			{
				const raw = printedSource(path.node);
				// Written whole, comments included, so the queued copies are claimed.
				writer.takeInserts(path.start(), path.end());
				let rest = path.end();
				while (
					rest < S._input.length &&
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

module.exports.printer = printer;
