/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const {
	haltVisitors,
	haltVisitorsAgain,
	resumeVisitors
} = require("../util/haltVisitors");
const { escapeUrlRequest, makeCacheable } = require("../util/identifier");
const {
	ABSOLUTE_UNIT_SCALE,
	ANGLE_UNITS,
	ANIMATION_KEYWORD_SLOTS,
	CALC_CONSTANTS,
	CANONICAL_NAMES,
	CASE_INSENSITIVE_FUNCTIONS,
	CASE_INSENSITIVE_PROPERTIES,
	COLOR_KEYWORDS,
	COLOR_ONLY_PROPERTIES,
	COMPOUND_CONTINUATIONS,
	COUNTER_SYSTEM_KEYWORDS,
	CSS_MODULES_KEYWORD_OPTIONS,
	CSS_WIDE_KEYWORDS,
	DROPPABLE_WHEN_EMPTY_AT_RULES,
	EASING_KEYWORDS,
	ENCODED_ALREADY,
	ENGINE_TRANSFER_DIFFERS,
	FAMILY_LIST_PROPERTIES,
	FAMILY_LONGHANDS,
	FAMILY_SLOT_CLASSES,
	FAMILY_SLOT_INITIALS,
	FAMILY_SLOT_KEYWORDS,
	FEATURELESS_PSEUDO_CLASSES,
	FONT_KEYWORDS,
	FONT_SIZE_KEYWORDS,
	GENERIC_FONT_FAMILIES,
	INTEGER_PROPERTIES,
	KNOWN_UNITS,
	LATER_COLOR_NAMES,
	LEGACY_BOX_DISPLAYS,
	LEGACY_BOX_SPELLINGS,
	LEGACY_PSEUDO_ELEMENTS,
	LENGTH_UNITS: LENGTH_UNIT_NAMES,
	LINEAR_SRGB_TO_P3,
	LONE_COLOR_PROPERTIES,
	LONE_IMAGE_PROPERTIES,
	LONE_NUMBER_PROPERTIES,
	MATH_FUNCTIONS,
	MATH_FUNCTION_ARITY,
	MATH_FUNCTION_FOLD,
	MATH_FUNCTION_KEYWORDS,
	MEDIA_FEATURES,
	MERGEABLE_AT_RULES,
	MERGE_LONGHANDS,
	NEGATIVE_ACCEPTING_PROPERTIES,
	NEVER,
	NTH_PSEUDO_FUNCTIONS,
	PREDEFINED_COLOR_SPACES,
	PREFIXED_AT_RULES,
	PREFIXED_SELECTORS,
	PREFIXED_SPELLING_NUMBERS,
	PREFIX_WINDOW_STARTS,
	REPEAT_COUNT_KEYWORDS,
	RGB_TO_NAME,
	SELECTOR_FUNCTIONS,
	SLOT_VALUES,
	SRGB_SPACE,
	STEPPED_FUNCTIONS,
	SUBSTITUTION_FUNCTIONS,
	SUPPORTED_FROM,
	SUPPORT_BROWSERS,
	THROUGH_MATRIX,
	THROUGH_TRANSFER,
	TRANSITION_BEHAVIORS,
	UNSTATED_BROWSER_PREFIXES,
	foldAdd,
	foldDivide,
	foldMultiply,
	getColorNameToRgb,
	getColorSpaceModel,
	getCssModulesKeywords,
	getDeclarationRanks,
	getInitialValueKeywords,
	getKeywordOnlyProperties,
	getPrefixWindows,
	getPrefixedProperties,
	getPrefixedPropertyReads,
	getPrefixedSpellingKeywords,
	getPrefixedValues,
	getPropertyAliases,
	getSelectorSupportedFrom,
	getShorthandLonghands,
	getSupportProfiles,
	getValueSupportPacked,
	readAngle,
	readNumber
} = require("./data");
const {
	beautifyString,
	childDocuments,
	commentGapText,
	commentGaps,
	formerOffset: originalOffset,
	hasBackslashDelimiter,
	hasEmptyLine,
	isFormattingIgnored,
	isNumericComponent,
	joinSelectorFragments,
	listCommentDocuments,
	operatorComponentLayout,
	registerFormattingIgnore,
	selectorDocument,
	valueComponentSpace
} = require("./syntax-layout");
const {
	ALLOWS_ALL,
	ALLOWS_HEX_ALPHA,
	ALLOWS_IS_SELECTOR,
	ALLOWS_TEXT_DECORATION_COLOR_STYLE,
	ALLOWS_TEXT_DECORATION_THICKNESS
} = require("./syntax-targets");
const {
	CC_0,
	CC_APOSTROPHE,
	CC_ASTERISK,
	CC_AT_SIGN,
	CC_CARRIAGE_RETURN,
	CC_COLON,
	CC_COMMA,
	CC_EQUALS_SIGN,
	CC_EXCLAMATION,
	CC_FORM_FEED,
	CC_FULL_STOP,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LESS_THAN_SIGN,
	CC_LINE_FEED,
	CC_LOWER_A,
	CC_LOWER_D,
	CC_LOWER_T,
	CC_LOWER_U,
	CC_LOWER_X,
	CC_LOW_LINE,
	CC_NUMBER_SIGN,
	CC_PERCENTAGE,
	CC_PLUS_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_SOLIDUS,
	CC_SPACE,
	CC_TAB,
	CC_TILDE,
	CC_UPPER_A,
	CC_UPPER_Z,
	CC_VERTICAL_LINE,
	IDENT_RUN,
	TT_AT_KEYWORD,
	TT_BAD_URL_TOKEN,
	TT_CDC,
	TT_CDO,
	TT_COLON,
	TT_COMMENT,
	TT_EOF,
	TT_FUNCTION,
	TT_LEFT_CURLY_BRACKET,
	TT_LEFT_PARENTHESIS,
	TT_LEFT_SQUARE_BRACKET,
	TT_RIGHT_CURLY_BRACKET,
	TT_RIGHT_PARENTHESIS,
	TT_RIGHT_SQUARE_BRACKET,
	TT_SEMICOLON,
	TT_STRING,
	TT_URL,
	TT_WHITESPACE,
	TokenType,
	Tokenizer,
	asciiCaseInsensitiveMatch,
	consumeANumber,
	consumeAnEscapedCodePoint,
	consumeExtraNewline,
	consumeTheRemnantsOfABadUrl,
	createToken,
	gobbleHex,
	ifThreeCodePointsWouldStartAnIdentSequence,
	isAsciiIdentCodePoint,
	isAsciiWhitespace,
	isDigit,
	isHexDigit,
	isIdentStartCodePoint,
	isLetter,
	isNewline,
	readToken,
	setParseTree,
	unescapeIdentifier
} = require("./syntax-tokenizer");

const CC_AMPERSAND = "&".charCodeAt(0);

/** @import { AtRule, BlockBody, CompiledVisitorBucket, CompiledVisitorMap, ComponentValue, CssParseOptions, CssPath, CssTransformOptions, Declaration, DeferredEmbeddedSource, EmbeddedSourceRenderer, Node, PrintContext, QualifiedRule, Rule, SimpleBlock, SimpleBlockToken, Stylesheet, VisitorFn, PrintVisitor, PrintVisitorMap, CssProcessOptions, CssEnvironment } from "./syntax-parser.js" */
/** @import { EditContext, KeptTree, NodeVisits, OpenedRun } from "../util/SourceProcessor.js" */
/** @import { ColorSpaceModel } from "./data.js" */
/** @import { CssEditedTree } from "./syntax-editor.js" */

/**
 * Trim the whitespace CSS itself skips. `String#trim` also eats U+00A0 and the
 * other Unicode spaces, which an identifier carries as ordinary characters, so
 * a layer named `\u00A0x` would compare equal to one named `x`.
 * @param {string} text the text to trim
 * @returns {string} the text without its leading and trailing CSS whitespace
 * @experimental exposed as `webpack.css.syntax.parser.trimCssWhiteSpace`; unstable API
 */
const trimCssWhiteSpace = (text) => {
	let start = 0;
	let end = text.length;
	while (start < end && isAsciiWhitespace(text.charCodeAt(start))) start++;
	while (end > start && isAsciiWhitespace(text.charCodeAt(end - 1))) end--;
	// A `\` before a space or a tab escapes it into the identifier.
	if (
		end > start &&
		end !== text.length &&
		(text.charCodeAt(end) === CC_SPACE || text.charCodeAt(end) === CC_TAB) &&
		isEscapedAt(text, end)
	) {
		end++;
	}
	return start === 0 && end === text.length ? text : text.slice(start, end);
};

/**
 * Whether a number's digits start at `at`: a digit, or a `.` with one after it.
 * @param {string} text the text
 * @param {number} at the offset
 * @returns {boolean} true when the digits of a number start there
 */
const startsDigits = (text, at) =>
	isDigit(text.charCodeAt(at)) ||
	(text.charCodeAt(at) === CC_FULL_STOP && isDigit(text.charCodeAt(at + 1)));

/**
 * ASCII case-insensitive equality of a source range against a lowercase ASCII literal - no slice.
 * @param {string} input source
 * @param {number} start range start
 * @param {number} end range end (exclusive)
 * @param {string} lit lowercase ASCII literal to match
 * @returns {boolean} true when the range equals `lit` ignoring ASCII case
 */
const rangeAsciiCaseInsensitiveMatch = (input, start, end, lit) => {
	if (end - start !== lit.length) return false;
	for (let i = 0; i < lit.length; i++) {
		let c = input.charCodeAt(start + i);
		if (c >= CC_UPPER_A && c <= CC_UPPER_Z) c |= 0x20;
		if (c !== lit.charCodeAt(i)) return false;
	}
	return true;
};

// A native scan for what `toLowerCaseIfNeeded` and `asciiLowercaseName` fold,
// cheaper than a per-character loop for all but the shortest names.
const MAY_CHANGE_CASE_RE = /[A-Z\u0080-\uFFFF]/;
const HAS_ASCII_UPPER_RE = /[A-Z]/;

/**
 * `s.toLowerCase()` that returns `s` itself (no allocation) when it can't
 * change - no ASCII uppercase and no non-ASCII (whose Unicode case mapping is
 * left to the real `toLowerCase`).
 * @param {string} s string
 * @returns {string} lowercased string
 */
const toLowerCaseIfNeeded = (s) =>
	MAY_CHANGE_CASE_RE.test(s) ? s.toLowerCase() : s;

// Every ASCII uppercase letter in the tail of a name that carries one; the fold
// below is the only place either is used, and only for such a name.
const ASCII_UPPER_RE = /[A-Z]/g;
/** @type {(one: string) => string} */
const toAsciiLower = (one) => String.fromCharCode(one.charCodeAt(0) | 0x20);

/**
 * A name CSS matches ASCII case-insensitively - a property, at-keyword,
 * function, pseudo, media feature or unit - written lowercase, so the same name
 * is the same bytes wherever it is spelled. Only ASCII letters map, the matching
 * being ASCII-only; a name carrying an escape is written back as authored, since
 * `\G` and `\g` name different characters.
 * @param {string} s the name
 * @returns {string} it, lowercased
 */
const asciiLowercaseName = (s) => {
	// Only an ASCII capital folds, so the scan for one is the whole test: the
	// native `toLowerCase` copies any one-byte string of eight characters or more.
	if (!HAS_ASCII_UPPER_RE.test(s)) return s;
	// An escape names a character by case (`\G` is not `\g`), so a name carrying
	// one is written back as authored.
	if (s.includes("\\")) return s;
	return s.replace(ASCII_UPPER_RE, toAsciiLower);
};

/**
 * CSS Syntax §4.3.7, entered at the `\` so a caller scanning raw source can
 * step over an escape without re-deriving what it spans.
 * @param {string} input input
 * @param {number} pos position of the `\`
 * @returns {number} position past the escape sequence
 */
const skipEscape = (input, pos) => consumeAnEscapedCodePoint(input, pos + 1);

// AST shape mirrors tabatkins/parse-css (the CSS Syntax Level 3 reference), with two deviations: nodes carry a `range` byte offset pair + a lazy `loc` getter, and have no methods beyond it.

/**
 * AST node / leaf-token `type` discriminators (spec name where it has one, else
 * parse-css's PascalCase). Numeric for the same reasons as the `TT_*` token
 * constants: a compact `Node#type` slot and integer `===` / `Map` keys on the
 * visitor hot path. Kept as a `NodeType` namespace (not bare constants) because
 * consumers reference members as `NodeType.AtRule`; exported so visitor maps
 * (`SourceProcessor#use`) and `CssParser` name nodes instead of a string
 * literal. A lexer token type never reaches a `Node#type`.
 * @type {{ Ident: 1, Function: 2, AtKeyword: 3, Hash: 4, String: 5, BadString: 6, Url: 7, BadUrl: 8, Delim: 9, Number: 10, Percentage: 11, Dimension: 12, Whitespace: 13, Colon: 14, Semicolon: 15, Comma: 16, RightParenthesis: 17, RightSquareBracket: 18, RightCurlyBracket: 19, CDO: 20, CDC: 21, SimpleBlock: 22, Declaration: 23, AtRule: 24, QualifiedRule: 25, Stylesheet: 26, Comment: 27, Raw: 28 }}
 */
const NodeType = {
	Ident: 1,
	Function: 2,
	AtKeyword: 3,
	Hash: 4,
	String: 5,
	BadString: 6,
	Url: 7,
	BadUrl: 8,
	Delim: 9,
	Number: 10,
	Percentage: 11,
	Dimension: 12,
	Whitespace: 13,
	Colon: 14,
	Semicolon: 15,
	Comma: 16,
	// Preserved tokens for stray closers / CDO / CDC (kept as component values per §5.4.8 "consume a token and return it").
	RightParenthesis: 17,
	RightSquareBracket: 18,
	RightCurlyBracket: 19,
	CDO: 20,
	CDC: 21,
	SimpleBlock: 22,
	Declaration: 23,
	AtRule: 24,
	QualifiedRule: 25,
	Stylesheet: 26,
	// Comments are never tree nodes; this type exists only so a `NodeType.Comment`
	// visitor can be registered (fired during tokenization - see `grammar`).
	Comment: 27,
	// Not a spec node but a workaround: §5.4 discards input a block's contents
	// reject, and keeping the source is what stops minifying from losing what the
	// unminified asset shows. Built while printing, so a walk never sees one.
	Raw: 28
};

// The node types the hot paths compare against: unoptimized code loads a
// `NodeType` member on every read, and a constant saves that load.
const NODE_TYPE_IDENT = NodeType.Ident;
const NODE_TYPE_FUNCTION = NodeType.Function;
const NODE_TYPE_URL = NodeType.Url;
const NODE_TYPE_HASH = NodeType.Hash;
const NODE_TYPE_STRING = NodeType.String;
const NODE_TYPE_WHITESPACE = NodeType.Whitespace;
const NODE_TYPE_SIMPLE_BLOCK = NodeType.SimpleBlock;
const NODE_TYPE_DECLARATION = NodeType.Declaration;
const NODE_TYPE_AT_RULE = NodeType.AtRule;
const NODE_TYPE_QUALIFIED_RULE = NodeType.QualifiedRule;

/**
 * The parts of a node read with `field`, `fieldCount` and `fieldNamed`, named
 * as CSS Syntax §5 names them. All four are lists.
 * @type {{ prelude: 1, value: 2, declarations: 3, rules: 4 }}
 */
const Field = {
	// An at-rule's or qualified rule's component values before its block.
	prelude: 1,
	// A declaration's, function's or simple block's component values.
	value: 2,
	// A rule's block: its declarations, then the rules nested in it.
	declarations: 3,
	// A stylesheet's top-level rules, or the rules nested in a rule's block.
	rules: 4
};

/**
 * What `flag` answers: a declaration's `!important`, a number's `integer` type
 * flag and a hash's `id` type flag (CSS Syntax §4.2).
 * @type {{ important: 1, integer: 2, id: 4 }}
 */
const Flag = {
	important: 1,
	integer: 2,
	id: 4
};

/**
 * The parts of a node read with `rangeOf` and `textOf`.
 * @type {{ name: 1, value: 2, block: 3 }}
 */
const Part = {
	// An at-rule's or at-keyword's (after the `@`), hash's (after the `#`),
	// declaration's or function's name; a dimension's unit.
	name: 1,
	// A `url()`'s contents, a string's (inside its quotes), a number's,
	// percentage's or dimension's number; a declaration's value, without its
	// `!important`.
	value: 2,
	// A rule's `{...}` block.
	block: 3
};

/**
 * @param {string} s numeric text (no unit / `%`)
 * @returns {"integer" | "number"} the spec type flag
 */
const typeFlagOf = (s) =>
	s.includes(".") || s.includes("e") || s.includes("E") ? "number" : "integer";

/**
 * @param {number} i a number, percentage or dimension's index
 * @returns {boolean} whether its type flag is "integer"
 */
const isIntegerToken = (i) => {
	const v = valueOf(i);
	return (
		typeFlagOf(
			T._types[i] === NodeType.Dimension ? v.slice(0, consumeANumber(v, 0)) : v
		) === "integer"
	);
};

/**
 * @param {number} i a hash's index
 * @returns {boolean} whether its type flag is "id" (it would start an ident)
 */
const isIdHash = (i) => {
	const input = S._input;
	const p = T._starts[i] + 1;
	return ifThreeCodePointsWouldStartAnIdentSequence(
		input,
		p,
		input.charCodeAt(p),
		input.charCodeAt(p + 1),
		input.charCodeAt(p + 2)
	);
};

/**
 * @param {number} i a dimension's index
 * @returns {string} its unit, escapes resolved
 */
const unitOf = (i) => {
	const v = valueOf(i);
	const unit = v.slice(consumeANumber(v, 0));
	const ranOut = T._ends[i] === S._sourceEnd;
	return unescapeIdentifier(ranOut ? resolveTrailingEscape(unit, false) : unit);
};

/**
 * @param {Node} n node
 * @returns {SimpleBlockToken} a simple block's opening bracket ("" for other nodes)
 * @experimental exposed as `webpack.css.syntax.parser.blockTokenOf`; unstable API
 */
const blockTokenOf = (n) => {
	const i = n;
	if (S._givenNames.size !== 0 && S._givenNames.has(i)) return "(";
	return T._types[i] === NodeType.SimpleBlock
		? /** @type {SimpleBlockToken} */ (S._input[T._starts[i]])
		: /** @type {SimpleBlockToken} */ ("");
};

// WHY: AST construction. Nodes live in one struct-of-arrays store - a node ref
// is an integer id into parallel typed-array columns - so nothing is allocated
// per node, and the `_make*` / `_set*` primitives below write those columns
// directly. The streaming `grammar` walks each top-level node and recycles the
// columns, while the `parseA*` entry points leave the whole tree in them until
// the next parse, read through `A`. Child lists are arrays of ids in both.

// WHY: the active skip state from `CssProcessOptions.skip`, applied by the
// grammar. `_skipTypes` is indexed by `NodeType`, dropping that component value
// from declaration value and function-arg lists, and the two prelude flags scan
// a rule's prelude without materializing its tree - url tokens and functions
// stay, so `url()` in a selector still resolves. A skipped node is still
// tokenized, keeping positions correct, but never pushed, so it is never walked
// or read: a caller must only skip what nothing reads. `parseA*` leave these at
// their no-skip defaults and build the full tree.
const NO_SKIP_TYPES = new Uint8Array(32);

// Released columns all share these: growth replaces a column before any write.
const EMPTY_U8 = new Uint8Array(0);
const EMPTY_I32 = new Int32Array(0);
const LIST_ITEMS_FLOOR = 2;

/**
 * The capacity a store grows to from `cap`: the next power of two or the next
 * one and a half times one, so a store ends at most half over what it holds.
 * @param {number} cap the capacity outgrown, at least 1
 * @returns {number} the next capacity up
 */
const nextCapacity = (cap) => {
	const power = 1 << (31 - Math.clz32(cap));
	const between = power + (power >> 1);
	return cap < between ? between : power * 2;
};

/** @param {number} need minimum flat-buffer capacity */
const growListItems = (need) => {
	let cap = T._listItems.length || 4096;
	if (T._listItemGrowHint > cap) cap = T._listItemGrowHint;
	T._listItemGrowHint = 0;
	while (cap < need) cap = nextCapacity(cap);
	const next = new Int32Array(cap);
	next.set(T._listItems);
	T._listItems = next;
};

/** @param {number} need minimum capacity */
const growNodeColumns = (need) => {
	let cap = T._nodeCapacity || 4096;
	if (T._nodeGrowHint > cap) cap = T._nodeGrowHint;
	T._nodeGrowHint = 0;
	while (cap < need) cap = nextCapacity(cap);
	const ty = new Uint8Array(cap);
	ty.set(T._types);
	T._types = ty;
	const st = new Int32Array(cap);
	st.set(T._starts);
	T._starts = st;
	const en = new Int32Array(cap);
	en.set(T._ends);
	T._ends = en;
	const a0 = new Int32Array(cap);
	a0.set(T._aux0);
	T._aux0 = a0;
	const a1 = new Int32Array(cap);
	a1.set(T._aux1);
	T._aux1 = a1;
	const fl = new Uint8Array(cap);
	fl.set(T._flags);
	T._flags = fl;
	const ls = new Int32Array(cap);
	ls.set(T._listStarts);
	T._listStarts = ls;
	const ll = new Int32Array(cap);
	ll.set(T._listLengths);
	T._listLengths = ll;
	const bi = new Int32Array(cap);
	bi.set(T._bodyIdx);
	T._bodyIdx = bi;
	T._nodeCapacity = cap;
	if (S._ordinals.length < cap) {
		const or = new Int32Array(cap);
		or.set(S._ordinals);
		S._ordinals = or;
	}
};
/** @type {(type: number, start: number, end: number) => Node} */
const makeLeaf = (type, start, end) => {
	// Ids are 1-based, since a node ref is used in truthiness checks and 0 has to
	// stay "no node". Leaves never read the flag or list slots, which
	// `makeContainer` clears instead, keeping a leaf at three writes.
	const i = T._nodeCount + 1;
	if (i >= T._nodeCapacity) growNodeColumns(i + 1);
	T._types[i] = type;
	T._starts[i] = start;
	T._ends[i] = end;
	T._nodeCount = i;
	S._ordinals[i] = ++S._ordinalCount;
	return i;
};
/** @type {(type: number, start: number, end: number) => Node} */
const makeContainer = (type, start, end) => {
	// `makeLeaf` written out: unoptimized code never inlines the call.
	const i = T._nodeCount + 1;
	if (i >= T._nodeCapacity) growNodeColumns(i + 1);
	T._types[i] = type;
	T._starts[i] = start;
	T._ends[i] = end;
	T._nodeCount = i;
	S._ordinals[i] = ++S._ordinalCount;
	T._flags[i] = 0;
	// WHY: clearing the content-span length stops a reused id exposing a previous
	// node's children, and suffices because content lists are flat spans.
	// `blockStart` (aux1) is deliberately not defaulted: only at-rules and
	// qualified rules carry a block and they set it on every return path.
	// `blockEnd` is not stored at all - a block rule's `end` is its `blockEnd`.
	T._listLengths[i] = 0;
	// The body slot is read only for rules (the walk guards on type), so only
	// rules clear it - a recycled id must never expose a previous rule's body.
	if (type === NODE_TYPE_AT_RULE || type === NODE_TYPE_QUALIFIED_RULE) {
		T._bodyIdx[i] = 0;
	}
	return i;
};
// The types `makeContainer` builds, the only nodes whose list slots are
// written: a leaf's are a recycled id's leftovers, so it reads no children.
const HAS_CHILD_LIST = new Uint8Array(32);
// The types whose name slot (`_aux0`) holds where their name ends.
const HAS_NAME = new Uint8Array(32);
HAS_NAME[NodeType.AtRule] = 1;
HAS_NAME[NodeType.Declaration] = 1;
HAS_NAME[NodeType.Function] = 1;
for (const type of [
	NodeType.Stylesheet,
	NodeType.AtRule,
	NodeType.QualifiedRule,
	NodeType.Declaration,
	NodeType.SimpleBlock,
	NodeType.Function
]) {
	HAS_CHILD_LIST[type] = 1;
}
// The `Field` a type's child list is read as (0 for the types without one).
const LIST_FIELD = new Uint8Array(32);
LIST_FIELD[NodeType.Stylesheet] = Field.rules;
LIST_FIELD[NodeType.AtRule] = Field.prelude;
LIST_FIELD[NodeType.QualifiedRule] = Field.prelude;
LIST_FIELD[NodeType.Declaration] = Field.value;
LIST_FIELD[NodeType.SimpleBlock] = Field.value;
LIST_FIELD[NodeType.Function] = Field.value;

/**
 * A rule's block declarations as a fresh array; for the minifier and printer,
 * which reorder and merge them. Empty on a streamed block.
 * @param {Node} n node
 * @returns {Declaration[] | null} the declarations (null without a block)
 */
const declarationsOf = (n) => {
	const bi = T._bodyIdx[n];
	if (bi === 0) return null;
	/** @type {Declaration[]} */
	const decls = [];
	const length = T._listItems[bi];
	for (let k = 1; k <= length; k++) decls.push(T._listItems[bi + k]);
	return decls;
};

/**
 * The rules nested in a rule's block, as {@link declarationsOf} reads them.
 * @param {Node} n node
 * @returns {Rule[] | null} the rules (null without a block)
 * @experimental exposed as `webpack.css.syntax.parser.rulesOf`; unstable API
 */
const rulesOf = (n) => {
	const type = T._types[n];
	if (type !== NODE_TYPE_AT_RULE && type !== NODE_TYPE_QUALIFIED_RULE) {
		return null;
	}
	const bi = T._bodyIdx[n];
	if (bi === 0) return null;
	/** @type {Rule[]} */
	const rules = [];
	const from = bi + 1 + T._listItems[bi];
	const to = from + T._listItems[bi - 1];
	for (let k = from; k < to; k++) rules.push(T._listItems[k]);
	return rules;
};

/**
 * @param {Node} n node
 * @returns {boolean} whether a declaration is `!important`
 */
const isImportant = (n) => (T._flags[n] & Flag.important) !== 0;

// Raw token value (the lazy `Token.value` form): hash / at-keyword drop their
// one-char prefix, url uses its content range. Shared by the parser's
// mid-parse reads and the accessor.
/**
 * @param {number} i node id
 * @returns {string} raw token value
 */
const valueOf = (i) => {
	const ty = T._types[i];
	if (ty === NodeType.Hash || ty === NodeType.AtKeyword) {
		return S._input.slice(T._starts[i] + 1, T._ends[i]);
	}
	if (ty === NodeType.Url) return S._input.slice(T._aux0[i], T._aux1[i]);
	return S._input.slice(T._starts[i], T._ends[i]);
};
/** @type {(r: Node, body: number) => void} */
const setBody = (r, body) => {
	T._bodyIdx[r] = body + 1;
};
/** @type {(r: Node) => number} */
const nodeTypeOf = (r) => T._types[r];

/**
 * Forget the texts and names plugins gave nodes, whose ids are about to be reused.
 * @returns {void}
 */
const forgetGivenTexts = () => {
	if (S._tokenTexts.size !== 0) S._tokenTexts.clear();
	if (S._givenNames.size !== 0) S._givenNames.clear();
};

/**
 * Start a parse into the store: point it at this source, reset the node /
 * flat cursors so nodes accumulate from id 1, and clear skip state (`grammar`
 * sets its own afterwards; `parseA*` leave it off to build the full tree).
 * @param {string} input source
 * @param {LocConverter} lc loc converter
 * @param {CssParseOptions["parseError"]=} parseError parse-error callback; `parseA*` clear it when the parse ends
 * @param {string=} originalInput the source before its NULs read as U+FFFD, which `source` and `textOf` slice
 */
const setupParse = (input, lc, parseError, originalInput = input) => {
	// A direct parse runs at depth 0; read-only unless the last one left work.
	if (S._grammarDepth === 0) {
		S._directParseDepth++;
		if (lentTree !== null || !S._parsedHeld) beginParse();
	}
	S._parseError = parseError;
	if (S._parseErrorsSeen.size > 0) S._parseErrorsSeen.clear();
	S._input = input;
	S._originalInput = originalInput;
	S._sourceEnd = input.length;
	S._openCommentStart = -1;
	S._locConverter = lc;
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	S._ordinalCount = 0;
	if (S._ordinals.length < T._nodeCapacity) {
		S._ordinals = new Int32Array(T._nodeCapacity);
	}
	// A parse that threw left its open blocks' children behind.
	S._childTop = 0;
	// WHY: its columns are held until here too, and only a walk hands large ones
	// back when it ends. An input makes a node a character at most and growth at
	// most doubles, so columns over four times this input's length are ones it
	// could not have grown: another input's, released rather than kept for good.
	const reach = 4 * input.length;
	if (T._nodeCapacity > SHRINK_CAPACITY && T._nodeCapacity > reach) {
		T._nodeCapacity = 0;
		releaseColumns();
	}
	if (T._listItems.length > SHRINK_CAPACITY && T._listItems.length > reach) {
		T._listItems = EMPTY_I32;
	}
	S._skipTypes = NO_SKIP_TYPES;
	S._skipActive = false;
	S._skipSelectorPrelude = false;
	S._skipAtRulePrelude = false;
	S._readsPlainPreludes = false;
	S._plainPreludes.length = 0;
	// Only `grammar` re-enables it (after this call); the standalone `parseA*`
	// entry points never print, so they must not inherit a previous parse's flag.
	S._printing = false;
	// A visitor throw or `stop()` mid-walk can leave a count set; never carry it over.
	S._within.fill(0);
	S._frameWithin.fill(0);
	S._inSupportsPrelude = false;
	S._inSupportsSelector = false;
	S._inStyleAttribute = false;
	S._beautifyLineBreak = "";
	S._beautifyLastSourceEnd = -1;
	S._beautifyLineBreakMark = -1;
	S._originalSpans = null;
	S._inMediaConditionPrelude = false;
	S._inAtRulePrelude = false;
	S._beautifyMediaPrelude = false;
	S._beautifyHeaderName = "";
	S._beautifySelectorPrelude = false;
	S._inPropertyRule = false;
	S._inFunctionRule = false;
	S._inFeatureValuesRule = false;
	S._inKeyframesRule = false;
	S._inIcssRule = false;
	S._moduleValueNames = null;
	S._inCustomProperty = false;
	S._inSubstitutedValue = false;
	S._inColorOperand = false;
	S._foldingColorChannel = false;
	S._substitutionSpanFrom = -1;
	S._substitutionSpanTo = -1;
	S._substitutionSpanHas = false;
	S._substitutionSearchFrom = -1;
	S._substitutionSearchOpening = -1;
	S._escapeSearchFrom = -1;
	S._escapeSearchAt = -1;
	S._mathFunctionDepth = 0;
	S._steppedFunctionDepth = 0;
	S._convertLengthUnits = false;
	S._assumeUtf8 = false;
	S._convertApproximateColors = false;
	S._unusedSymbols = null;
	S._unusedRules = null;
	S._pseudoClasses = null;
	S._mergingDistantRules = false;
	// Cleared rather than replaced: the print's own `finally` empties them, so
	// this is the belt to that brace and allocates nothing per parse.
	S._distantRules.clear();
	S._distantSelectors.clear();
	S._distantAtRules.clear();
	S._distantAtRuleFolded = false;
	S._lentPiece = null;
	S._lentPieces = new Set();
	S._deferredKeySpan = null;
	S._deferredKeyTaken = null;
	S._distantDeclaredAt.clear();
	S._distantTypedDeclaredAt.clear();
	S._distantTypeDeclaredAt.clear();
	S._distantSeq = 0;
	S._transforms = DEFAULT_TRANSFORMS;
	S._keyframeRenames = null;
	S._zIndexRenames = null;
	if (S._spellings.size !== 0) S._spellings.clear();
	forgetGivenTexts();
	S._exitNode = -1;
	S._exitSpelling = undefined;
	S._exitBody = undefined;
	S._exitName = undefined;
	S._exitValue = undefined;

	S._commentsKept = "some";
	S._rewriteCustomProperties = false;
	S._openCustomValue = null;
	S._eofPrinted = "";
	S._eofOpen = "";
	S._dropOverriddenDeclarations = false;
	S._unitScale = ABSOLUTE_UNIT_SCALE;
	// Back to what the module loads with, so no parse inherits a target of its own.
	S._targetAllows = ALLOWS_ALL;
	S._lowering = null;
	S._oldTokenizer = false;
	S._tridentTarget = false;
	S._loweringNesting = false;
	S._addedSource = -1;
	S._customNames = null;
	S._loweringLightDark = false;
	S._lightDarkUsed = false;
	S._layersGathered = false;
	S._charsetPiece = -1;
	S._colorFallbacksNeeded = false;
	// Only printing reads it, so `grammar` scans for what it guards then.
	S._prologueOpen = false;
	// Read only while lowering `light-dark()`, which is where it is computed.
	S._sourceNamesLightDark = false;
	S._valueDeclaration = null;
	S._keywordOnlyFor = -1;
	S._keywordOnly = false;
	S._brokenValueFor = -1;
	S._brokenValue = false;
};

/**
 * Hand the node columns back: each is replaced by an empty view, so what this
 * parse grew is collectable and every column goes together - one place to add
 * a new one to, rather than two that have to agree.
 * @returns {void}
 */
const releaseColumns = () => {
	T._types = EMPTY_U8;
	T._starts = EMPTY_I32;
	T._ends = EMPTY_I32;
	T._aux0 = EMPTY_I32;
	T._aux1 = EMPTY_I32;
	T._flags = EMPTY_U8;
	T._listStarts = EMPTY_I32;
	T._listLengths = EMPTY_I32;
	T._bodyIdx = EMPTY_I32;
	S._childStack = EMPTY_I32;
	S._ordinals = EMPTY_I32;
	clearRuleEntries();
	S._ruleEntries = [];
};

/**
 * Refuse a direct parse while a `grammar` run is active: its nodes are read
 * through `A`, which reads the tree that run is walking, so the parse would
 * overwrite it. `process` gives a nested run a tree of its own.
 * @param {string} name the entry that was called
 * @returns {never} nothing; it always throws
 */
const refuseDuringRun = (name) => {
	// A parse's callbacks run mid-parse, outside any run that could park it.
	throw new Error(
		S._directParseDepth !== 0
			? `css syntax: ${name} was called from a CSS parse's callback; call it once the parse returns`
			: `css syntax: ${name} was called during a CSS process run; nest the work with a SourceProcessor process instead`
	);
};

// Identifier escape and unescape, over the raw text of an `<ident-token>` or any
// slice carrying escapes: `escapeIdentifier` makes a conformant token out of any
// string, and `unescapeIdentifier` reverses tokenizer-time escapes.

const regexSingleEscape = /[ -,./:-@[\]^`{-~]/;
const regexExcessiveSpaces = /(^|\\+)?(\\[A-F0-9]{1,6}) (?![a-fA-F0-9 ])/g;
// ASCII escape class per char code: 0 = pass through, 1 = `\<char>` single
// escape, 2 = `\HEX ` (control chars). Built from the original predicates so
// behaviour is identical; replaces two regex tests per character with one load.
const ESCAPE_CLASS_HEX = 2;
const ESCAPE_CLASS_SINGLE = 1;
const escapeClassTable = new Uint8Array(128);
for (let i = 0; i < 128; i++) {
	const ch = String.fromCharCode(i);
	// Every control code point, as cssesc writes them: one is no ident code
	// point, so written raw it would end the identifier there.
	// eslint-disable-next-line no-control-regex -- the control code points are what is matched
	escapeClassTable[i] = /[\u0001-\u001F\u007F]/.test(ch)
		? ESCAPE_CLASS_HEX
		: ch === "\\" || regexSingleEscape.test(ch)
			? ESCAPE_CLASS_SINGLE
			: 0;
}

/**
 * Returns escaped identifier.
 * @param {string} str string
 * @returns {string} escaped identifier
 */
const escapeIdentifierUncached = (str) => {
	let output = "";
	// Flush safe runs in bulk: only escaped chars break the run, so an
	// identifier needing no escapes returns `str` unchanged (no allocation).
	let lastFlush = 0;
	let needSpaceFix = false;
	for (let i = 0; i < str.length; i++) {
		const cc = str.charCodeAt(i);
		const cls = cc < 128 ? escapeClassTable[cc] : 0;
		if (cls === 0) continue;
		output += str.slice(lastFlush, i);
		if (cls === ESCAPE_CLASS_SINGLE) {
			output += `\\${str[i]}`;
		} else {
			output += `\\${cc.toString(16).toUpperCase()} `;
			needSpaceFix = true;
		}
		lastFlush = i + 1;
	}
	output = lastFlush === 0 ? str : output + str.slice(lastFlush);

	// `-` and digits are class 0 (never escaped above), so testing `str`'s lead
	// char codes is equivalent to regexes over `output` - and keeps the common
	// nothing-to-do call regex-free.
	const first = str.charCodeAt(0);
	// A lone `-` is no identifier either, and `\-` is.
	if (
		first === CC_HYPHEN_MINUS &&
		(str.length === 1 ||
			str.charCodeAt(1) === CC_HYPHEN_MINUS ||
			isDigit(str.charCodeAt(1)))
	) {
		output = `\\-${output.slice(1)}`;
	} else if (isDigit(first)) {
		// A leading digit becomes `\3<digit> `, another `\HEX ` run to clean up.
		output = `\\3${str.charAt(0)} ${output.slice(1)}`;
		needSpaceFix = true;
	}

	// A space after a `\HEX` escape not followed by a hex digit is redundant. Only
	// the `\HEX ` runs above emit one, so the scan is skipped when none were, and
	// it needs an even number of preceding backslashes.
	if (needSpaceFix) {
		output = output.replace(
			regexExcessiveSpaces,
			/**
			 * Drops the space after one `\\HEX` escape, where it is safe to.
			 * @param {string} $0 the escape and its space
			 * @param {string | undefined} $1 the backslashes before the escape
			 * @param {string} $2 the escape
			 * @returns {string} the escape, without the space where it can go
			 */
			($0, $1, $2) => {
				/* istanbul ignore if -- @preserve: this escaper never emits an odd run of backslashes before a `\HEX` escape (literal `\` is doubled) */
				if ($1 && $1.length % 2) {
					// It's not safe to remove the space, so don't.
					return $0;
				}

				// Strip the space.
				return ($1 || "") + $2;
			}
		);
	}

	return output;
};

// Cacheable per `compiler.root` - CssParser binds once per parse via
// `.bindCache(...)` and reuses for every identifier.
const escapeIdentifier = makeCacheable(escapeIdentifierUncached);

/**
 * Write a name the shortest way that still names it: as `escapeIdentifier` does,
 * except that a leading `--` starts an identifier by itself and needs no escape.
 * @param {string} name the name, escapes resolved
 * @returns {string} the name, escaped where it has to be
 */
const escapeName = (name) =>
	name.startsWith("--")
		? `--${escapeIdentifier(name.slice(2))}`
		: escapeIdentifier(name);

/**
 * Whether an ident's name starts with `--`, read off its source: `\2d -x` is
 * `--x` (§4.3.7), so a `\` in the first two code points is decoded to tell.
 * @param {string} input source
 * @param {number} start where the ident starts
 * @param {number} end where its name ends
 * @returns {boolean} true for a name spelling `--` first
 */
const identStartsWithDashes = (input, start, end) => {
	const first = input.charCodeAt(start);
	if (first !== CC_REVERSE_SOLIDUS) {
		if (first !== CC_HYPHEN_MINUS) return false;
		const second = input.charCodeAt(start + 1);
		if (second === CC_HYPHEN_MINUS) return true;
		if (second !== CC_REVERSE_SOLIDUS) return false;
	}
	return unescapeIdentifier(input.slice(start, end)).startsWith("--");
};

/**
 * A string token's text with its quotes taken off. §4.3.5 returns the token at
 * end of input too, and that one has no closing quote to take off - nor does one
 * an odd run of backslashes escaped.
 * @param {string} v the string token's raw text
 * @returns {string} the text the quotes hold
 */
const stringContent = (v) => {
	let end = v.length;
	if (end > 1 && v.charCodeAt(end - 1) === v.charCodeAt(0)) {
		let slashes = 0;
		while (
			end - 2 - slashes >= 1 &&
			v.charCodeAt(end - 2 - slashes) === CC_REVERSE_SOLIDUS
		) {
			slashes++;
		}
		if (slashes % 2 === 0) end--;
	}
	return v.slice(1, end);
};

/**
 * A string token's value - `unescapeIdentifierUncached` with the two meanings §4.3.5
 * gives a `\` that §4.3.7 does not: before a newline it is a line continuation
 * and at end of input it names nothing, so both spell nothing rather than a `\`.
 * @param {string} str the string's text, its quotes removed
 * @returns {string} the value the string holds
 */
const unescapeStringValue = (str) => {
	const first = str.indexOf("\\");
	if (first === -1) return str;
	let ret = "";
	let lastFlush = 0;
	for (let i = first; i < str.length; i++) {
		if (str.charCodeAt(i) !== CC_REVERSE_SOLIDUS) continue;
		ret += str.slice(lastFlush, i);
		// Read before the newline test, so the `\` closing a hex escape is the one
		// that opens a continuation rather than the digits' own terminator.
		const gobbled = gobbleHex(str, i + 1);
		const next = str.charCodeAt(i + 1);
		if (gobbled !== undefined) {
			ret += gobbled[0];
			i += gobbled[1];
		} else if (next === CC_REVERSE_SOLIDUS) {
			ret += "\\";
			i += 1;
		} else if (next === CC_CARRIAGE_RETURN) {
			// A CRLF is the one newline the pair spells.
			i += str.charCodeAt(i + 2) === CC_LINE_FEED ? 2 : 1;
		} else if (next === CC_LINE_FEED || next === CC_FORM_FEED) {
			i += 1;
		}
		// Otherwise the `\` is dropped - an escaped character flushes with the run
		// after it, and one the input ran out of leaves nothing to flush.
		lastFlush = i + 1;
	}
	return ret + str.slice(lastFlush);
};

/**
 * Fold an at-keyword's source spelling to the name the tokenizer read it as, so
 * a name written with escapes is looked up as the one it spells. Unescaping
 * comes first because `asciiLowercaseName` refuses a name still carrying one.
 * @param {string} raw the name as written, the `@` excluded
 * @returns {string} the name a table is looked up by
 */
const atKeyword = (raw) => asciiLowercaseName(unescapeIdentifier(raw));

// An at-keyword as it may be written: a hex escape ends at a whitespace the name
// does not carry, so this is no single class - and that whitespace is CSS's five
// rather than `\s`, which swallows U+00A0, an ident code point a name keeps.

// WHY: the hex escape is pinned to six digits or to fewer with no hex digit
// after it, and the other escape excludes hex, so the two cannot repartition
// the same run - ambiguous alternatives took 8s on a 60-character opener.
const AT_RULE_NAME_SOURCE = String.raw`(?:\\(?:[\da-f]{6}|[\da-f]{1,5}(?![\da-f]))[ \t\n\r\f]?|\\[^\n\da-f]|[^ \t\n\r\f({;\\])+`;

/**
 * Where an at-keyword's name, started right after its `@`, ends: a run of
 * letters, digits, `_` and `-`, with each escape gobbled whole (an escaped `@`
 * is part of the name, not the start of another at-keyword).
 * @param {string} text the text holding the name
 * @param {number} from the offset right after the `@`
 * @returns {number} the offset past the name
 */
const atKeywordNameEnd = (text, from) => {
	let pos = from;
	for (;;) {
		const cc = text.charCodeAt(pos);
		if (cc === CC_REVERSE_SOLIDUS) {
			const gobbled = gobbleHex(text, pos + 1);
			pos += gobbled === undefined ? 2 : 1 + gobbled[1];
			continue;
		}
		if (
			!isLetter(cc) &&
			!isDigit(cc) &&
			cc !== CC_LOW_LINE &&
			cc !== CC_HYPHEN_MINUS
		) {
			return pos;
		}
		pos++;
	}
};

/**
 * Whether a text writes an at-rule one of `names` names, under any spelling of
 * it. Every `@` is reached by a native search, so the bytes between them cost
 * nothing here and an at-keyword is a few hundred per sheet.
 * @param {string} text the text to scan
 * @param {Set<string>} names the names asked about, unescaped and lowercased
 * @returns {boolean} true where the text names one of them
 */
const namesAtRule = (text, names) => {
	for (let at = text.indexOf("@"); at !== -1; at = text.indexOf("@", at)) {
		const pos = atKeywordNameEnd(text, at + 1);
		// An `@` inside the name is an escaped one starting a name that ends here
		// too; only the last can match, as no name asked about carries an `@`.
		const last = text.lastIndexOf("@", pos - 1);
		if (names.has(atKeyword(text.slice(last + 1, pos)))) return true;
		at = pos;
	}
	return false;
};

// Per-parse walk state on the tree (`S`), as with `_skip*`, so the walk functions
// below are module-level constants: one identity across parses keeps the
// recursive call sites monomorphic and allocates no closure per parse.

/**
 * Kept out of the loops firing visitors: inline, those cost a walk nothing.
 * @template T
 * @param {T} error what the visitor the walk is at threw
 * @returns {T} it, naming the node
 */
const locateError = (error) =>
	require("../util/locateVisitorError")(error, visitorPath, NodeType);

// Comments reach the visitor map as `NodeType.Comment`, firing during
// tokenization in source order on a transient store node - only while a
// comment visitor is registered, not interleaved with the walk.
/** @type {(input: string, start: number, end: number) => number} */
const grammarOnComment = (_src, start, end) => {
	// `stop()` from a visitor drops the bucket while the node it is in still
	// tokenizes, so a comment after it reaches here with none.
	if (S._commentBucket === undefined) return end;
	const node = makeLeaf(NodeType.Comment, start, end);
	S._walkNode = node;
	S._walkParent = null;
	S._walkIndex = 0;
	const bucket = S._commentBucket;
	const e = bucket.enter;
	try {
		for (let i = 0; i < e.length; i++) e[i](visitorPath);
	} catch (error) {
		throw locateError(error);
	}
	const x = bucket.exit;
	try {
		for (let i = 0; i < x.length; i++) x[i](visitorPath);
	} catch (error) {
		throw locateError(error);
	}
	return end;
};

// #region edits

/** @type {typeof import("./syntax-editor") | undefined} */
let editor;

/**
 * Only a visitor's edit reads it, which a read-only walk never makes.
 * @returns {typeof import("./syntax-editor")} the edits that write the tree
 */
const getEditor = () => editor || (editor = require("./syntax-editor"));

/** @type {typeof import("../util/SourceProcessor").TextEdits | undefined} */
let textEdits;

/**
 * Only a copy run's visitor edits text, which no other run makes.
 * @returns {typeof import("../util/SourceProcessor").TextEdits} the edits a copy run records
 */
const getTextEdits = () =>
	textEdits || (textEdits = require("../util/SourceProcessor").TextEdits);

/**
 * @param {Node} n a node
 * @returns {number[]} the fields it holds nodes in, in walk order
 */
const fieldsOf = (n) => {
	const type = T._types[n];
	if (n === S._editSheet) return [Field.rules];
	if (type === NodeType.AtRule || type === NodeType.QualifiedRule) {
		return T._bodyIdx[n] === 0
			? [Field.prelude]
			: [Field.prelude, Field.declarations, Field.rules];
	}
	return HAS_CHILD_LIST[type] === 1 ? [Field.value] : [];
};

/**
 * @param {Node} n a node
 * @param {number} field one of its `Field`s
 * @returns {Node[]} what the field holds: the stylesheet's own array, a fresh one otherwise
 */
const fieldItems = (n, field) => {
	if (n === S._editSheet) return S._sheetRules;
	if (field === Field.declarations) return declarationsOf(n) || [];
	if (field === Field.rules) return rulesOf(n) || [];
	return materializeList(n);
};

/**
 * Writes a block at the end of the flat buffer, as `sealBody` lays one out.
 * @param {Node[]} declarations its declarations
 * @param {Node[]} rules its rules
 * @returns {number} the body, as `_bodyIdx` holds it
 */
const appendBody = (declarations, rules) => {
	const start = T._listItemTop;
	const count = declarations.length + rules.length;
	if (start + 2 + count > T._listItems.length) {
		growListItems(start + 2 + count);
	}
	const items = T._listItems;
	items[start] = rules.length;
	items[start + 1] = declarations.length;
	for (let k = 0; k < declarations.length; k++) {
		items[start + 2 + k] = declarations[k];
	}
	for (let k = 0; k < rules.length; k++) {
		items[start + 2 + declarations.length + k] = rules[k];
	}
	T._listItemTop = start + 2 + count;
	return start + 1;
};

/**
 * Gives a rule a block written anew, so its declarations and rules can change
 * length in place.
 * @param {Node} n the rule
 * @param {Node[]} declarations its declarations
 * @param {Node[]} rules the rules nested in it
 * @returns {void}
 */
const rewriteBody = (n, declarations, rules) => {
	T._bodyIdx[n] = appendBody(declarations, rules);
};

/**
 * Writes a node's text anew where an edit left its span not spelling it, so
 * every reader of the source reads what it holds.
 * @param {Node} n the node
 * @returns {void}
 */
const settle = (n) => {
	if (S._staleNodes.has(n)) getEditor().settle(editedTree, n);
};

/**
 * @param {number} offset an offset into the input
 * @returns {number} where the text there was read from before it was written anew
 */
const formerOffset = (offset) => originalOffset(offset, S._moves);

/**
 * Stands in for a hook `syntax-parser.js` installs as it loads.
 * @returns {never} nothing; it always throws
 */
const parserNotLoaded = () => {
	throw new Error("css syntax: the parser has not loaded");
};

/**
 * The tree as the edits in `./syntax-editor` read and write it: every read
 * of the columns and the parse they make goes through it.
 * @type {CssEditedTree}
 */
const editedTree = {
	get ctx() {
		return /** @type {EditContext} */ (S._editContext);
	},
	get sheet() {
		return S._editSheet;
	},
	get inStyleAttribute() {
		return S._inStyleAttribute;
	},
	get input() {
		return S._input;
	},
	get sourceEnd() {
		return S._sourceEnd;
	},
	set sourceEnd(at) {
		S._sourceEnd = at;
	},
	get staleNodes() {
		return S._staleNodes;
	},
	get moves() {
		return S._moves;
	},
	get eofChain() {
		return S._eofChain;
	},
	type: (n) => T._types[n],
	start: (n) => T._starts[n],
	end: (n) => T._ends[n],
	nameEnd: (n) => T._aux0[n],
	blockStart: (n) => T._aux1[n],
	setStart: (n, at) => {
		T._starts[n] = at;
	},
	setEnd: (n, at) => {
		T._ends[n] = at;
	},
	setNameEnd: (n, at) => {
		T._aux0[n] = at;
	},
	setBlockStart: (n, at) => {
		T._aux1[n] = at;
	},
	shift: (n, delta) => {
		const i = n;
		const type = T._types[i];
		T._starts[i] += delta;
		T._ends[i] += delta;
		if (HAS_NAME[type] === 1 || type === NodeType.Url) T._aux0[i] += delta;
		if (
			(type === NodeType.Url ||
				type === NodeType.AtRule ||
				type === NodeType.QualifiedRule) &&
			T._aux1[i] !== -1
		) {
			T._aux1[i] += delta;
		}
	},
	takeSpan: (n, from) => {
		const i = n;
		const k = from;
		T._starts[i] = T._starts[k];
		T._ends[i] = T._ends[k];
		T._aux0[i] = T._aux0[k];
		T._aux1[i] = T._aux1[k];
	},
	forgetName: (n) => {
		T._flags[n] &= ~(FLAG_PROPERTY_ID_READ | FLAG_NAME_ESCAPED);
	},
	flag: (flag, n) => A.flag(flag, n),
	writeFlag: (flag, on, n) => {
		const i = n;
		if (on) T._flags[i] |= flag;
		else T._flags[i] &= ~flag;
	},
	holdsList: (type) => HAS_CHILD_LIST[type] === 1,
	hasName: (type) => HAS_NAME[type] === 1,
	listOf: (n) => materializeList(n),
	declarationsOf,
	rulesOf,
	unitOf: (n) => unitOf(n),
	fieldsOf,
	itemsOf: fieldItems,
	writeList: (n, list) => {
		// A list in the flat buffer is written anew at its end.
		const i = n;
		const start = T._listItemTop;
		if (start + list.length > T._listItems.length) {
			growListItems(start + list.length);
		}
		for (let k = 0; k < list.length; k++) {
			T._listItems[start + k] = list[k];
		}
		T._listItemTop = start + list.length;
		T._listStarts[i] = start;
		T._listLengths[i] = list.length;
	},
	writeBody: rewriteBody,
	append: (text) => {
		S._input += text;
		S._originalInput += text;
		// What the searches found missing up to the end may stand in the text.
		S._substitutionSearchFrom = -1;
		S._substitutionSearchOpening = -1;
		S._escapeSearchFrom = -1;
		S._escapeSearchAt = -1;
	},
	parseFragment: parserNotLoaded,
	formerOffset,
	escapeIdentifier,
	escapeName
};

/**
 * @param {Node} parent a node
 * @param {Node} node a node it holds
 * @param {number} index where it stands among all of them, as they were read
 * @returns {number} where it stands in its own field
 */
const indexInField = (parent, node, index) => {
	if (S._edited) {
		const { tree } = /** @type {EditContext} */ (S._editContext);
		const at = tree.locate(parent, node);
		return at === undefined ? index : at.index;
	}
	if (parent === S._editSheet) return 0;
	const body = T._types[parent];
	if (body !== NodeType.AtRule && body !== NodeType.QualifiedRule) return index;
	const prelude = T._listLengths[parent];
	if (index < prelude) return index;
	const declarations = T._listItems[T._bodyIdx[parent]];
	const inBody = index - prelude;
	return inBody < declarations ? inBody : inBody - declarations;
};

/**
 * The walk's steps, which `EditContext` takes over once a visitor edits.
 * @type {import("./syntax-editor").WalkSteps}
 */
const walkSteps = {
	root: () => S._editSheet,
	size: () => T._nodeCount,
	isNode: (node) => node > 0 && node <= T._nodeCount,
	childrenOf: (node) => {
		/** @type {Node[]} */
		const children = [];
		for (const field of fieldsOf(node)) {
			for (const item of fieldItems(node, field)) children.push(item);
		}
		return children;
	},
	place: (node, index, exiting) => {
		const { parents } = /** @type {EditContext} */ (S._editContext);
		const parent = parents.length === 0 ? 0 : parents[parents.length - 1];
		S._walkNode = node;
		S._walkParent = parent === 0 || parent === S._editSheet ? null : parent;
		S._walkIndex = parent === 0 ? 0 : indexInField(parent, node, index);
		S._exiting = exiting;
		if (exiting) settle(node);
		S._within.fill(0);
		for (const holder of parents) S._within[T._types[holder]]++;
	},
	current: () => S._walkNode,
	exiting: () => S._exiting,
	printing: () => S._stream.writer !== undefined,
	halted: () => S._walkStopped && S._stream.writer === undefined,
	began: () => {
		S._edited = true;
		S._visitsBeforePrint = S._stream.writer !== undefined;
	},
	// A node an edit adds to one the walk is done with is walked whole here,
	// the walk's own functions keeping what they read on the way down.
	enter: (node, index) => {
		const type = T._types[node];
		const parent = /** @type {EditContext} */ (S._editContext).holderOf(node);
		const holder = parent === S._editSheet ? null : parent;
		if (
			type === NodeType.AtRule ||
			type === NodeType.QualifiedRule ||
			type === NodeType.Declaration
		) {
			walkRule(node, holder, index, S._stream.writer);
		} else {
			walkValue(node, holder, index, S._stream.writer);
		}
		return false;
	},
	exit: () => {},
	print: () => {},
	suspend: () => {
		const node = S._walkNode;
		const parent = S._walkParent;
		const index = S._walkIndex;
		const exiting = S._exiting;
		S._exiting = false;
		return () => {
			S._walkNode = node;
			S._walkParent = parent;
			S._walkIndex = index;
			S._exiting = exiting;
		};
	}
};

/**
 * @returns {EditContext} the run's edits, made on first use, reading the top-level node's tree
 */
const getEditContext = () => {
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedTree, walkSteps),
			[]
		);
	}
	if (S._editSheet === 0) {
		S._editSheet = makeContainer(NodeType.Stylesheet, 0, 0);
		S._sheetRules =
			S._blockContentsNodes !== null
				? S._blockContentsNodes
				: [S._topLevelNode];
	}
	return S._editContext;
};

/**
 * The edits, where they are made: in a walk of a top-level node's tree.
 * @param {string} member the path member making the edit, for the error
 * @returns {EditContext} the edits
 */
const editWalk = (member) => {
	getTextEdits().refuseTreeEdit("css", member);
	// A comment's visitor, and a block too big to hold whole, fire as it parses.
	if (S._topLevelNode === 0) {
		throw new Error(
			S._walkNode !== 0 && T._types[S._walkNode] === NodeType.Comment
				? `css syntax: path.${member}() cannot edit from a Comment's visitor, which fires as the source is read`
				: `css syntax: path.${member}() edits only a tree a SourceProcessor run walks, and not a block of over ${STREAM_MIN_NODES} nodes, walked as it parses`
		);
	}
	if (S._keptWalkOnly) {
		throw new Error(
			`css syntax: path.${member}() edits a kept tree only during a print, which then consumes it`
		);
	}
	const context = getEditContext();
	// Read before an edit moves what the input ran out in.
	if (S._eofChain.size === 0 && T._ends[S._topLevelNode] === S._sourceEnd) {
		getEditor().noteEofChain(editedTree, S._topLevelNode);
	}
	const writer = S._stream.writer;
	if (writer !== undefined && writer.options.mode === "beautify") {
		if (S._originalSpans === null) S._originalSpans = new Map();
		noteOriginalSpans(S._topLevelNode);
	}
	context.start();
	return context;
};

/**
 * Remember authored boundaries before an edit rebuilds their token gaps.
 * @param {Node} node the subtree about to be edited
 * @returns {void}
 */
const noteOriginalSpans = (node) => {
	const spans = /** @type {Map<Node, [number, number, number, number]>} */ (
		S._originalSpans
	);
	if (spans.has(node)) return;
	spans.set(node, [
		T._starts[node],
		T._ends[node],
		T._aux0[node],
		T._aux1[node]
	]);
	for (const child of walkSteps.childrenOf(node)) noteOriginalSpans(child);
};

/**
 * Marks the kept tree a run reads as edited once an edit is made: the print
 * then consumes it. An edit that throws leaves it as it was.
 * @returns {void}
 */
const noteKeptEdit = () => {
	if (S._keptRun) S._keptEdited = true;
};

/**
 * Puts where the input ran out at a node's end, where it ran out in that node:
 * writing what holds it anew moved that on.
 * @param {Node} node the node read next
 * @returns {void}
 */
const restoreSourceEnd = (node) => {
	if (S._eofChain.has(node)) S._sourceEnd = T._ends[node];
};

/**
 * Walks the nodes an edit left in a field that the walk has not reached,
 * once a visitor edited the tree; the walk's own loop leaves off for it.
 * @param {Node} node the node
 * @param {number} field the `Field`
 * @param {PrintContext | undefined} writer the print context, when printing
 * @returns {void}
 */
const walkEditedField = (node, field, writer) => {
	const ctx = /** @type {EditContext} */ (S._editContext);
	const rules = field !== Field.value && field !== Field.prelude;
	ctx.walkRest(node, field, (child, index) => {
		ctx.mark(child, false);
		restoreSourceEnd(child);
		if (rules) walkRule(child, node, index, writer);
		else walkValue(child, node, index, writer);
	});
};

/**
 * Walks every field's nodes the walk has not reached, as a node it is in
 * finishes: what an edit put in a field the walk had left behind.
 * @param {Node} node the node
 * @param {PrintContext | undefined} writer the print context, when printing
 * @returns {void}
 */
const walkEditedFields = (node, writer) => {
	for (const field of fieldsOf(node)) walkEditedField(node, field, writer);
};

// #endregion

/**
 * `exitNode` once a visitor edited the tree: what an edit put where the walk
 * had been already is walked first, and a node an edit took out exits not.
 * @param {Node} node the finished node
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list
 * @param {CompiledVisitorBucket | undefined} b its visitor bucket, undefined where its `exit` visitors fired
 * @param {PrintContext | undefined} writer print context when printing, else undefined
 * @returns {void}
 */
const exitEditedNode = (node, parent, index, b, writer) => {
	const ctx = /** @type {EditContext} */ (S._editContext);
	if (ctx.isLeft(node)) return;
	walkEditedFields(node, writer);
	if (ctx.isLeft(node)) return;
	settle(node);
	if (b !== undefined) {
		S._walkNode = node;
		S._walkParent = parent;
		S._walkIndex = index;
		S._exiting = true;
		const x = b.exit;
		try {
			for (let i = 0; i < x.length; i++) x[i](visitorPath);
		} catch (error) {
			throw locateError(error);
		}
		S._exiting = false;
		if (ctx.isLeft(node)) return;
		walkEditedFields(node, writer);
		if (ctx.isLeft(node)) return;
		settle(node);
	}
	ctx.mark(node, true);
	if (writer === undefined || S._visitsBeforePrint) return;
	restoreSourceEnd(node);
	S._walkNode = node;
	S._walkParent = parent;
	S._walkIndex = index;
	firePrintVisitors(node, writer);
	writer.printNode(node, visitorPath);
};

/**
 * @param {Node} node a node whose `enter` visitors fired
 * @returns {boolean} whether one of them took it out of the tree, or moved it to be walked where it went
 */
const leftOnEnter = (node) =>
	S._edited && /** @type {EditContext} */ (S._editContext).isLeft(node);

/**
 * Whether a declaration's value is a token stream the engine holds as written,
 * which no rewrite may touch: a custom property's, and the few like it.
 * @param {CssPath} path the walk's accessors, at the declaration
 * @param {string} meaning the property name its escapes spell
 * @param {number} count how many component values the declaration holds
 * @returns {boolean} true when the value is opaque
 */
const isOpaqueValue = (path, meaning, count) =>
	meaning.startsWith("--") ||
	(S._inPropertyRule && asciiCaseInsensitiveMatch(meaning, "initial-value")) ||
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
 * Fire the plugins' enter visitors on a node about to print, before its
 * children do, so they can change what the children print.
 * @param {Node} node the node
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const firePrintEnter = (node, parent, index, writer) => {
	const b = S._printVisitors[T._types[node]];
	if (b === undefined || b.enter.length === 0) return;
	S._walkNode = node;
	S._walkParent = parent;
	S._walkIndex = index;
	const e = b.enter;
	for (let i = 0; i < e.length; i++) e[i](visitorPath, writer);
};

/**
 * Fire the plugins' print visitors on a node the path is bound to, so they
 * change it before it prints.
 * @param {Node} node the node about to print
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const firePrintVisitors = (node, writer) => {
	const b = S._printVisitors[T._types[node]];
	if (b === undefined) {
		S._exitNode = -1;
		return;
	}
	S._exitNode = node;
	S._exitSpelling = undefined;
	S._exitName = undefined;
	S._exitValue = undefined;
	const x = b.exit;
	for (let i = 0; i < x.length; i++) x[i](visitorPath, writer);
};

/**
 * A node's post-order tail, shared by `walkValue` / `walkRule`: fire its `exit`
 * visitors, then - when printing - its printer, so the print step lives in one
 * place instead of being repeated in each walker. Rebinds the path onto `node`
 * (descending into children moved it). `writer` undefined = walk only, no print.
 * @param {Node} node the finished node
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list
 * @param {CompiledVisitorBucket | undefined} b the node's visitor bucket
 * @param {PrintContext | undefined} writer print context when printing, else undefined
 */
const exitNode = (node, parent, index, b, writer) => {
	if (S._edited) {
		exitEditedNode(node, parent, index, b, writer);
		return;
	}
	if (b === undefined && writer === undefined) return;
	S._walkNode = node;
	S._walkParent = parent;
	S._walkIndex = index;
	if (b !== undefined && b.exit.length !== 0) {
		S._exiting = true;
		const x = b.exit;
		try {
			for (let i = 0; i < x.length; i++) x[i](visitorPath);
		} catch (error) {
			throw locateError(error);
		}
		S._exiting = false;
		// The first edit, made by one of them.
		if (S._edited) {
			exitEditedNode(node, parent, index, undefined, writer);
			return;
		}
	}
	if (writer !== undefined) {
		firePrintVisitors(node, writer);
		writer.printNode(node, visitorPath);
	}
};

// The letters those two sets' names start with, as a mask over `a`-`z`. Derived
// from the sets, so a name added to either is covered without touching this.
const MATH_NAME_FIRST_LETTERS = (() => {
	let mask = 0;
	for (const name of MATH_FUNCTIONS) mask |= 1 << (name.charCodeAt(0) - 0x61);
	for (const name of STEPPED_FUNCTIONS) {
		mask |= 1 << (name.charCodeAt(0) - 0x61);
	}
	return mask;
})();

/**
 * @param {number} start the name's first byte offset in `_input`
 * @returns {boolean} whether the name could be a math or stepped function's
 */
const mayBeMathFunction = (start) => {
	// ASCII-lowercased in place: only a letter lands in `a`-`z` this way, and an
	// escape or a digit starts neither set's names.
	const first = S._input.charCodeAt(start) | 0x20;
	if (first < 0x61 || first > 0x7a) return false;
	return (MATH_NAME_FIRST_LETTERS & (1 << (first - 0x61))) !== 0;
};

// The leaves the CSS printer writes as their source text, whitespace as `SEP`
// and an identifier or hash outside a value (`printVerbatimLeaf`).
const VERBATIM_LEAVES = new Uint8Array(32);
VERBATIM_LEAVES[NodeType.Whitespace] = 1;
VERBATIM_LEAVES[NodeType.Delim] = 1;
VERBATIM_LEAVES[NodeType.Comma] = 1;
VERBATIM_LEAVES[NodeType.Colon] = 1;
VERBATIM_LEAVES[NodeType.Ident] = 1;
VERBATIM_LEAVES[NodeType.Hash] = 1;
/** @type {PrintContext["_printer"] | null} */
let verbatimLeafPrinter = null;

/**
 * Name the printer that writes `VERBATIM_LEAVES` as their source text, so a
 * walk printing through it stores their text without calling it.
 * @param {PrintContext["_printer"]} printer the CSS printer
 * @returns {void}
 */
const setVerbatimLeafPrinter = (printer) => {
	verbatimLeafPrinter = printer;
};

/**
 * Store what the CSS printer writes for a `VERBATIM_LEAVES` node, without a
 * call through it: they are half the nodes a stylesheet holds. Most print as
 * their source, which the writer reads only once something asks for it.
 * @param {number} ty the node's type
 * @param {Node} node the node
 * @param {Node | null} parent its parent
 * @param {PrintContext} writer the print context
 * @returns {boolean} false to call the printer instead
 */
const printVerbatimLeaf = (ty, node, parent, writer) => {
	let fixed = takeSpelling(node);
	if (fixed === undefined && ty === NODE_TYPE_WHITESPACE) fixed = SEP;
	if (fixed !== undefined) {
		writer.printedAs(node, fixed);
		return true;
	}
	// An identifier is a keyword and a hash a color the printer may rewrite only
	// in a value, and their escapes are respelled anywhere.
	const ident = ty === NODE_TYPE_IDENT || ty === NODE_TYPE_HASH;
	if (ident && parent !== null && S._within[NODE_TYPE_DECLARATION] !== 0) {
		return false;
	}
	const i = node;
	const start = T._starts[i];
	const end = T._ends[i];
	// The end of the input is where `printedSource` resolves a trailing escape.
	if (end === S._sourceEnd) {
		const text = printedSource(node);
		// A `\` the input ends on is an escape (§4.3.8), so no delim is one here.
		if (ident && text.includes("\\")) return false;
		writer.printedAs(node, text);
		return true;
	}
	if (ident) {
		if (rangeHasEscape(start, end)) return false;
	} else if (
		end - start === 1 &&
		S._input.charCodeAt(start) === CC_REVERSE_SOLIDUS
	) {
		writer.printedAs(node, "\\\n");
		return true;
	}
	writer.printedSource(node, printedSource);
	return true;
};

/**
 * Walk a component-value subtree; children are already materialized. Fetches
 * the node's visitor bucket once (reused for enter + exit) and uses index
 * loops - `for...of` would allocate an iterator per node on this hot path. When
 * `writer` is given, fires this node's printer once its children and visitors are
 * done (post-order); the generic context owns everything the printer then does.
 * @param {Node} node component-value root
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list
 * @param {PrintContext | undefined} writer print context when printing, else undefined
 */
const walkValue = (node, parent, index, writer) => {
	const ty = T._types[node];
	const b = S._walkVisitors[ty];
	let skip = false;
	let held = false;
	if (b !== undefined && b.enter.length !== 0) {
		S._walkSkipped = false;
		S._walkNode = node;
		S._walkParent = parent;
		S._walkIndex = index;
		const e = b.enter;
		try {
			for (let i = 0; i < e.length; i++) e[i](visitorPath);
		} catch (error) {
			throw locateError(error);
		}
		skip = S._walkSkipped;
		S._walkSkipped = false;
		if (leftOnEnter(node)) return;
		held = skip && writer !== undefined;
		if (held) skip = holdSkippedVisitors();
	}
	// Everything below a math function is a math expression, `(...)` groups
	// included, so the depth rides the recursion as `_within` does - and still
	// counts this node while its own printer runs, which joins its children.
	let enteredMath = false;
	let enteredStepped = false;
	let enteredSupports = false;
	let previousMedia = false;
	let enteredSelector = false;
	if (!skip && (ty === NODE_TYPE_FUNCTION || ty === NODE_TYPE_SIMPLE_BLOCK)) {
		const i0 = node;
		const vs = T._listStarts[i0];
		const ve = vs + T._listLengths[i0];
		// What a function's name says of the values below it, which only the
		// printer reads: a walk that prints nothing asks none of it.
		const named = S._printing && ty === NODE_TYPE_FUNCTION;
		// Read off the source before the name is cut out of it: most calls in a
		// stylesheet start with a letter neither set uses, `var()` above all.
		if (
			named &&
			(mayBeMathFunction(T._starts[i0]) ||
				S._input.charCodeAt(T._starts[i0]) === CC_REVERSE_SOLIDUS)
		) {
			const written = S._input.slice(T._starts[i0], T._aux0[i0]);
			// An escape spells the same name: `c\61 lc(` is `calc()` (§4.3.7).
			const name = asciiLowercaseName(
				written.includes("\\") ? unescapeIdentifier(written) : written
			);
			if (MATH_FUNCTIONS.has(name)) {
				enteredMath = true;
				S._mathFunctionDepth++;
			}
			if (STEPPED_FUNCTIONS.has(name)) {
				enteredStepped = true;
				S._steppedFunctionDepth++;
			}
		}
		const previousColorOperand = S._inColorOperand;
		if (named && !S._inColorOperand && readsColorsAsNumbers(i0, vs, ve)) {
			S._inColorOperand = true;
		}
		if (
			named &&
			!S._inSupportsPrelude &&
			isImportSupports(i0, /** @type {Node} */ (parent))
		) {
			enteredSupports = true;
			previousMedia = S._inMediaConditionPrelude;
			S._inSupportsPrelude = true;
			// Its `(...)` tests a declaration, which no media feature spelling reaches.
			S._inMediaConditionPrelude = false;
		}
		if (
			named &&
			S._inSupportsPrelude &&
			!S._inSupportsSelector &&
			namesFunction(i0, "selector")
		) {
			enteredSelector = true;
			S._inSupportsSelector = true;
		}
		S._within[ty]++;
		if (writer !== undefined && !S._visitsBeforePrint) {
			firePrintEnter(node, parent, index, writer);
		}
		// Only an edit moves this list, and an edit ends the loop.
		const items = T._listItems;
		const skipsLeaf = S._walkSkipsLeaf;
		for (let i = vs; i < ve && !S._edited; i++) {
			const child = items[i];
			if (skipsLeaf[T._types[child]] === 1) continue;
			walkValue(child, node, i - vs, writer);
		}
		// An edit, the last item's too, leaves the rest to the walk that reads
		// the marks, here, while this node's context still holds.
		if (S._edited) walkEditedField(node, Field.value, writer);
		S._within[ty]--;
		S._inColorOperand = previousColorOperand;
	}
	if (
		b !== undefined ||
		writer === undefined ||
		S._edited ||
		VERBATIM_LEAVES[ty] === 0 ||
		writer._printer !== verbatimLeafPrinter ||
		!printVerbatimLeaf(ty, node, parent, writer)
	) {
		if (held) resumeSkippedVisitors();
		exitNode(node, parent, index, b, writer);
	}
	if (enteredMath) S._mathFunctionDepth--;
	if (enteredStepped) S._steppedFunctionDepth--;
	if (enteredSupports) {
		S._inSupportsPrelude = false;
		S._inMediaConditionPrelude = previousMedia;
	}
	if (enteredSelector) S._inSupportsSelector = false;
};

/**
 * Whether a function is named `name` under any spelling of it.
 * @param {number} i0 the function's node index
 * @param {string} name the lowercase name
 * @returns {boolean} true when the function's name spells `name`
 */
const namesFunction = (i0, name) => {
	const written = S._input.slice(T._starts[i0], T._aux0[i0]);
	return asciiCaseInsensitiveMatch(
		written.includes("\\") ? unescapeIdentifier(written) : written,
		name
	);
};

/**
 * Whether a function is an `@import`'s `supports()`, whose condition is a feature
 * test like a `@supports` prelude's and so is read the same way.
 * @param {number} i0 the function's node index
 * @param {Node} parent the node it sits in
 * @returns {boolean} true for `supports()` at the top of an `@import` prelude
 */
const isImportSupports = (i0, parent) => {
	const p = parent;
	if (T._types[p] !== NODE_TYPE_AT_RULE) return false;
	return (
		namesFunction(i0, "supports") &&
		atKeyword(S._input.slice(T._starts[p] + 1, T._aux0[p])) === "import"
	);
};

// A gradient, whatever it is prefixed with.
const GRADIENT_FUNCTION_RE = /(?:^|-)(?:linear|radial|conic)-gradient$/i;

/**
 * A function's name, for the gradient test.
 * @param {number} i0 the function's node index
 * @returns {string} the name as written
 */
const gradientName = (i0) => S._input.slice(T._starts[i0], T._aux0[i0]);

/**
 * Whether a source range holds an escape, so its unescaped spelling is the one
 * a name has to be read from.
 * @param {number} start range start
 * @param {number} end range end (exclusive)
 * @returns {boolean} true when the range holds a `\`
 */
const rangeHasEscape = (start, end) => {
	// A native search can pass the range, so the interval it found free of `\`
	// is kept: later ranges inside it need no search, and one before it scans
	// back only to the `\` before it, widening the interval down to there.
	const input = S._input;
	let from = S._escapeSearchFrom;
	let at = S._escapeSearchAt;
	if (from === -1 || (at !== -1 && start > at)) {
		from = start;
		at = input.indexOf("\\", start);
	} else if (start < from) {
		const before = input.lastIndexOf("\\", from - 1);
		if (before >= start) {
			from = start;
			at = input.indexOf("\\", start);
		} else {
			from = before + 1;
		}
	}
	S._escapeSearchFrom = from;
	S._escapeSearchAt = at;
	return at !== -1 && at < end;
};

/**
 * Whether a declaration names a custom property, however its `--` is spelled.
 * @param {number} i0 the declaration's node index
 * @returns {boolean} true for a name spelling `--` first
 */
const namesCustomProperty = (i0) =>
	identStartsWithDashes(S._input, T._starts[i0], T._aux0[i0]);

/**
 * Whether a declaration's name is one ASCII case-insensitively, escapes resolved.
 * @param {number} i0 the declaration's node index
 * @param {string} name the lowercase name
 * @returns {boolean} true when it names `name`
 */
const declarationNamed = (i0, name) => {
	const start = T._starts[i0];
	const end = T._aux0[i0];
	if (rangeAsciiCaseInsensitiveMatch(S._input, start, end, name)) return true;
	return (
		rangeHasEscape(start, end) &&
		asciiCaseInsensitiveMatch(
			unescapeIdentifier(S._input.slice(start, end)),
			name
		)
	);
};

/** Longest `from` spelling: each code point as `\` + 6 hex digits + CRLF. */
const MAX_ESCAPED_FROM_LENGTH = 4 * (1 + 6 + 2);

/**
 * Whether an ident names the relative-color keyword - `\66 rom` names it too,
 * and only an escaped ident is longer than the four bytes it spells.
 * @param {number} start ident start offset
 * @param {number} end ident end offset (exclusive)
 * @returns {boolean} true when the ident names `from`
 */
const identNamesFrom = (start, end) => {
	const length = end - start;
	if (length === 4) {
		return rangeAsciiCaseInsensitiveMatch(S._input, start, end, "from");
	}
	if (length < 4 || length > MAX_ESCAPED_FROM_LENGTH) return false;
	return (
		rangeHasEscape(start, end) &&
		asciiCaseInsensitiveMatch(
			unescapeIdentifier(S._input.slice(start, end)),
			"from"
		)
	);
};

/**
 * Whether a function reads the colors below it as numbers rather than showing
 * them: a gradient interpolates its stops, `color-mix()` its arguments, and a
 * relative color reads its origin's channels off as the `r` / `l` / `h`
 * keywords. The origin is the `from` its arguments open with, so a function
 * webpack knows nothing about guards its origin too.
 * @param {number} i0 the function's node index
 * @param {number} vs its first child's slot
 * @param {number} ve one past its last child's slot
 * @returns {boolean} true when a color below it is an operand, not a value
 */
const readsColorsAsNumbers = (i0, vs, ve) => {
	const start = T._starts[i0];
	const end = T._aux0[i0];
	if (rangeHasEscape(start, end)) {
		// An escape spells either name too, so the unescaped spelling decides.
		const name = unescapeIdentifier(S._input.slice(start, end));
		if (
			GRADIENT_FUNCTION_RE.test(name) ||
			asciiCaseInsensitiveMatch(name, "color-mix")
		) {
			return true;
		}
	} else {
		// Every gradient name ends in `gradient` and `color-mix` in `mix`, so one
		// code point rejects the rest before either name is sliced.
		const last = S._input.charCodeAt(end - 1) | 0x20;
		if (last === CC_LOWER_T) {
			if (GRADIENT_FUNCTION_RE.test(gradientName(i0))) return true;
		} else if (
			last === CC_LOWER_X &&
			rangeAsciiCaseInsensitiveMatch(S._input, start, end, "color-mix")
		) {
			return true;
		}
	}
	for (let i = vs; i < ve; i++) {
		const child = T._listItems[i];
		const childType = T._types[child];
		if (childType === NODE_TYPE_WHITESPACE) continue;
		return (
			childType === NODE_TYPE_IDENT &&
			identNamesFrom(T._starts[child], T._ends[child])
		);
	}
	return false;
};

/**
 * Set the flags an at-rule's own name decides, on the way into its prelude:
 * which of them is set is the same question wherever the walk asks it, and the
 * collected and streaming paths would otherwise have to agree by hand. The
 * caller puts them back - each rides its own recursion.
 * @param {number} i0 the at-rule's node index
 * @returns {void}
 */
const enterAtRulePrelude = (i0) => {
	const atName = atKeyword(S._input.slice(T._starts[i0] + 1, T._aux0[i0]));
	S._beautifyHeaderName = atName;
	// Tokens rather than a selector, but for `@scope`'s.
	S._inAtRulePrelude = atName !== "scope";
	S._beautifyMediaPrelude =
		atName === "media" ||
		atName === "container" ||
		atName === "custom-media" ||
		(atName === "import" && importHasUrl(i0));
	S._beautifySelectorPrelude =
		S._stream.writer !== undefined &&
		S._stream.writer.options.mode === "beautify" &&
		(atName === "custom-selector" || atName === "scope" || atName === "nest");
	S._inKeyframesRule = KEYFRAMES_AT_RULE_RE.test(atName);
	if (atName === "property") {
		S._inPropertyRule = true;
	} else if (atName === "function") {
		S._inFunctionRule = true;
	} else if (atName === "font-feature-values") {
		S._inFeatureValuesRule = true;
	} else if (atName === "supports") {
		S._inSupportsPrelude = true;
	} else if (
		atName === "media" ||
		atName === "container" ||
		atName === "import" ||
		atName === "custom-media"
	) {
		// `@media`, `@container` and the media queries of `@import` and `@custom-media`
		// are where a `(...)` holds a media feature, the one place range spelling is.
		S._inMediaConditionPrelude = true;
	}
};

/**
 * Recognize an import URL before treating its following blocks as media features.
 * @param {Node} node the import rule
 * @returns {boolean} whether the first significant component is a URL
 */
const importHasUrl = (node) => {
	const start = T._listStarts[node];
	const end = start + T._listLengths[node];
	for (let i = start; i < end; i++) {
		const child = T._listItems[i];
		const type = T._types[child];
		if (type === NODE_TYPE_WHITESPACE) continue;
		if (type === NODE_TYPE_STRING || type === NODE_TYPE_URL) return true;
		if (type !== NODE_TYPE_FUNCTION || !namesFunction(child, "url")) {
			return false;
		}
		const from = T._listStarts[child];
		const to = from + T._listLengths[child];
		let strings = 0;
		for (let j = from; j < to; j++) {
			const kind = T._types[T._listItems[j]];
			if (kind === NODE_TYPE_WHITESPACE) continue;
			if (kind !== NODE_TYPE_STRING) return false;
			strings++;
		}
		return strings === 1;
	}
	return false;
};

/**
 * Whether a qualified rule introduces an ICSS import or export mapping.
 * @param {Node} node the rule whose prelude is final
 * @returns {boolean} whether the entire prelude is an ICSS directive
 */
const isIcssRule = (node) => {
	if (T._types[node] !== NODE_TYPE_QUALIFIED_RULE) return false;
	const start = T._listStarts[node];
	const end = start + T._listLengths[node];
	let colon = false;
	let named = false;
	for (let i = start; i < end; i++) {
		const child = T._listItems[i];
		const type = T._types[child];
		if (type === NODE_TYPE_WHITESPACE || type === NodeType.Comment) continue;
		if (!colon && type === NodeType.Colon) {
			colon = true;
		} else if (
			colon &&
			!named &&
			((type === NODE_TYPE_IDENT &&
				asciiCaseInsensitiveMatch(
					unescapeIdentifier(printedSource(child)),
					"export"
				)) ||
				(type === NODE_TYPE_FUNCTION &&
					asciiCaseInsensitiveMatch(
						unescapeIdentifier(rawName(child)),
						"import"
					)))
		) {
			named = true;
		} else {
			return false;
		}
	}
	return named;
};

/**
 * The key a declaration prints under: its source, with the at-rules that read
 * one as a descriptor.
 * @param {Node} node the declaration
 * @param {number} i0 its node index
 * @returns {string} the key, "" where it is not one to reuse
 */
const declarationMemoKeyOf = (node, i0) => {
	const start = T._starts[i0];
	const end = T._ends[i0];
	const input = S._input;
	if (end === S._sourceEnd) return "";
	const text = input.slice(start, end);
	// A comment kept in the value is written where it stands, once.
	if (text.includes("/*")) return "";
	// Bare where no descriptor at-rule is around, which no other key can equal:
	// those start with a letter naming one, and no source holds a NUL.
	return !S._inPropertyRule &&
		!S._inFunctionRule &&
		!S._inFeatureValuesRule &&
		!S._inIcssRule
		? text
		: `${S._inPropertyRule ? "p" : ""}${S._inFunctionRule ? "f" : ""}${
				S._inFeatureValuesRule ? "v" : ""
			}${S._inIcssRule ? "i" : ""}\0${text}`;
};

/**
 * The key a qualified rule's block of declarations is composed under: its
 * source, with what the walk around it decides of how it prints.
 * @param {number} i0 the rule's node index
 * @param {Node | null} parent the node it sits in
 * @returns {string} the key, "" where the block is not one to reuse
 */
const blockMemoKeyOf = (i0, parent) => {
	const start = T._aux1[i0];
	const end = T._ends[i0];
	const input = S._input;
	if (start === -1 || end === S._sourceEnd) return "";
	// A comment kept in the block is written where it stands, once.
	const block = input.slice(start, end);
	if (block.includes("/*")) return "";
	let around = "";
	if (parent !== null) {
		const p = parent;
		if (T._types[p] !== NODE_TYPE_AT_RULE) return "";
		around = input.slice(T._starts[p], T._aux0[p]);
	}
	// What is around it picks the table, so the key is the block alone and no
	// copy of it is built per lookup.
	if (
		around.length === 0 &&
		!S._inPropertyRule &&
		!S._inFunctionRule &&
		!S._inFeatureValuesRule &&
		!S._inIcssRule
	) {
		S._blockMemoTable = /** @type {Map<string, string>} */ (S._blockMemo);
		return block;
	}
	const scope = `${S._inPropertyRule ? "p" : ""}${
		S._inFunctionRule ? "f" : ""
	}${S._inFeatureValuesRule ? "v" : ""}${S._inIcssRule ? "i" : ""}${around}`;
	let table = S._blockMemoScopes.get(scope);
	if (table === undefined) {
		table = new Map();
		S._blockMemoScopes.set(scope, table);
	}
	S._blockMemoTable = table;
	return block;
};

/**
 * Walk a structural subtree; an at-rule / qualified-rule's block was parsed
 * eagerly (§5.4.4), so its `value` holds the nested rules / declarations. When
 * `writer` is given, fires this node's printer once its children and visitors are
 * done (post-order); the generic context owns everything the printer then does.
 * @param {Node} node structural-tree root
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list (declarations and child rules index independently)
 * @param {PrintContext | undefined} writer print context when printing, else undefined
 */
const walkRule = (node, parent, index, writer) => {
	const i0 = node;
	const ty = T._types[i0];
	const b = S._walkVisitors[ty];
	let skip = false;
	let held = false;
	if (b !== undefined && b.enter.length !== 0) {
		S._walkSkipped = false;
		S._walkNode = node;
		S._walkParent = parent;
		S._walkIndex = index;
		const e = b.enter;
		try {
			for (let i = 0; i < e.length; i++) e[i](visitorPath);
		} catch (error) {
			throw locateError(error);
		}
		skip = S._walkSkipped;
		S._walkSkipped = false;
		if (leftOnEnter(node)) return;
		held = skip && writer !== undefined;
		if (held) skip = holdSkippedVisitors();
	}
	if (!skip) {
		S._within[ty]++;
		if (ty === NODE_TYPE_AT_RULE || ty === NODE_TYPE_QUALIFIED_RULE) {
			const ps = T._listStarts[i0];
			const pe = ps + T._listLengths[i0];
			// A `@supports` prelude holds a declaration being *tested*, not applied,
			// so rewriting its value would change what the test asks - the flag rides
			// the recursion, since the conditions nest.
			const prevSupports = S._inSupportsPrelude;
			const prevMedia = S._inMediaConditionPrelude;
			const prevAtRule = S._inAtRulePrelude;
			const prevMediaLayout = S._beautifyMediaPrelude;
			const previousHeaderName = S._beautifyHeaderName;
			const prevSelectorLayout = S._beautifySelectorPrelude;
			const prevProperty = S._inPropertyRule;
			const prevFunction = S._inFunctionRule;
			const prevFeatureValues = S._inFeatureValuesRule;
			const prevKeyframes = S._inKeyframesRule;
			const prevIcss = S._inIcssRule;
			if (ty === NODE_TYPE_AT_RULE) enterAtRulePrelude(i0);
			// Only an edit moves this list, and an edit ends the loop.
			const items = T._listItems;
			const skipsLeaf = S._walkSkipsLeaf;
			for (let i = ps; i < pe && !S._edited; i++) {
				const child = items[i];
				if (skipsLeaf[T._types[child]] === 1) continue;
				walkValue(child, node, i - ps, writer);
			}
			// An edit, the last item's too, leaves the rest to the walk that reads
			// the marks, here, while this node's context still holds.
			if (S._edited) walkEditedField(node, Field.prelude, writer);
			// An edit, the last item's too, leaves the rest to the walk that reads
			// the marks, here, while this node's context still holds.
			if (S._edited) walkEditedField(node, Field.prelude, writer);
			if (
				S._customNames !== null &&
				writer !== undefined &&
				!S._visitsBeforePrint
			) {
				writeCustomNames(node, writer);
			}
			S._inSupportsPrelude = prevSupports;
			S._inMediaConditionPrelude = prevMedia;
			S._inAtRulePrelude = prevAtRule;
			S._beautifyMediaPrelude = prevMediaLayout;
			S._beautifyHeaderName = previousHeaderName;
			S._beautifySelectorPrelude = prevSelectorLayout;
			if (
				writer !== undefined &&
				(writer.options.mode === "beautify" ||
					writer.options.mode === "minify") &&
				isIcssRule(node)
			) {
				S._inIcssRule = true;
			}
			if (S._recurseBlocks) {
				// Declarations then child rules - downstream consumers don't need them strictly interleaved in source order.
				const bi = T._bodyIdx[i0];
				if (bi !== 0) {
					const body = T._listItems;
					const declLength = body[bi];
					const key =
						S._blockMemo !== null &&
						ty === NODE_TYPE_QUALIFIED_RULE &&
						declLength !== 0 &&
						body[bi - 1] === 0
							? blockMemoKeyOf(i0, parent)
							: "";
					const table = S._blockMemoTable;
					const memo = key === "" ? undefined : table.get(key);
					const offers = S._embeddedOffers;
					if (memo === undefined) {
						for (let i = 0; i < declLength && !S._edited; i++) {
							walkRule(body[bi + 1 + i], node, i, writer);
						}
						// An edit, the last item's too, leaves the rest to the walk that reads
						// the marks, here, while this node's context still holds.
						if (S._edited) walkEditedField(node, Field.declarations, writer);
						// An edit, the last item's too, leaves the rest to the walk that reads
						// the marks, here, while this node's context still holds.
						if (S._edited) walkEditedField(node, Field.declarations, writer);
					}
					S._blockMemoNode = node;
					S._blockMemoBody = memo;
					S._blockMemoKey =
						memo === undefined && offers === S._embeddedOffers ? key : "";
					S._blockMemoKeyTable = table;
					const ruleStart = bi + 1 + declLength;
					const ruleCount = body[bi - 1];
					for (let i = 0; i < ruleCount && !S._edited; i++) {
						walkRule(body[ruleStart + i], node, i, writer);
					}
					// An edit, the last item's too, leaves the rest to the walk that reads
					// the marks, here, while this node's context still holds.
					if (S._edited) walkEditedField(node, Field.rules, writer);
					// An edit, the last item's too, leaves the rest to the walk that reads
					// the marks, here, while this node's context still holds.
					if (S._edited) walkEditedField(node, Field.rules, writer);
				}
			}
			S._inPropertyRule = prevProperty;
			S._inFunctionRule = prevFunction;
			S._inFeatureValuesRule = prevFeatureValues;
			S._inKeyframesRule = prevKeyframes;
			S._inIcssRule = prevIcss;
		} else if (ty === NODE_TYPE_DECLARATION) {
			const key =
				S._declarationMemo !== null && b === undefined
					? declarationMemoKeyOf(node, i0)
					: "";
			if (key !== "") {
				const memo = /** @type {Map<string, string>} */ (
					S._declarationMemo
				).get(key);
				if (memo !== undefined) {
					S._within[ty]--;
					// Its value's tokens print no text, so a box merge reads what it
					// needs of them off the flags.
					if (mayBeMergeableName(node)) {
						T._flags[i0] |= /** @type {Set<string>} */ (S._singleValueKeys).has(
							key
						)
							? FLAG_MEMO_PRINTED | FLAG_SINGLE_VALUE
							: FLAG_MEMO_PRINTED;
					}
					/** @type {PrintContext} */ (writer).printedAs(node, memo);
					return;
				}
				S._declarationMemoKey = key;
			}
			const vs = T._listStarts[i0];
			const ve = vs + T._listLengths[i0];
			// A declaration's value is a value context (its hashes are colors, not
			// ids); the flag rides the recursion so a hash at any depth (e.g. inside a
			// gradient) knows it, while selector-prelude hashes never see it set.
			const prevDeclaration = S._valueDeclaration;
			const prevCustom = S._inCustomProperty;
			const prevSubstituted = S._inSubstitutedValue;
			if (S._printing) {
				S._valueDeclaration = node;
				// A node is an index into the flat arrays, and the printer hands one
				// back for reuse, so the memo below is answered per declaration.
				S._keywordOnlyFor = -1;
				S._brokenValueFor = -1;
			}
			// WHY: a custom property's value is the one an engine hands back verbatim,
			// so its tokens print squeezed but as written. `@property`'s
			// `initial-value` is typed by its sibling `syntax` and is opaque the same
			// way - `0px` there is not the `0` a length accepts. Only the custom
			// property itself is what `rewriteCustomProperties` asks for, and those
			// two stay opaque whatever it says.
			if (
				S._printing &&
				((!S._rewriteCustomProperties && namesCustomProperty(i0)) ||
					(S._inPropertyRule && declarationNamed(i0, "initial-value")) ||
					(S._inFunctionRule && declarationNamed(i0, "result")))
			) {
				S._inCustomProperty = true;
			}
			// WHY: so is a value holding a substitution - the engine keeps it as the
			// token stream it was written as until that resolves, so no rewrite inside
			// one prints the value it would hand back. Read once per declaration,
			// before its children print, since a `var()` sibling of the token being
			// rewritten has not been visited yet. Every substitution is a function
			// call, so a value with no `(` cannot hold one; the span is checked in
			// place, slicing it out costing a string per declaration.
			if (
				S._printing &&
				(S._inIcssRule || hasSubstitutionInSpan(T._starts[i0], T._ends[i0]))
			) {
				S._inSubstitutedValue = true;
			}
			// Only an edit moves this list, and an edit ends the loop.
			const items = T._listItems;
			const skipsLeaf = S._walkSkipsLeaf;
			for (let i = vs; i < ve && !S._edited; i++) {
				const child = items[i];
				if (skipsLeaf[T._types[child]] === 1) continue;
				walkValue(child, node, i - vs, writer);
			}
			// An edit, the last item's too, leaves the rest to the walk that reads
			// the marks, here, while this node's context still holds.
			if (S._edited) walkEditedField(node, Field.value, writer);
			S._valueDeclaration = prevDeclaration;
			S._inCustomProperty = prevCustom;
			S._inSubstitutedValue = prevSubstituted;
		}
		S._within[ty]--;
	}
	if (held) resumeSkippedVisitors();
	exitNode(node, parent, index, b, writer);
	if (S._visitsBeforePrint) {
		S._declarationMemoKey = "";
	} else if (S._declarationMemoKey !== "") {
		const context = /** @type {PrintContext} */ (writer);
		const printed = context.get(node);
		if (!mayBeMergeableName(node)) {
			/** @type {Map<string, string>} */ (S._declarationMemo).set(
				S._declarationMemoKey,
				printed
			);
		} else if (printed.includes(":")) {
			/** @type {Map<string, string>} */ (S._declarationMemo).set(
				S._declarationMemoKey,
				printed
			);
			if (valueComponents(A, node, context).length === 1) {
				/** @type {Set<string>} */ (S._singleValueKeys).add(
					S._declarationMemoKey
				);
			}
		}
		S._declarationMemoKey = "";
	}
};

// What a declaration printed from the memo carries in its flags, past the
// public `Flag` bits: that its value's tokens printed nothing, and whether that
// value is one component, which is all a box merge reads of them.
const FLAG_MEMO_PRINTED = 8;
const FLAG_SINGLE_VALUE = 16;
// That `aux1` holds the declaration's spelling id. Looked up on first read
// rather than at parse, which would cost every declaration; `makeContainer`
// clears it, so parsing writes nothing for it.
const FLAG_PROPERTY_ID_READ = 32;
// Set with it when the name has an escape, so it may print spelled otherwise.
const FLAG_NAME_ESCAPED = 64;

// WHY: one frame per open block, indexed by depth rather than pushed and
// popped. Nesting is shallow and strictly LIFO, so an indexed store costs a
// write where parallel stacks cost bounds and capacity checks on every rule,
// and activation has to reach every ancestor, which locals could not offer.
//
// A frame is written lazily, by `streamPublishFrame`, and only where an
// ancestor could still be reached for: just before a child rule - the one thing
// that can open a block that reaches back up - and on the block's own growth
// past the threshold. Every other block, which is every leaf rule in a
// stylesheet, keeps its state in `consumeABlocksContentsInto`'s locals and never
// touches these at all. A node is an id, so every slot but the two buffers is
// numeric: typed columns keep a write off the GC's books.
const STREAM_MAX_DEPTH = 64;

// A span no later copy is read against: it is there to be cut, not to key a
// rule. Every rule prints to a text of its own, so no rule's key is this.
const UNKEYED = "";
const NO_RULE_SPANS = /** @type {RuleSpan[]} */ (
	/** @type {RuleSpan[] | ReadonlyArray<never>} */ (Object.freeze([]))
);
const NO_BLOCK_SPANS = /** @type {BlockSpans[]} */ (
	/** @type {BlockSpans[] | ReadonlyArray<never>} */ (Object.freeze([]))
);

/**
 * A top-level node's text as written out, which later rules cut dead rules from.
 * A cut is recorded against the text the piece last held, so a run of cuts builds
 * the text once, when something reads it, rather than once per cut; a run of
 * selectors a list grows by at one place is held the same way.
 */
class TakenPiece {
	/**
	 * @param {number} piece the writer's index for it
	 * @param {string} text the text it went out as
	 * @param {number} empties its length with every rule it holds cut, less one, or -1
	 */
	constructor(piece, text, empties) {
		/** @type {number} */
		this.piece = piece;
		/** @type {RuleSpan[]} shared and empty until `noteSpans` gives it its own */
		this.spans = NO_RULE_SPANS;
		/** @type {number} */
		this.empties = empties;
		/** @type {string} */
		this._text = text;
		/** @type {number[] | null} the ranges of `_text` cut since, as sorted start, end pairs */
		this._cuts = null;
		/** @type {string[] | null} what grew at `_grownAt` since, never held with `_cuts` */
		this._grown = null;
		/** @type {number} */
		this._grownAt = -1;
		/** @type {number} */
		this._grownLength = 0;
		/** @type {number} how many times it changed, so a reader can tell it did */
		this.edits = 0;
		/** @type {number} */
		this.length = text.length;
	}

	/**
	 * @returns {string} what the piece reads now
	 */
	get text() {
		this._settleGrown();
		const cuts = this._cuts;
		if (cuts !== null) {
			/** @type {string[]} */
			const parts = [];
			let from = 0;
			for (let i = 0; i < cuts.length; i += 2) {
				parts.push(this._text.slice(from, cuts[i]));
				from = cuts[i + 1];
			}
			parts.push(this._text.slice(from));
			this._text = parts.join("");
			this._cuts = null;
		}
		return this._text;
	}

	/**
	 * @param {string} value what the piece reads from now on
	 */
	set text(value) {
		keyDeferredSpan();
		this._text = value;
		this._cuts = null;
		this._grown = null;
		this.length = value.length;
		this.edits++;
	}

	/**
	 * @param {number} at an offset in what the piece reads now
	 * @returns {number} the code unit there, read without building the text
	 */
	charCodeAt(at) {
		this._settleGrown();
		return this._text.charCodeAt(this._uncut(at));
	}

	/**
	 * Whether a range of what the piece reads now equals one of a string, read
	 * without building the text where the range starts past what grew.
	 * @param {number} start where its range starts
	 * @param {number} end where its range ends
	 * @param {string} other the string
	 * @param {number} otherStart where its range starts
	 * @param {number} otherEnd where its range ends
	 * @returns {boolean} true when the two ranges are equal
	 */
	rangeEquals(start, end, other, otherStart, otherEnd) {
		if (this._grown !== null && start >= this._grownAt + this._grownLength) {
			const shift = this._grownLength;
			return rangesEqual(
				this._text,
				start - shift,
				end - shift,
				other,
				otherStart,
				otherEnd
			);
		}
		return rangesEqual(this.text, start, end, other, otherStart, otherEnd);
	}

	/**
	 * Take `len` code units out at `from`, offsets in what the piece reads now.
	 * @param {number} from where the cut starts
	 * @param {number} len how much it takes
	 * @returns {void}
	 */
	cut(from, len) {
		keyDeferredSpan();
		this._settleGrown();
		const start = this._uncut(from);
		const end = this._uncut(from + len - 1) + 1;
		const cuts = this._cuts === null ? [] : this._cuts;
		// The ranges cut before inside this one are taken with it.
		let at = 0;
		while (at < cuts.length && cuts[at] < start) at += 2;
		let past = at;
		while (past < cuts.length && cuts[past + 1] <= end) past += 2;
		cuts.splice(at, past - at, start, end);
		this._cuts = cuts;
		this.length -= len;
		this.edits++;
	}

	/**
	 * Put `addition` in at `at`, an offset in what the piece reads now.
	 * @param {number} at where it goes
	 * @param {string} addition what goes there
	 * @returns {void}
	 */
	grow(at, addition) {
		if (this._grown === null || at !== this._grownAt + this._grownLength) {
			// Built first: a piece holds cuts or growth, never both, so `_grownAt`
			// reads `_text`.
			this._text = this.text;
			this._grown = [];
			this._grownAt = at;
			this._grownLength = 0;
		}
		this._grown.push(addition);
		this._grownLength += addition.length;
		this.length += addition.length;
		this.edits++;
	}

	/**
	 * Write what grew into `_text`.
	 * @returns {void}
	 */
	_settleGrown() {
		const grown = this._grown;
		if (grown === null) return;
		this._grown = null;
		const at = this._grownAt;
		this._text = `${this._text.slice(0, at)}${grown.join("")}${this._text.slice(
			at
		)}`;
	}

	/**
	 * @param {number} at an offset in what the piece reads now
	 * @returns {number} the same offset in `_text`
	 */
	_uncut(at) {
		const cuts = this._cuts;
		if (cuts === null) return at;
		let offset = at;
		for (let i = 0; i < cuts.length && cuts[i] <= offset; i += 2) {
			offset += cuts[i + 1] - cuts[i];
		}
		return offset;
	}
}

/**
 * The scope for `prefix`, made once and shared - so a chain reached a level at a
 * time and the same one reached in a single step are the one scope.
 * @param {string} prefix what encloses the rules in it, "" at the top level
 * @returns {RuleScope} the scope
 */
const ruleScopeFor = (prefix) => {
	let scopes = S._ruleScopes;
	if (scopes === null) {
		scopes = new Map();
		S._ruleScopes = scopes;
	}
	let scope = scopes.get(prefix);
	if (scope === undefined) {
		/** @type {RuleScope["rules"]} */
		const rules = new Map();
		/** @type {RuleScope["selectors"]} */
		const selectors = new Map();
		/** @type {RuleScope["inner"]} */
		const inner = new Map();
		scope = {
			prefix,
			rules,
			selectors,
			inner,
			noShadow: NO_SHADOW_SCOPE_RE.test(prefix)
		};
		scopes.set(prefix, scope);
	}
	return scope;
};

/**
 * The top-level scope, where a rule nothing encloses lands.
 * @returns {RuleScope} the root scope
 */
const rootScope = () => {
	let root = S._rootRuleScope;
	if (root === null) {
		root = ruleScopeFor("");
		S._rootRuleScope = root;
	}
	return root;
};

/**
 * The scope a scope's rules land in once `head` encloses them. Memoized on the
 * scope, so the join runs once per block rather than once per rule in it.
 * @param {RuleScope} scope the scope the rules are in now
 * @param {string} head what now encloses them
 * @returns {RuleScope} the enclosing scope
 */
const enclosingRuleScope = (scope, head) => {
	// Never empty: a block whose spans are read has its opener as its key, and
	// the entries keyed "" hold no span.
	let inner = scope.inner.get(head);
	if (inner === undefined) {
		inner = ruleScopeFor(`${head}${scope.prefix}`);
		scope.inner.set(head, inner);
	}
	return inner;
};
const BARE_AT_RULE_RE = new RegExp(
	`^@(${AT_RULE_NAME_SOURCE})[ \\t\\n\\r\\f]*\\{$`,
	"i"
);

/**
 * What an opener contributes to the key the rules under it are read by. The
 * name is compared unescaped, since `@l\61yer {` opens one of these too.
 * @param {string} opener the block's prelude, its `{` included
 * @returns {string} the opener, or a token no other occurrence shares
 */
const openerKey = (opener) => {
	const bare = BARE_AT_RULE_RE.exec(opener);
	return bare !== null && atKeyword(bare[1]) === "layer"
		? `\0${++S._anonymousLayers}@layer{`
		: opener;
};
// WHY: a block earns the streaming machinery only once it holds enough to be
// worth releasing. `_nodeCount` restarts at each top-level node, so
// `_nodeCount - mark` is how far this block has grown; under the threshold
// `consumeABlocksContentsInto` collects into its own arrays as it does when
// nothing streams, and the rule is walked once. Tuned so that a block crossing
// only just, near its own `}`, does not activate for almost nothing back: the
// threshold sits above the few-hundred-rule `@media` a stylesheet tends to
// hold, which is what bounds what is ever buffered.
const STREAM_MIN_NODES = 16384;
// `_nodeCount` never reaches this, so a non-streaming block's per-child growth
// check is one compare that can never fire - no second code path to maintain.
const STREAM_NO_LIMIT = 0x7fffffff;

/**
 * The per-transform switches out of a wider options object - what
 * `optimization.minimize.css` names beside `environment` and the two rewrites
 * that are off until asked for. Exported so the minify functions the minimizer
 * plugin ships to its workers can pick them without repeating the names.
 * @param {CssTransformOptions} options an options object that may carry them
 * @returns {CssTransformOptions | undefined} the switches, or undefined when none is set
 */
const pickTransforms = (options) => {
	/** @type {CssTransformOptions | undefined} */
	let out;
	for (const name of Object.keys(ALL_TRANSFORMS)) {
		const value = options[/** @type {keyof CssTransformOptions} */ (name)];
		if (value === undefined) continue;
		if (out === undefined) out = {};
		/** @type {{ [name: string]: CssTransformOptions[keyof CssTransformOptions] }} */ (
			out
		)[name] = value;
	}
	return out;
};

/**
 * The parser's steps the run in this module drives, filled as the parser loads:
 * the parser requires this module, so this one cannot require it.
 * @typedef {object} ParseSteps
 * @property {Node[][]} listPool spare node lists
 * @property {(node: Node, end: number) => void} setEnd sets a node's end
 * @property {(node: Node, blockStart: number) => void} setBlock sets where a node's block starts
 * @property {() => void} growChildStack grows the child stack
 * @property {(input: string) => string} preprocessInputStream preprocesses source text
 * @property {(ts: Tokenizer, onRule?: (rule: Rule) => void) => Rule[]} consumeAStylesheetsContents consumes a stylesheet's contents
 * @property {(ts: Tokenizer, onNode?: (node: Declaration | Rule) => void, streamDepth?: number, streamRule?: Rule, nested?: boolean) => void} consumeABlocksContentsInto consumes a block's contents
 * @property {(ts: Tokenizer, onNode?: (node: Rule | Declaration) => void) => void} consumeADeclarationList consumes a declaration list
 * @property {(ts: Tokenizer) => Node[] | null} consumeAStatementPrelude consumes an at-rule's prelude, null where a block follows
 */
/**
 * Stands in for a step until its module loads.
 * @returns {never} never returns
 */
const stepNotLoaded = () => {
	throw new Error("css syntax: a parse step was used before its module loaded");
};
/** @type {ParseSteps} */
const parseSteps = {
	listPool: [],
	setEnd: stepNotLoaded,
	setBlock: stepNotLoaded,
	growChildStack: stepNotLoaded,
	preprocessInputStream: stepNotLoaded,
	consumeAStylesheetsContents: stepNotLoaded,
	consumeABlocksContentsInto: stepNotLoaded,
	consumeADeclarationList: stepNotLoaded,
	consumeAStatementPrelude: stepNotLoaded
};

/**
 * Attach a streamed block's comments before its next child or closing brace.
 * @param {number} d the block's depth
 * @param {number} to the next original source position
 * @returns {void}
 */
const streamCommentGap = (d, to) => {
	const writer = /** @type {PrintContext} */ (S._stream.writer);
	let end = S._frameBeautifyLastSourceEnd[d];
	const comments = commentGaps(S._originalInput, end, to, writer, true);
	let previousComment = false;

	const { hardline, printDoc } = require("../util/printDoc");

	for (const comment of comments) {
		if (comment.text !== "") {
			writer.flushPending();
			const first = formerOffset(T._aux1[S._frameRule[d]]) + 1;
			const inline =
				end > first &&
				!/[\r\n]/.test(S._originalInput.slice(end, comment.start)) &&
				(previousComment || !/[\r\n]/.test(comment.text));
			writer.emitStreamed(
				inline
					? ` ${comment.text}`
					: printDoc(
							[
								hardline,
								end > first &&
								hasEmptyLine(S._originalInput, end, comment.start)
									? hardline
									: "",
								comment.text
							],
							{
								...writer.options,
								initialIndent:
									(d + 1) *
									(writer.options.tabWidth === undefined
										? 2
										: writer.options.tabWidth)
							}
						)
			);
			previousComment = true;
		}
		if (comment.text !== "") end = comment.end;
	}
	S._frameBeautifyLastSourceEnd[d] = end;
};

/**
 * Close a streamed rule: emit its `}`, or drop the whole rule when its block
 * printed to nothing and the block itself carries no meaning.
 * @param {number} d the block's depth
 * @param {Rule} rule the rule being closed
 */
const streamClose = (d, rule) => {
	const writer = /** @type {PrintContext} */ (S._stream.writer);
	const minify = writer.options.mode === "minify";
	if (!minify) {
		streamCommentGap(
			d,
			formerOffset(endOf(rule) - (S._input[endOf(rule) - 1] === "}" ? 1 : 0))
		);
	}
	// The list a join grew reads the same however its rules were written, which is
	// settled once the block has no further selector to put into it.
	let prior = S._framePrior[d];
	if (prior !== null && prior.grown) orderRuleList(writer, prior);
	S._framePrior[d] = null;
	S._frameSeenDeclarations[d] = null;
	S._frameSeenRules[d] = null;
	S._frameSeenLayers[d] = null;
	const run = S._frameRuleRun[d];
	S._frameRuleRun[d] = null;
	// Every cut this block's rules make has been made, so two a cut left side by
	// side are neighbors now - as the sheet's own are once it ends.
	if (run !== null) {
		// The rule it ended on may have folded into the one before it.
		const tail = reconcileRun(writer, run);
		if (prior !== null) prior = tail;
	}
	// A streamed block is one its parent's gather never saw, so nothing folds
	// back over it - it may write into a layer already noted there.
	const layerOpener = S._frameLayerOpener[d];
	S._frameLayerOpener[d] = null;
	const above = d === 0 ? S._seenTopLevelLayers : S._frameSeenLayers[d - 1];
	if (above !== null) closeStreamedLayer(above, layerOpener);
	if (writer.isPending(S._framePendingDepth[d])) {
		// Nothing inside printed. An empty rule paints nothing, so dropping it
		// leaves the cascade as it was - but only where the block itself carries no
		// meaning (see `DROPPABLE_WHEN_EMPTY_AT_RULES`).
		if (minify && getCompressionPlugin().dropsEmptyStreamedRule(d, rule)) {
			writer.dropPending();
			releaseInserts(A, rule, writer);
			return;
		}
		writer.flushPending();
	} else if (minify) {
		// The `;` the last declaration carries is the one a `}` makes redundant.
		writer.dropTrailing(S._frameFirstChunk[d], CC_SEMICOLON);
	}
	// The block's `}` is what the one around it now ends in.
	if (d !== 0) S._frameEndsInSemicolon[d - 1] = 0;
	// Its `}` goes out as a piece of its own, so a later block of the layer it
	// opened folds in front of that - its own body is long since written out.
	if (
		minify &&
		layerOpener !== null &&
		getCompressionPlugin().closeStreamedLayerBlock(
			writer,
			d,
			layerOpener,
			prior
		)
	) {
		return;
	}
	writer._emit(
		minify
			? "}"
			: require("../util/printDoc").printDoc(
					[require("../util/printDoc").hardline, "}"],
					{
						...writer.options,
						initialIndent:
							d *
							(writer.options.tabWidth === undefined
								? 2
								: writer.options.tabWidth)
					}
				)
	);
};

/**
 * Whether a streamed walk has entered the rule but not yet read its `}`.
 * @param {Node} n node
 * @returns {boolean} whether its end is still unknown
 */
const isOpenRule = (n) => {
	for (let k = 0; k < S._depth; k++) {
		if (S._frameRule[k] === n && S._frameActive[k] === 1) return true;
	}
	return false;
};

/**
 * Fire an open rule's `enter` and walk its prelude - both are final at `{`.
 * @param {Rule} rule the open rule
 * @param {Node | null} parent enclosing rule
 * @param {number} index the rule's index among its siblings
 * @param {number} d the block's frame depth
 * @returns {boolean} whether `skipChildren()` declined its children
 */
const streamEnterRule = (rule, parent, index, d) => {
	const i0 = rule;
	const ty = T._types[i0];
	const b = S._walkVisitors[ty];
	if (b !== undefined && b.enter.length !== 0) {
		S._walkSkipped = false;
		S._walkNode = rule;
		S._walkParent = parent;
		S._walkIndex = index;
		const e = b.enter;
		try {
			for (let i = 0; i < e.length; i++) e[i](visitorPath);
		} catch (error) {
			throw locateError(error);
		}
		const skip = S._walkSkipped;
		S._walkSkipped = false;
		if (skip) {
			if (S._stream.writer === undefined) return true;
			holdSkippedVisitors();
			S._skippedFrame = d;
		}
	}
	S._within[ty]++;
	S._frameWithin[d] = 1;
	const ps = T._listStarts[i0];
	const pe = ps + T._listLengths[i0];
	const prevSupports = S._inSupportsPrelude;
	const prevMedia = S._inMediaConditionPrelude;
	const prevAtRule = S._inAtRulePrelude;
	const prevMediaLayout = S._beautifyMediaPrelude;
	const previousHeaderName = S._beautifyHeaderName;
	const prevSelectorLayout = S._beautifySelectorPrelude;
	// Body-scoped, unlike the prelude flags: the block streams past this call,
	// so `streamConsumeBlock` puts them back once its `}` is reached.
	S._framePrevProperty[d] = S._inPropertyRule ? 1 : 0;
	S._framePrevFunction[d] = S._inFunctionRule ? 1 : 0;
	S._framePrevFeatureValues[d] = S._inFeatureValuesRule ? 1 : 0;
	S._framePrevKeyframes[d] = S._inKeyframesRule ? 1 : 0;
	S._framePrevIcss[d] = S._inIcssRule ? 1 : 0;
	if (ty === NodeType.AtRule) enterAtRulePrelude(i0);
	for (let i = ps; i < pe; i++) {
		walkValue(T._listItems[i], rule, i - ps, S._stream.writer);
	}
	if (S._customNames !== null && S._stream.writer !== undefined) {
		writeCustomNames(rule, S._stream.writer);
	}
	S._inSupportsPrelude = prevSupports;
	S._inMediaConditionPrelude = prevMedia;
	S._inAtRulePrelude = prevAtRule;
	S._beautifyMediaPrelude = prevMediaLayout;
	S._beautifyHeaderName = previousHeaderName;
	S._beautifySelectorPrelude = prevSelectorLayout;
	if (
		S._stream.writer !== undefined &&
		(S._stream.writer.options.mode === "beautify" ||
			S._stream.writer.options.mode === "minify") &&
		isIcssRule(rule)
	) {
		S._inIcssRule = true;
	}
	return false;
};

/**
 * Close a streamed block: the exit visitors still run here, and the rule's own
 * `}` follows them, where the printer would have run for a rule printed in one
 * piece.
 * @param {number} d the block's frame depth
 * @param {Rule} rule the rule whose block streamed
 * @returns {void}
 */
const streamFinishBlock = (d, rule) => {
	if (S._frameWithin[d] === 1) {
		S._within[T._types[rule]]--;
		S._frameWithin[d] = 0;
	}
	if (S._skippedFrame === d) resumeSkippedVisitors();
	exitNode(
		rule,
		d === 0 ? null : S._frameRule[d - 1],
		S._frameParentIndex[d],
		S._walkVisitors[T._types[rule]],
		undefined
	);
	if (textEdits !== undefined) {
		textEdits.settle(visitorPath.ordinal(rule), T._ends[rule]);
	}
	if (S._stream.writer !== undefined) {
		// Its text is written already, so what a visitor gave it goes unused.
		S._stream.writer.discardReplacement(rule);
		streamClose(d, rule);
	}
	S._inPropertyRule = S._framePrevProperty[d] === 1;
	S._inFunctionRule = S._framePrevFunction[d] === 1;
	S._inFeatureValuesRule = S._framePrevFeatureValues[d] === 1;
	S._inKeyframesRule = S._framePrevKeyframes[d] === 1;
	S._inIcssRule = S._framePrevIcss[d] === 1;
	S._streamWalked = rule;
};

const AT_RULE_NAME_RE = new RegExp(`^@(${AT_RULE_NAME_SOURCE})`, "i");

/**
 * The name an at-rule prelude opens with, lowercased.
 * @param {string} prelude a printed at-rule's prelude, `@` included
 * @returns {string} the name
 */
const atRuleName = (prelude) =>
	// A printed at-keyword is `@` and an identifier, which the pattern reads whole.
	atKeyword(/** @type {RegExpExecArray} */ (AT_RULE_NAME_RE.exec(prelude))[1]);

// Stands for a top-level node that is one rule whatever its text ends up being,
// a qualified rule joined onto the one beside it included.
/** @type {BlockSpans} */
const WHOLE_TEXT_SPANS = {
	bodyAt: 0,
	prelude: "",
	keyPrelude: "",
	qualified: true,
	spans: NO_RULE_SPANS,
	parts: null,
	query: null,
	anchors: null
};

/**
 * The spans a qualified rule's own text makes: one, or one per rule where the
 * prefix copies written before it make it several, so a later rule equal to
 * one copy takes that copy back, the dark-scheme rule it carries included.
 * @param {BlockSpans} own what the rule recorded
 * @param {string} text its printed text
 * @param {number} at where the text lands
 * @returns {RuleSpan[]} the spans
 */
const ownRuleSpans = (own, text, at) => {
	const parts = own.parts;
	if (parts === null) {
		return [
			{ scope: rootScope(), key: text, at, len: text.length, taken: null }
		];
	}
	/** @type {RuleSpan[]} */
	const out = [];
	let from = 0;
	for (const len of parts) {
		out.push({
			scope: rootScope(),
			key: text.slice(from, from + len),
			at: at + from,
			len,
			taken: null
		});
		from += len;
	}
	const query = own.query;
	if (query === null) return out;
	// The dark-scheme rules the copies carry stand in one query after them, as
	// a condition of its own: cut once its rules are, and each one a rule there.
	out.push({
		scope: rootScope(),
		key: UNKEYED,
		at: at + from,
		len: text.length - from,
		taken: null
	});
	const scope = enclosingRuleScope(rootScope(), openerKey(`${query.prelude}{`));
	from += query.prelude.length + 1;
	for (const len of query.rules) {
		out.push({
			scope,
			key: text.slice(from, from + len),
			at: at + from,
			len,
			taken: null
		});
		from += len;
	}
	return out;
};

// A keyframe's selector is an offset, and two blocks at one offset are not read
// as a cascade by every engine, so no keyframe is shadowed. A named layer's
// blocks are gathered into one without their rules noted, so none is there.
const NO_SHADOW_SCOPE_RE = /@(?:-[a-z]+-)?keyframes|@layer/i;

/** @type {WeakMap<RuleSpan, ShadowPriors>} */
const shadowPriorsOf = new WeakMap();

/**
 * Call `each` with every name a declaration of `property` could be shadowed
 * under: its own prefixes, since `margin-top` is reached by `margin`, and the
 * longhands it sets, since `inset` reaches `top` under no prefix at all. Both
 * sides of a comparison are walked this way, so either order answers alike.
 * @param {string} property a declared property name
 * @param {(name: string) => boolean | void} each stops the walk when it returns true
 * @returns {boolean} whether `each` stopped it
 */
const eachPropertyName = (property, each) => {
	let from = 0;
	for (;;) {
		const cut = property.indexOf("-", from);
		if (each(cut === -1 ? property : property.slice(0, cut)) === true) {
			return true;
		}
		if (cut === -1) break;
		from = cut + 1;
	}
	const longhands = getShorthandLonghands().get(property);
	if (longhands === undefined) return false;
	for (const longhand of longhands) {
		if (each(longhand) === true) return true;
	}
	return false;
};

/**
 * Write a piece again with one rule's selector list grown, and move the spans
 * after it on by what was written, so a later cut still names its own text.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule was taken in
 * @param {RuleSpan} span the rule whose list grows
 * @param {number} prelude how far into the rule its block starts
 * @param {string} addition the selectors to write in, their `,` included
 * @returns {void}
 */
const growSpanList = (writer, taken, span, prelude, addition) => {
	const at = span.at + prelude;
	// Built once something reads it: a run of joins grows one list at its end.
	taken.grow(at, addition);
	writer.deferRetractable(taken.piece, taken);
	const len = addition.length;
	span.len += len;
	// The rest are rules beside it or nested in its block, never one around it: a
	// grown span is a qualified piece's first, or a layer block's direct child.
	for (const other of taken.spans) {
		if (other !== span && other.at >= at) other.at += len;
	}
};

/**
 * Cut the rules a cut left empty. A block a later rule emptied says nothing the
 * printer would have written it for, and emptying it can empty the one holding
 * it, so this runs until none is left.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the cut was made in
 * @param {RuleSpan[]} held the rules that held what was cut, the only ones it can have emptied
 * @returns {void}
 */
const cutEmptiedSpans = (writer, taken, held) => {
	if (!S._transforms.removeDeadRules) return;
	// Every span is a rule dropped empty wherever it stands: a qualified rule, or
	// one of the at-rules `DROPPABLE_WHEN_EMPTY_AT_RULES` names (`collectRuleSpans`).
	for (const other of held) {
		const end = other.at + other.len;
		if (
			other.len > 2 &&
			taken.charCodeAt(end - 1) === CC_RIGHT_CURLY &&
			taken.charCodeAt(end - 2) === CC_LEFT_CURLY
		) {
			cutSpan(writer, taken, other);
			return;
		}
	}
};

/**
 * Write a piece again without one rule, and move the spans after it back by
 * what went, so a later cut in the same piece still names its own text.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule was taken in
 * @param {RuleSpan} span the rule to cut
 * @returns {void}
 */
const cutSpan = (writer, taken, span) => {
	if (span.len === 0) return;
	let from = span.at;
	let len = span.len;
	// The rule stood last in its block, so the `;` in front of it is one the
	// printer drops itself - it goes with the rule rather than being left behind.
	if (
		taken.charCodeAt(from + len) === CC_RIGHT_CURLY &&
		taken.charCodeAt(from - 1) === CC_SEMICOLON
	) {
		from -= 1;
		len += 1;
	}
	taken.cut(from, len);
	writer.cutMappings(taken.piece, from, len);
	if (taken.empties !== -1 && taken.length === taken.empties + 1) {
		taken.text = "";
	}
	writer.deferRetractable(taken.piece, taken);
	const end = from + len;
	/** @type {RuleSpan[] | null} */
	let shrunk = null;
	for (const other of taken.spans) {
		if (other === span) continue;
		// One inside what went is gone with it. One that held it still describes
		// what is left of it, which a later copy of it restates in full, so it
		// only shrinks by what went.
		if (other.at >= from && other.at + other.len <= end) {
			other.len = 0;
		} else if (other.at <= from && other.at + other.len >= end) {
			other.len -= len;
			if (shrunk === null) shrunk = [];
			shrunk.push(other);
		} else if (other.at > from) {
			other.at -= len;
		}
	}
	span.len = 0;
	if (shrunk !== null) {
		for (const other of shrunk) rekeyShrunkSpan(writer, taken, other);
		cutEmptiedSpans(writer, taken, shrunk);
	}
};

/**
 * Key a rule a cut shrank by what it says now, which can restate another rule
 * the sheet already holds: of the two, the earlier one is dead, and goes.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule stands in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const rekeyShrunkSpan = (writer, taken, span) => {
	if (span.key === UNKEYED || span.len === 0) return;
	keyDeferredSpan();
	const key = taken.text.slice(span.at, span.at + span.len);
	const rules = span.scope.rules;
	const other = rules.get(key);
	rekeySpan(taken, span);
	if (other === undefined || other === span || other.len === 0) return;
	const otherTaken = /** @type {TakenPiece} */ (other.taken);
	const earlier =
		otherTaken.piece < taken.piece ||
		(otherTaken.piece === taken.piece && other.at < span.at);
	if (earlier) {
		rules.set(key, span);
		cutSpan(writer, otherTaken, other);
	} else {
		cutSpan(writer, taken, span);
	}
};

/**
 * Key a rule by the text it now goes out as: left under the text it was written
 * with, a later copy of that text would take back a rule that no longer says it.
 * One already standing under the new text is the later of the two, so the rule
 * only stops being one that copy can take.
 * @param {TakenPiece} taken the piece the rule stands in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const rekeySpan = (taken, span) => {
	keyDeferredSpan();
	// Only ever a qualified rule's span: an unkeyed one is a condition's, which
	// `rekeyShrunkSpan` skips and no join can grow, its prelude not a selector.
	dropSpanKey(span);
	keySpan(taken, span);
};

/**
 * Take a rule out of its scope's keys, where its key still names it.
 * @param {RuleSpan} span the rule
 * @returns {void}
 */
const dropSpanKey = (span) => {
	const rules = span.scope.rules;
	if (rules.get(span.key) === span) rules.delete(span.key);
};

/**
 * Key a rule by its text, unless a rule already stands under that text.
 * @param {TakenPiece} taken the piece the rule stands in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const keySpan = (taken, span) => {
	span.key = taken.text.slice(span.at, span.at + span.len);
	const rules = span.scope.rules;
	if (!rules.has(span.key)) rules.set(span.key, span);
};

/**
 * Order the list a join grew, and key the rule by the text it now goes out as.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} rule the rule whose list grew
 * @returns {void}
 */
const orderRuleList = (writer, rule) => {
	const span = rule.span;
	if (span.len === 0) return;
	const taken = rule.taken;
	const list = taken.text.slice(span.at, span.at + rule.prelude);
	const canonical = canonicalSelectorList(list);
	if (canonical === list) return;
	// Ordering also drops a selector the list grew twice, so what stands after the
	// rule in its piece moves with it.
	rewriteSpan(
		writer,
		taken,
		span,
		`${canonical}${taken.text.slice(
			span.at + rule.prelude,
			span.at + span.len
		)}`
	);
	rule.prelude = canonical.length;
	rekeySpan(taken, span);
};

/**
 * A rule where it now stands, read as an entry a join can be offered. `plain` is
 * the fast path a join takes to the block, which it reads from the text again,
 * so the text alone still decides whether the two join.
 * @param {string} text the rule, as it now stands
 * @param {number} prelude how far into it its block starts
 * @returns {RuleEntry} the entry
 */
const spanEntry = (text, prelude) => ({
	text,
	prelude,
	atRule: false,
	plain: true,
	listable: LIST_UNKNOWN,
	listKind: LIST_KIND_SELECTOR,
	children: null,
	head: "",
	unordered: false,
	list: null,
	block: null,
	declarations: null
});

/**
 * Write a piece again with one rule replaced, and move the spans after it by
 * what the new text is longer or shorter by.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule stands in
 * @param {RuleSpan} span the rule to write again
 * @param {string} text what it becomes
 * @returns {void}
 */
const rewriteSpan = (writer, taken, span, text) => {
	const at = span.at;
	const end = at + span.len;
	taken.text = `${taken.text.slice(0, at)}${text}${taken.text.slice(end)}`;
	writer.rewriteRetractable(taken.piece, taken.text);
	const delta = text.length - span.len;
	span.len = text.length;
	const shadowPriors = shadowPriorsOf.get(span);
	if (shadowPriors !== undefined) shadowPriors.dirty.push(span);
	for (const other of taken.spans) {
		if (other === span) continue;
		// One inside the rule named the text that went: it is no rule of the sheet's
		// any more, whatever the rewrite put in its place.
		if (other.at >= at && other.at + other.len <= end) {
			other.at = at;
			other.len = 0;
		} else if (other.at <= at && other.at + other.len >= end) {
			other.len += delta;
		} else if (other.at >= end) {
			other.at += delta;
		}
	}
};

/**
 * Fold the later rule's block into the earlier one's, where the two carry the
 * same selectors and stand side by side. Read where they now stand: a cut inside
 * the earlier block is what leaves it a declaration list again.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} before the earlier rule
 * @param {PriorTopLevel} rule the later rule, which prints nothing once folded
 * @param {Set<RuleSpan>} grown where a rule whose block grew is added
 * @returns {boolean} true when it was folded
 */
const foldsNeighborBody = (writer, before, rule, grown) => {
	const first = before.span;
	const second = rule.span;
	const merged = joinRuleEntries(
		spanEntry(
			before.taken.text.slice(first.at, first.at + first.len),
			before.prelude
		),
		spanEntry(
			rule.taken.text.slice(second.at, second.at + second.len),
			rule.prelude
		),
		false
	);
	if (merged === null) return false;
	rewriteSpan(writer, before.taken, first, merged.text);
	rekeySpan(before.taken, first);
	cutSpan(writer, rule.taken, second);
	grown.add(first);
	return true;
};

/**
 * The rule of the dark-scheme query a rule goes out with, which is all that
 * stands after it in its piece.
 * @param {PriorTopLevel} rule the rule
 * @returns {PriorTopLevel | null} the query's rule, or null where there is none
 */
const queryRuleOf = (rule) => {
	const { text, spans } = rule.taken;
	if (spans.length !== 3 || spans[0] !== rule.span) return null;
	const [own, query, inner] = spans;
	if (
		query.key !== UNKEYED ||
		query.len === 0 ||
		inner.len === 0 ||
		query.at !== own.at + own.len ||
		query.at + query.len !== text.length ||
		inner.at + inner.len + 1 !== text.length ||
		!rangesEqual(
			text,
			own.at,
			own.at + rule.prelude + 1,
			text,
			inner.at,
			inner.at + rule.prelude + 1
		)
	) {
		return null;
	}
	return { ...rule, span: inner, grown: false };
};

/**
 * Join the queries of two rules just joined, which that left side by side.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} before the earlier query's rule
 * @param {PriorTopLevel} rule the later query's, which prints nothing once taken
 * @returns {void}
 */
const joinsQueries = (writer, before, rule) => {
	const head = before.taken.text;
	const tail = rule.taken.text;
	const first = before.span;
	const second = rule.span;
	const [, query] = before.taken.spans;
	const [, queried] = rule.taken.spans;
	if (
		!rangesEqual(head, query.at, first.at, tail, queried.at, second.at) ||
		!rangesEqual(
			head,
			first.at + before.prelude,
			first.at + first.len,
			tail,
			second.at + rule.prelude,
			second.at + second.len
		)
	) {
		return;
	}
	const selector = tail.slice(second.at, second.at + rule.prelude);
	if (!lendSelectorsTo(writer, before.taken, first, before.prelude, selector)) {
		return;
	}
	before.prelude += 1 + selector.length;
	before.grown = true;
	cutSpan(writer, rule.taken, queried);
};

/**
 * Join two top-level rules that print the same block, the later one's selectors
 * going to the earlier. Both are read where they now stand.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} before the earlier rule
 * @param {PriorTopLevel} rule the later rule, which prints nothing once taken
 * @param {Set<RuleSpan>} grown where a rule whose block grew is added
 * @returns {boolean} true when it was taken
 */
const joinsNeighbor = (writer, before, rule, grown) => {
	const first = before.span;
	const second = rule.span;
	// Neither is cut: the run holds only rules still standing, and a join cuts
	// the later one, which leaves the run.
	const head = before.taken.text;
	const tail = rule.taken.text;
	// The same rule twice is one rule: nothing stands between them, so the later
	// copy only restates what the earlier already says.
	const same =
		before.prelude === rule.prelude &&
		rangesEqual(
			head,
			first.at,
			first.at + before.prelude,
			tail,
			second.at,
			second.at + rule.prelude
		);
	if (
		!rangesEqual(
			head,
			first.at + before.prelude,
			first.at + first.len,
			tail,
			second.at + rule.prelude,
			second.at + second.len
		)
	) {
		// Two blocks the same selectors read are one block, in the order they were
		// written - which is what the cut that brought them together left behind.
		return same && foldsNeighborBody(writer, before, rule, grown);
	}
	if (!same) {
		if (!entryListable(before.entry) || !entryListable(rule.entry)) {
			return false;
		}
		const selector = tail.slice(second.at, second.at + rule.prelude);
		const query = before.query || queryRuleOf(before);
		const queried = queryRuleOf(rule);
		if (
			!lendSelectorsTo(writer, before.taken, first, before.prelude, selector)
		) {
			return false;
		}
		if (query !== null && queried !== null) {
			joinsQueries(writer, query, queried);
			before.query = query;
		}
		before.prelude += 1 + selector.length;
		before.grown = true;
	}
	cutSpan(writer, rule.taken, second);
	return true;
};

// How often a block's rules are joined again after a join left one of them dead.
const RECONCILE_ROUNDS = 4;

/**
 * Join the rules of one block that ended up side by side, once every cut a later
 * rule makes has been made. A rule a cut took out parts nothing.
 * @param {PrintContext} writer the print context
 * @param {(PriorTopLevel | TakenPiece | null)[]} list where each rule of the block stands, or the piece something else went out as
 * @returns {PriorTopLevel | null} the rule the block now ends on, which a cut tail folded into, or null where something else follows it
 */
const reconcileRun = (writer, list) => {
	// The rules still standing: one taken by the rule before it leaves that one
	// next to the rule before *it*, which the block it took on may be all it needed.
	/** @type {PriorTopLevel[]} */
	const run = [];
	/** @type {Set<RuleSpan>} */
	const grown = new Set();
	for (let round = 0; round < RECONCILE_ROUNDS; round++) {
		run.length = 0;
		grown.clear();
		for (const rule of list) {
			if (rule === null || !("span" in rule)) {
				if (rule === null || rule.text.length !== 0) run.length = 0;
				continue;
			}
			if (rule.span.len === 0) continue;
			if (
				run.length === 0 ||
				!joinsNeighbor(writer, run[run.length - 1], rule, grown)
			) {
				run.push(rule);
				continue;
			}
			while (
				run.length > 1 &&
				joinsNeighbor(writer, run[run.length - 2], run[run.length - 1], grown)
			) {
				run.pop();
			}
		}
		// A block two joined into may hold what a later one of the selector writes
		// again, and that gone may leave two more side by side.
		if (
			grown.size === 0 ||
			!getCompressionPlugin().shadowsAgain(writer, grown)
		) {
			break;
		}
	}
	for (const rule of list) {
		if (rule !== null && "span" in rule && rule.grown) {
			orderRuleList(writer, rule);
			if (rule.query !== undefined && rule.query.grown) {
				orderRuleList(writer, rule.query);
			}
		}
	}
	return run.length === 0 ? null : run[run.length - 1];
};

/**
 * Write one rule's selectors into a rule already out, and key that rule by the
 * list it now carries.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the earlier rule stands in
 * @param {RuleSpan} span the earlier rule, within that piece
 * @param {number} preludeNow how far into it its block starts, as it now stands
 * @param {string} selector the selectors offered, as one list
 * @returns {boolean} true when they were taken, and that rule prints nothing
 */
const lendSelectorsTo = (writer, taken, span, preludeNow, selector) => {
	const end = span.at + preludeNow;
	if (listCarries(taken, span.at, end, selector)) return false;
	deferSpanKey(taken, span);
	growSpanList(writer, taken, span, preludeNow, `,${selector}`);
	const pieces = selector.split(",");
	for (let i = 0; i < pieces.length; i++) S._lentPieces.add(pieces[i]);
	S._lentEnd = end + 1 + selector.length;
	S._lentEdits = taken.edits;
	return true;
};

/**
 * Whether a selector list already carries a selector, which would then only be
 * written twice. Read as text, so a `,` inside one costs a join rather than
 * correctness: the selector is in the list where `,selector,` is in `,list,`.
 * @param {TakenPiece} taken the piece the list stands in
 * @param {number} at where the list starts
 * @param {number} end where it ends
 * @param {string} selector the selectors offered, as one list
 * @returns {boolean} true when the list carries them
 */
const listCarries = (taken, at, end, selector) => {
	if (
		S._lentPiece !== taken ||
		S._lentAt !== at ||
		S._lentEnd !== end ||
		S._lentEdits !== taken.edits
	) {
		const list = taken.text.slice(at, end);
		if (`,${list},`.includes(`,${selector},`)) return true;
		S._lentPiece = taken;
		S._lentAt = at;
		S._lentPieces = new Set(list.split(","));
		return false;
	}
	// A piece the list lacks is a `,`-bounded run it cannot hold.
	const pieces = selector.split(",");
	for (let i = 0; i < pieces.length; i++) {
		if (!S._lentPieces.has(pieces[i])) return false;
	}
	if (pieces.length === 1) return true;
	return `,${taken.text.slice(at, end)},`.includes(`,${selector},`);
};

/**
 * Take a rule a lend grew out of its scope's keys until one is read. Only one
 * rule waits at a time, so the keys are set in the order eager keying sets them.
 * @param {TakenPiece} taken the piece the rule stands in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const deferSpanKey = (taken, span) => {
	if (S._deferredKeySpan === span) return;
	keyDeferredSpan();
	dropSpanKey(span);
	S._deferredKeySpan = span;
	S._deferredKeyTaken = taken;
};

/**
 * Key the rule a run of lends grew by the text it now goes out as, before its
 * text changes or a scope's keys are read.
 * @returns {void}
 */
const keyDeferredSpan = () => {
	const span = S._deferredKeySpan;
	if (span === null) return;
	const taken = /** @type {TakenPiece} */ (S._deferredKeyTaken);
	S._deferredKeySpan = null;
	S._deferredKeyTaken = null;
	keySpan(taken, span);
};

/**
 * What a joined block's declarations settle to: neither half saw the other, so
 * a family split between them merges, and an overridden write goes, only here.
 * @param {PrintedDeclaration[]} declarations the joined block's declarations
 * @returns {PrintedDeclaration[]} them, settled, or the same list unchanged
 */
const settleJoinedDeclarations = (declarations) => {
	if (declarations.length < 2) return declarations;
	const texts = getCompressionPlugin().settleDeclarations(
		declarations.map((one) => `${one.text};`)
	);
	if (texts === null) return declarations;
	return texts.map((text) => {
		const colon = text.indexOf(":");
		return {
			property: toLowerCaseIfNeeded(text.slice(0, colon)),
			value: text.slice(colon + 1, -1),
			text: text.slice(0, -1)
		};
	});
};

/**
 * Where the rules of an at-rule a join wrote stand in it, read off its children:
 * a later copy under the same condition takes one back as it would out of either
 * block standing alone.
 * @param {RuleEntry} merged the at-rule, or one block of it
 * @returns {BlockSpans} what the at-rule records
 */
const joinedAtRuleSpans = (merged) =>
	readAtRuleSpans(merged, merged.text.slice(merged.prelude + 1, -1));

/**
 * `joinedAtRuleSpans` read off a body, or, without one, off children standing
 * end to end, as `joinRuleEntries` writes them.
 * @param {RuleEntry} merged the at-rule, or one block of it
 * @param {string | null} body its body, or null where its children stand end to end
 * @returns {BlockSpans} what the at-rule records
 */
const readAtRuleSpans = (merged, body) => {
	// An at-rule's entry is always built with its children, never `null`.
	const children = /** @type {RuleEntry[]} */ (merged.children);
	/** @type {RuleSpan[]} */
	const spans = [];
	let at = 0;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		let length = child.text.length;
		if (body !== null) {
			// Rules sit side by side, but declarations written straight into the
			// block are parted with `;`, so each child is found where it landed.
			let found = body.indexOf(child.text, at);
			// The block's last declaration prints without its `;`.
			if (found === -1 && child.text.endsWith(";")) {
				length--;
				found = body.indexOf(child.text.slice(0, -1), at);
			}
			if (found === -1 || /[^;]/.test(body.slice(at, found))) {
				return WHOLE_TEXT_SPANS;
			}
			at = found;
		}
		if (child.prelude === -1) {
			// What no join reads is noted as nothing to take back, which costs at most
			// a copy of what it holds; the rules beside it stay ones to take.
			at += length;
			continue;
		}
		// Each child lands as `collectRuleSpans` notes it: a qualified rule is one
		// span whatever it nests, a block's own rules move in under its prelude.
		if (!child.atRule) {
			spans.push({
				scope: rootScope(),
				key: child.text,
				at,
				len: child.text.length,
				taken: null
			});
		} else {
			const inner = joinedAtRuleSpans(child);
			if (inner === WHOLE_TEXT_SPANS) return WHOLE_TEXT_SPANS;
			if (DROPPABLE_WHEN_EMPTY_AT_RULES.has(atRuleName(inner.prelude))) {
				spans.push({
					scope: rootScope(),
					key: UNKEYED,
					at,
					len: child.text.length,
					taken: null
				});
			}
			for (const span of inner.spans) {
				spans.push({
					scope: enclosingRuleScope(span.scope, inner.keyPrelude),
					key: span.key,
					at: at + inner.bodyAt + span.at,
					len: span.len,
					taken: null
				});
			}
		}
		at += child.text.length;
	}
	if (body !== null && /[^;]/.test(body.slice(at))) return WHOLE_TEXT_SPANS;
	const prelude = entryPrelude(merged);
	return {
		bodyAt: merged.prelude + 1,
		prelude,
		keyPrelude: openerKey(`${prelude}{`),
		qualified: false,
		spans,
		parts: null,
		query: null,
		anchors: null
	};
};

// The store buffers grow to the largest single top-level rule ever parsed and
// live at module level; above this capacity they are re-shrunk after a parse
// so one pathological rule can't pin megabytes for the process lifetime.
const SHRINK_CAPACITY = 65536;

// Every rewrite on, which is what a print with no `transforms` option makes and
// what the walk-only passes hold. Frozen, since it is shared rather than copied.
/** @type {Required<CssTransformOptions>} */
const ALL_TRANSFORMS = Object.freeze({
	colorFallbacks: true,
	lowerUnsupported: true,
	foldCase: true,
	rewriteEscapes: true,
	comments: "some",
	customMedia: false,
	customSelectors: false,
	mergeLonghands: true,
	mergeRules: true,
	normalizeQuotes: true,
	rebaseZIndex: false,
	reduceFunctions: true,
	removeDeadRules: true,
	renameKeyframes: false,
	reorderDeclarations: true,
	rewriteDirSelector: false,
	shortenColors: true,
	shortenMediaQueries: true,
	shortenNumbers: true,
	shortenSelectors: true,
	shortenValues: true
});

/**
 * The rewrites this print makes, resolved once: each name is what the options
 * set it to, and what `ALL_TRANSFORMS` gives it where they set nothing - so no
 * read of the result asks whether the option was given. `comments` keeps
 * whatever it was given, which is still falsy only when it is `false`.
 *
 * Always a copy, and always made the one way: spreading the table and then
 * writing over a name it already has leaves the object's shape alone, so every
 * read of the result - and there is one per token - sees a single hidden class.
 * Handing the frozen table itself back where nothing is set would save this
 * object and cost each of those reads a second shape, `Object.freeze` giving a
 * frozen object a map of its own.
 * @param {CssTransformOptions | undefined} options the `transforms` option
 * @returns {Required<CssTransformOptions>} every rewrite resolved
 */
const transformsFrom = (options) => {
	/** @type {Required<CssTransformOptions>} */
	const out = { ...ALL_TRANSFORMS };
	if (options !== undefined) {
		for (const name of Object.keys(ALL_TRANSFORMS)) {
			const value = options[/** @type {keyof CssTransformOptions} */ (name)];
			if (value !== undefined) {
				/** @type {{ [name: string]: CssTransformOptions[keyof CssTransformOptions] }} */ (
					out
				)[name] = value;
			}
		}
	}
	return out;
};

// The same table, as a copy, for the reason `transformsFrom` always makes one.
/** @type {Required<CssTransformOptions>} */
const DEFAULT_TRANSFORMS = transformsFrom(undefined);

/**
 * Report what a print left undone, once per print.
 * @param {string} message what it left undone
 * @returns {void}
 */
const warnOnce = (message) => {
	if (S._warning !== undefined && !S._expansionWarned.has(message)) {
		S._expansionWarned.add(message);
		S._warning(message);
	}
};

/**
 * Take `bytes` from what this print may still add by lowering and prefixing,
 * reporting once what is left undone where they do not fit.
 * @param {number} bytes the bytes a rewrite adds
 * @param {string} message what is left undone where they do not fit
 * @returns {boolean} true when they fit
 */
const spendExpansion = (bytes, message) => {
	if (bytes <= S._expansionLeft) {
		S._expansionLeft -= bytes;
		return true;
	}
	warnOnce(message);
	return false;
};

// Loaded on first use: a print with a browser selection, or one writing out a
// `@custom-media` name; most prints are neither.
/**
 * A token's value as written (`A.value` resolves its escapes): what the
 * minifier reads to keep the author's spelling.
 * @param {Node} n node
 * @returns {string} the raw value
 */
const rawValue = (n) => valueOf(n);

/**
 * The byte offset where `s`'s leading number ends (before its unit / `%`).
 * @param {string} s a number / dimension / percentage token's text
 * @returns {number} the numeric part's length
 */
const numberEnd = (s) => {
	const n = s.length;
	let i = 0;
	const c = s.charCodeAt(0);
	if (c === CC_PLUS_SIGN || c === CC_HYPHEN_MINUS) i++;
	while (i < n && isDigit(s.charCodeAt(i))) i++;
	if (i < n && s.charCodeAt(i) === CC_FULL_STOP) {
		i++;
		while (i < n && isDigit(s.charCodeAt(i))) i++;
	}
	// exponent (`e` / `E`)
	const e = s.charCodeAt(i);
	if (e === 101 || e === 69) {
		let j = i + 1;
		const sign = s.charCodeAt(j);
		if (sign === CC_PLUS_SIGN || sign === CC_HYPHEN_MINUS) j++;
		let k = j;
		while (k < n && isDigit(s.charCodeAt(k))) k++;
		if (k > j) i = k;
	}
	return i;
};

/**
 * Whether the declaration being printed has an `<integer>` anywhere in its
 * grammar, so a number in it may be one.
 * @returns {boolean} true inside such a declaration
 */
// WHY: the unescaped name, like the declaration printer's own lookups - these
// decide what a value may be rewritten to, so reading `\7a -index` as written
// misses `z-index` and normalizes `1.0` to `1`, which turns a declaration the
// engine drops into one it applies.
const inIntegerProperty = () =>
	S._valueDeclaration !== null &&
	INTEGER_PROPERTIES.has(toLowerCaseIfNeeded(A.name(S._valueDeclaration)));

// A unit that would continue a number's exponent: `e3`, `E-1`.
const EXPONENT_LIKE_UNIT_RE = /^e[+-]?\d/i;

/**
 * Whether the declaration being printed takes a family list - the longhand, or a
 * shorthand that sets it, where an identifier naming a family is a family name
 * and nothing else.
 * @returns {boolean} true inside such a declaration
 */
const inFontFamily = () =>
	S._valueDeclaration !== null &&
	FAMILY_LIST_PROPERTIES.has(asciiLowercaseName(A.name(S._valueDeclaration)));

/**
 * Whether the string is the whole entry in its comma-separated slot:
 * `<family-name>` takes `<string> | <custom-ident>+`, never a mix of the two.
 * @param {CssPath} path the accessor positioned on the string token
 * @returns {boolean} true when nothing else shares its slot
 */
const isLoneFamilyName = (path) => {
	const parent = path.parent;
	// Directly in the declaration's value: inside a function the string is an
	// argument rather than a family.
	if (parent === null || path.type(parent) !== NodeType.Declaration) {
		return false;
	}
	const self = path.start();
	const count = path.childCount(parent);
	let sharedSlot = false;
	let seenSelf = false;
	for (let at = 0; at < count; at++) {
		const child = path.child(at, parent);
		const type = path.type(child);
		if (type === NodeType.Comma) {
			if (seenSelf) return !sharedSlot;
			sharedSlot = false;
			continue;
		}
		if (type === NodeType.Whitespace || type === NodeType.Comment) continue;
		if (path.start(child) === self) seenSelf = true;
		else sharedSlot = true;
	}
	return seenSelf && !sharedSlot;
};

/**
 * Whether a declaration's value is an IE `progid:` filter, which is outside
 * every grammar: its names are the filter's own and print as written.
 * @param {Node} declaration the declaration
 * @returns {boolean} true when its value opens with `progid` and a colon
 */
const isIEFilterValue = (declaration) => {
	const count = A.childCount(declaration);
	let i = 0;
	while (
		i < count &&
		A.type(A.child(i, declaration)) === NODE_TYPE_WHITESPACE
	) {
		i++;
	}
	if (i + 1 >= count) return false;
	const first = A.child(i, declaration);
	return (
		A.type(first) === NODE_TYPE_IDENT &&
		asciiCaseInsensitiveMatch(
			/** @type {string} */ (A.value(first)),
			"progid"
		) &&
		A.type(A.child(i + 1, declaration)) === NodeType.Colon
	);
};

/**
 * A url token's value as the printer writes it back: where the input ran out
 * inside the token, a `\` left dangling at its end reads as U+FFFD (§4.3.7),
 * and kept, it would escape the `)` written after it.
 * @param {CssPath} path the accessor positioned on the url token
 * @param {boolean} unterminated whether the input ran out inside it
 * @returns {string} its value
 */
const urlValue = (path, unterminated) =>
	unterminated
		? terminate(rawValue(path.node), "", "\uFFFD", 0)
		: rawValue(path.node);

// The `An+B` microsyntax (CSS Syntax 3 §6), whose whitespace and `+` are its
// own: `2n + 1`, `+3` and `2N+1` all say what a shorter spelling does. Its
// whitespace is CSS's, so U+00A0 keeps an argument no engine reads as written.
const NTH_RE =
	/^[ \t\n\f\r]*(?:([+-]?)(\d*)[nN][ \t\n\f\r]*(?:([+-])[ \t\n\f\r]*(\d+))?|([+-]?)(\d+))[ \t\n\f\r]*$/;

const NTH_EDGE_SPACE_RE = /^[ \t\n\f\r]+|[ \t\n\f\r]+$/g;

/**
 * Whether a selector function's argument is an `An+B`, which the printer lays
 * out as one formula.
 * @param {string} text the argument between the parentheses
 * @returns {boolean} true when it is `An+B`, `even` or `odd`
 */
const isAnPlusB = (text) => {
	const parts = NTH_RE.exec(text);
	if (parts === null) {
		const lower = text.replace(NTH_EDGE_SPACE_RE, "").toLowerCase();
		return lower === "even" || lower === "odd";
	}
	// Past the safe range it is left as written, as `minifyNth` leaves it.
	return parts[6] !== undefined
		? Number.isSafeInteger(Number(parts[6]))
		: Number.isSafeInteger(Number(parts[2])) &&
				(parts[4] === undefined || Number.isSafeInteger(Number(parts[4])));
};

/**
 * Write one `An+B` in its shortest equal spelling.
 * @param {string} text the argument between the parentheses
 * @returns {string | null} the shortest spelling, or null when it is not `An+B`
 */
const minifyNth = (text) => {
	const lower = text.replace(NTH_EDGE_SPACE_RE, "").toLowerCase();
	let a;
	let b;
	if (lower === "even") {
		a = 2;
		b = 0;
	} else if (lower === "odd") {
		a = 2;
		b = 1;
	} else {
		const parts = NTH_RE.exec(text);
		if (parts === null) return null;
		if (parts[6] !== undefined) {
			a = 0;
			b = Number(`${parts[5] === "-" ? "-" : ""}${parts[6]}`);
		} else {
			a = Number(
				`${parts[1] === "-" ? "-" : ""}${parts[2] === "" ? "1" : parts[2]}`
			);
			b = parts[4] === undefined ? 0 : Number(`${parts[3]}${parts[4]}`);
		}
	}
	// Past the safe range a rewrite would print a different integer than it read.
	if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b)) return null;
	if (a === 0) return String(b);
	// A step forward only ever reaches `B` again from below, and an index under 1
	// matches nothing - so those terms are dropped by naming the first real one.
	// Landing on the step itself is the bare `An`, which starts there anyway.
	if (a > 0) {
		if (b < 1) b = ((((b - 1) % a) + a) % a) + 1;
		if (b === a) b = 0;
	}
	// The one An+B a keyword names in fewer bytes.
	if (a === 2 && b === 1) return "odd";
	const step = `${a === 1 ? "" : a === -1 ? "-" : a}n`;
	return b === 0 ? step : `${step}${b > 0 ? "+" : "-"}${Math.abs(b)}`;
};

/**
 * Turn components back into fragments: a separator between each pair, except
 * around the `/`, which needs none.
 * @param {string[]} components components in order
 * @returns {string[]} the fragments to join
 */
const spaced = (components) => {
	/** @type {string[]} */
	const parts = [];
	for (const component of components) {
		if (
			parts.length !== 0 &&
			component !== "/" &&
			parts[parts.length - 1] !== "/"
		) {
			parts.push(SEP);
		}
		parts.push(component);
	}
	return parts;
};

// Which property a vendor spelling is a spelling of, so `-webkit-transition`'s
// value minifies the way `transition`'s does. Built on first use from the table
// the prefixing pass carries, a prefixed name not always being that property.
/** @type {Map<string, string> | null} */
let standardSpellings = null;

/**
 * The standard property a name spells, or the name itself.
 * @param {string} property a lowercased property name
 * @returns {string} the property whose value rules apply
 */
const standardSpelling = (property) => {
	if (property.charCodeAt(0) !== CC_HYPHEN_MINUS) return property;
	if (standardSpellings === null) {
		standardSpellings = new Map();
		for (const [standard, spellings] of getPrefixedProperties()) {
			for (const [spelling] of spellings) {
				// One with keywords of its own reads another grammar (`-webkit-box-flex`
				// takes a number), so the standard property's value rules are not its.
				if (getPrefixedSpellingKeywords().has(spelling)) continue;
				standardSpellings.set(spelling, standard);
			}
		}
	}
	const standard = standardSpellings.get(property);
	return standard === undefined ? property : standard;
};

/** @type {import("./syntax-compression-plugin") | undefined} */
let compressionPlugin;

/**
 * The compression plugin, loaded by the first minifying print.
 * @returns {import("./syntax-compression-plugin")} the plugin
 */
const getCompressionPlugin = () => {
	if (compressionPlugin === undefined) {
		compressionPlugin = new (require("./syntax-compression-plugin"))();
	}
	return compressionPlugin;
};

/** @type {import("./syntax-custom-media-plugin") | undefined} */
let customMediaPlugin;

/**
 * The custom media plugin, loaded the first time a print needs it.
 * @returns {import("./syntax-custom-media-plugin")} the plugin
 */
const getCustomMediaPlugin = () => {
	if (customMediaPlugin === undefined) {
		customMediaPlugin = new (require("./syntax-custom-media-plugin"))();
	}
	return customMediaPlugin;
};

/** @type {import("./syntax-rename-plugin") | undefined} */
let renamePlugin;

/**
 * The rename plugin, loaded the first time a print renames keyframes or levels.
 * @returns {import("./syntax-rename-plugin")} the plugin
 */
const getRenamePlugin = () => {
	if (renamePlugin === undefined) {
		renamePlugin = new (require("./syntax-rename-plugin"))();
	}
	return renamePlugin;
};

/** @type {import("./syntax-custom-selector-plugin") | undefined} */
let customSelectorPlugin;

/**
 * The custom selector plugin, loaded the first time a print needs it.
 * @returns {import("./syntax-custom-selector-plugin")} the plugin
 */
const getCustomSelectorPlugin = () => {
	if (customSelectorPlugin === undefined) {
		customSelectorPlugin = new (require("./syntax-custom-selector-plugin"))();
	}
	return customSelectorPlugin;
};

const CUSTOM_LEFT_AS_WRITTEN =
	"CSS minification: writing every @custom-media and @custom-selector name out would grow the stylesheet past its size bound, so some are left as written";

/**
 * Take `bytes` from what this print may still write for custom media and
 * selector names, reporting once where they do not fit.
 * @param {number} bytes the bytes a name is written as
 * @returns {boolean} true when they fit
 */
const spendCustomExpansion = (bytes) => {
	if (bytes <= S._customExpansionLeft) {
		S._customExpansionLeft -= bytes;
		return true;
	}
	warnOnce(CUSTOM_LEFT_AS_WRITTEN);
	return false;
};

/**
 * Whether a pending token separator is safe to drop *before* `cc`: next to
 * `{ } ; , )` it never changes meaning (`)` only ever closes a group).
 * @param {number} cc first code point of the text about to be written
 * @returns {boolean} true when the separator can be dropped
 */
const dropSeparatorBefore = (cc) =>
	cc === CC_LEFT_CURLY ||
	cc === CC_RIGHT_CURLY ||
	cc === CC_SEMICOLON ||
	cc === CC_COMMA ||
	cc === CC_RIGHT_PARENTHESIS;

/**
 * Whether a pending token separator is safe to drop *after* `cc`: next to
 * `{ } ; , (` it never changes meaning. The parens are asymmetric on purpose -
 * dropping a space *before* `(` could turn `x (y)` into the function `x(y)`, and
 * one *after* `)` could turn `:not(a) b` into the compound `:not(a)b`, so `(` is
 * only safe on this (after) side and `)` only on the before side.
 * @param {number} cc last emitted code point
 * @returns {boolean} true when the separator can be dropped
 */
const dropSeparatorAfter = (cc) =>
	cc === CC_LEFT_CURLY ||
	cc === CC_RIGHT_CURLY ||
	cc === CC_SEMICOLON ||
	cc === CC_COMMA ||
	cc === CC_LEFT_PARENTHESIS;

// === Spacing: the whole safe-spacing discipline is CSS-specific (a token
// separator is safe to drop next to `{ } ; , ( )` - the asymmetric paren rule in
// `_dropSeparator*`), so it lives with `printer`, not the generic context.

// A lone space marker a whitespace token prints; `join` resolves it. Real tokens
// print with their delimiters (a string keeps its quotes), so it never collides.
const SEP = " ";

/**
 * Whether a token separator between two code points must be kept.
 * @param {number} lastCode last emitted code point
 * @param {number} nextCode first code point of the next fragment
 * @returns {boolean} true when the separator must be kept
 */
const keepSeparator = (lastCode, nextCode) =>
	!dropSeparatorAfter(lastCode) && !dropSeparatorBefore(nextCode);

// A child, adjacent-sibling or general-sibling combinator. Whitespace around one
// is insignificant only at a selector's top level - inside `[...]` or `(...)` these
// are matchers or `An+B` - so trimming applies to a prelude join alone.
/**
 * @param {number} cc a code point
 * @returns {boolean} true for `>` / `+` / `~`
 */
const isCombinator = (cc) =>
	cc === CC_GREATER_THAN_SIGN || cc === CC_PLUS_SIGN || cc === CC_TILDE;

// WHY: what separates the parts of a query condition - a media-feature range
// comparison, the `:` of a plain feature test and the `!` of a tested
// `!important`. Whitespace around one is insignificant there, but the same code
// points mean something else in a selector, as combinators and a pseudo-class
// `:`, and in a declaration value, as `calc()` operators, so this trims a `(...)`
// condition outside a value alone.
/**
 * @param {number} cc a code point
 * @returns {boolean} true for `<` / `>` / `=` / `:` / `!`
 */
const isConditionSeparator = (cc) =>
	cc === CC_LESS_THAN_SIGN ||
	cc === CC_GREATER_THAN_SIGN ||
	cc === CC_EQUALS_SIGN ||
	cc === CC_COLON ||
	cc === CC_EXCLAMATION;

// What a `join` may drop a separator next to.
const TRIM_NOTHING = 0;
const TRIM_COMBINATORS = 1; // a qualified rule's selector prelude
const TRIM_CONDITIONS = 2; // a query condition's `(...)` block
const TRIM_MATH = 3; // a math function's `*` / `/`, which need no whitespace
// A declaration value's whitespace only separates tokens, so it is kept exactly
// where joining would fuse two - unlike a selector, where it is a combinator.
const TRIM_SEPARATORS = 4;

/**
 * @param {number} trim one of the `_TRIM_*` modes
 * @param {number} cc a code point
 * @returns {boolean} whether a separator next to `cc` may be dropped
 */
const isTrimmable = (trim, cc) => {
	if (trim === TRIM_COMBINATORS) return isCombinator(cc);
	if (trim === TRIM_CONDITIONS) return isConditionSeparator(cc);
	// CSS Values 4 §10.1: `+` and `-` require whitespace on both sides - without
	// it the sign would read as part of the next number - but `*` and `/` do not.
	if (trim === TRIM_MATH) {
		return cc === CC_ASTERISK || cc === CC_SOLIDUS;
	}
	return false;
};

/**
 * An ident code point (CSS Syntax §4.2): an ident-start code point, a digit or
 * `-`. The lookup table only spans ASCII, so non-ASCII is answered here.
 * @param {number} cc a code point
 * @returns {boolean} true when `cc` is an ident code point
 */
const isIdentCodePoint = (cc) => cc >= 128 || isAsciiIdentCodePoint(cc);

/**
 * Whether a single preceding character lets a number start after it.
 * @param {number} before code unit immediately before the candidate position
 * @returns {boolean} true when `before` does not bind digits into another token
 */
const canStartNumberAfter = (before) =>
	!(
		isIdentCodePoint(before) ||
		before === CC_REVERSE_SOLIDUS ||
		before === CC_NUMBER_SIGN ||
		before === CC_AT_SIGN
	);

/**
 * Whether what precedes `at` lets a number start there: an ident running into
 * the position carries the digits instead, and `#` and `@` carry their own.
 * A `-` after a digit still starts a number when that digit ends a number.
 * @param {string} out everything emitted so far
 * @param {number} at index a number would start at
 * @returns {boolean} true when a number can start at `at`
 */
const startsNumber = (out, at) => {
	while (at > 0) {
		const before = out.charCodeAt(at - 1);
		if (!isDigit(before) || out.charCodeAt(at) !== CC_HYPHEN_MINUS) {
			return canStartNumberAfter(before);
		}
		// Walk back across the digit run; a preceding `-` chains the check,
		// `+` always signs its own number, and anything else decides at `at`.
		let runStart = at;
		while (runStart > 0 && isDigit(out.charCodeAt(runStart - 1))) runStart--;
		if (runStart === 0) return true;
		const sign = out.charCodeAt(runStart - 1);
		if (sign === CC_PLUS_SIGN) return true;
		if (sign === CC_HYPHEN_MINUS) {
			at = runStart - 1;
			continue;
		}
		return canStartNumberAfter(sign);
	}
	return true;
};

/**
 * Whether the run of digits `out` ends with is a number rather than the tail of
 * an ident: `1` is, the `1` of `.p1` is not, and only a number can take a `.` on.
 * @param {string} out everything emitted so far, ending in a digit
 * @returns {boolean} true when `out` ends in a number
 */
const endsWithNumber = (out) => {
	// Every caller asks of an `out` it saw end in a digit, so the run is not empty.
	let at = out.length;
	while (at > 0 && isDigit(out.charCodeAt(at - 1))) at--;
	// A sign signs a number only where a number could start: the `-1` of
	// `margin:-1` is signed, the `-1` of `.p-1` and the `-5` of `1e-5` are ident.
	const sign = at === 0 ? 0 : out.charCodeAt(at - 1);
	if (
		(sign === CC_HYPHEN_MINUS || sign === CC_PLUS_SIGN) &&
		startsNumber(out, at - 1)
	) {
		return true;
	}
	// Past the whitespace ending a hex escape, the digits carry its name on.
	if (
		isAsciiWhitespace(sign) &&
		out.includes("\\") &&
		endsWithEscapeTerminator(out.slice(0, at))
	) {
		return false;
	}
	return startsNumber(out, at);
};

/**
 * Whether `out` ends with a hex escape and the one whitespace that terminates
 * it. That whitespace belongs to the escape, so anything identifier-like written
 * after it carries the same token on rather than starting a new one.
 * @param {string} out everything emitted so far
 * @returns {boolean} true when the trailing whitespace is an escape terminator
 */
const endsWithEscapeTerminator = (out) => {
	let at = out.length - 1;
	// `consumeExtraNewline`: a CRLF pair is the one terminator.
	if (
		out.charCodeAt(at) === CC_LINE_FEED &&
		out.charCodeAt(at - 1) === CC_CARRIAGE_RETURN
	) {
		at--;
	}
	at--;
	let digits = 0;
	while (digits < 6 && at >= 0 && isHexDigit(out.charCodeAt(at))) {
		at--;
		digits++;
	}
	if (digits === 0 || out.charCodeAt(at) !== CC_REVERSE_SOLIDUS) return false;
	// An even run of `\` is escaped backslashes, and opens no escape.
	let slashes = 0;
	while (at >= 0 && out.charCodeAt(at) === CC_REVERSE_SOLIDUS) {
		at--;
		slashes++;
	}
	return slashes % 2 === 1;
};

/**
 * Terminates a trailing hexadecimal escape without changing the identifier.
 * @param {string} identifier escaped identifier
 * @returns {string} identifier with its trailing escape terminated
 */
const terminateIdentifier = (identifier) => {
	const terminated = `${identifier} `;
	return endsWithEscapeTerminator(terminated) ? terminated : identifier;
};

/**
 * Whether the last code point of `out` is escaped, which makes it an ident code
 * point whatever it is (`\,` is no comma).
 * @param {string} out everything emitted so far
 * @returns {boolean} true when an odd run of `\` stands before the last code point
 */
const endsWithEscapedCodePoint = (out) => isEscapedAt(out, out.length - 1);

/**
 * Whether the code point at `at` is escaped, so it carries no meaning of its own.
 * @param {string} text the text
 * @param {number} at where the code point stands
 * @returns {boolean} true when an odd run of `\` stands before it
 */
const isEscapedAt = (text, at) => {
	let before = at - 1;
	while (before >= 0 && text.charCodeAt(before) === CC_REVERSE_SOLIDUS) {
		before--;
	}
	return (at - 1 - before) % 2 === 1;
};

/**
 * The whitespace that parts `out` from the token after it: a hex escape ending
 * `out` takes the first whitespace as its terminator, so it needs a second.
 * @param {string} out everything emitted so far
 * @returns {string} the separator to write
 */
const separatorAfter = (out) =>
	endsWithEscapeTerminator(`${out} `) ? "  " : " ";

// An at-keyword or a hash whose name ends in a hex escape.
const MARKED_NAME_RE =
	/[@#](?:[-\w\u0080-\uFFFF]|\\(?:[\da-fA-F]{1,6}\s?|[^\da-fA-F\n\r\f]))*$/;

/**
 * Whether emitting `fragment` directly after `out` would re-tokenize as one
 * token. Two printed siblings normally concatenate to exactly their source, but
 * not when a dropped comment was all that separated them, or when one was
 * rewritten (`1.0.5` is two numbers, printed as `1` and `.5`) - then the junction
 * can fuse and change the declaration. The test is deliberately exact rather than
 * conservative: a space inserted where none is needed would turn a compound
 * selector (`.a.b`) into a descendant one (`.a .b`), so over-separating is as
 * unsafe as under-separating.
 * Takes the preceding character rather than the text before it: what it is
 * appended to is a rope, and reading a character off one flattens the whole of
 * it - once per fragment, over text that grows with every fragment.
 * @param {number} last character code before the fragment
 * @param {string} fragment the fragment about to be emitted
 * @param {string} out everything emitted so far, read only where a digit meets a `.`
 * @returns {boolean} true when a separator has to be inserted between them
 */
const wouldFuseTokens = (last, fragment, out) => {
	const next = fragment.charCodeAt(0);
	// An escape swallows whatever follows it.
	if (last === CC_REVERSE_SOLIDUS) return true;
	// A hex escape eats one whitespace as its terminator, so a run ending in one
	// parts nothing and the next identifier continues that token.
	if (isAsciiWhitespace(last)) {
		if (isIdentCodePoint(next) || next === CC_REVERSE_SOLIDUS) {
			return endsWithEscapeTerminator(out);
		}
		// A `(` makes a function of a name, though not of an at-keyword or a hash.
		return (
			next === CC_LEFT_PARENTHESIS &&
			endsWithEscapeTerminator(out) &&
			!MARKED_NAME_RE.test(out)
		);
	}
	// `/` + `*` opens a comment.
	if (last === CC_SOLIDUS && next === CC_ASTERISK) return true;
	if (isIdentCodePoint(last)) {
		// A number takes a `-` on as a unit only where an ident would start, so
		// `0` + `-2px` stays two tokens: a sign before a digit starts a number.
		if (
			isDigit(last) &&
			next === CC_HYPHEN_MINUS &&
			startsDigits(fragment, 1) &&
			endsWithNumber(out)
		) {
			return false;
		}
		// One ident / dimension / hash / at-keyword continues; `(` after an ident
		// makes it a function token instead.
		if (
			isIdentCodePoint(next) ||
			next === CC_LEFT_PARENTHESIS ||
			next === CC_REVERSE_SOLIDUS
		) {
			return true;
		}
		// `1` + `.5` reads back as the single number `1.5`. Only a number takes
		// the `.` on, and only when a digit follows it: the `1` ending the ident of
		// `.p1` does not, so `.p1` + `.c1` stays the one compound selector it is.
		if (isDigit(last) && next === CC_FULL_STOP) {
			return isDigit(fragment.charCodeAt(1)) && endsWithNumber(out);
		}
		// `123` + `%` reads back as the one percentage token `123%`, and only a
		// number takes the `%` on - the `1` ending an ident does not.
		if (isDigit(last) && next === CC_PERCENTAGE) return endsWithNumber(out);
		if (last === CC_HYPHEN_MINUS) {
			// A sign starting a token takes `.5` on as the number `-.5`.
			if (next === CC_FULL_STOP) {
				return (
					isDigit(fragment.charCodeAt(1)) && startsNumber(out, out.length - 1)
				);
			}
			// A `--` of its own plus `>` would close a CDC.
			return (
				next === CC_GREATER_THAN_SIGN &&
				out.charCodeAt(out.length - 2) === CC_HYPHEN_MINUS &&
				!isIdentCodePoint(out.charCodeAt(out.length - 3))
			);
		}
		return false;
	}
	// A number may start right after `.` or `+` (`-` is an ident code point, so it
	// is already covered above).
	if (last === CC_FULL_STOP) return isDigit(next);
	// CSS Syntax 3 §4.3.10: a `+` starts a number only before a digit, or before a
	// `.` that itself has one. `.a+.m` is the sibling combinator and a class.
	if (last === CC_PLUS_SIGN) {
		return (
			isDigit(next) ||
			(next === CC_FULL_STOP && isDigit(fragment.charCodeAt(1)))
		);
	}
	// `#` / `@` + ident starts a hash / at-keyword token.
	if (last === CC_NUMBER_SIGN || last === CC_AT_SIGN) {
		return isIdentCodePoint(next) || next === CC_REVERSE_SOLIDUS;
	}
	// `<` + `!` opens a CDO.
	return last === CC_LESS_THAN_SIGN && next === CC_EXCLAMATION;
};

/**
 * Whether a code point may start the token a space parts from a `)` or a string.
 * @param {number} cc a code point
 * @returns {boolean} true unless it closes, lists or ends what came before
 */
const startsSpacedToken = (cc) =>
	cc !== CC_RIGHT_PARENTHESIS &&
	cc !== CC_COMMA &&
	cc !== CC_SEMICOLON &&
	cc !== CC_EXCLAMATION &&
	cc !== CC_SOLIDUS &&
	cc !== CC_RIGHT_CURLY &&
	!isAsciiWhitespace(cc);

// A declaration of `unicode-range`, read off its start.
const UNICODE_RANGE_HEAD_RE = /^unicode-range:/i;

/**
 * Whether a number starts at a `-`: a digit, or a `.` and a digit, follows it.
 * @param {string} text the text
 * @param {number} at where the `-` stands
 * @returns {boolean} true when it is a sign
 */
const startsNumberAt = (text, at) => {
	const next = text.charCodeAt(at + 1);
	return (
		isDigit(next) || (next === CC_FULL_STOP && isDigit(text.charCodeAt(at + 2)))
	);
};

/**
 * Printed declarations with a space back between two numbers that touch,
 * before a hash a name or number meets, and after a `)` or a string. CSS Syntax 3 reads the joined
 * forms as written; an engine older than it is not known to.
 * @param {string} text one or more printed declarations
 * @returns {string} the same, spaced where a token met another
 */
const spaceForOldTokenizer = (text) => {
	let out = "";
	let from = 0;
	// Where the last numeric token ended, so one starting there touches it.
	let numberEnd = -1;
	let custom = false;
	for (let i = 0; i < text.length;) {
		const cc = text.charCodeAt(i);
		if (cc === CC_SEMICOLON || i === 0) {
			// A custom property's value is a token stream no old engine reads, and
			// a `unicode-range` one is ranges: `U+131-140` is one of them.
			const at = cc === CC_SEMICOLON ? i + 1 : i;
			custom =
				(text.charCodeAt(at) === CC_HYPHEN_MINUS &&
					text.charCodeAt(at + 1) === CC_HYPHEN_MINUS) ||
				UNICODE_RANGE_HEAD_RE.test(text.slice(at, at + 14));
			if (cc === CC_SEMICOLON) {
				i++;
				continue;
			}
		}
		if (custom) {
			i++;
			continue;
		}
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			let j = i + 1;
			while (j < text.length && text.charCodeAt(j) !== cc) {
				if (text.charCodeAt(j) === CC_REVERSE_SOLIDUS) j++;
				j++;
			}
			i = j + 1;
			if (i < text.length && startsSpacedToken(text.charCodeAt(i))) {
				out += `${text.slice(from, i)} `;
				from = i;
			}
			continue;
		}
		if (cc === CC_REVERSE_SOLIDUS) {
			// An escaped code point is part of a name, `\)` and `\"` included.
			i = skipEscape(text, i);
			continue;
		}
		if (cc === CC_RIGHT_PARENTHESIS) {
			i++;
			if (i < text.length && startsSpacedToken(text.charCodeAt(i))) {
				out += `${text.slice(from, i)} `;
				from = i;
			}
			continue;
		}
		const sign = cc === CC_PLUS_SIGN || cc === CC_HYPHEN_MINUS ? 1 : 0;
		const lead = text.charCodeAt(i + sign);
		if (
			isDigit(lead) ||
			(lead === CC_FULL_STOP && isDigit(text.charCodeAt(i + sign + 1)))
		) {
			if (i === numberEnd) {
				out += `${text.slice(from, i)} `;
				from = i;
			}
			let j = i + sign;
			while (isDigit(text.charCodeAt(j))) j++;
			if (
				text.charCodeAt(j) === CC_FULL_STOP &&
				isDigit(text.charCodeAt(j + 1))
			) {
				j++;
				while (isDigit(text.charCodeAt(j))) j++;
			}
			if (text.charCodeAt(j) === CC_PERCENTAGE) {
				j++;
			} else if (
				text.charCodeAt(j) !== CC_HYPHEN_MINUS ||
				!startsNumberAt(text, j)
			) {
				// A unit; a `-` a number follows is that number's sign instead.
				while (j < text.length && isIdentCodePoint(text.charCodeAt(j))) j++;
			}
			numberEnd = j;
			i = j;
			if (text.charCodeAt(i) === CC_NUMBER_SIGN) {
				out += `${text.slice(from, i)} `;
				from = i;
			}
			continue;
		}
		if (isIdentCodePoint(cc) || cc === CC_NUMBER_SIGN) {
			// A name, a hash or a function's name: digits inside it are its own.
			let j = i + 1;
			while (j < text.length && isIdentCodePoint(text.charCodeAt(j))) j++;
			// `url(` holds a raw address, which may carry anything but a `)`.
			if (
				text.charCodeAt(j) === CC_LEFT_PARENTHESIS &&
				j - i === 3 &&
				asciiCaseInsensitiveMatch(text.slice(i, j), "url") &&
				text.charCodeAt(j + 1) !== CC_QUOTATION_MARK &&
				text.charCodeAt(j + 1) !== CC_APOSTROPHE
			) {
				// Stop on the `)` that closes it, past any escaped one: the printer
				// closes an unclosed url.
				j = consumeTheRemnantsOfABadUrl(text, j + 1) - 1;
			} else if (text.charCodeAt(j) === CC_NUMBER_SIGN) {
				out += `${text.slice(from, j)} `;
				from = j;
			}
			i = j;
			continue;
		}
		i++;
	}
	return from === 0 ? text : out + text.slice(from);
};

/**
 * @param {string} fragment a printed fragment
 * @returns {boolean} true when it is a lone `+` or `-` delimiter
 */
const isSign = (fragment) =>
	fragment === "+" ||
	fragment === "-" ||
	// The last token carries the comments that follow it.
	/^[+-]\/\*/.test(fragment);

/**
 * A short text ending as `out` does, which {@link wouldFuseTokens} and
 * {@link separatorAfter} answer from as from `out`: each reads back over hex
 * digits, `\`, CR and at most two code units more, then stops.
 * @param {string} out everything emitted so far, ending with `previous`
 * @param {string} previous the last piece appended to `out`
 * @param {number} prior the code unit written just before `previous`
 * @param {number} priorSecond the code unit written just before `prior`
 * @returns {string} `out` or a short tail of it
 */
const readContext = (out, previous, prior, priorSecond) => {
	let at = previous.length - 1;
	while (at > 0 && readsOver(previous.charCodeAt(at - 1))) at--;
	if (at >= 2) return previous;
	// One code unit past the one that stops them is all a read takes.
	if (at === 1) {
		return out.length > previous.length
			? String.fromCharCode(prior) + previous
			: out;
	}
	if (out.length < previous.length + 2 || readsOver(prior)) return out;
	return String.fromCharCode(priorSecond, prior) + previous;
};

/**
 * Whether a backward read of {@link readContext} may go on past a code unit.
 * @param {number} cc the code unit
 * @returns {boolean} true for a hex digit, `\` or CR
 */
const readsOver = (cc) =>
	isHexDigit(cc) || cc === CC_REVERSE_SOLIDUS || cc === CC_CARRIAGE_RETURN;

/**
 * The end of what `parts` concatenate to, as much of it as a read back from the
 * junction after it takes: each stops two code units past a run of hex digits,
 * `\` and CR, so only the pieces that run reaches into are copied.
 * @param {string[]} parts the pieces written so far
 * @returns {string} text ending as their concatenation does
 */
const junctionText = (parts) => {
	let text = "";
	for (let k = parts.length - 1; k >= 0; k--) {
		text = parts[k] + text;
		let at = text.length - 1;
		while (at > 0 && readsOver(text.charCodeAt(at - 1))) at--;
		if (at >= 2) return text;
	}
	return text;
};

// WHY: one name code point or one whole escape, a hex one with its terminating
// whitespace; the hex escape takes every digit it can and the other excludes
// hex, so no run splits two ways - nested repeats took seconds on 40 letters.
const ATTRIBUTE_NAME_ESCAPE = String.raw`\\(?:[\da-fA-F]{6}|[\da-fA-F]{1,5}(?![\da-fA-F]))[ \t\n\r\f]?|\\[^\n\da-fA-F]`;
// A digit opens no name, nor does a `-` before one.
const ATTRIBUTE_NAME = String.raw`(?:--|-?(?:[A-Za-z_\u0080-\uFFFF]|${ATTRIBUTE_NAME_ESCAPE}))(?:[-\w\u0080-\uFFFF]|${ATTRIBUTE_NAME_ESCAPE})*`;

// An attribute selector's body, Selectors 4 §11: an optional namespace, its
// name, and an optional matcher, value and case modifier.
const ATTRIBUTE_SELECTOR_RE = new RegExp(
	String.raw`^(?:(?:${ATTRIBUTE_NAME}|\*)?\|)?${ATTRIBUTE_NAME}(?:[~|^$*]?=\s*(?:"(?:[^"\\]|\\[\s\S])*"|'(?:[^'\\]|\\[\s\S])*'|${ATTRIBUTE_NAME})(?:\s*[iIsS])?)?$`
);

/**
 * Whether a `[...]`'s contents are a wq-name, with or without a matcher, value
 * and case modifier - every other shape, such as a bare value or a stray
 * token, is one no selector grammar admits.
 * @param {string} inner the text between the brackets
 * @returns {boolean} true when it is one
 */
const isAttributeSelector = (inner) => {
	const trimmed = trimCssWhiteSpace(inner);
	return trimmed.length !== 0 && ATTRIBUTE_SELECTOR_RE.test(trimmed);
};

// The scheme the user asked for, which is what a `color-scheme` naming both
// defers to.
const PREFERS_DARK = "@media (prefers-color-scheme:dark)";

// Stands for the rule's own prelude in its dark-scheme copy, filled in once the
// prefix copies are written: the tokenizer replaces a source NUL, and a deferred
// write's marker (`url(\0...\0)`) never holds two in a row.
const OWN_PRELUDE = "\0\0";

/**
 * The text {@link wouldFuseTokens} reads back from a rope ending in `previous`:
 * a short copy of its tail where `last` is a digit, which reads no further back.
 * @param {string} out everything emitted so far, ending with `previous`
 * @param {string} previous the last fragment appended to `out`
 * @param {number} last the code unit `out` is read as ending in
 * @param {number} prior the code unit written just before `previous`
 * @param {number} priorSecond the code unit written just before `prior`
 * @returns {string} text ending as `out` does that answers as `out` would
 */
const fuseContext = (out, previous, last, prior, priorSecond) => {
	if (!isDigit(last)) return readContext(out, previous, prior, priorSecond);
	let at = previous.length;
	while (at > 0 && isDigit(previous.charCodeAt(at - 1))) at--;
	// A digit run and the two code units before it are all that is read.
	if (at >= 2) return previous;
	if (out.length < previous.length + 2) return out;
	// No digit is written before a fragment that starts with one, as the two
	// would fuse, so the run starts inside `previous`.
	return String.fromCharCode(priorSecond, prior) + previous;
};

/**
 * {@link wouldFuseTokens} for a fragment about to join `out`, whose end is only
 * rebuilt for the few pairs that read it: any other pair is told by its two
 * code units, so `out` itself is handed over unread.
 * @param {number} last the code unit `out` reads as ending in
 * @param {string} fragment the fragment about to be emitted
 * @param {string} out everything emitted so far
 * @param {string} previous the last fragment emitted
 * @param {number} prior the code unit written just before `previous`
 * @param {number} priorSecond the code unit written just before `prior`
 * @returns {boolean} true when a separator has to be inserted between them
 */
const fusesWithOutput = (last, fragment, out, previous, prior, priorSecond) => {
	const next = fragment.charCodeAt(0);
	const reads =
		isDigit(last) || last === CC_HYPHEN_MINUS
			? next === CC_HYPHEN_MINUS ||
				next === CC_FULL_STOP ||
				next === CC_PERCENTAGE ||
				next === CC_GREATER_THAN_SIGN
			: isAsciiWhitespace(last);
	return wouldFuseTokens(
		last,
		fragment,
		reads ? fuseContext(out, previous, last, prior, priorSecond) : out
	);
};

/**
 * Join sibling fragments (a prelude / value / args / block body), resolving each
 * `SEP` marker into a single space kept only where dropping it would merge two
 * tokens (minifying) or unconditionally (beautifying). `trim` additionally drops
 * whitespace next to the code points that carry their own meaning in this
 * context - a selector's combinators, a query condition's comparisons.
 * Fragments that had no separator at all still get one where concatenating them
 * would fuse two tokens into one (see {@link wouldFuseTokens}).
 * @param {string[]} parts printed fragments in source order
 * @param {boolean} beautify whether every separator is kept
 * @param {number} trim one of the `_TRIM_*` modes
 * @param {boolean=} tokens whether whitespace here is a token a reader keeps
 * @returns {string} the joined text
 */
const join = (parts, beautify, trim, tokens) => {
	let out = "";
	let last = -1;
	// The last code unit of `out` as written, which `last` may stand in for.
	let tail = -1;
	// The code unit before `tail`, and the two written just before `previous`.
	let tailSecond = -1;
	let prior = -1;
	let priorSecond = -1;
	let previous = "";
	let pending = false;
	for (let i = 0; i < parts.length; i++) {
		const f = parts[i];
		if (f.length === 0) continue;
		if (f === SEP) {
			pending = true;
			continue;
		}
		const first = f.charCodeAt(0);
		if (beautify && trim === TRIM_COMBINATORS) {
			const currentCombinator = f.length === 1 && isCombinator(first);
			// A comma ends the selector, so one left open stands against it.
			const priorCombinator =
				f !== "," &&
				previous.length === 1 &&
				isCombinator(previous.charCodeAt(0));
			if (
				(currentCombinator || priorCombinator || previous === ",") &&
				(pending || !currentCombinator || !priorCombinator)
			) {
				pending = true;
			}
		}
		if (pending) {
			const keep =
				beautify ||
				(trim === TRIM_SEPARATORS
					? fusesWithOutput(last, f, out, previous, prior, priorSecond)
					: keepSeparator(last, first) &&
						// A condition still keeps what parts `<` from `!--` or `--` from `>`,
						// as a selector does, and math what parts `/` from `*`.
						((!isTrimmable(trim, last) && !isTrimmable(trim, first)) ||
							((trim === TRIM_CONDITIONS ||
								trim === TRIM_MATH ||
								(trim === TRIM_COMBINATORS &&
									first === CC_GREATER_THAN_SIGN)) &&
								fusesWithOutput(last, f, out, previous, prior, priorSecond))));
			if (out.length !== 0 && keep) {
				// A hex escape would take the only space as its terminator.
				if (isHexDigit(last) && terminateIdentifier(previous) !== previous) {
					out += " ";
				}
				out += " ";
				tailSecond = tail;
				tail = CC_SPACE;
			}
			pending = false;
		} else if (
			out.length !== 0 &&
			fusesWithOutput(last, f, out, previous, prior, priorSecond)
		) {
			// Nothing separated these in source, yet joining them would read back as
			// one token. Whitespace is a selector's combinator, a sign's operator and
			// a token where `tokens` says so: only an empty comment parts them (§9).
			const separator =
				tokens || trim === TRIM_COMBINATORS || isSign(previous) || isSign(f)
					? "/**/"
					: separatorAfter(readContext(out, previous, prior, priorSecond));
			out += separator;
			tailSecond =
				separator.length === 1
					? tail
					: separator.charCodeAt(separator.length - 2);
			tail = separator.charCodeAt(separator.length - 1);
		}
		const before = f.length === 1 ? tail : f.charCodeAt(f.length - 2);
		out += f;
		previous = f;
		prior = tail;
		priorSecond = tailSecond;
		last = f.charCodeAt(f.length - 1);
		tail = last;
		tailSecond = before;
		// WHY: only a `\` before the last code point escapes it, and reading `out`
		// flattens what `+=` built, once a part, which made a long value quadratic.
		if (before === CC_REVERSE_SOLIDUS && endsWithEscapedCodePoint(out)) {
			last = CC_LOWER_A;
		}
	}
	return out;
};

/**
 * Normalize a numeric string (no unit): drop a leading zero (`0.5`->`.5`) and
 * trailing fractional zeros (`1.50`->`1.5`, `1.0`->`1`). Value-preserving;
 * scientific notation is left untouched.
 * @param {string} num numeric text (may carry a sign)
 * @returns {string} the normalized number
 */
const normalizeNumber = (num) => {
	if (num.includes("e") || num.includes("E")) return num;
	let sign = "";
	let s = num;
	const c0 = s.charCodeAt(0);
	if (c0 === CC_PLUS_SIGN || c0 === CC_HYPHEN_MINUS) {
		if (c0 === CC_HYPHEN_MINUS) sign = "-";
		s = s.slice(1);
	}
	const dot = s.indexOf(".");
	if (dot !== -1) {
		let end = s.length;
		while (end > dot + 1 && s.charCodeAt(end - 1) === CC_0) end--;
		if (end === dot + 1) end = dot; // fraction emptied -> drop the dot too
		s = s.slice(0, end);
	}
	while (
		s.length > 1 &&
		s.charCodeAt(0) === CC_0 &&
		s.charCodeAt(1) !== CC_FULL_STOP
	) {
		s = s.slice(1); // redundant integer leading zeros
	}
	if (
		s.length > 1 &&
		s.charCodeAt(0) === CC_0 &&
		s.charCodeAt(1) === CC_FULL_STOP
	) {
		s = s.slice(1); // "0.5" -> ".5"
	}
	if (s === "" || s === ".") s = "0";
	return sign + s;
};

// The fewest significant digits a number is shortened to: a converted color
// component is painted as one of a channel's 256 steps, well inside them.
const SIGNIFICANT_DIGITS = 6;

// WHY: read once, as a global lookup inside a `vm` context (jest) costs some 50
// times a local one, which these per-scale checks pay thousands of times a
// number.
const { abs, ceil, floor, fround, round, trunc } = Math;

// The whole-pixel scales a number meets: a font size, a line height, a zoom.
const LARGEST_SCALE = 256;
// The box widths in pixels a percentage is taken of.
const LARGEST_PERCENTAGE_BASE = 4096;

/**
 * Whether two lengths lay out alike: on the same 1/64px step Blink and WebKit
 * truncate, floor or round to, and the same 1/60px step Gecko rounds to.
 * @param {number} one a length in pixels
 * @param {number} other another
 * @returns {boolean} true when every engine places both on one step
 */
const onOneStep = (one, other) =>
	trunc(one * 64) === trunc(other * 64) &&
	floor(one * 64) === floor(other * 64) &&
	round(one * 64) === round(other * 64) &&
	round(one * 60) === round(other * 60);

/**
 * Whether two float lengths lay out alike as {@link onOneStep} has it, and
 * where an engine ceils one too, as WebKit does a size: `.85714286rem` of 14px
 * is 12px as a float, which `.8571429rem` passes by a bit.
 * @param {number} one a length in pixels, a float
 * @param {number} other another
 * @returns {boolean} true when every engine places both on one step
 */
const onOneFloatStep = (one, other) =>
	onOneStep(one, other) &&
	ceil(one * 64) === ceil(other * 64) &&
	floor(one * 60) === floor(other * 60) &&
	ceil(one * 60) === ceil(other * 60);

/**
 * Whether a shorter spelling of a number lays out where the written one does at
 * every scale an engine may apply, scaled as a double and as the float it parsed.
 * @param {number} value the number as written
 * @param {number} shorter the same number with fewer digits
 * @param {string} unit its lowercased unit, `""` for a bare number
 * @returns {boolean} true when no scale tells the two apart
 */
const landsAlike = (value, shorter, unit) => {
	// The length first: one character alone is internalized, as `%` is, where a
	// longer unit is cut out of the source and costs the compiled code once compared.
	const percentage = unit.length === 1 && unit === "%";
	const parsedValue = fround(value);
	const parsedShorter = fround(shorter);
	// WHY: a percentage is taken of boxes no whole pixel bounds (Firefox floors a
	// table cell's `7.142857%` a step from `7.14285714%`), so it keeps the float
	// it parses to, as a whole and as a fraction, and every engine reads it alike.
	if (
		percentage &&
		(parsedValue !== parsedShorter ||
			fround(value / 100) !== fround(shorter / 100))
	) {
		return false;
	}
	const last = percentage ? LARGEST_PERCENTAGE_BASE : LARGEST_SCALE;
	// A percentage of its box: measured in Chromium, the float it parses scales
	// the box as a float and is divided by 100 as one.
	const divisor = percentage ? 100 : 1;
	// WHY: an engine adds a length to others before it snaps the sum, so one that
	// lands alike on its own can still tip a sum over a step (Semantic UI's
	// tooltip); the error is held to a thousandth of a step at the largest scale.
	if ((abs(value - shorter) * last * 64) / divisor > 1e-3) return false;
	for (let scale = 1; scale <= last; scale++) {
		if (
			!onOneStep((value * scale) / divisor, (shorter * scale) / divisor) ||
			// ...a double product stored as a float: Chromium lays a 18px line of
			// `line-height:1.3333333` out at 24px, where `1.33333` is 23.98438px.
			!onOneFloatStep(
				fround((value * scale) / divisor),
				fround((shorter * scale) / divisor)
			) ||
			!onOneFloatStep(
				fround(fround(parsedValue * scale) / divisor),
				fround(fround(parsedShorter * scale) / divisor)
			) ||
			// ...and as Gecko does: the float fraction times the box in 1/60px
			// units, floored, so `14.285714%` of 1400px is 199.98333px.
			!onOneFloatStep(
				fround(scale * 60 * fround(value / divisor)) / 60,
				fround(scale * 60 * fround(shorter / divisor)) / 60
			) ||
			// A bare number may divide a length too, as `aspect-ratio` does, and so
			// may a percentage: an auto table is sized by its cell over its share.
			((unit === "" || percentage) &&
				(!onOneStep((scale * divisor) / value, (scale * divisor) / shorter) ||
					!onOneFloatStep(
						fround((scale * divisor) / parsedValue),
						fround((scale * divisor) / parsedShorter)
					)))
		) {
			return false;
		}
	}
	return true;
};

/**
 * The shortest spelling of a number, from six significant digits up, that lays
 * out where the written one does and is itself the shortest of its own, so a
 * second pass leaves it alone; the number itself where none is shorter.
 * @param {string} num the normalized numeric text, scientific notation excluded
 * @param {string} unit its lowercased unit, `""` for a bare number
 * @returns {string} the shortest such number, or `num`
 */
const shortestAlike = (num, unit) => {
	if (num.length <= SIGNIFICANT_DIGITS) return num;
	const value = Number(num);
	for (let digits = SIGNIFICANT_DIGITS; ; digits++) {
		const rounded = value.toPrecision(digits);
		if (rounded.includes("e") || rounded.includes("E")) return num;
		const nearest = Number(rounded);
		// WHY: a divisor's error flips sign in the quotient, so `16/9` written
		// `1.7777778` floors 344px over it to 193.48438px; the spelling on the
		// value's other side, as long, lands where the exact one does.
		const last = 10 ** (Math.floor(Math.log10(Math.abs(nearest))) - digits + 1);
		const across = (
			nearest < value ? nearest + last : nearest - last
		).toPrecision(digits);
		for (const candidate of [rounded, across]) {
			if (candidate.includes("e") || candidate.includes("E")) continue;
			const text = normalizeNumber(candidate);
			if (text.length >= num.length) return num;
			if (
				landsAlike(value, Number(text), unit) &&
				shortestAlike(text, unit) === text
			) {
				return text;
			}
		}
	}
};

// How many searches `roundSignificant` keeps, by unit and number as written.
const SHORTEST_ALIKE_CACHE_SIZE = 4096;
/** @type {Map<string, string>} */
const shortestAlikeCache = new Map();

/**
 * The shortest spelling of a number that lays out where the written one does
 * (see {@link shortestAlike}), scientific notation left alone. A color
 * component, which no layout scales, takes six digits outright.
 * @param {string} num the normalized numeric text
 * @param {string=} unit its lowercased unit, `""` for a bare number; omitted for a color component
 * @returns {string} the shortest such number, or `num`
 */
const roundSignificant = (num, unit) => {
	// A number written in at most six characters carries at most six significant
	// digits, a sign and dot only taking away. Almost every number is this short.
	if (num.length <= SIGNIFICANT_DIGITS) return num;
	if (num.includes("e") || num.includes("E")) return num;
	// A component under 1e-6 is cleared to zero before it gets here, so six
	// digits of what is left never take an exponent.
	if (unit === undefined) {
		return normalizeNumber(Number(num).toPrecision(SIGNIFICANT_DIGITS));
	}
	// A framework repeats a long number hundreds of times, and each search scales
	// it at every step, so a search is kept until the cache is full and cleared.
	const key = `${unit} ${num}`;
	let shortest = shortestAlikeCache.get(key);
	if (shortest === undefined) {
		if (shortestAlikeCache.size === SHORTEST_ALIKE_CACHE_SIZE) {
			shortestAlikeCache.clear();
		}
		shortest = shortestAlike(num, unit);
		shortestAlikeCache.set(key, shortest);
	}
	return shortest;
};

/**
 * The key a unit accumulates under. Units fixed against each other share their
 * group's key and are counted in its base unit, so `1in + 1px` is one term;
 * everything else keys on the unit itself, so `1em + 1px` stays two and is
 * declined below.
 * @param {string} unit the operand's unit, `""` for a plain number
 * @returns {[string, number]} the key and how many base units one of it is
 */
const calcUnitKey = (unit) => {
	if (unit === "") return ["", 1];
	const lower = unit.toLowerCase();
	const absolute = ABSOLUTE_UNIT_SCALE.get(lower);
	return absolute === undefined ? [lower, 1] : [absolute[0], absolute[1]];
};

/**
 * Evaluate a tokenized expression into `key -> coefficient`, the sum CSS Values
 * 4 §10.11 reduces a calculation to.
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens
 * @param {{ at: number }} cursor the read position, carried through the recursion
 * @returns {Map<string, number> | null} the sum, or `null` when it cannot be evaluated exactly
 */
const evaluateCalcSum = (tokens, cursor) => {
	const sum = evaluateCalcProduct(tokens, cursor);
	if (sum === null) return null;
	for (;;) {
		const token = tokens[cursor.at];
		if (token === undefined || (token.type !== "+" && token.type !== "-")) {
			return sum;
		}
		cursor.at++;
		const right = evaluateCalcProduct(tokens, cursor);
		if (right === null) return null;
		const minus = token.type === "-";
		for (const [key, coefficient] of right) {
			// A finite coefficient stays finite negated.
			const scaled = minus ? -coefficient : coefficient;
			const previous = sum.get(key);
			if (previous === undefined) {
				sum.set(key, scaled);
				continue;
			}
			const added = foldAdd(previous, scaled);
			if (added === null) return null;
			sum.set(key, added);
		}
	}
};

/**
 * `<calc-product>`: a chain of `*` and `/`. The grammar takes only a `<number>`
 * on the right of a `/`, and a product needs one side to be a plain number for
 * the result to stay a sum of the units already there.
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens
 * @param {{ at: number }} cursor the read position
 * @returns {Map<string, number> | null} the sum, or `null`
 */
const evaluateCalcProduct = (tokens, cursor) => {
	let sum = evaluateCalcValue(tokens, cursor);
	if (sum === null) return null;
	for (;;) {
		const token = tokens[cursor.at];
		if (token === undefined || (token.type !== "*" && token.type !== "/")) {
			return sum;
		}
		cursor.at++;
		const right = evaluateCalcValue(tokens, cursor);
		if (right === null) return null;
		if (token.type === "/") {
			const divisor = right.get("");
			if (divisor === undefined || right.size !== 1) return null;
			/** @type {Map<string, number>} */
			const out = new Map();
			for (const [key, coefficient] of sum) {
				const quotient = foldDivide(coefficient, divisor);
				if (quotient === null) return null;
				out.set(key, quotient);
			}
			sum = out;
			continue;
		}
		const leftNumber = sum.size === 1 ? sum.get("") : undefined;
		const rightNumber = right.size === 1 ? right.get("") : undefined;
		// One side has to be a plain number; two dimensions multiply into a type no
		// property here accepts.
		const factor = rightNumber !== undefined ? rightNumber : leftNumber;
		const other = rightNumber !== undefined ? sum : right;
		if (factor === undefined) return null;
		/** @type {Map<string, number>} */
		const out = new Map();
		for (const [key, coefficient] of other) {
			const product = foldMultiply(coefficient, factor);
			if (product === null) return null;
			out.set(key, product);
		}
		sum = out;
	}
};

/**
 * `<calc-value>`: an operand, or a parenthesized sum.
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens
 * @param {{ at: number }} cursor the read position
 * @returns {Map<string, number> | null} the sum, or `null`
 */
const evaluateCalcValue = (tokens, cursor) => {
	const token = tokens[cursor.at];
	if (token === undefined) return null;
	if (token.type === "(") {
		cursor.at++;
		const inner = evaluateCalcSum(tokens, cursor);
		if (inner === null) return null;
		const close = tokens[cursor.at];
		if (close === undefined || close.type !== ")") return null;
		cursor.at++;
		return inner;
	}
	if (token.type !== "value") return null;
	cursor.at++;
	const [key, scale] = calcUnitKey(token.unit);
	const value = foldMultiply(token.value, scale);
	return value === null ? null : new Map([[key, value]]);
};

/**
 * Where a string or an escape opening at `i` in printed text ends, so a scan for
 * top-level punctuation steps over what it holds.
 * @param {string} text printed text
 * @param {number} i the offset of a quote or of a `\`
 * @returns {number} the offset of its last character
 */
const quotedTextEnd = (text, i) => {
	const quote = text.charCodeAt(i);
	if (quote === CC_REVERSE_SOLIDUS) return skipEscape(text, i) - 1;
	let end = i + 1;
	while (end < text.length && text.charCodeAt(end) !== quote) {
		if (text.charCodeAt(end) === CC_REVERSE_SOLIDUS) end++;
		end++;
	}
	return end;
};

/**
 * Split on the commas at the top of a function body, so a nested call's own
 * arguments, and a string's or an escape's comma, stay in the piece that holds it.
 * @param {string} text the body between one call's parentheses
 * @returns {string[]} its arguments, still as written
 */
const splitTopLevelArguments = (text) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (
			code === CC_QUOTATION_MARK ||
			code === CC_APOSTROPHE ||
			code === CC_REVERSE_SOLIDUS
		) {
			i = quotedTextEnd(text, i);
		} else if (code === 0x28) {
			depth++;
		} else if (code === 0x29) {
			depth--;
		} else if (code === 0x2c && depth === 0) {
			parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(text.slice(start));
	return parts;
};

const HEX = "0123456789abcdef";

/**
 * @param {number} n byte value 0..255
 * @returns {string} its two lowercase hex digits
 */
const hex2 = (n) => HEX[(n >> 4) & 15] + HEX[n & 15];

/**
 * The shortest opaque color text for (r, g, b): a named color where one is
 * shorter than the hex (`RGB_TO_NAME` holds only those), else a collapsed 3-hex
 * or a 6-hex.
 * @param {number} r red 0..255
 * @param {number} g green 0..255
 * @param {number} b blue 0..255
 * @returns {string} the shortest form
 */
const shortestColor = (r, g, b) => {
	const name = RGB_TO_NAME.get((r << 16) | (g << 8) | b);
	if (name !== undefined) return name;
	const rr = hex2(r);
	const gg = hex2(g);
	const bb = hex2(b);
	return rr[0] === rr[1] && gg[0] === gg[1] && bb[0] === bb[1]
		? `#${rr[0]}${gg[0]}${bb[0]}`
		: `#${rr}${gg}${bb}`;
};

/**
 * The shortest text for (r, g, b, a) with an alpha below 1 - a 4- or 8-digit hex,
 * always shorter than the `rgba()` it came from. No named color has an alpha.
 * @param {number} r red 0..255
 * @param {number} g green 0..255
 * @param {number} b blue 0..255
 * @param {number} a alpha 0..255
 * @returns {string} the shortest form
 */
const shortestAlphaColor = (r, g, b, a) => {
	const rr = hex2(r);
	const gg = hex2(g);
	const bb = hex2(b);
	const aa = hex2(a);
	return rr[0] === rr[1] &&
		gg[0] === gg[1] &&
		bb[0] === bb[1] &&
		aa[0] === aa[1]
		? `#${rr[0]}${gg[0]}${bb[0]}${aa[0]}`
		: `#${rr}${gg}${bb}${aa}`;
};

/**
 * The shortest `<alpha-value>` naming one of the 256 bytes a hex alpha spells.
 * The engine quantizes the channel to 8 bits, so any decimal that rounds back to
 * the same byte is the same color - `.5` for `80`. Every byte round-trips at
 * three decimals or fewer, so the search always ends. `255` is not one of them:
 * an opaque color is written without an alpha at all, so both callers take that
 * path before reaching here.
 * @param {number} a alpha 0..254
 * @returns {string} the alpha text
 */
const alphaByteText = (a) => {
	if (a === 0) return "0";
	const exact = a / 255;
	let digits = 1;
	let rounded = exact.toFixed(digits);
	while (clamp255(Number(rounded) * 255) !== a) {
		rounded = exact.toFixed(++digits);
	}
	// A `0.5` is `.5`, and a trailing zero says nothing.
	return rounded.replace(/0+$/, "").slice(1);
};

/**
 * @param {number} x a number
 * @returns {number} `x` rounded and clamped to a 0..255 byte
 */
const clamp255 = (x) => (x < 0 ? 0 : x > 255 ? 255 : Math.round(x));

/**
 * Whether a channel lands a hair off a byte's half, where the precision an engine
 * computes it at picks the byte. An exact half is not one: it rounds up anywhere.
 * @param {number} channel the channel, on the 0..255 scale
 * @returns {boolean} true when engines may round it apart
 */
const nearByteHalf = (channel) => {
	const off = Math.abs((channel % 1) - 0.5);
	return off !== 0 && off < 0.001;
};

/**
 * One component of a color function's arguments, read off a node or a token.
 * @typedef {object} ColorPart
 * @property {number} type its `NodeType`
 * @property {string} text a number's lowercased unit, a name lowercased with its escapes read, a hash's digits, or the token
 * @property {number} value a number's value, else 0
 * @property {boolean} spaced whether whitespace stands before it
 * @property {ColorPart[]} parts what a function or a block holds
 */

/**
 * A color written as a function.
 * @typedef {object} ColorCall
 * @property {string} name the function's name
 * @property {string} space the color space it names first, or `""`
 * @property {string[]} channels its channels
 * @property {string} alpha its alpha, or `""` for an opaque color
 * @property {boolean} legacy whether commas part its arguments
 */

/** @type {ColorPart[]} */
const NO_COLOR_PARTS = [];

/**
 * @param {number} type the component's `NodeType`
 * @param {string} written its text, a function's or block's being its name or bracket
 * @param {boolean} spaced whether whitespace stands before it
 * @param {ColorPart[]=} parts what a function or a block holds
 * @returns {ColorPart} the component
 */
const makeColorPart = (type, written, spaced, parts = NO_COLOR_PARTS) => {
	let text = written;
	let value = 0;
	if (
		type === NodeType.Number ||
		type === NodeType.Percentage ||
		type === NodeType.Dimension
	) {
		const end = numberEnd(written);
		value = Number(written.slice(0, end));
		text =
			type === NodeType.Dimension
				? asciiLowercaseName(unescapeIdentifier(written.slice(end)))
				: "";
	} else if (type === NodeType.Ident || type === NodeType.Function) {
		text = asciiLowercaseName(unescapeIdentifier(written));
	} else if (type === NodeType.Hash) {
		text = written.slice(1);
	}
	return { type, text, value, spaced, parts };
};

/**
 * @param {string | ColorCall} color a color
 * @returns {string} its text
 */
const colorText = (color) => {
	if (typeof color === "string") return color;
	const { name, space, channels, alpha, legacy } = color;
	const list = channels.join(legacy ? "," : " ");
	const opacity = alpha === "" ? "" : `${legacy ? "," : "/"}${alpha}`;
	return `${name}(${space === "" ? "" : `${space} `}${list}${opacity})`;
};

/**
 * @param {ColorPart | undefined} part a component
 * @param {string} name a lowercased name
 * @returns {boolean} whether it is that identifier
 */
const isColorIdent = (part, name) =>
	part !== undefined && part.type === NodeType.Ident && part.text === name;

/**
 * @param {ColorPart | undefined} part a component
 * @returns {string} the identifier's name, or `""` for anything else, such as a unit or a function's name
 */
const colorIdentName = (part) =>
	part !== undefined && part.type === NodeType.Ident ? part.text : "";

/**
 * Read a color function's arguments by CSS Color 4's two grammars: the modern
 * `A B C` with an optional `/ D`, and the legacy `A, B, C` with an optional `, D`.
 * @param {ColorPart[]} parts the components
 * @returns {ColorPart[] | null} three arguments, or four with an alpha, or `null` for neither grammar
 */
const colorArguments = (parts) => {
	const n = parts.length;
	if (n === 3) return parts;
	if (n < 5) return null;
	if (parts[1].type !== NodeType.Comma) {
		return n === 5 && isColorSlash(parts[3])
			? [parts[0], parts[1], parts[2], parts[4]]
			: null;
	}
	if (
		parts[3].type !== NodeType.Comma ||
		(n !== 5 && (n !== 7 || parts[5].type !== NodeType.Comma))
	) {
		return null;
	}
	return n === 5
		? [parts[0], parts[2], parts[4]]
		: [parts[0], parts[2], parts[4], parts[6]];
};

/**
 * @param {ColorPart} part a component
 * @returns {boolean} whether it is the `/` before an alpha
 */
const isColorSlash = (part) =>
	part.type === NodeType.Delim && part.text === "/";

/**
 * @param {ColorPart} part a component
 * @returns {boolean} whether it is a number or a percentage
 */
const isColorNumber = (part) =>
	part.type === NodeType.Number || part.type === NodeType.Percentage;

/**
 * @param {ColorPart} part a component
 * @returns {boolean} whether it is a hue in degrees, the unit a bare number has
 */
const isColorHue = (part) =>
	part.type === NodeType.Number ||
	(part.type === NodeType.Dimension && part.text === "deg");

/**
 * @param {ColorPart} part a component
 * @returns {number} the alpha it states, or -1 where it states none a color can have
 */
const colorAlpha = (part) => {
	if (!isColorNumber(part)) return -1;
	const alpha = part.value / (part.type === NodeType.Percentage ? 100 : 1);
	return alpha >= 0 && alpha <= 1 ? alpha : -1;
};

/**
 * Minify an `rgb()` / `rgba()` color function to the shortest opaque form. Only
 * rgb/rgba (exact integer / percent math); returns null for anything else -
 * a different function, non-numeric args, or a partly-transparent alpha -
 * leaving it as its normalized function form. Transparent black collapses to the
 * `transparent` keyword (identical value, universally supported, shorter). hsl is
 * intentionally not converted: its hue math can round to a different byte, which
 * would change the color.
 * @param {string} fn the lowercased function name
 * @param {ColorPart[]} parts its arguments' components
 * @param {boolean} hexAlpha whether the target reads a 4-/8-digit hex (see `output.environment`)
 * @param {boolean} operand whether the color is read as numbers here, which only an exact conversion survives
 * @returns {string | null} the shortest color, or null to keep the function
 */
const minifyColorFunction = (fn, parts, hexAlpha, operand) => {
	if ((fn !== "rgb" && fn !== "rgba") || !S._transforms.shortenColors) {
		return null;
	}
	const args = colorArguments(parts);
	if (args === null) return null;
	/** @type {number[]} */
	const channels = [];
	// The channels as written, before the byte: what a mix or a relative
	// reference computes with is the number, not the pixel it would paint.
	/** @type {number[]} */
	const written = [];
	let alpha = 1;
	let percentChannelCount = 0;
	let roundedChannel = false;
	for (let i = 0; i < args.length; i++) {
		const part = args[i];
		if (!isColorNumber(part)) return null;
		const pct = part.type === NodeType.Percentage;
		const v = part.value;
		if (i === 3) {
			alpha = pct ? v / 100 : v;
		} else {
			if (pct) percentChannelCount++;
			const channel = pct ? (v * 255) / 100 : v;
			// WHY: a percentage a hair off a byte's half is no byte engines agree on -
			// measured in Chromium, `66.862745098%` is 170.4999999999 and paints 171 -
			// so the spelling is kept. An exact half rounds up in every engine.
			if (pct && nearByteHalf(channel)) return null;
			// A hex is the same color only where the channel is already a byte -
			// `rgb(50% 50% 50%)` is 127.5, not `gray`. One out of range is: it clamps.
			if (!Number.isInteger(channel)) roundedChannel = true;
			// Clamped but not rounded: a mix or a relative color reads its channels
			// from here, and the engine computes with the number, not the byte.
			written.push(channel < 0 ? 0 : channel > 255 ? 255 : channel);
			channels.push(clamp255(channel));
		}
	}
	// Mixed number/percentage channels are invalid CSS (ignored by browsers);
	// rewriting would activate a dead declaration.
	if (percentChannelCount !== 0 && percentChannelCount !== 3) return null;
	if (operand && roundedChannel) return null;
	S._fallbackChannels = written;
	S._fallbackAlpha = alpha;
	S._fallbackClipped = false;
	S._fallbackConversion = ENCODED_ALREADY;
	// Fully transparent *black* only - `transparent` is `rgba(0,0,0,0)`, so a
	// non-black transparent (e.g. `rgba(255,0,0,0)`) is a different value.
	if (
		alpha === 0 &&
		channels[0] === 0 &&
		channels[1] === 0 &&
		channels[2] === 0
	) {
		return "transparent";
	}
	// WHY: a hex alpha is the same color, the engine quantizing the channel to 8
	// bits, so the byte a decimal alpha lands on is the one it already stores -
	// `.5`, `.501`, `.502` and `.5019` all compute to `rgba(0,0,0,0.5)` in headless
	// Chromium, and every one of the 256 bytes round-trips.
	if (alpha < 1) {
		return hexAlpha
			? shortestAlphaColor(
					channels[0],
					channels[1],
					channels[2],
					clamp255(alpha * 255)
				)
			: null;
	}
	return shortestColor(channels[0], channels[1], channels[2]);
};

/**
 * Whether a target browser the tables do not state reads a vendor prefix, which
 * only its own engine's is.
 * @param {string} prefix the prefix, `-ms-` and the like
 * @returns {boolean} true when such a browser may read it
 */
const unstatedReads = (prefix) =>
	S._someBrowserUnanswered &&
	(S._unstatedPrefixes === null || S._unstatedPrefixes.has(prefix));

// `getValueSupportPacked()` unpacked, on the first lookup a build makes: only a
// build with a target and two declarations of one property asks.
/** @type {Map<string, number> | null} */
let valueSupport = null;

/**
 * When every target browser first read one value, by the spelling
 * `getValueSupportPacked()` names it: `"<property> <keyword>"` for a keyword a
 * property's own grammar states, the bare name for a color function.
 * @param {string} key the spelling
 * @returns {number | undefined} its `getSupportProfiles()` row, or undefined
 */
const valueSupportedFrom = (key) => {
	let table = valueSupport;
	if (table === null) {
		table = new Map();
		for (const group of getValueSupportPacked().split("|")) {
			const colon = group.indexOf(":");
			const property = group.slice(0, colon);
			const prefix = property.length === 0 ? "" : `${property} `;
			const entries = group.slice(colon + 1).split(" ");
			for (let at = 0; at < entries.length; at += 2) {
				table.set(prefix + entries[at], Number(entries[at + 1]));
			}
		}
		valueSupport = table;
	}
	return table.get(key);
};

/**
 * Whether every target browser reads a CSS ability, so a spelling that needs it
 * may be reached for. No selection names no browser to answer for, so the
 * ability is assumed - a build with no browserslist keeps every rewrite. A
 * browser the table does not name is one nothing states support for, which
 * answers no.
 * @param {string} feature a `SUPPORTED_FROM` key
 * @returns {boolean} true when the selection reads it
 */
const targetSupports = (feature) =>
	S._prefixBrowsers === null || readsAll(SUPPORTED_FROM.get(feature));

/**
 * Whether every target browser is at or past the versions in one support
 * profile, named by the row it reads.
 * @param {number | undefined} profile a `getSupportProfiles()` index
 * @returns {boolean} true when the selection reads it
 */
const readsAll = (profile) =>
	S._prefixBrowsers === null ||
	(!S._someBrowserUnanswered && readsAllStated(profile));

/**
 * Whether every target browser the tables state is at or past one support
 * profile, which is what a lowering that only adds readers asks.
 * @param {number | undefined} profile a `getSupportProfiles()` index
 * @returns {boolean} true when every stated browser reads it
 */
const readsAllStated = (profile) => {
	// Asked only with a selection: setup asks under `_prefixBrowsers !== null`, and
	// `readsAll` answers a missing one itself.
	const parsed = /** @type {(number[] | undefined)[]} */ (S._prefixBrowsers);
	if (profile === undefined) return false;
	// One row of `SUPPORT_BROWSERS.length` versions, laid end to end with the rest.
	const row = profile * SUPPORT_BROWSERS.length;
	const profiles = getSupportProfiles();
	// A selection of only browsers nothing states vouches for nothing.
	let stated = false;
	for (let at = 0; at < parsed.length; at++) {
		const versions = parsed[at];
		if (versions === undefined) continue;
		stated = true;
		const from = profiles[row + at];
		for (let i = 0; i < versions.length; i++) {
			if (versions[i] < from) return false;
		}
	}
	return stated;
};

// The browsers standing for the three engines that ship today.
const ENGINE_BROWSERS = ["chrome", "firefox", "safari"].map((name) =>
	SUPPORT_BROWSERS.indexOf(name)
);

/**
 * Whether each engine shipping today reads an ability in some release, which is
 * what a selector needs where no selection names the browsers to answer for.
 * @param {number} profile its `getSupportProfiles()` row
 * @returns {boolean} true when Chromium, Gecko and WebKit all read it
 */
const readByEveryEngine = (profile) => {
	const row = profile * SUPPORT_BROWSERS.length;
	const profiles = getSupportProfiles();
	for (const at of ENGINE_BROWSERS) {
		if (profiles[row + at] === NEVER) return false;
	}
	return true;
};

/**
 * Whether the targets read an ability: the selection's browsers, or with none
 * each engine shipping today, which is what `dropOverriddenDeclarations` assumes.
 * @param {number | undefined} profile its `getSupportProfiles()` row
 * @returns {boolean} true when the later value it names is read
 */
const readsOverridingValue = (profile) =>
	S._prefixBrowsers === null
		? profile !== undefined && readByEveryEngine(profile)
		: readsAll(profile);

/**
 * The vendor spellings at least one target browser still needs for a construct -
 * a target at version V needs spelling S when some `[browser, from, to]` of S has
 * `from <= V < to`. Null when
 * the construct is never prefixed, or no target needs any of its spellings.
 * @param {Map<string, [string, number][]>} table its axis' prefix table
 * @param {string} name the construct name (unprefixed, lowercased)
 * @returns {Set<string> | null} the needed spellings, or null
 */
const neededPrefixes = (table, name) => {
	// Asked only while prefixing, which a selection turns on.
	const parsed = /** @type {(number[] | undefined)[]} */ (S._prefixBrowsers);
	let cache = S._neededPrefixMemo.get(table);
	if (cache === undefined) {
		cache = new Map();
		S._neededPrefixMemo.set(table, cache);
	}
	const cached = cache.get(name);
	if (cached !== undefined) return cached;
	const prefixes = table.get(name);
	/** @type {Set<string> | null} */
	let result = null;
	if (prefixes !== undefined) {
		/** @type {Set<string>} */
		const needed = new Set();
		const prefixWindows = getPrefixWindows();
		for (const [prefix, windows] of prefixes) {
			// The list's own `browser, from, to` triples, in the flat table the
			// starts index into.
			const end = PREFIX_WINDOW_STARTS[windows + 1];
			for (let at = PREFIX_WINDOW_STARTS[windows]; at < end; at += 3) {
				const versions = parsed[prefixWindows[at]];
				if (versions === undefined) continue;
				const from = prefixWindows[at + 1];
				const to = prefixWindows[at + 2];
				let hit = false;
				for (let i = 0; i < versions.length; i++) {
					if (versions[i] >= from && versions[i] < to) {
						hit = true;
						break;
					}
				}
				if (hit) {
					needed.add(prefix);
					break;
				}
			}
		}
		if (needed.size !== 0) result = needed;
	}
	cache.set(name, result);
	return result;
};

// A vendor prefix at the start of a name (`-webkit-`, `-moz-`, `-ms-`, `-o-`,
// `-khtml-`), captured so it can be split from the construct it sits on.
const VENDOR_PREFIX = /^(-[a-z]+-)(?=[a-z])/;

// Whether each prefix is one the selection still reads - kept until the
// selection changes rather than answered per rule.
/** @type {Map<string, boolean>} */
const prefixLiveMemo = new Map();
/** @type {(number[] | undefined)[] | null} */
let prefixLiveFor = null;

/**
 * Whether a construct's `[browser, from, to]` windows hold one the selection
 * sits inside.
 * @param {number} windows the windows' index into `PREFIX_WINDOW_STARTS`
 * @param {(number[] | undefined)[]} parsed the selected versions, per browser slot
 * @returns {boolean} true when a selected version falls in one of them
 */
const windowsHitSelection = (windows, parsed) => {
	const prefixWindows = getPrefixWindows();
	const end = PREFIX_WINDOW_STARTS[windows + 1];
	for (let at = PREFIX_WINDOW_STARTS[windows]; at < end; at += 3) {
		const versions = parsed[prefixWindows[at]];
		if (versions === undefined) continue;
		const from = prefixWindows[at + 1];
		const to = prefixWindows[at + 2];
		for (let i = 0; i < versions.length; i++) {
			if (versions[i] >= from && versions[i] < to) return true;
		}
	}
	return false;
};

/**
 * Whether one prefix table names a spelling carrying `prefix` that the
 * selection still needs.
 * @param {Map<string, [string, number][]>} table a prefix table
 * @param {string} prefix the prefix, `-ms-` and the like
 * @param {(number[] | undefined)[]} parsed the selected versions, per browser slot
 * @returns {boolean} true when one of its spellings is still needed
 */
const tableNeedsPrefix = (table, prefix, parsed) => {
	for (const spellings of table.values()) {
		for (const [spelling, windows] of spellings) {
			if (spelling.startsWith(prefix) && windowsHitSelection(windows, parsed)) {
				return true;
			}
		}
	}
	return false;
};

/**
 * Whether any target reads a vendor prefix at all. Asked of the tables as a
 * whole rather than of one name, so it answers for a proprietary pseudo none of
 * them names: a prefix nothing in the selection needs is one whose engine the
 * selection has left behind.
 * @param {string} prefix the prefix, `-ms-` and the like
 * @returns {boolean} true when a target still reads it
 */
const prefixIsLive = (prefix) => {
	const parsed = S._prefixBrowsers;
	// Told no target, every prefix is assumed read; so is one an engine the
	// tables do not state reads.
	if (parsed === null || unstatedReads(prefix)) return true;
	if (prefixLiveFor !== parsed) {
		prefixLiveMemo.clear();
		prefixLiveFor = parsed;
	}
	const cached = prefixLiveMemo.get(prefix);
	if (cached !== undefined) return cached;
	// Every prefix the data names sits on some property, selector or at-rule, so
	// the value table - held one level deeper - would answer for none of its own.
	let live = false;
	for (const table of [
		getPrefixedProperties(),
		PREFIXED_SELECTORS,
		PREFIXED_AT_RULES
	]) {
		if (tableNeedsPrefix(table, prefix, parsed)) {
			live = true;
			break;
		}
	}
	prefixLiveMemo.set(prefix, live);
	return live;
};

/**
 * The index of the `)` closing the `(` at `at`, stepping over an escape, a
 * quoted run and a nested pair. The end of the text where it closes nowhere,
 * which a parsed selector never does - an unclosed function is closed for it.
 * @param {string} text the text to read
 * @param {number} at the index of the opening parenthesis
 * @returns {number} where the list it opens ends
 */
const closingParenthesis = (text, at) => {
	let depth = 0;
	let i = at;
	for (; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < text.length; i++) {
				const inner = text.charCodeAt(i);
				if (inner === CC_REVERSE_SOLIDUS) i++;
				else if (inner === code) break;
			}
		} else if (code === CC_LEFT_PARENTHESIS) {
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS && --depth === 0) {
			break;
		}
	}
	return i;
};

// The run of a selector `needsGoneEnginePseudo` and `pseudosReadable` step
// over: no escape, quote or `:`.
const PSEUDO_SCAN_PLAIN = /[^\\"':]*/y;

/**
 * Whether a selector can only be read through a vendor pseudo whose engine the
 * selection has left behind. An escape and a quoted attribute value are stepped
 * over: the `:` of `.sm\:flex` and of `[href="a:b"]` starts no pseudo.
 * @param {string} selector one printed selector
 * @returns {boolean} true when no target can read it
 */
const needsGoneEnginePseudo = (selector) => {
	let found = false;
	for (let i = 0; i < selector.length; i++) {
		PSEUDO_SCAN_PLAIN.lastIndex = i;
		PSEUDO_SCAN_PLAIN.test(selector);
		i = PSEUDO_SCAN_PLAIN.lastIndex;
		if (i === selector.length) break;
		const code = selector.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
			continue;
		}
		if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < selector.length; i++) {
				const inner = selector.charCodeAt(i);
				if (inner === CC_REVERSE_SOLIDUS) i++;
				else if (inner === code) break;
			}
			continue;
		}
		if (code !== CC_COLON) continue;
		let end = i + 1;
		if (selector.charCodeAt(end) === CC_COLON) end++;
		const from = end;
		IDENT_RUN.lastIndex = end;
		IDENT_RUN.test(selector);
		end = IDENT_RUN.lastIndex;
		const name = toLowerCaseIfNeeded(selector.slice(from, end));
		if (
			(name === "is" || name === "where") &&
			selector.charCodeAt(end) === CC_LEFT_PARENTHESIS
		) {
			// A forgiving list keeps every argument it can parse, so it matches
			// nothing only where all of them are dead - and the rest is still read.
			const close = closingParenthesis(selector, end);
			if (everyOneGone(selector.slice(end + 1, close))) found = true;
			i = close;
			continue;
		}
		const prefix = VENDOR_PREFIX.exec(name);
		if (prefix !== null && !prefixIsLive(prefix[1])) found = true;
		i = end - 1;
	}
	return found;
};

/**
 * Whether every selector of a list is one no target can read. Asked of a rule's
 * own prelude and of a forgiving list's arguments alike, which is why it takes
 * the list rather than the rule.
 * @param {string} list a printed selector list
 * @returns {boolean} true when none of them can be read
 */
const everyOneGone = (list) => {
	const selectors = splitSelectorList(list);
	for (let i = 0; i < selectors.length; i++) {
		if (!needsGoneEnginePseudo(selectors[i])) return false;
	}
	return true;
};

/**
 * Whether a present vendor-spelled property is dead weight beside its standard
 * twin. A 2009 flexbox property is not where its block lays out by that draft,
 * which reads it in place of the twin.
 * @param {string} base the standard property
 * @param {string} spelling the vendor-spelled one
 * @returns {boolean} true when it can be dropped
 */
const prefixedPropertyRemovable = (base, spelling) =>
	spelling === DECORATION_SPELLING
		? (S._targetAllows & ALLOWS_TEXT_DECORATION_COLOR_STYLE) !== 0 &&
			(S._targetAllows & ALLOWS_TEXT_DECORATION_THICKNESS) !== 0
		: !(S._legacyBoxBlock && LEGACY_BOX_SPELLINGS.has(spelling)) &&
			prefixRemovable(getPrefixedProperties(), base, spelling);

// WHY: Safari read `text-decoration`'s style, color and thickness through this
// spelling alone before 26.2. BCD files that prefix under the sub-feature, so the
// property table holds none, and the spelling goes with the feature's own row.
const DECORATION_SPELLING = "-webkit-text-decoration";

/**
 * Whether a present vendor-spelled construct is dead weight: its spelling is one
 * the table knows for the base construct and no target browser needs it, so an
 * unprefixed sibling already covers every target.
 * @param {Map<string, [string, number][]>} table its axis' prefix table
 * @param {string} base the unprefixed construct name
 * @param {string} spelling the vendor spelling found in its place
 * @returns {boolean} true when the vendor-spelled construct can be dropped
 */
const prefixRemovable = (table, base, spelling) => {
	// A browser nothing states may be the one still reading the vendor spelling.
	if (S._someBrowserUnanswered) {
		const vendor = VENDOR_PREFIX.exec(spelling);
		if (vendor === null || unstatedReads(vendor[1])) return false;
	}
	const spellings = table.get(base);
	if (spellings === undefined) return false;
	if (spellings.every(([known]) => known !== spelling)) return false;
	const needed = neededPrefixes(table, base);
	return needed === null || !needed.has(spelling);
};

/**
 * The rules already met in the block a rule sits in, made on first use.
 * @param {Node | null} parent the block's rule, null for the stylesheet itself
 * @returns {PrefixScope} the block's running sibling state
 */
const prefixScope = (parent) => {
	const scopes = /** @type {Map<Node | null, PrefixScope>} */ (
		S._seenPrefixRules
	);
	let scope = scopes.get(parent);
	if (scope === undefined) {
		scope = {
			seen: new Set(),
			retractable: null,
			pending: null,
			dead: null,
			covering: null
		};
		scopes.set(parent, scope);
	}
	return scope;
};

/**
 * Add one held twin to its signature's list, made on first use. A block may
 * write several prefixed spellings of the same rule, and one twin kills them all.
 * @template T
 * @param {Map<string, T[]>} held every held twin, by signature
 * @param {string} signature the rule's sibling signature
 * @param {T} value the piece index or node to hold
 * @returns {void}
 */
const holdBySignature = (held, signature, value) => {
	const list = held.get(signature);
	if (list === undefined) held.set(signature, [value]);
	else list.push(value);
};

// A property's vendor spelling back to the property it stands for, built once
// from the forward table. Read rather than derived, since an engine as often
// renamed a property as prefixed it, and only a prefix strips back off.
/** @type {Map<string, string> | null} */
let prefixedPropertyNames = null;
/**
 * @param {string} property a declaration's property name
 * @returns {string | undefined} the property it is a vendor spelling of
 */
const prefixedPropertyName = (property) => {
	if (property === DECORATION_SPELLING) return "text-decoration";
	if (prefixedPropertyNames === null) {
		prefixedPropertyNames = new Map();
		for (const [base, spellings] of getPrefixedProperties()) {
			for (const [spelling] of spellings) {
				prefixedPropertyNames.set(spelling, base);
			}
		}
	}
	return prefixedPropertyNames.get(property);
};

// A number with no sign, unit or exponent: what a legacy spelling reading one
// is written with, and what an offset can be added to exactly.
const UNSIGNED_NUMBER_REGEXP = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

/**
 * One prefixed copy of a declaration, for a spelling a target still needs. A
 * spelling whose older property read other keywords or a number carries them
 * with it, and writes nothing for a value that property cannot read.
 * @param {string} spelling the vendor spelling to write
 * @param {string} text the declaration's printed text
 * @param {number} colon where its `:` sits
 * @returns {string} the copy, empty where none can be written
 */
const prefixedDeclaration = (spelling, text, colon) => {
	const keywords = getPrefixedSpellingKeywords().get(spelling);
	if (keywords === undefined) return spelling + text.slice(colon);
	const end = printedValueEnd(text, colon);
	const value = toLowerCaseIfNeeded(text.slice(colon + 1, end));
	// A CSS-wide keyword is every property's, whatever its own grammar says.
	if (CSS_WIDE_KEYWORDS.has(value)) return spelling + text.slice(colon);
	let legacy = keywords.get(value);
	if (legacy === undefined) {
		const offset = PREFIXED_SPELLING_NUMBERS.get(spelling);
		if (offset === undefined) return "";
		const first = value.split(" ", 1)[0];
		if (!UNSIGNED_NUMBER_REGEXP.test(first)) return "";
		legacy = offset === 0 ? first : `${Number(first) + offset}`;
	}
	// `!important` and the `;` carry over; the value between them is rewritten.
	return `${spelling}:${legacy}${text.slice(end)}`;
};

/**
 * The shape table's slot for a name's first two characters, or `-1` where they
 * are not both ASCII letters. Names match ASCII case-insensitively, so `A`-`Z`
 * reads as its lowercase.
 * @param {number} first the first character's code
 * @param {number} second the second character's code
 * @returns {number} the slot, or -1
 */
const nameShapeSlot = (first, second) => {
	const letter = (first | 0x20) - CC_LOWER_A;
	if (letter < 0 || letter > 25) return -1;
	const next = (second | 0x20) - CC_LOWER_A;
	return next < 0 || next > 25 ? -1 : letter * 26 + next;
};

/**
 * The property a printed declaration sets, read from its text: a merged box
 * shorthand writes a different property than the node it is stored on.
 * @param {string} text the declaration's printed text
 * @param {number} colon where its `:` sits
 * @returns {string} the lowercased property name
 */
const printedProperty = (text, colon) =>
	toLowerCaseIfNeeded(colon === -1 ? text : text.slice(0, colon));

// What a printed declaration carries after its value: the `;` closing it, and
// the `!important` before that where it has one (minifying leaves no space).
const IMPORTANT = "!important";

/**
 * The value a printed declaration sets, read from its text - the whole value, so
 * only a declaration that is one keyword matches a keyword.
 * @param {string} text the declaration's printed text
 * @param {number} colon where its `:` sits
 * @returns {string} the lowercased value
 */
const printedValue = (text, colon) =>
	toLowerCaseIfNeeded(text.slice(colon + 1, printedValueEnd(text, colon)));

/**
 * A comma list's top-level items. What a later declaration has to write again for
 * an earlier one to be dead rather than the fallback an engine reads instead.
 * @param {string} value one printed declaration value
 * @returns {string[]} its items, in order
 */
const valueItems = (value) => {
	/** @type {string[]} */
	const out = [];
	let depth = 0;
	let quote = 0;
	let start = 0;
	for (let i = 0; i <= value.length; i++) {
		const cc = i === value.length ? CC_COMMA : value.charCodeAt(i);
		if (quote !== 0) {
			if (cc === CC_REVERSE_SOLIDUS) i++;
			else if (cc === quote) quote = 0;
			continue;
		}
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			quote = cc;
		} else if (cc === CC_LEFT_PARENTHESIS) {
			depth++;
		} else if (cc === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (cc === CC_COMMA && depth === 0) {
			out.push(value.slice(start, i).trim());
			start = i + 1;
		}
	}
	return out;
};

// A vendor prefix on an item's first token, which is the name slot a
// `<custom-ident>` list reads there.
const VENDOR_ITEM_PREFIX_RE = /^-[a-z]+-/i;

// One value written as a single number, with the unit it carries: what a
// stylesheet says where a property takes one measure and nothing else.
const LONE_NUMBER_RE = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(%|[a-z]+)?$/i;

// ...and one written as a hex color, by how many digits it takes: three and six
// are CSS 1's, four and eight state an alpha, which is CSS Color 4's.
const LONE_HEX_RE = /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i;

/**
 * Whether a property reading one bare number reads another: a `0` is a length
 * where nothing else bare is, a fraction no integer, and no grid line is `0`.
 * @param {string} later the later number
 * @param {string} earlier the earlier one
 * @param {string} property the property both declarations write
 * @returns {boolean} true when the later is read wherever the earlier is
 */
const bareNumberStands = (later, earlier, property) => {
	if (Number(later) === 0) {
		return Number(earlier) === 0 || !property.startsWith("grid-");
	}
	const whole = Number.isInteger(Number(later));
	if (Number(earlier) !== 0 && (whole || !Number.isInteger(Number(earlier)))) {
		return true;
	}
	const bare = property.replace(VENDOR_ITEM_PREFIX_RE, "");
	return (
		LONE_NUMBER_PROPERTIES.has(bare) ||
		(whole && INTEGER_PROPERTIES.has(bare)) ||
		// What no dataset names, nothing here says a number is no value of.
		!getDeclarationRanks().has(bare)
	);
};

/**
 * Whether a later declaration of the same property leaves an earlier one
 * unreadable rather than standing as its fallback - where the two are spelled
 * from one vocabulary, so no engine reads one and not the other.
 *
 * That is what parts an override from a fallback, and it is a question about the
 * spellings rather than about the target: `width:100px` before `width:50%` is a
 * pair an engine reading percentages resolves the same way it resolves any
 * other, while `color:#eee` before `color:lab(...)` is the older color standing
 * where the newer one is not read. `inherit` is the one keyword every engine has
 * taken since CSS 2, so nothing stands behind it.
 * @param {string} later the later declaration's printed value
 * @param {string} earlier the earlier one's
 * @param {string} property the property both declarations write
 * @returns {boolean} true when the earlier one can no longer be read
 */
const sameVocabulary = (later, earlier, property) => {
	if (asciiCaseInsensitiveMatch(later, "inherit")) return true;
	const laterNumber = LONE_NUMBER_RE.exec(later);
	if (laterNumber !== null) {
		// `1.` is a number and a stray `.`, which is read nowhere.
		const earlierNumber = LONE_NUMBER_RE.exec(
			earlier.replace(/\.(?=[a-z%]*$)/i, "")
		);
		return (
			earlierNumber !== null &&
			// A negative amount can be invalid where the earlier positive one is read.
			(later.charCodeAt(0) !== CC_HYPHEN_MINUS ||
				earlier.charCodeAt(0) === CC_HYPHEN_MINUS ||
				NEGATIVE_ACCEPTING_PROPERTIES.has(property)) &&
			// A unit an engine may not know is one the earlier states as well, so
			// an engine reading that one reads this.
			asciiCaseInsensitiveMatch(laterNumber[1] || "", earlierNumber[1] || "") &&
			(laterNumber[1] !== undefined ||
				bareNumberStands(later, earlier, property))
		);
	}
	// A pair of hexes, on one side of the alpha four digits and eight state and
	// the other two do not - and one with no alpha is read wherever a name is.
	if (LONE_HEX_RE.test(later)) {
		const alpha = later.length === 5 || later.length === 9;
		// An alpha every target reads is read wherever the earlier color is.
		const read =
			!alpha ||
			(S._prefixBrowsers !== null &&
				!S._someBrowserUnanswered &&
				(S._targetAllows & ALLOWS_HEX_ALPHA) !== 0);
		if (LONE_HEX_RE.test(earlier)) {
			return read || alpha === (earlier.length === 5 || earlier.length === 9);
		}
		const earlierName = toLowerCaseIfNeeded(earlier);
		return (
			read &&
			getColorNameToRgb().has(earlierName) &&
			!LATER_COLOR_NAMES.has(earlierName)
		);
	}
	// ...or a color named where the earlier names or spells one. Only a name as old
	// as naming a color - a later one is read by engines the earlier is not.
	const named = toLowerCaseIfNeeded(later);
	return (
		getColorNameToRgb().has(named) &&
		!LATER_COLOR_NAMES.has(named) &&
		(LONE_HEX_RE.test(earlier) ||
			getColorNameToRgb().has(toLowerCaseIfNeeded(earlier)))
	);
};

/**
 * Whether a later declaration of a `<custom-ident>` list leaves an earlier one
 * unreadable rather than standing as its fallback: every item the earlier writes
 * is written again, and every item the later adds is one of them under another
 * vendor spelling. A name is what that slot takes, so an engine knowing none of
 * the spellings still parses the value - there is nothing to fall back to.
 * `transition:box-shadow .25s` before `transition:box-shadow .25s,-webkit-box-shadow .25s`
 * is the shape, which is what a tool adding prefixes writes.
 * @param {string} later the later declaration's printed value
 * @param {string} earlier the earlier declaration's printed value
 * @returns {boolean} true when the earlier one can no longer be read
 */
const coveredByLater = (later, earlier) => {
	const laterItems = valueItems(later);
	const earlierItems = valueItems(earlier);
	if (earlierItems.length === 0 || laterItems.length < earlierItems.length) {
		return false;
	}
	for (const item of earlierItems) {
		if (!laterItems.includes(item)) return false;
	}
	for (const item of laterItems) {
		if (earlierItems.includes(item)) continue;
		const bare = item.replace(VENDOR_ITEM_PREFIX_RE, "");
		let variant = false;
		for (const other of earlierItems) {
			if (other.replace(VENDOR_ITEM_PREFIX_RE, "") === bare) {
				variant = true;
				break;
			}
		}
		if (!variant) return false;
	}
	return true;
};

/**
 * Where a printed declaration's value ends: before the `!important` it may carry
 * and the `;` closing it.
 * @param {string} text the declaration's printed text
 * @param {number} colon where its `:` sits
 * @returns {number} the offset one past the value
 */
const printedValueEnd = (text, colon) => {
	let end = text.length;
	if (text.charCodeAt(end - 1) === CC_SEMICOLON) end--;
	const bang = end - IMPORTANT.length;
	if (
		bang > colon &&
		text.startsWith(IMPORTANT, bang) &&
		!isEscapedAt(text, bang)
	) {
		end = bang;
	}
	return end;
};

// A property's vendor value spellings back to the keyword each stands for, built
// on first use from the forward table.
/** @type {Map<Map<string, [string, number][]>, Map<string, string>>} */
const prefixedValueKeywords = new Map();
/**
 * @param {Map<string, [string, number][]>} table one property's value table
 * @param {string} value a value that may be a vendor spelling
 * @returns {string | undefined} the keyword it spells, when it is one
 */
const prefixedValueKeyword = (table, value) => {
	let reverse = prefixedValueKeywords.get(table);
	if (reverse === undefined) {
		reverse = new Map();
		for (const [keyword, spellings] of table) {
			for (const [spelling] of spellings) reverse.set(spelling, keyword);
		}
		prefixedValueKeywords.set(table, reverse);
	}
	return reverse.get(value);
};

// A plain number, optionally a percentage - the only argument form these color
// conversions are proven for.
const COLOR_NUMBER_RE = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(%?)$/;
// The hue's default unit; the other angle units would need their own conversion
// before the same boundary test could be applied.
const COLOR_HUE_RE = /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:deg)?$/i;

// WHY: how far a channel must sit from a `.5` rounding boundary to be
// converted. Implementations only ever disagree at a tie: across 317520 `hsl()`
// and `hwb()` samples checked against headless Chromium every divergence was
// within 9.24e-14 of a boundary, and none of the 264084 converted outside it was
// wrong. The margin is orders above that and far below a visible difference.
const ROUNDING_MARGIN = 1e-6;

// A conversion that runs the sRGB transfer needs a wider one: an engine's
// transfer is a fitted approximation of the spec's curve rather than the curve -
// Chromium's sits up to 1.01e-4 above it, in encoded units.
const TRANSFER_ERROR = 1.65e-4;

// WHY: one that runs a matrix as well carries that approximation into every term
// of the product, so what it costs is relative to the color's own magnitude: up
// to 9.53e-4 of it, across every space and the Lab family.
//
// Both are `yarn measure:color-agreement`, which asks an engine for its own
// conversion rather than for a pixel, times the 1.6x that tool states, since
// only the engines it runs against have been measured. Each is the widest a run
// has reported rather than the last one's, so re-running it for a newer Chromium
// widens them and never narrows them.
const CONVERSION_ERROR = 1.52e-3;

// How far two hues may sit from a half turn apart and still be read as one: a
// color reaches its own space through sRGB, and the trip back moves the hue by
// far less than this.
const HUE_TIE = 1e-6;

// The sRGB transfer's own knee (CSS Color 4 §10.2), below which its slope is the
// constant one.
const TRANSFER_KNEE = 0.0031308;

/**
 * How far a converted channel must sit from a `.5` boundary for the byte to be
 * the one an engine's own conversion lands on too. A difference in linear light
 * is worth whatever the transfer's slope makes of it, which is a sixteenth of a
 * byte at white and more than a whole byte near black.
 * @param {number} raw the channel, 0..255
 * @param {number} conversion what the value passed through, as `getColorSpaceModel()` states it
 * @param {number} scale the largest linear-light channel of the color it belongs to
 * @returns {number} the margin, in bytes
 */
const conversionMargin = (raw, conversion, scale) => {
	// A space an engine reads through a different transfer altogether is not a
	// margin away from agreeing, so nothing is converted out of one.
	if (conversion === ENGINE_TRANSFER_DIFFERS) return Number.POSITIVE_INFINITY;
	if (conversion === ENCODED_ALREADY) return ROUNDING_MARGIN;
	const transfer = 255 * TRANSFER_ERROR;
	if (conversion === THROUGH_TRANSFER) return transfer;
	const linear = Math.abs(gammaDecode(raw / 255));
	const slope =
		linear <= TRANSFER_KNEE ? 12.92 : (1.055 / 2.4) * linear ** (1 / 2.4 - 1);
	return transfer + 255 * slope * CONVERSION_ERROR * scale;
};

/**
 * Round a raw 0..255 channel, or return null when it sits close enough to a `.5`
 * boundary that another implementation's last bit could round it the other way.
 * @param {number} raw the channel, 0..255
 * @param {number} margin how far from a boundary the channel must sit, in bytes
 * @returns {number | null} the byte, or null to keep the function
 */
const channelByte = (raw, margin) => {
	// WHY: past this the color is one sRGB cannot show, so clamping it into a hex
	// would pick a different color rather than respell the same one. Inside it,
	// clamping lands on the byte rounding would have picked anyway - which is what
	// lets a Lab white point a few 1e-6 past 255 still convert.
	if (raw < -0.5 || raw > 255.5) return null;
	// Rounding is monotone, so the whole interval is one byte exactly when its two
	// ends are - which past either end of the range they are however wide it is,
	// since both clamp to the same byte there.
	const low = clamp255(raw - margin);
	return low === clamp255(raw + margin) ? low : null;
};

/**
 * CSS Color 4 §7.1's `hsl()` -> sRGB, on 0..1 inputs, in 0..255 output.
 * @param {number} h hue in degrees, already wrapped to 0..360
 * @param {number} s saturation 0..1
 * @param {number} l lightness 0..1
 * @returns {number[]} the raw `[r, g, b]` channels, 0..255
 */
const hslToRgb = (h, s, l) => {
	const a = s * Math.min(l, 1 - l);
	return [0, 8, 4].map((n) => {
		const k = (n + h / 30) % 12;
		return (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
	});
};

/**
 * CSS Color 4 §7.2's `hwb()` -> sRGB. Whiteness and blackness summing to 1 or
 * more is the achromatic case the spec spells out separately.
 * @param {number} h hue in degrees, already wrapped to 0..360
 * @param {number} w whiteness 0..1
 * @param {number} b blackness 0..1
 * @returns {number[]} the raw `[r, g, b]` channels, 0..255
 */
const hwbToRgb = (h, w, b) => {
	if (w + b >= 1) {
		const gray = (w / (w + b)) * 255;
		return [gray, gray, gray];
	}
	return hslToRgb(h, 1, 0.5).map(
		(channel) => (channel / 255) * (1 - w - b) * 255 + w * 255
	);
};

/**
 * Linear-light sRGB -> the gamma-encoded channel CSS serializes (CSS Color 4
 * §10.2). Out-of-gamut input is returned as-is so the caller's range check sees
 * it rather than a clipped value.
 * @param {number} c one linear component
 * @returns {number} the encoded component, nominally 0..1
 */
const gammaEncode = (c) => {
	const sign = c < 0 ? -1 : 1;
	const abs = Math.abs(c);
	return abs > 0.0031308
		? sign * (1.055 * abs ** (1 / 2.4) - 0.055)
		: 12.92 * c;
};

// The D50 white point Lab is defined against (CSS Color 4 §12), as XYZ.
const D50 = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];

// Bradford-adapted D50 to D65, then XYZ to linear-light sRGB - the two steps CSS
// Color 4's sample code uses rather than one composed matrix, whose composition
// loses enough precision to push `lab(100% 0 0)` outside the gamut check.
const D50_TO_D65 = [
	[0.9554734527042182, -0.023098536874261423, 0.0632593086610217],
	[-0.028369706963208136, 1.0099954580058226, 0.021041398966943008],
	[0.012314001688319899, -0.020507696433477912, 1.3303659366080753]
];
const XYZ_TO_LINEAR_SRGB = [
	[3.2409699419045226, -1.537383177570094, -0.4986107602930034],
	[-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
	[0.05563007969699366, -0.20397695888897652, 1.0569715142428786]
];

/**
 * @param {number[][]} matrix a 3x3 matrix
 * @param {number[]} vector the column it multiplies
 * @returns {number[]} the product
 */
const multiply3 = (matrix, vector) =>
	matrix.map(
		(row) => row[0] * vector[0] + row[1] * vector[1] + row[2] * vector[2]
	);

/**
 * CIE Lab -> linear-light sRGB: Lab -> XYZ (D50) -> XYZ (D65) -> linear sRGB,
 * with the matrices and constants CSS Color 4 §12 gives.
 * @param {number} l lightness 0..100
 * @param {number} a the a axis
 * @param {number} b the b axis
 * @returns {number[]} the linear `[r, g, b]` components, nominally 0..1
 */
const labToLinearSrgb = (l, a, b) => {
	const e = 216 / 24389;
	const k = 24389 / 27;
	const fy = (l + 16) / 116;
	const fx = a / 500 + fy;
	const fz = fy - b / 200;
	const xyz = [
		(fx ** 3 > e ? fx ** 3 : (116 * fx - 16) / k) * D50[0],
		(l > k * e ? fy ** 3 : l / k) * D50[1],
		(fz ** 3 > e ? fz ** 3 : (116 * fz - 16) / k) * D50[2]
	];
	return multiply3(XYZ_TO_LINEAR_SRGB, multiply3(D50_TO_D65, xyz));
};

/**
 * Oklab -> linear-light sRGB (CSS Color 4 §9.2's matrices).
 * @param {number} l lightness 0..1
 * @param {number} a the a axis
 * @param {number} b the b axis
 * @returns {number[]} the linear `[r, g, b]` components, nominally 0..1
 */
const oklabToLinearSrgb = (l, a, b) => {
	const lp = l + 0.3963377773761749 * a + 0.2158037573099136 * b;
	const mp = l - 0.1055613458156586 * a - 0.0638541728258133 * b;
	const sp = l - 0.0894841775298119 * a - 1.2914855480194092 * b;
	const lc = lp ** 3;
	const mc = mp ** 3;
	const sc = sp ** 3;
	return [
		4.076741661347994 * lc - 3.307711590408193 * mc + 0.230969928729428 * sc,
		-1.2684380040921763 * lc +
			2.6097574006633715 * mc -
			0.3413193963102197 * sc,
		-0.004196086541837188 * lc -
			0.7034186144594493 * mc +
			1.7076147009309444 * sc
	];
};

/**
 * The gamma-encoded channel back to linear light - `gammaEncode` read the other
 * way, so a color already converted into sRGB can be carried on into a wider
 * gamut without being parsed a second time.
 * @param {number} c one encoded component, nominally 0..1
 * @returns {number} the linear component
 */
const gammaDecode = (c) => {
	const sign = c < 0 ? -1 : 1;
	const abs = Math.abs(c);
	return abs <= 0.04045 ? c / 12.92 : sign * ((abs + 0.055) / 1.055) ** 2.4;
};

/**
 * The sRGB a `color()` in a predefined space names, as raw `[r, g, b]` channels
 * 0..255 before rounding, and its alpha. Null when it is no such color - a
 * custom `--space`, a component holding a substitution, the wrong count.
 * @param {ColorPart[]} parts its arguments' components
 * @returns {{ raw: number[], alpha: number, conversion: number } | null} the channels, what reaching them passed through, or null
 */
const predefinedColorChannels = (parts) => {
	// `color(<space> c1 c2 c3[ / <alpha>])`: the alpha stands after the grammar's
	// one slash and nowhere else, and a comma separates nothing here.
	if (parts.length !== 4 && parts.length !== 6) return null;
	const space =
		parts[0].type === NodeType.Ident
			? PREDEFINED_COLOR_SPACES.get(parts[0].text)
			: undefined;
	if (space === undefined) return null;
	let alpha = 1;
	if (parts.length === 6) {
		if (!isColorSlash(parts[4])) return null;
		alpha = colorAlpha(parts[5]);
		if (alpha === -1) return null;
	}
	/** @type {number[]} */
	const stored = [];
	for (let i = 1; i <= 3; i++) {
		const part = parts[i];
		if (isColorIdent(part, "none")) {
			stored.push(0);
			continue;
		}
		if (!isColorNumber(part)) return null;
		stored.push(part.value / (part.type === NodeType.Percentage ? 100 : 1));
	}
	const linear = stored.map((component) => space.transfer(component));
	const matrix = space.toSrgb;
	const raw = [0, 3, 6].map(
		(row) =>
			gammaEncode(
				matrix[row] * linear[0] +
					matrix[row + 1] * linear[1] +
					matrix[row + 2] * linear[2]
			) * 255
	);
	return { raw, alpha, conversion: space.conversion };
};

/**
 * The `color(display-p3 ...)` a set of sRGB channels names, for a color sRGB
 * cannot show and a target that reads the wider gamut. Null where P3 cannot
 * show it either, which is a color no fallback preserves.
 * @param {number[]} raw the sRGB channels, 0..255 before rounding
 * @param {number} alpha the alpha, 0..1
 * @returns {string | null} the call, or null
 */
const wideGamutColor = (raw, alpha) => {
	const linear = raw.map((channel) => gammaDecode(channel / 255));
	/** @type {string[]} */
	const parts = [];
	for (const row of [0, 3, 6]) {
		const component = gammaEncode(
			LINEAR_SRGB_TO_P3[row] * linear[0] +
				LINEAR_SRGB_TO_P3[row + 1] * linear[1] +
				LINEAR_SRGB_TO_P3[row + 2] * linear[2]
		);
		// Past the gamut P3 shows either, so the hex before it is the whole answer.
		if (!(component >= -1e-6 && component <= 1 + 1e-6)) return null;
		parts.push(roundColorComponent(component));
	}
	// Quantized before it is written: an alpha the engine stores as `255` is the
	// opaque color, which carries no alpha at all.
	const byte = clamp255(alpha * 255);
	const opacity = byte === 255 ? "" : `/${alphaByteText(byte)}`;
	return `color(display-p3 ${parts.join(" ")}${opacity})`;
};

// A wide-gamut component prints at the six significant digits a stylesheet can
// observe, with the leading zero and any trailing zeros dropped.
/**
 * @param {number} component one component, 0..1
 * @returns {string} its shortest spelling
 */
const roundColorComponent = (component) => {
	// The caller admits a component a whole 1e-6 outside the gamut, which is the
	// only reason this clamps at all.
	const clamped = Math.min(1, Math.max(0, component));
	const text = clamped.toPrecision(6).replace(/0+$/, "").replace(/\.$/, "");
	return text.startsWith("0.") ? text.slice(1) : text;
};

/**
 * The `<percentage>` that stands for 100% of each Lab-family axis (CSS Color 4
 * §9, §12), as `[lightness, axis]`.
 * @type {Map<string, number[]>}
 */
const LAB_SCALES = new Map([
	["lab", [100, 125]],
	["lch", [100, 150]],
	["oklab", [1, 0.4]],
	["oklch", [1, 0.4]]
]);

// One argument of a color function: a run between the whitespace, `,` and `/`
// its grammar separates on.
const COLOR_ARGUMENT_RE = /[^\s,/]+/g;

/**
 * Minify `hsl()` / `hwb()` / `lab()` / `lch()` / `oklab()` / `oklch()` to the
 * shortest hex.
 *
 * Two guards keep the rewrite from changing the color. A channel landing within
 * `ROUNDING_MARGIN` of a `.5` boundary keeps the function, because that is the
 * only place implementations disagree - it is why esbuild and lightningcss emit
 * different bytes for `hwb(194 0% 0%)`. And a Lab-family color outside the sRGB
 * gamut keeps its function too: hex cannot express it, so converting would clip
 * it to a different color. Both are limitations, not correctness gaps, and
 * `convertApproximateColors` lifts them: the first to the byte other minifiers
 * write anyway, the second past where any of them goes.
 *
 * Both guards are about *replacing* the function. A fallback stands before the
 * function rather than in its place, so it is only ever read by an engine with
 * no better answer: `forFallback` clamps into the gamut and takes whichever byte
 * rounding picks, and writes an `rgba()` where the target has no hex alpha.
 * @param {string} fn the lowercased function name
 * @param {ColorPart[]} parts its arguments' components
 * @param {boolean} hexAlpha whether the target reads a 4-/8-digit hex (see `output.environment`)
 * @param {boolean=} forFallback whether this is the fallback for a function the target cannot read, rather than a replacement for one it can
 * @returns {string | ColorCall | null} the shortest color, or null to keep the function
 */
const minifyPolarColorFunction = (fn, parts, hexAlpha, forFallback = false) => {
	if (!forFallback && !S._transforms.shortenColors) return null;
	if (!namesColorCall(fn)) return null;
	const isHsl = fn === "hsl" || fn === "hsla";
	const labScale = LAB_SCALES.get(fn);
	// A predefined space states its components directly, so it is read whole
	// rather than argument by argument - the rest of this then treats it as any
	// other conversion's output.
	if (fn === "color-mix") {
		return foldColorMix(parts, hexAlpha, forFallback);
	}
	// A relative color states its origin first, whichever function names it.
	if (isColorIdent(parts[0], "from")) {
		return foldRelativeColor(fn, parts, hexAlpha, forFallback);
	}
	if (fn === "color") {
		const read = predefinedColorChannels(parts);
		if (read === null) return null;
		return colorFromChannels(
			read.raw,
			read.alpha,
			read.conversion,
			hexAlpha,
			forFallback
		);
	}
	if (!isHsl && fn !== "hwb" && labScale === undefined) return null;
	const args = colorArguments(parts);
	if (args === null) return null;
	// CSS Color 4 gives `hsl()` alone a legacy comma grammar - `hwb()` and the Lab
	// family were specified later and take the modern form only.
	const legacy = parts[1].type === NodeType.Comma;
	if (legacy && !isHsl) return null;
	let alpha = 1;
	if (args.length === 4) {
		alpha = colorAlpha(args[3]);
		if (alpha === -1) return null;
		// A partly transparent color needs the hex-alpha spelling, which is the
		// target's question, not this one's - a fallback answers it with `rgba()`.
		if (alpha < 1 && !hexAlpha && !forFallback) return null;
	}
	/** @type {number[]} */
	let raw;
	if (isHsl || fn === "hwb") {
		const [hue, first, second] = args;
		if (!isColorHue(hue) || !isColorNumber(first) || !isColorNumber(second)) {
			return null;
		}
		// WHY: CSS Color 4 admits a bare `<number>` for these two channels in the
		// modern space-separated grammar alone - the legacy comma form takes
		// percentages only. Folding `hsl(120, 50, 50)` would hand invalid CSS a
		// color, so the grammar decides whether a missing `%` is readable.
		if (
			legacy &&
			(first.type !== NodeType.Percentage ||
				second.type !== NodeType.Percentage)
		) {
			return null;
		}
		const x = first.value / 100;
		const y = second.value / 100;
		if (x < 0 || x > 1 || y < 0 || y > 1) return null;
		let h = hue.value % 360;
		if (h < 0) h += 360;
		raw = isHsl ? hslToRgb(h, x, y) : hwbToRgb(h, x, y);
	} else {
		const scale = /** @type {number[]} */ (labScale);
		const isPolar = fn === "lch" || fn === "oklch";
		const [lightness, second, third] = args;
		if (
			!isColorNumber(lightness) ||
			!isColorNumber(second) ||
			!(isPolar ? isColorHue(third) : isColorNumber(third))
		) {
			return null;
		}
		const l =
			lightness.value *
			(lightness.type === NodeType.Percentage ? scale[0] / 100 : 1);
		const reach =
			second.value * (second.type === NodeType.Percentage ? scale[1] / 100 : 1);
		let a;
		let b;
		if (isPolar) {
			const hue = (third.value * Math.PI) / 180;
			a = reach * Math.cos(hue);
			b = reach * Math.sin(hue);
		} else {
			a = reach;
			b =
				third.value * (third.type === NodeType.Percentage ? scale[1] / 100 : 1);
		}
		const linear =
			fn === "lab" || fn === "lch"
				? labToLinearSrgb(l, a, b)
				: oklabToLinearSrgb(l, a, b);
		// WHY: a hex mixed in `oklch` reaches it through a conversion, and Chromium
		// reads a hue there as missing below a chroma of 0.02 - so `color-mix(in
		// oklch, currentColor 35%, #0000)` paints hue 0 where `oklch()` named one.
		if (fn === "oklch" && (a !== 0 || b !== 0)) {
			const space = getColorSpaceModel().get(fn);
			const clamped = linear.map((c) => Math.min(1, Math.max(0, c)));
			if (
				space !== undefined &&
				space.uncertainHue !== null &&
				space.uncertainHue(space.to(clamped))
			) {
				return null;
			}
		}
		// `channelByte` decides the gamut from the encoded value, where the
		// question is whether clamping would move the byte.
		raw = linear.map((c) => gammaEncode(c) * 255);
	}
	// `hsl()` and `hwb()` are the sRGB byte written another way round; the Lab
	// family is a matrix chain away from it.
	const conversion = labScale === undefined ? ENCODED_ALREADY : THROUGH_MATRIX;
	return colorFromChannels(raw, alpha, conversion, hexAlpha, forFallback);
};

/**
 * The shortest text for raw sRGB channels and an alpha, or null to keep the
 * function they came from. Shared by every conversion above: what differs
 * between them is how the channels were reached, not how they are written.
 * @param {number[]} raw the channels, 0..255 before rounding
 * @param {number} alpha the alpha, 0..1
 * @param {number} conversion what reaching the channels passed through, as `getColorSpaceModel()` states it
 * @param {boolean} hexAlpha whether the target reads a 4-/8-digit hex
 * @param {boolean} forFallback whether this stands before the function rather than in its place
 * @returns {string | ColorCall | null} the color, or null
 */
const colorFromChannels = (raw, alpha, conversion, hexAlpha, forFallback) => {
	/** @type {number[]} */
	const channels = [];
	let clipped = false;
	// A space read through a transfer of the engine's own is not a margin away
	// from agreeing, so the option that takes the nearest byte anyway does not
	// reach it: the hex would name a color the engine never paints.
	const approximate =
		S._convertApproximateColors && conversion !== ENGINE_TRANSFER_DIFFERS;
	// The color's own magnitude, which the conversion's error is relative to.
	const scale = Math.max(
		...raw.map((value) => Math.abs(gammaDecode(value / 255)))
	);
	for (const value of raw) {
		const byte =
			forFallback || approximate
				? clamp255(value)
				: channelByte(value, conversionMargin(value, conversion, scale));
		if (byte === null) return null;
		if (Math.abs(byte - value) > 0.5) clipped = true;
		channels.push(byte);
	}
	if (forFallback) {
		S._fallbackChannels = raw;
		S._fallbackAlpha = alpha;
		S._fallbackClipped = clipped;
		S._fallbackConversion = conversion;
	}
	// The alpha is the author's own number rather than a conversion's output, so it
	// takes no boundary guard: the engine quantizes it to 8 bits as `rgba()`'s is,
	// and one quantizing to `255` is opaque, written with no alpha at all.
	const opacity = alpha < 1 ? clamp255(alpha * 255) : 255;
	if (opacity !== 255) {
		return hexAlpha
			? shortestAlphaColor(channels[0], channels[1], channels[2], opacity)
			: {
					name: "rgba",
					space: "",
					channels: channels.map(String),
					alpha: alphaByteText(opacity),
					legacy: true
				};
	}
	return shortestColor(channels[0], channels[1], channels[2]);
};

/**
 * Whether a color is a gray, which is the one color a polar space states no hue
 * for - an engine reads that component as missing rather than as a number. The
 * test is proportional: a gray reached through a matrix carries the product's
 * own last bits rather than three identical doubles.
 * @param {number[]} linear the color in linear-light sRGB
 * @returns {boolean} true when all three channels are the same
 */
const isGray = (linear) => {
	const low = Math.min(linear[0], linear[1], linear[2]);
	const high = Math.max(linear[0], linear[1], linear[2]);
	return high - low <= Math.abs(high) * 1e-9 + 1e-12;
};

/**
 * Whether a color is gray only as far as its own conversion can tell: its
 * channels sit within the spread that trip could have invented. The hue such a
 * color carries is the residue's rather than the color's, so no two engines
 * name the same one.
 * @param {{ linear: number[], conversion: number }} color a resolved color
 * @returns {boolean} true where the hue rests on the conversion's last bits
 */
const isResidualGray = (color) => {
	// WHY: a chroma of zero in Lab or Oklch is neutral in that space and reaches
	// sRGB a residue away from neutral - measured against Chromium 141, up to
	// 9.5e-5 of a channel, where webpack's own lands 1.97e-8 away. Neither is a
	// color anyone can see, but a hue interpolates at full weight however small
	// the chroma stating it, so the two part by 25 bytes on the mix.
	const raw = color.linear.map((channel) => gammaEncode(channel) * 255);
	const scale = Math.max(
		Math.abs(color.linear[0]),
		Math.abs(color.linear[1]),
		Math.abs(color.linear[2])
	);
	const high = Math.max(raw[0], raw[1], raw[2]);
	const low = Math.min(raw[0], raw[1], raw[2]);
	return (
		high - low <=
		conversionMargin(high, color.conversion, scale) +
			conversionMargin(low, color.conversion, scale)
	);
};

/**
 * A color written in the space it was computed in - the answer for one no sRGB
 * byte holds, or one whose byte two engines could split over. Only ever the
 * spelling every color that went into it was already written in, so the numbers
 * here are the ones an engine reaches too: nothing was converted to get them.
 * @param {{ open: string, scale: number[], percent: boolean[], feature: string }} written how the space is written
 * @param {number} hue which component is an angle, `-1` for none
 * @param {number[]} components the color's components in that space
 * @param {number} alpha its alpha
 * @returns {ColorCall | null} the color, or null where the target does not read the spelling
 */
const spaceColor = (written, hue, components, alpha) => {
	if (written.feature !== "" && !targetSupports(written.feature)) return null;
	const channels = components.map((value, at) => {
		// A component this small is zero at any precision a color is written to;
		// what is left of one is the polar round trip's own last bits.
		const held = Math.abs(value) < 1e-6 ? 0 : value;
		// A hue is an angle, so it says the same thing wrapped into one turn.
		const wrapped = at === hue ? ((held % 360) + 360) % 360 : held;
		const text = roundSignificant(
			normalizeNumber(String(wrapped * written.scale[at]))
		);
		return written.percent[at] ? `${text}%` : text;
	});
	const [name, space] = written.open.split("(", 2);
	return {
		name,
		space: space.trim(),
		channels,
		alpha: alpha < 1 ? roundSignificant(normalizeNumber(String(alpha))) : "",
		legacy: false
	};
};

// The channels each color function names, in order, and the scale a relative
// color reads them at - `hsl()` states its saturation as a percentage, so the
// number bound to `s` counts to 100 where the model counts to 1.
/** @type {Map<string, { channels: string[], scale: number[] }>} */
const RELATIVE_CHANNELS = new Map([
	["rgb", { channels: ["r", "g", "b"], scale: [255, 255, 255] }],
	["rgba", { channels: ["r", "g", "b"], scale: [255, 255, 255] }],
	["hsl", { channels: ["h", "s", "l"], scale: [1, 100, 100] }],
	["hsla", { channels: ["h", "s", "l"], scale: [1, 100, 100] }],
	["hwb", { channels: ["h", "w", "b"], scale: [1, 100, 100] }],
	["lab", { channels: ["l", "a", "b"], scale: [1, 1, 1] }],
	["lch", { channels: ["l", "c", "h"], scale: [1, 1, 1] }],
	["oklab", { channels: ["l", "a", "b"], scale: [1, 1, 1] }],
	["oklch", { channels: ["l", "c", "h"], scale: [1, 1, 1] }],
	["color", { channels: ["r", "g", "b"], scale: [1, 1, 1] }]
]);

/**
 * @param {string} fn a lowercased function name
 * @returns {boolean} whether it names a color the functions above may shorten
 */
const namesColorCall = (fn) => fn === "color-mix" || RELATIVE_CHANNELS.has(fn);

/**
 * Whether a color a mix or a relative reference resolves against holds a `none`
 * (whose value is the other color's), a reference of its own or a substitution.
 * @param {ColorPart} part the color
 * @returns {boolean} true where it can't be resolved alone
 */
const isUnresolvedColor = (part) =>
	part.type === NodeType.Ident
		? part.text === "none" ||
			part.text === "currentcolor" ||
			part.text === "from"
		: part.type === NodeType.Function &&
			(SUBSTITUTION_FUNCTIONS.has(part.text) ||
				part.parts.some(isUnresolvedColor));

/**
 * One color, whatever it is written as, in linear-light sRGB with its alpha.
 * Null for anything this cannot pin down - a substitution, `currentcolor`, a
 * `none` component, a relative reference of its own.
 * @param {ColorPart} part the color
 * @returns {{ linear: number[], alpha: number, conversion: number, space: string } | null} the color, what reading it passed through, the space it was written in, or null
 */
const resolveColor = (part) => {
	if (isUnresolvedColor(part)) return null;
	/** @type {number[] | null} */
	let bytes = null;
	let alpha = 1;
	if (part.type === NodeType.Hash) {
		bytes = hexBytes(part.text);
		if (bytes === null) return null;
		alpha = bytes.length === 4 ? bytes[3] / 255 : 1;
	} else if (part.type === NodeType.Ident) {
		if (part.text === "transparent") {
			return {
				linear: [0, 0, 0],
				alpha: 0,
				conversion: ENCODED_ALREADY,
				space: SRGB_SPACE
			};
		}
		const packed = getColorNameToRgb().get(part.text);
		if (packed === undefined) return null;
		bytes = [(packed >> 16) & 255, (packed >> 8) & 255, packed & 255];
	} else {
		if (part.type !== NodeType.Function) return null;
		const fn = part.text;
		// Every function form reaches sRGB through the same conversions the
		// printer already makes, which leave the raw channels behind. Cleared
		// first, so a call that answers without recording any is not read as one.
		S._fallbackChannels = null;
		// The space it was written in, which is `color()`'s first argument or the
		// function's own name - `rgb()` states the byte itself, as a hex does.
		const written =
			fn === "color"
				? part.parts.length === 0
					? ""
					: part.parts[0].text
				: fn === "rgb" || fn === "rgba"
					? SRGB_SPACE
					: fn.replace(/a$/, "");
		if (
			minifyColorFunction(fn, part.parts, true, false) === null &&
			minifyPolarColorFunction(fn, part.parts, true, true) === null
		) {
			return null;
		}
		// Every call that answers records them, so a non-null answer is one.
		const raw = /** @type {number[]} */ (
			/** @type {number[] | null} */ (S._fallbackChannels)
		);
		return {
			linear: raw.map((channel) => gammaDecode(channel / 255)),
			alpha: S._fallbackAlpha,
			conversion: S._fallbackConversion,
			space: written
		};
	}
	return {
		linear: bytes.slice(0, 3).map((byte) => gammaDecode(byte / 255)),
		alpha,
		conversion: ENCODED_ALREADY,
		space: SRGB_SPACE
	};
};

/**
 * A hex color's bytes, three or four of them.
 * @param {string} body the digits after the `#`
 * @returns {number[] | null} the bytes, or null when it is no hex color
 */
const hexBytes = (body) => {
	const n = body.length;
	if (n !== 3 && n !== 4 && n !== 6 && n !== 8) return null;
	for (let i = 0; i < n; i++) {
		if (!isHexDigit(body.charCodeAt(i))) return null;
	}
	const wide = n >= 6;
	const count = wide ? n / 2 : n;
	/** @type {number[]} */
	const out = [];
	for (let i = 0; i < count; i++) {
		const digits = wide ? body.slice(i * 2, i * 2 + 2) : body[i] + body[i];
		out.push(Number.parseInt(digits, 16));
	}
	return out;
};

/**
 * The two hue angles a `<hue-interpolation-method>` interpolates between: the
 * method decides which way round the circle the second one is reached from the
 * first (CSS Color 4 §12.4).
 * @param {number} from the first hue, in degrees
 * @param {number} to the second
 * @returns {number[] | null} the pair to interpolate, or null for an unknown method
 */
const hueEndpoints = (from, to) => {
	let difference = to - from;
	// WHY: both are wrapped to 0..360, so the shorter arc is the one under a half
	// turn, which is what every method is stated as a correction to. Two opposite
	// hues have no shorter arc and CSS Color 4 §12.4 breaks that tie by which is
	// greater, so the arc is kept as it stands: a half turn the conversion left a
	// hair over is not read as the arc the other way round.
	if (S._hueMethod === "" || S._hueMethod === "shorter") {
		if (difference > 180 + HUE_TIE) difference -= 360;
		else if (difference < -180 - HUE_TIE) difference += 360;
	} else if (S._hueMethod === "longer") {
		if (difference > -180 && difference < 180) {
			difference += difference > 0 ? -360 : 360;
		}
	} else if (S._hueMethod === "increasing") {
		if (difference < 0) difference += 360;
	} else if (S._hueMethod === "decreasing") {
		if (difference > 0) difference -= 360;
	} else {
		return null;
	}
	return [from, from + difference];
};

/**
 * Fold a `color-mix()` to the one color it names (CSS Color 5 §3): each color
 * read into the interpolation space, weighted by its own percentage with the
 * alphas premultiplied, and read back out. Null wherever a component cannot be
 * pinned down, which leaves the call written out.
 * @param {ColorPart[]} parts its arguments' components
 * @param {boolean} hexAlpha whether the target reads a 4-/8-digit hex
 * @param {boolean} forFallback whether this stands before the call rather than in its place
 * @returns {string | ColorCall | null} the color, or null
 */
const foldColorMix = (parts, hexAlpha, forFallback) => {
	/** @type {ColorPart[][]} */
	const args = [[]];
	for (const part of parts) {
		if (part.type === NodeType.Comma) args.push([]);
		else args[args.length - 1].push(part);
	}
	if (args.length !== 3) return null;
	const [head] = args;
	if (head.length < 2 || !isColorIdent(head[0], "in")) return null;
	const name = colorIdentName(head[1]);
	const space = getColorSpaceModel().get(name);
	if (space === undefined) return null;
	// `in <space> <method> hue` - the two words after the space, or nothing. Held
	// locally until both colors are resolved: a nested mix folds through here too,
	// and would otherwise leave its own method behind for this one to read.
	let hueMethod = "";
	if (head.length === 4) {
		if (!isColorIdent(head[3], "hue")) return null;
		hueMethod = colorIdentName(head[2]);
		if (hueMethod === "") return null;
	} else if (head.length !== 2) {
		return null;
	}
	/** @type {number[]} */
	const weights = [];
	/** @type {{ linear: number[], alpha: number, conversion: number, space: string }[]} */
	const colors = [];
	for (let i = 1; i <= 2; i++) {
		const argument = args[i];
		// An empty argument (`color-mix(in srgb,red,)`) names no color.
		if (argument.length === 0 || argument.length > 2) return null;
		let percent = -1;
		let [stated] = argument;
		if (argument.length === 2) {
			// The percentage may be written either side of the color.
			const at = argument[1].type === NodeType.Percentage ? 1 : 0;
			if (argument[at].type !== NodeType.Percentage) return null;
			percent = argument[at].value;
			// `<percentage [0,100]>` (CSS Color 5 §2.1): one outside the range is no
			// mix for an engine to compute, whatever the other says.
			if (!(percent >= 0 && percent <= 100)) return null;
			stated = argument[1 - at];
		}
		const color = resolveColor(stated);
		if (color === null) return null;
		weights.push(percent);
		colors.push(color);
	}
	// An omitted percentage is what the other leaves; both omitted is an even mix.
	if (weights[0] < 0 && weights[1] < 0) weights[0] = weights[1] = 50;
	else if (weights[0] < 0) weights[0] = 100 - weights[1];
	else if (weights[1] < 0) weights[1] = 100 - weights[0];
	const sum = weights[0] + weights[1];
	if (sum === 0) return null;
	// A pair summing under 100 leaves the result that much transparent; over 100
	// it is only the ratio that counts.
	const carried = sum < 100 ? sum / 100 : 1;
	const first = weights[0] / sum;
	const alpha =
		(colors[0].alpha * first + colors[1].alpha * (1 - first)) * carried;
	const components = [colors[0], colors[1]].map((color) =>
		space.to(color.linear)
	);
	S._hueMethod = hueMethod;
	// A gray has no hue to interpolate, so an engine reads that component as
	// missing and takes the other color's instead of mixing the two (CSS Color 4
	// §12.2) - which is a different color, not a rounding away from one.
	if (space.hue !== -1) {
		const gray = colors.map((color) => isGray(color.linear));
		for (let at = 0; at < 2; at++) {
			// ...unless it was written in this very space, where the hue it states
			// stands however gray the color is, and reaching it through sRGB is what
			// lost it.
			if (gray[at] && colors[at].space === name) {
				return null;
			}
			// ...and a hue an engine may read as missing before the color is gray at
			// all is one no answer can be given for.
			if (
				!gray[at] &&
				space.uncertainHue !== null &&
				space.uncertainHue(components[at])
			) {
				return null;
			}
			// ...as is one a color states only through its conversion's residue,
			// which every engine leaves in a different place.
			if (!gray[at] && isResidualGray(colors[at])) return null;
		}
		if (gray[0] !== gray[1]) {
			const stated = gray[0] ? 1 : 0;
			// WHY: a gray written in a polar space states a hue the engines split
			// over. Measured on `color-mix(in hsl, hwb(322.26 56.57% 49.83%) 7.3%,
			// oklch(.280497 .052616 353.043))`: Chrome 147 reads the hue as missing
			// and takes the other color's, painting 68,35,50, where Firefox 156
			// keeps the 322.26 it states and paints 68,35,56.
			const written = getColorSpaceModel().get(colors[1 - stated].space);
			if (written !== undefined && written.hue !== -1) return null;
			components[1 - stated][space.hue] = components[stated][space.hue];
		}
	}
	/** @type {number[]} */
	const mixed = [];
	for (let at = 0; at < 3; at++) {
		if (at === space.hue) {
			const ends = hueEndpoints(components[0][at], components[1][at]);
			if (ends === null) return null;
			mixed.push(ends[0] * first + ends[1] * (1 - first));
			continue;
		}
		// Premultiplied, so a transparent color contributes none of its own hue.
		const one = components[0][at] * colors[0].alpha;
		const other = components[1][at] * colors[1].alpha;
		const carriedAlpha =
			colors[0].alpha * first + colors[1].alpha * (1 - first);
		const value = one * first + other * (1 - first);
		mixed.push(carriedAlpha === 0 ? 0 : value / carriedAlpha);
	}
	const raw = space.from(mixed).map((channel) => gammaEncode(channel) * 255);
	// The mix is only as exact as the space it was made in and the colors that
	// went into it: an origin written in Lab carries that chain into an `in srgb`
	// mix as surely as the mix's own space would.
	const conversion = Math.max(
		space.conversion,
		colors[0].conversion,
		colors[1].conversion
	);
	const byte = colorFromChannels(raw, alpha, conversion, hexAlpha, forFallback);
	if (byte !== null || forFallback) return byte;
	// No byte, the color being outside sRGB or its rounding one an engine could go
	// either way on. Where both colors were written in the space they were mixed
	// in, the mix converted nothing and can be written there.
	if (colors[0].space !== name || colors[1].space !== name) return null;
	return spaceColor(space.written, space.hue, mixed, alpha);
};

/**
 * Read a `calc()` in a relative color into tokens, a channel keyword in it
 * standing for the number it names.
 * @param {ColorPart[]} parts the components
 * @param {Map<string, number>} bound the origin's channels, by keyword
 * @param {{ type: string, value: number, unit: string }[]} tokens the tokens, in place
 * @returns {boolean} whether every component is arithmetic
 */
const readChannelCalc = (parts, bound, tokens) => {
	for (let i = 0; i < parts.length; i++) {
		const part = parts[i];
		const { type, text } = part;
		if (type === NodeType.Delim) {
			// CSS Values 4 §10.1: `+` and `-` take whitespace on both sides.
			if (
				text !== "*" &&
				text !== "/" &&
				((text !== "+" && text !== "-") ||
					!part.spaced ||
					i + 1 === parts.length ||
					!parts[i + 1].spaced)
			) {
				return false;
			}
			tokens.push({ type: text, value: 0, unit: "" });
		} else if (type === NodeType.Ident) {
			const value = bound.get(text);
			if (value === undefined) return false;
			tokens.push({ type: "value", value, unit: "" });
		} else if (isColorNumber(part) || type === NodeType.Dimension) {
			tokens.push({
				type: "value",
				value: part.value,
				unit: type === NodeType.Percentage ? "%" : text
			});
		} else {
			if (
				type === NodeType.Function
					? text !== "calc"
					: type !== NodeType.SimpleBlock || text !== "("
			) {
				return false;
			}
			tokens.push({ type: "(", value: 0, unit: "" });
			if (!readChannelCalc(part.parts, bound, tokens)) return false;
			tokens.push({ type: ")", value: 0, unit: "" });
		}
	}
	return true;
};

/**
 * The number a relative color's channel argument names, with the origin's own
 * channels bound to their keywords. A keyword stands for its channel, a plain
 * number for itself, and a `calc()` for whatever it reduces to once the
 * keywords in it are the numbers they name.
 * @param {ColorPart} part the argument
 * @param {Map<string, number>} bound the origin's channels, by keyword
 * @param {boolean} angle whether the channel is an angle, where `deg` is its unit
 * @returns {number | null} the value, or null when it cannot be pinned down
 */
const relativeChannel = (part, bound, angle) => {
	if (part.type === NodeType.Ident) {
		const channel = bound.get(part.text);
		return channel === undefined ? null : channel;
	}
	if (part.type === NodeType.Number || (angle && isColorHue(part))) {
		return part.value;
	}
	if (part.type !== NodeType.Function || part.text !== "calc") return null;
	/** @type {{ type: string, value: number, unit: string }[]} */
	const tokens = [];
	if (!readChannelCalc(part.parts, bound, tokens)) return null;
	const cursor = { at: 0 };
	const sum = evaluateCalcSum(tokens, cursor);
	if (sum === null || cursor.at !== tokens.length || sum.size !== 1) {
		return null;
	}
	const only = [...sum];
	// A channel keyword substitutes as the number it names (CSS Color 5 §4.1), so
	// an expression over one reduces to no unit, which a hue slot reads as degrees.
	// An angle stands there too, and a sum of the two is refused above.
	const unit = only[0][0];
	if (angle ? unit !== "" && unit !== "deg" : unit !== "") return null;
	return only[0][1];
};

// The OKLCh chroma below which one engine drops an origin's hue and another
// keeps it, so a relative color reading `h` over such an origin is not folded.
const OKLCH_ENGINE_POWERLESS_CHROMA = 0.03;

/**
 * Fold a relative color - `rgb(from <color> r calc(g * 2) b)` - to the color it
 * names (CSS Color 5 §4): the origin read into the function's own channels, each
 * argument resolved against them, and the result read back out. Null wherever a
 * component cannot be pinned down.
 * @param {string} fn the lowercased function name
 * @param {ColorPart[]} parts its arguments' components
 * @param {boolean} hexAlpha whether the target reads a 4-/8-digit hex
 * @param {boolean} forFallback whether this stands before the call rather than in its place
 * @returns {string | ColorCall | null} the color, or null
 */
const foldRelativeColor = (fn, parts, hexAlpha, forFallback) => {
	// The caller asks only for a function the table names.
	const shape =
		/** @type {NonNullable<ReturnType<typeof RELATIVE_CHANNELS.get>>} */ (
			RELATIVE_CHANNELS.get(fn)
		);
	if (parts.length < 2) return null;
	const origin = resolveColor(parts[1]);
	if (origin === null) return null;
	// `color(from <color> <space> ...)` names its space where the others name none.
	let at = 2;
	let channels;
	let write;
	let conversion = origin.conversion;
	// The space the function states its channels in, where it has one this can
	// write a color back into.
	let spaceName = "";
	/** @type {ColorSpaceModel | undefined} */
	let space;
	if (fn === "color") {
		spaceName = colorIdentName(parts[at]);
		at++;
		space = getColorSpaceModel().get(spaceName);
		if (space === undefined || space.hue !== -1) return null;
		channels = space.to(origin.linear);
		write = space.from;
		conversion = Math.max(conversion, space.conversion);
	} else if (fn === "rgb" || fn === "rgba") {
		spaceName = SRGB_SPACE;
		channels = origin.linear.map((c) => gammaEncode(c) * 255);
		write = (/** @type {number[]} */ c) =>
			c.map((byte) => gammaDecode(byte / 255));
	} else {
		// `hsla()` states the same channels in the same space `hsl()` does, and
		// the model holds it under that name - which is the name resolving the
		// origin already reads it as, so the two agree on what a color is in.
		spaceName = fn === "hsla" ? "hsl" : fn;
		space = /** @type {ColorSpaceModel} */ (
			getColorSpaceModel().get(spaceName)
		);
		conversion = Math.max(conversion, space.conversion);
		channels = space.to(origin.linear).map((c, i) => c * shape.scale[i]);
		const read = space;
		write = (/** @type {number[]} */ c) =>
			read.from(c.map((value, i) => value / shape.scale[i]));
	}
	/** @type {Map<string, number>} */
	const bound = new Map();
	for (let i = 0; i < 3; i++) bound.set(shape.channels[i], channels[i]);
	bound.set("alpha", origin.alpha);
	// WHY: Chromium 158 reads the hue of an origin this close to neutral as
	// powerless, so `h` names 0 there and the origin's own hue in Firefox 159 and
	// WebKit 27.2 - measured at chroma 0.0176, while 0.0299 still kept its hue.
	// Unbound, `h` keeps the call as written; a true gray names 0 in every engine.
	if (
		fn === "oklch" &&
		channels[1] < OKLCH_ENGINE_POWERLESS_CHROMA &&
		!isGray(origin.linear)
	) {
		bound.delete("h");
	}
	/** @type {number[]} */
	const written = [];
	for (let i = 0; i < 3; i++) {
		const argument = parts[at + i];
		if (argument === undefined) return null;
		const hue = fn !== "color" && shape.channels[i] === "h";
		const value = relativeChannel(argument, bound, hue);
		if (value === null) return null;
		written.push(value);
	}
	let alpha = origin.alpha;
	if (parts[at + 3] !== undefined) {
		if (!isColorSlash(parts[at + 3]) || parts.length !== at + 5) return null;
		const stated = parts[at + 4];
		const channel =
			stated.type === NodeType.Percentage
				? stated.value / 100
				: relativeChannel(stated, bound, false);
		if (channel === null) return null;
		alpha = channel;
		if (!(alpha >= 0 && alpha <= 1)) return null;
	}
	const raw = write(written).map((channel) => gammaEncode(channel) * 255);
	const byte = colorFromChannels(raw, alpha, conversion, hexAlpha, forFallback);
	if (byte !== null || forFallback || space === undefined) return byte;
	// As a mix does: an origin written in the function's own space is read into
	// the channels it already states, so the result is written back there.
	if (origin.space !== spaceName) return null;
	return spaceColor(
		space.written,
		space.hue,
		written.map((value, i) => value / shape.scale[i]),
		alpha
	);
};

// The pair a lowered `light-dark()` reads, and the rule defaulting them.
// `initial` is the guaranteed-invalid value, so a `var()` naming a property set
// to it takes its fallback, while one set to nothing substitutes nothing.
const LIGHT_PROPERTY = "--webpack-light";
const DARK_PROPERTY = "--webpack-dark";

/**
 * A color written where a call stood, with a space after it where what follows
 * would read on as part of it - `#7f007f` before `url(` is one hash token.
 * @param {string} written the color, as spliced in
 * @param {string} rest what follows the call it replaced
 * @returns {string} the color, parted from what follows where it has to be
 */
const parted = (written, rest) =>
	rest.length !== 0 &&
	wouldFuseTokens(written.charCodeAt(written.length - 1), rest, written)
		? `${written} `
		: written;

/**
 * Lowercase the pseudo-class and pseudo-element names in a selector's printed
 * parts, in place: the name after a `:` matches ASCII case-insensitively, while
 * a type selector's does not (`linearGradient` is an SVG element) and neither
 * does an id, a class or an attribute's value. A functional pseudo prints as one
 * token and lowercases its own name, its argument being the author's.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
/**
 * Lowercase the names in a media condition's printed parts, in place: a feature
 * name, a media type, the keywords between them and a dimension's unit all match
 * ASCII case-insensitively. A custom media query's `--name` does not, and a
 * string or a nested function (a style query) carries text no such rule covers.
 * @param {string[]} parts the condition's printed parts
 * @param {boolean=} namesOnly whether numeric tokens already have canonical units
 * @param {number=} from the first part of the condition
 * @returns {void}
 */
const lowercaseConditionParts = (parts, namesOnly = false, from = 0) => {
	for (let i = from; i < parts.length; i++) {
		const part = parts[i];
		if (
			S._moduleValueNames !== null &&
			S._moduleValueNames.has(unescapeIdentifier(part))
		) {
			continue;
		}
		if (namesOnly) {
			let c = part.charCodeAt(0);
			if (c === CC_PLUS_SIGN || c === CC_HYPHEN_MINUS) c = part.charCodeAt(1);
			if (isDigit(c) || c === CC_FULL_STOP) continue;
		}
		const lowered = asciiLowercaseName(part);
		if (lowered === part) continue;
		const first = part.charCodeAt(0);
		if (
			first === CC_QUOTATION_MARK ||
			first === CC_APOSTROPHE ||
			(first === CC_HYPHEN_MINUS && part.charCodeAt(1) === CC_HYPHEN_MINUS) ||
			part.includes("(")
		) {
			continue;
		}
		parts[i] = lowered;
	}
};

/**
 * @param {string} token a printed query token
 * @returns {string} the keyword it spells, lowercased, without the kept comment
 */
const queryKeyword = (token) =>
	asciiLowercaseName(token.endsWith("/**/") ? token.slice(0, -4) : token);

// WHY: WebKit reads a `@supports` `and`, `or` or `not` as invalid unless
// whitespace follows it, where the spec only needs the `(` not to join it into
// a function. Where a comment alone parted the two, a space would make WebKit
// read the condition, so the comment is written back, in a media query too.
/**
 * @param {string[]} parts a condition's printed parts, in place
 * @returns {void}
 */
const keepKeywordComments = (parts) => {
	for (let i = 0; i < parts.length; i++) {
		const part = parts[i];
		if (
			!asciiCaseInsensitiveMatch(part, "and") &&
			!asciiCaseInsensitiveMatch(part, "or") &&
			!asciiCaseInsensitiveMatch(part, "not")
		) {
			continue;
		}
		// The parts are children's printed texts, run before any pass blanks one,
		// and no child prints empty: the part after is the one that follows.
		const next = i + 1;
		if (
			next < parts.length &&
			parts[next].charCodeAt(0) === CC_LEFT_PARENTHESIS
		) {
			parts[i] = `${part}/**/`;
		}
	}
};

/**
 * Where an `@import`'s media query starts in its printed parts: past the URL,
 * then a `layer` and a `supports()` where written, each of which is one part.
 * @param {string[]} parts the prelude's printed parts, `@import` first
 * @returns {number} the index of the query's first part, or -1 when it has none
 */
const importMediaStart = (parts) => {
	// 0: the URL is next, 1: a `layer`, 2: a `supports()`, 3: the query.
	let expecting = 0;
	for (let i = 1; i < parts.length; i++) {
		const part = parts[i];
		if (part.length === 0 || part === SEP) continue;
		if (expecting === 0) {
			// Without a URL first the import is invalid, and so is its query.
			if (!/^(?:["']|(?:url|src)\()/i.test(part)) return -1;
			expecting = 1;
			continue;
		}
		const open = part.indexOf("(");
		const name = asciiLowercaseName(
			unescapeIdentifier(open === -1 ? part : part.slice(0, open))
		);
		if (expecting === 1 && name === "layer") {
			expecting = 2;
		} else if (expecting !== 3 && open !== -1 && name === "supports") {
			expecting = 3;
		} else {
			return i;
		}
	}
	return -1;
};

/**
 * Where a `@custom-media` query starts in its printed parts: past the name.
 * @param {string[]} parts the prelude's printed parts, `@custom-media` first
 * @returns {number} the index of the query's first part, or -1 when it has none
 */
const customMediaStart = (parts) => {
	let named = false;
	for (let i = 1; i < parts.length; i++) {
		const part = parts[i];
		if (part.length === 0 || part === SEP) continue;
		if (named) return i;
		named = true;
	}
	return -1;
};

/**
 * Fold a selector's pseudo names to lowercase, in place. Empty parts are
 * stepped over: a comment between the colons printed away.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const foldPseudoNames = (parts) => {
	if (!S._transforms.foldCase) return;
	for (
		let colon = parts.indexOf(":");
		colon !== -1;
		colon = parts.indexOf(":", colon + 1)
	) {
		let at = colon + 1;
		while (at < parts.length && parts[at].length === 0) at++;
		if (at === parts.length) return;
		const part = parts[at];
		// A pseudo's name matches ASCII case-insensitively; a type selector's does
		// not, `linearGradient` being an SVG element, and nor does an id, class or
		// attribute value. A functional pseudo folds its own name alone.
		if (
			part !== ":" &&
			// A number is no name: its unit stays, as with a space before it.
			!/^[+-]?\.?\d/.test(part) &&
			!part.includes("(") &&
			!part.startsWith("--") &&
			!asciiCaseInsensitiveMatch(part, "export")
		) {
			parts[at] = asciiLowercaseName(part);
		}
	}
};

// `@keyframes` and every vendor spelling of it, whose prelude is a name and
// whose child preludes are keyframe selectors rather than selector lists.
const KEYFRAMES_AT_RULE_RE = /^(?:-[a-z]+-)?keyframes$/i;

// The parts that end a compound: a combinator, or the comma ending a selector.
const COMPOUND_ENDS = " >+~,";

/**
 * Drop the universal selector a compound already implies (`*:before` is
 * `:before`), in the printed parts, in place. `*` carries no specificity and
 * matches every element, so a qualified compound means the same without it.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
/**
 * Whether the simple selector at `at` may select a featureless element, which
 * matches no type or universal selector - so the `*` before it is what keeps
 * the rule from matching, not a spelling of it.
 * @param {string[]} parts the printed selector, one piece per token
 * @param {number} at where the simple selector starts
 * @returns {boolean} true when the `*` before it has to stay
 */
const selectsFeatureless = (parts, at) => {
	if (parts[at] !== ":") return false;
	let name = at + 1;
	while (name < parts.length && parts[name].length === 0) name++;
	if (name >= parts.length) return false;
	// A functional pseudo-class arrives with its arguments attached.
	const open = parts[name].indexOf("(");
	const named = open === -1 ? parts[name] : parts[name].slice(0, open);
	if (FEATURELESS_PSEUDO_CLASSES.has(toLowerCaseIfNeeded(named))) return true;
	// `:is(:host)` matches the host as its argument does, and an escape could
	// spell `:host`: the rest of the compound is read conservatively.
	// Two colons in a row open a pseudo-element, which `::host` only names.
	let colons = 1;
	for (let i = name; i < parts.length; i++) {
		const part = parts[i];
		if (part.length === 0) continue;
		if (part === ":") {
			colons++;
			continue;
		}
		if (part.length === 1 && COMPOUND_ENDS.includes(part)) break;
		const lower = toLowerCaseIfNeeded(part);
		if (
			lower.includes("\\") ||
			lower.includes(":host") ||
			(colons === 1 && lower.startsWith("host"))
		) {
			return true;
		}
		colons = 0;
	}
	return false;
};

/**
 * Drop the universal selector a compound already implies (`*:before` is
 * `:before`), in the printed parts, in place. `*` carries no specificity and
 * matches every element, so a qualified compound means the same without it -
 * except before a featureless pseudo-class, which no element with features
 * matches.
 * @param {string[]} parts the prelude's printed parts
 * @returns {void}
 */
const dropImpliedUniversalSelector = (parts) => {
	// A native search first: almost no selector holds a `*` at all.
	if (!S._transforms.shortenSelectors || !parts.includes("*")) return;
	let previous = -1;
	// What stands before `previous`: a `*` after a simple selector, or after a
	// namespace's `|`, opens no compound, and dropping it would change the selector.
	let opener = -1;
	for (let i = 0; i < parts.length; i++) {
		const part = parts[i];
		if (part.length === 0) continue;
		if (
			previous !== -1 &&
			parts[previous] === "*" &&
			COMPOUND_CONTINUATIONS.has(part.charAt(0)) &&
			(opener === -1 ||
				parts[opener] === SEP ||
				parts[opener] === "," ||
				isCombinator(parts[opener].charCodeAt(0))) &&
			!selectsFeatureless(parts, i)
		) {
			parts[previous] = "";
		}
		opener = previous;
		previous = i;
	}
};

// The run `splitSelectorList` steps over, in a string or out: nothing it reads.
const SELECTOR_LIST_PLAIN = /[^\\"'()[\],\n\r\f]*/y;

/**
 * Split a selector list at the commas that separate its selectors. A comma
 * inside `:is(...)`, an attribute value or a string belongs to one selector.
 * @param {string} prelude the printed selector list
 * @returns {string[]} the selectors, in written order
 */
const splitSelectorList = (prelude) => {
	/** @type {string[]} */
	const out = [];
	// The closer each open block waits for: §5.4.8 ends a block only on its own,
	// so a stray `]` or `)` is a token like any other and leaves the depth alone.
	/** @type {number[] | undefined} */
	let closers;
	let depth = 0;
	let quote = 0;
	let start = 0;
	for (let i = 0; i < prelude.length; i++) {
		SELECTOR_LIST_PLAIN.lastIndex = i;
		SELECTOR_LIST_PLAIN.test(prelude);
		i = SELECTOR_LIST_PLAIN.lastIndex;
		if (i === prelude.length) break;
		const code = prelude.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			// An escaped CRLF is one newline (§3.3), so the LF is not read alone.
			i +=
				prelude.charCodeAt(i + 1) === CC_CARRIAGE_RETURN &&
				prelude.charCodeAt(i + 2) === CC_LINE_FEED
					? 2
					: 1;
			continue;
		}
		if (quote !== 0) {
			// §4.3.5: a newline ends a string as a bad one, and is not its own.
			if (code === quote || isNewline(code)) quote = 0;
			continue;
		}
		if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_LEFT_PARENTHESIS || code === CC_LEFT_SQUARE) {
			if (closers === undefined) closers = [];
			closers[depth++] =
				code === CC_LEFT_PARENTHESIS ? CC_RIGHT_PARENTHESIS : CC_RIGHT_SQUARE;
		} else if (
			(code === CC_RIGHT_PARENTHESIS || code === CC_RIGHT_SQUARE) &&
			depth !== 0 &&
			/** @type {number[]} */ (closers)[depth - 1] === code
		) {
			depth--;
		} else if (code === CC_COMMA && depth === 0) {
			out.push(prelude.slice(start, i));
			start = i + 1;
		}
	}
	out.push(prelude.slice(start));
	return out;
};

/**
 * The offset past a bracket opened at `at`, matching nested brackets and
 * skipping strings and escapes; `-1` where the input runs out unclosed.
 * @param {string} text a printed selector
 * @param {number} at the opening `[`'s offset
 * @returns {number} the offset of its `]`, or `-1`
 */
const matchingBracket = (text, at) => {
	let depth = 0;
	let quote = 0;
	for (let i = at; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_LEFT_SQUARE) {
			depth++;
		} else if (code === CC_RIGHT_SQUARE) {
			depth--;
			if (depth === 0) return i;
		}
	}
	return -1;
};

/**
 * Whether a name starts at an offset: an identifier's first code point or an
 * escape, or a `-` one of those or a second `-` follows.
 * @param {string} text a printed selector
 * @param {number} at the offset
 * @returns {boolean} true when one does
 */
const startsName = (text, at) => {
	const code = text.charCodeAt(at);
	if (code === CC_HYPHEN_MINUS) {
		const next = text.charCodeAt(at + 1);
		return (
			isIdentStartCodePoint(next) ||
			next === CC_HYPHEN_MINUS ||
			next === CC_REVERSE_SOLIDUS
		);
	}
	return isIdentStartCodePoint(code) || code === CC_REVERSE_SOLIDUS;
};

/**
 * Whether a type or universal selector starts at an offset, which only opens
 * a compound, so one after a simple selector makes the selector invalid.
 * @param {string} text a printed selector
 * @param {number} at the offset
 * @returns {boolean} true when one does
 */
const leadsCompound = (text, at) =>
	// Most ask past the last character, a read that costs the caller its compiled code.
	at < text.length &&
	(text.charCodeAt(at) === CC_ASTERISK || startsName(text, at));

// The name of a functional pseudo-class, from after its colon to its `(`; a hex
// escape takes the whitespace behind it into the name.
const PSEUDO_FUNCTION_NAME_RE =
	/^(?:[-\w\u0080-\uFFFF]|\\[\dA-Fa-f]{1,6}(?:\r\n|[\t\n\f\r ])|\\[^\n\f\r])+$/;

/**
 * Whether a selector list holds a selector that makes it invalid: one empty or
 * ending in a combinator, a string a newline broke, a closer no block waits for,
 * a `(` no pseudo-class name precedes, a `#`, `:` or `[` no name follows, or a type or `*`
 * directly after a simple selector or `&`.
 * @param {string} prelude a printed selector list
 * @returns {boolean} true when one of its selectors is invalid
 */
const holdsInvalidSelector = (prelude) => {
	/** @type {number[] | undefined} */
	let closers;
	let depth = 0;
	let quote = 0;
	// Where the last pseudo-class name starts, -1 before any.
	let named = -1;
	for (let i = 0; i < prelude.length; i++) {
		const code = prelude.charCodeAt(i);
		if (
			quote === 0 &&
			code === CC_SOLIDUS &&
			prelude.charCodeAt(i + 1) === CC_ASTERISK
		) {
			// A comment may stand between any two tokens, so the characters inside
			// it - a `/`, a digit, a stray closer - say nothing about the selector.
			const end = prelude.indexOf("*/", i + 2);
			i = end === -1 ? prelude.length : end + 1;
		} else if (code === CC_REVERSE_SOLIDUS) {
			const start = ++i;
			if (quote !== 0) {
				// A newline ending a hex escape is part of it, and breaks no string.
				while (i < start + 6 && isHexDigit(prelude.charCodeAt(i))) i++;
				if (i !== start && prelude.charCodeAt(i) !== CC_LINE_FEED) i--;
			}
		} else if (quote !== 0) {
			if (code === CC_LINE_FEED) return true;
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_LEFT_PARENTHESIS || code === CC_LEFT_SQUARE) {
			// Only a top-level compound is read here: a forgiving list drops its own.
			if (depth === 0 && code === CC_LEFT_SQUARE) {
				const close = matchingBracket(prelude, i);
				if (close === -1 || !isAttributeSelector(prelude.slice(i + 1, close))) {
					return true;
				}
			}
			if (
				depth === 0 &&
				code === CC_LEFT_PARENTHESIS &&
				(named === -1 || !PSEUDO_FUNCTION_NAME_RE.test(prelude.slice(named, i)))
			) {
				return true;
			}
			if (closers === undefined) closers = [];
			closers[depth++] =
				code === CC_LEFT_PARENTHESIS ? CC_RIGHT_PARENTHESIS : CC_RIGHT_SQUARE;
		} else if (code === CC_RIGHT_PARENTHESIS || code === CC_RIGHT_SQUARE) {
			if (
				depth === 0 ||
				/** @type {number[]} */ (closers)[depth - 1] !== code
			) {
				return true;
			}
			depth--;
			if (depth === 0 && leadsCompound(prelude, i + 1)) return true;
		} else if (depth !== 0) {
			// Inside a block or function.
		} else if (code === CC_RIGHT_CURLY) {
			return true;
		} else if (code === CC_AMPERSAND) {
			if (
				leadsCompound(prelude, i + 1) ||
				(prelude.charCodeAt(i + 1) === CC_VERTICAL_LINE &&
					prelude.charCodeAt(i + 2) !== CC_VERTICAL_LINE)
			) {
				return true;
			}
		} else if (code === CC_NUMBER_SIGN || code === CC_FULL_STOP) {
			if (!startsName(prelude, i + 1)) return true;
		} else if (code === CC_COLON) {
			if (prelude.charCodeAt(i + 1) === CC_COLON) i++;
			if (!startsName(prelude, i + 1)) return true;
			named = i + 1;
		}
	}
	return splitSelectorList(prelude).some((one) =>
		/^$|(?:^|[^\\])[>+~]$/.test(trimCssWhiteSpace(one))
	);
};

// A substitution expands to a whole token sequence, so two identical references
// are not one repeated value: with `--x:1px 2px`, `margin:var(--x) var(--x)` is
// four values, not two. `--name(` is a custom function (CSS Functions).
const SUBSTITUTION_NAMES = [...SUBSTITUTION_FUNCTIONS];
// Every length a substitution function's name has, as a bit mask.
const SUBSTITUTION_NAME_LENGTHS = SUBSTITUTION_NAMES.reduce(
	(mask, fn) => mask | (1 << fn.length),
	0
);

/**
 * Whether the `(` at `at` closes a substitution: one of the substitution
 * functions standing as a whole name (ASCII case-insensitively), or a name
 * holding `--` - the same shapes the regex `(?:^|[^\w-])NAME\(|--[\w-]*\(` reads.
 * @param {string} text the text
 * @param {number} from where the name before the `(` may begin at the earliest
 * @param {number} at the `(`'s offset
 * @returns {boolean} true when a substitution stands there
 */
const substitutionCallAt = (text, from, at) => {
	let start = at;
	let hyphens = 0;
	let custom = false;
	while (start > from) {
		const c = text.charCodeAt(start - 1);
		if (c === CC_HYPHEN_MINUS) {
			if (++hyphens === 2) custom = true;
		} else if (isLetter(c) || isDigit(c) || c === CC_LOW_LINE) {
			hyphens = 0;
		} else {
			break;
		}
		start--;
	}
	if (custom) return true;
	const length = at - start;
	if (length > 31 || (SUBSTITUTION_NAME_LENGTHS & (1 << length)) === 0) {
		return false;
	}
	for (let i = 0; i < SUBSTITUTION_NAMES.length; i++) {
		if (
			rangeAsciiCaseInsensitiveMatch(text, start, at, SUBSTITUTION_NAMES[i])
		) {
			return true;
		}
	}
	return false;
};

/**
 * The substitution functions a printed value calls, outside its strings.
 * @param {string} value a printed declaration value
 * @returns {string[] | null} their lowercased names, or null where it calls none
 */
const heldSubstitutions = (value) => {
	/** @type {string[] | null} */
	let out = null;
	let quote = 0;
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (cc === quote) quote = 0;
		} else if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			quote = cc;
		} else if (cc === CC_LEFT_PARENTHESIS && substitutionCallAt(value, 0, i)) {
			let start = i;
			while (start > 0 && isIdentCodePoint(value.charCodeAt(start - 1))) {
				start--;
			}
			if (out === null) out = [];
			out.push(toLowerCaseIfNeeded(value.slice(start, i)));
		}
	}
	return out;
};

// A string, an escape or a comment, closed or not.
const STRING_OR_COMMENT_RE =
	/"(?:[^"\\\n]|\\[^])*"?|'(?:[^'\\\n]|\\[^])*'?|\\[^]|\/\*[^]*?(?:\*\/|$)/g;

/**
 * Whether a value contains a substitution function such as `var()` or `env()`,
 * so its tokens are not what the engine will see there.
 * @param {string} text the text to look in
 * @returns {boolean} true when a substitution may stand in it
 */
const containsSubstitutionFunction = (text) => {
	// A call a comment holds is no call, and no print carries it.
	if (text.includes("/*") && text.includes("(")) {
		text = text.replace(STRING_OR_COMMENT_RE, (one) =>
			one.charCodeAt(0) === CC_SOLIDUS ? " " : one
		);
	}
	// Every shape accepted ends in `(`, so only each `(` is looked behind.
	const first = text.indexOf("(");
	for (let at = first; at !== -1; at = text.indexOf("(", at + 1)) {
		if (substitutionCallAt(text, 0, at)) return true;
	}
	return (
		first !== -1 &&
		text.includes("\\") &&
		escapedSubstitutionIn(text, 0, text.length)
	);
};

/**
 * Whether a range calls a substitution by an escaped name, where the look behind
 * above stops at the `\`: each name is read forward, escapes resolved (§4.3.7).
 * @param {string} text the text
 * @param {number} from the range's start offset
 * @param {number} to the range's end offset (exclusive)
 * @returns {boolean} true when a substitution may stand in it
 */
const escapedSubstitutionIn = (text, from, to) => {
	let start = -1;
	for (let i = from; i < to; i++) {
		const c = text.charCodeAt(i);
		if (
			c === CC_REVERSE_SOLIDUS &&
			i + 1 < to &&
			!isNewline(text.charCodeAt(i + 1))
		) {
			if (start === -1) start = i;
			let next = i + 1;
			if (isHexDigit(text.charCodeAt(next))) {
				const limit = Math.min(to, next + 6);
				while (next < limit && isHexDigit(text.charCodeAt(next))) next++;
				if (next < to && isAsciiWhitespace(text.charCodeAt(next))) {
					next = consumeExtraNewline(text.charCodeAt(next), text, next + 1);
				}
			} else {
				next++;
			}
			i = next - 1;
		} else if (c >= 0x80 || isAsciiIdentCodePoint(c)) {
			if (start === -1) start = i;
		} else {
			if (c === CC_LEFT_PARENTHESIS && start !== -1) {
				const name = asciiLowercaseName(
					unescapeIdentifier(text.slice(start, i))
				);
				if (SUBSTITUTION_FUNCTIONS.has(name) || name.includes("--")) {
					return true;
				}
			}
			start = -1;
		}
	}
	return false;
};

/**
 * @param {number} from the first offset to search
 * @returns {number} the next opening parenthesis, or -1
 */
const nextSubstitutionOpening = (from) => {
	// A native search can pass the requested span. Reuse its empty interval
	// across later declarations, including an exhausted suffix of the input.
	if (
		S._substitutionSearchFrom !== -1 &&
		from >= S._substitutionSearchFrom &&
		(S._substitutionSearchOpening === -1 ||
			from <= S._substitutionSearchOpening)
	) {
		return S._substitutionSearchOpening;
	}
	S._substitutionSearchFrom = from;
	return (S._substitutionSearchOpening = S._input.indexOf("(", from));
};

/**
 * {@link containsSubstitutionFunction} over a span of the input, which is cut out only once
 * the span turns out to hold a `(` at all.
 * @param {number} from the span's start offset
 * @param {number} to the span's end offset
 * @returns {boolean} true when a substitution may stand in it
 * @experimental exposed as `webpack.css.syntax.parser.hasSubstitutionInSpan`; unstable API
 */
const hasSubstitutionInSpan = (from, to) => {
	// The walk asks for a declaration's span and the printer asks again for the
	// same one, so one entry spares the second scan and the slice under it.
	if (from === S._substitutionSpanFrom && to === S._substitutionSpanTo) {
		return S._substitutionSpanHas;
	}
	let has = false;
	let calls = false;
	// Each `(` is looked behind, as {@link containsSubstitutionFunction} does, and found the
	// same way: a native scan rather than a read per code point, since a value
	// holding no call at all is the common one and is most of the span.
	for (
		let at = nextSubstitutionOpening(from);
		at !== -1 && at < to;
		at = nextSubstitutionOpening(at + 1)
	) {
		calls = true;
		if (substitutionCallAt(S._input, from, at)) {
			has = true;
			break;
		}
	}
	if (!has && calls && rangeHasEscape(from, to)) {
		has = escapedSubstitutionIn(S._input, from, to);
	}
	if (has) {
		const text = S._input.slice(from, to);
		if (text.includes("/*")) has = containsSubstitutionFunction(text);
	}
	S._substitutionSpanFrom = from;
	S._substitutionSpanTo = to;
	S._substitutionSpanHas = has;
	return has;
};

// Every node type that is a whole component value on its own. What is left out
// is what only ever stands next to one: a delimiter, a colon, a comma, a CDO.
/** @type {Set<number>} */
const STANDS_ALONE = new Set([
	NodeType.Ident,
	NodeType.Function,
	NodeType.AtKeyword,
	NodeType.Hash,
	NodeType.String,
	NodeType.Url,
	NodeType.BadUrl,
	NodeType.Number,
	NodeType.Percentage,
	NodeType.Dimension,
	NodeType.SimpleBlock
]);

/**
 * @param {number} type a node type
 * @returns {boolean} whether it is a whole component value on its own
 */
const standsAlone = (type) => STANDS_ALONE.has(type);

/**
 * Split a declaration value into its top-level components. Whitespace parts
 * them, and so does a `/` delim - it separates `border-radius`'s two boxes and
 * needs no whitespace of its own. A comment is no tree node, so the gap it
 * leaves between two children parts them too: it ends both tokens, and a
 * rewritten value joins its components with a space that has to stand where
 * the comment did.
 * @param {CssPath} path the accessor positioned on the declaration
 * @param {Node} node the declaration whose value's children are read
 * @param {PrintContext} writer the print context (children's printed text)
 * @returns {string[]} the components, with a `/` delim as its own entry
 */
const valueComponents = (path, node, writer) => {
	/** @type {string[]} */
	const components = [];
	let current = "";
	let previousEnd = -1;
	let previousType = -1;
	const count = path.childCount(node);
	for (let at = 0; at < count; at++) {
		const child = path.child(at, node);
		const type = path.type(child);
		const text = writer.get(child);
		const start = startOf(child);
		// Two tokens written against each other are one component only where one
		// cannot stand alone: `1px#000` is a length and a color, not one of each.
		if (
			current.length !== 0 &&
			(start !== previousEnd ||
				(standsAlone(previousType) && standsAlone(type)))
		) {
			components.push(current);
			current = "";
		}
		previousEnd = endOf(child);
		previousType = type;
		if (
			type === NodeType.Whitespace ||
			(type === NodeType.Delim && text === "/")
		) {
			if (current.length !== 0) components.push(current);
			current = "";
			if (type === NodeType.Delim) components.push("/");
			continue;
		}
		current += text;
	}
	if (current.length !== 0) components.push(current);
	return components;
};

/**
 * Whether two box components fill their slot alike, read as they will print
 * rather than as they were written: a zero length loses its unit later, so
 * `0em` and `0rem` are one value.
 * @param {string} a one box component
 * @param {string} b another box component
 * @param {boolean} typed whether the property reads a bare number beside a length
 * @returns {boolean} true when the two print the same
 */
const sameBoxValue = (a, b, typed) =>
	a === b ||
	(dropZeroLengthUnit(a) === dropZeroLengthUnit(b) &&
		(!typed || (a !== "0" && b !== "0")));

// Each `random()` draws its own value (CSS Values 5 §9.4), by the property and
// its place there unless keyed, so two alike are not one repeated value.
const RANDOM_CALL_RE = /(?:^|[^\w-])random\(/i;

/**
 * Drop the box values CSS's `{1,4}` notation already implies: an omitted value
 * is copied from the opposite side, so a 4th equal to the 2nd, a 3rd equal to
 * the 1st and a 2nd equal to the 1st are each redundant.
 * @param {string[]} values one box's components
 * @param {boolean=} typed whether the property reads a bare number beside a length, so `0` is not `0px`
 * @returns {string[] | null} the kept values, or `null` when the box cannot be collapsed
 */
const collapseBox = (values, typed = false) => {
	const n = values.length;
	if (n === 0 || n > 4) return null;
	for (const value of values) {
		if (
			containsSubstitutionFunction(value) ||
			RANDOM_CALL_RE.test(
				value.includes("\\") ? unescapeIdentifier(value) : value
			)
		) {
			return null;
		}
		if (n > 1 && CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(value))) {
			return null;
		}
	}
	let end = n;
	if (end === 4 && sameBoxValue(values[3], values[1], typed)) end = 3;
	if (end === 3 && sameBoxValue(values[2], values[0], typed)) end = 2;
	if (end === 2 && sameBoxValue(values[1], values[0], typed)) end = 1;
	return values.slice(0, end);
};

// A component that is a word: neither a number, a hash nor a string.
const WORD_COMPONENT_RE = /^(?:--|-?(?:[a-z_\\]|[^\0-\u007F]))/i;
const WORD_RE = /^(?:[-\w]|[^\0-\u007F])+$/;
const NEGATIVE_NUMBER_RE = /^-(?:0*\.)?0*[1-9]/;
const INTEGER_RE = /^[-+]?0*[1-9]\d*$/;
const MATH_NUMBER_RE = /^[-+]?(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?(%|[a-z]+)?$/i;

/**
 * What one operand of math measures: `length`, `%`, both as `length%`, `angle`,
 * `time`, or empty for a number. A call already read stands as `<measure>`.
 * @param {string} text the operand
 * @returns {string | null} its measure, or null where it has none
 */
const operandMeasure = (text) => {
	const operand = text.trim();
	if (operand.startsWith("<")) return operand.slice(1, -1);
	const number = MATH_NUMBER_RE.exec(operand);
	if (number === null) {
		const name = toLowerCaseIfNeeded(operand);
		return CALC_CONSTANTS.has(name) || name === "-infinity" ? "" : null;
	}
	const unit = toLowerCaseIfNeeded(number[1] || "");
	if (unit === "" || unit === "%") return unit;
	if (LENGTH_UNIT_NAMES.has(unit)) return "length";
	if (ANGLE_UNITS.has(unit)) return "angle";
	return unit === "s" || unit === "ms" ? "time" : null;
};

/**
 * What a product measures. Only one operand may carry a unit: an engine reading
 * a product of two is newer than one reading the longhands beside it.
 * @param {string} text the product
 * @returns {string | null} its measure, or null where it has none
 */
const productMeasure = (text) => {
	const parts = text.split(/([*/])/);
	let measure = operandMeasure(parts[0]);
	for (let i = 1; i < parts.length && measure !== null; i += 2) {
		const right = operandMeasure(parts[i + 1]);
		if (right === "") continue;
		measure = parts[i] === "*" && measure === "" ? right : null;
	}
	return measure;
};

/**
 * What values standing together measure, a percentage doing so with a length.
 * @param {(string | null)[]} measures what each of them measures
 * @returns {string | null} their one measure, or null where they share none
 */
const sharedMeasure = (measures) => {
	let shared = measures[0];
	for (const measure of measures) {
		if (measure === shared) continue;
		if (!shared || !measure) return null;
		if (!/^(?:length)?%?$/.test(shared) || !/^(?:length)?%?$/.test(measure)) {
			return null;
		}
		shared = "length%";
	}
	return shared;
};

/**
 * What a math function answers in.
 * @param {string} name its lowercased name
 * @param {string} body its arguments, every call in them read
 * @param {Set<string>} read what the longhand reads, as `SLOT_VALUES` states it
 * @returns {string | null} the measure, or null where it reads no such arguments
 */
const callMeasure = (name, body, read) => {
	if (name === "anchor" || name === "anchor-size") {
		return read.has(`${name}()`) ? "length" : null;
	}
	if (name === "sibling-count" || name === "sibling-index") return "";
	const args = body.split(",");
	const keywords = MATH_FUNCTION_KEYWORDS.get(name);
	if (keywords && keywords.includes(toLowerCaseIfNeeded(args[0].trim()))) {
		args.shift();
	}
	const arity = MATH_FUNCTION_ARITY.get(name);
	if (!arity || args.length < arity[0] || args.length > arity[1]) return null;
	const measure = sharedMeasure(
		args
			// A bound `clamp()` leaves open measures nothing.
			.filter((arg) => name !== "clamp" || !/^\s*none\s*$/i.test(arg))
			.map((arg) => sharedMeasure(arg.split(/\s[-+]\s/).map(productMeasure)))
	);
	const fold = MATH_FUNCTION_FOLD.get(name);
	if (measure === null || fold === undefined) return measure;
	if (measure !== "" && fold.read === readNumber) return null;
	if (measure !== "" && measure !== "angle" && fold.read === readAngle) {
		return null;
	}
	if (fold.result === "same") return measure;
	return fold.result === "" ? "" : "angle";
};

/**
 * What a math function measures.
 * @param {string} value the call, its escapes read
 * @param {Set<string>} read what the longhand reads, as `SLOT_VALUES` states it
 * @returns {string | null} its measure, or null where it is no math a longhand reads
 */
const mathMeasure = (value, read) => {
	if (value.includes("<")) return null;
	/** @type {string[]} */
	const names = [];
	const bodies = [""];
	let last = 0;
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === CC_LEFT_PARENTHESIS) {
			let start = i;
			while (start > last && isIdentCodePoint(value.charCodeAt(start - 1))) {
				start--;
			}
			bodies[names.length] += value.slice(last, start);
			names.push(toLowerCaseIfNeeded(value.slice(start, i) || "calc"));
			bodies.push("");
			last = i + 1;
		} else if (cc === CC_RIGHT_PARENTHESIS) {
			const name = names.pop();
			if (name === undefined) return null;
			const body = bodies.pop() + value.slice(last, i);
			const measure = callMeasure(name, body, read);
			if (measure === null) return null;
			bodies[names.length] += `<${measure}>`;
			last = i + 1;
		}
	}
	if (names.length > 0) return null;
	return operandMeasure(bodies[0] + value.slice(last));
};

// The channels each color function takes, in order: a number or percentage as
// `n`, a hue as `h`. `rgb()` and `hsl()` also have a grammar with commas.
/** @type {Map<string, { names: string[], kinds: string, legacy: boolean }>} */
const COLOR_CHANNELS = new Map([
	["rgb", { names: ["r", "g", "b"], kinds: "nnn", legacy: true }],
	["rgba", { names: ["r", "g", "b"], kinds: "nnn", legacy: true }],
	["hsl", { names: ["h", "s", "l"], kinds: "hnn", legacy: true }],
	["hsla", { names: ["h", "s", "l"], kinds: "hnn", legacy: true }],
	["hwb", { names: ["h", "w", "b"], kinds: "hnn", legacy: false }],
	["lab", { names: ["l", "a", "b"], kinds: "nnn", legacy: false }],
	["oklab", { names: ["l", "a", "b"], kinds: "nnn", legacy: false }],
	["lch", { names: ["l", "c", "h"], kinds: "nnh", legacy: false }],
	["oklch", { names: ["l", "c", "h"], kinds: "nnh", legacy: false }]
]);
const SPACE_CHANNELS = ["r", "g", "b", "x", "y", "z"];
const COLOR_SPACE_RE =
	/^(?:srgb(?:-linear)?|display-p3(?:-linear)?|a98-rgb|prophoto-rgb|rec2020|xyz(?:-d(?:50|65))?)$/i;
const MIX_SPACE_RE =
	/^in (?:(?:srgb(?:-linear)?|display-p3(?:-linear)?|a98-rgb|prophoto-rgb|rec2020|(?:ok)?lab|xyz(?:-d(?:50|65))?)|(?:hsl|hwb|(?:ok)?lch)(?: (?:shorter|longer|increasing|decreasing) hue)?)$/i;
const CHANNEL_WORD_RE = /(?<![-\w.])[a-z]+(?![-\w(])/gi;
/** @type {Set<string>} */
const NO_SLOT = new Set();

/**
 * Whether no value of a property reaches a production, so what is spelled like
 * one is the author's own name there, or nothing at all.
 * @param {string} property the property, lowercased
 * @param {Set<string>} reading the properties that may reach it
 * @returns {boolean} true where the property is known and does not
 */
const neverReads = (property, reading) => {
	const bare =
		property.charCodeAt(0) === CC_HYPHEN_MINUS
			? canonicalProperty(property).replace(VENDOR_ITEM_PREFIX_RE, "")
			: property;
	return (
		!reading.has(property) &&
		!reading.has(bare) &&
		getDeclarationRanks().has(bare)
	);
};

/**
 * Whether a color function reads one channel.
 * @param {string} channel the channel, as printed
 * @param {string} kind `n` for a number or percentage, `h` for a hue
 * @param {string[]} names the channel names a relative color gives it
 * @returns {boolean} true when it does
 */
const readsChannel = (channel, kind, names) => {
	const text =
		names.length === 0
			? channel
			: channel.replace(CHANNEL_WORD_RE, (word) =>
					names.includes(toLowerCaseIfNeeded(word)) ? "1" : word
				);
	if (asciiCaseInsensitiveMatch(text, "none")) return true;
	const measure = mathMeasure(text, NO_SLOT);
	if (measure === "") return !CALC_CONSTANTS.has(toLowerCaseIfNeeded(text));
	return measure === (kind === "h" ? "angle" : "%");
};

/**
 * Whether a component is a color.
 * @param {string} value the component, as printed
 * @returns {boolean} true when it is
 */
const readsColor = (value) =>
	HEX_COLOR_RE.test(value) ||
	COLOR_KEYWORDS.has(toLowerCaseIfNeeded(value)) ||
	(value.includes("(") && readsColorCall(value));

/**
 * Whether a color function holds what its grammar takes. An engine drops one
 * that does not, and with it the whole declaration.
 * @param {string} value the call, its escapes read
 * @returns {boolean} true when it does
 */
const readsColorCall = (value) => {
	const open = value.indexOf("(");
	if (open <= 0) return false;
	const name = toLowerCaseIfNeeded(value.slice(0, open));
	const pieces = splitTopLevelArguments(value.slice(open + 1, -1)).map((one) =>
		one.trim()
	);
	if (name === "light-dark") {
		return pieces.length === 2 && pieces.every(readsColor);
	}
	if (name === "color-mix") {
		return (
			pieces.length === 3 &&
			MIX_SPACE_RE.test(pieces[0]) &&
			pieces.slice(1).every((piece) => {
				const parts = splitPrintedComponents(piece);
				const share = parts.findIndex(
					(part) => mathMeasure(part, NO_SLOT) === "%"
				);
				if (share !== -1) parts.splice(share, 1);
				return parts.length === 1 && readsColor(parts[0]);
			})
		);
	}
	const channels = COLOR_CHANNELS.get(name);
	if (channels === undefined && name !== "color") return false;
	if (pieces.length > 1) {
		if (channels === undefined || !channels.legacy) return false;
		if (pieces.length > 4) return false;
		const measures = pieces.map((one) => mathMeasure(one, NO_SLOT));
		if (pieces.length === 3) measures.push("");
		if (measures[3] !== "" && measures[3] !== "%") return false;
		return channels.kinds === "hnn"
			? (measures[0] === "" || measures[0] === "angle") &&
					measures[1] === "%" &&
					measures[2] === "%"
			: (measures[0] === "" || measures[0] === "%") &&
					measures[1] === measures[0] &&
					measures[2] === measures[0];
	}
	const [body, alpha, ...more] = splitTopLevelSlashes(pieces[0]);
	if (more.length !== 0) return false;
	const parts = splitPrintedComponents(body);
	/** @type {string[]} */
	let names = [];
	if (parts.length !== 0 && asciiCaseInsensitiveMatch(parts[0], "from")) {
		if (parts.length < 2 || !readsColor(parts[1])) return false;
		parts.splice(0, 2);
		names = [
			"alpha",
			...(channels === undefined ? SPACE_CHANNELS : channels.names)
		];
	}
	if (channels === undefined) {
		if (parts.length === 0 || !COLOR_SPACE_RE.test(parts[0])) return false;
		parts.shift();
	}
	if (parts.length !== 3) return false;
	const kinds = channels === undefined ? "nnn" : channels.kinds;
	return (
		parts.every((part, i) => readsChannel(part, kinds[i], names)) &&
		(alpha === undefined || readsChannel(alpha.trim(), "n", names))
	);
};

/**
 * Split on the `/` at the top of a color function's body.
 * @param {string} text the body
 * @returns {string[]} what stands between them
 */
const splitTopLevelSlashes = (text) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const cc = text.charCodeAt(i);
		if (cc === CC_LEFT_PARENTHESIS) {
			depth++;
		} else if (cc === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (depth === 0 && cc === CC_SOLIDUS) {
			parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(text.slice(start));
	return parts;
};

const SIBLING_CALL_RE = /sibling-(?:count|index)\(/i;
const ESCAPED_DIGIT_RE = /\\0{0,4}3\d(?![\da-f])/i;
const ESCAPE_RE = /\\(?:[\da-f]{1,6}(?:\r\n|\s)?|[^\da-f\n\r\f])/gi;

/**
 * A value with its names' escapes read. An escaped digit, or a character no name
 * writes plainly, stands as `_`: it is no number, and an escaped `(` no call.
 * @param {string} value the value, as printed
 * @returns {string} the value to match names in
 */
const readEscapes = (value) =>
	value.includes("\\")
		? value.replace(ESCAPE_RE, (escape) => {
				const character = unescapeIdentifier(escape);
				return /[-a-zA-Z\u0080-\uFFFF]/.test(character) ? character : "_";
			})
		: value;

const PLAIN_LENGTH_RE = /^-?[\d.]+(?:px|%)?$/;
const VALUE_PART_RE =
	/(-{0,2}[a-z_][\w-]*)(\()?|(?:\d*\.\d+|\d+)(?:e[-+]?\d+)?([a-z]+)?/gi;

// Which units and functions some target never reads, for the one selection a
// build makes.
/** @type {Map<string, boolean>} */
const partUnread = new Map();
/** @type {(number[] | undefined)[] | null} */
let partUnreadFor = null;

/**
 * The units and math functions a value holds that some target never reads. A
 * browser nothing states support for is not one to answer for here.
 * @param {string} value the value, as printed
 * @returns {string} their names, empty where every target reads them all
 */
const unreadByTarget = (value) => {
	// No target is without a pixel or a percentage.
	if (PLAIN_LENGTH_RE.test(value)) return "";
	if (partUnreadFor !== S._prefixBrowsers) {
		partUnreadFor = S._prefixBrowsers;
		partUnread.clear();
	}
	let unread = "";
	/** @type {RegExpExecArray | null} */
	let part;
	const text = readEscapes(value);
	VALUE_PART_RE.lastIndex = 0;
	while ((part = VALUE_PART_RE.exec(text)) !== null) {
		const [, name, call, unit] = part;
		if ((name === undefined ? unit : call) === undefined) continue;
		const key = toLowerCaseIfNeeded(name ? `call ${name}` : `unit ${unit}`);
		let missing = partUnread.get(key);
		if (missing === undefined) {
			const profile = valueSupportedFrom(key);
			missing = profile !== undefined && !readsAllStated(profile);
			// A name nothing states is an author's, and there may be any number.
			if (profile !== undefined) partUnread.set(key, missing);
		}
		if (missing && !unread.includes(`${key};`)) unread += `${key};`;
	}
	return unread;
};

/**
 * Whether a call is one a longhand reads. Math is read by what it measures.
 * @param {string} name the call's lowercased name
 * @param {string} value the call, its escapes read
 * @param {Set<string>} read what the longhand reads, as `SLOT_VALUES` states it
 * @returns {boolean} true when it does
 */
const slotReadsCall = (name, value, read) => {
	if (read.has(`${name}()`)) return true;
	if (!MATH_FUNCTIONS.has(name)) {
		return read.has("<color>") && readsColorCall(value);
	}
	const measure = mathMeasure(value, read);
	if (measure === null) return false;
	if (measure === "") {
		// Math over plain numbers may answer 0, which is no grid line.
		return (
			read.has("<number>") ||
			(read.has("<integer>") && SIBLING_CALL_RE.test(value))
		);
	}
	if (measure === "time") return read.has("<time>");
	if (measure === "angle" || !read.has("<length>")) return false;
	return !measure.includes("%") || read.has("<percentage>");
};

/**
 * Whether a longhand reads a value that is no word and no call.
 * @param {string} value the value, its escapes read
 * @param {Set<string>} read what the longhand reads, as `SLOT_VALUES` states it
 * @returns {boolean} true when it does
 */
const slotReadsLiteral = (value, read) => {
	if (HEX_COLOR_RE.test(value)) return read.has("<color>");
	const number = NUMERIC_RE.exec(value);
	if (number === null) return false;
	if (NEGATIVE_NUMBER_RE.test(value) && !read.has("<negative>")) return false;
	const unit = toLowerCaseIfNeeded(number[1]);
	if (unit === "%") return read.has("<percentage>");
	if (unit === "s" || unit === "ms") return read.has("<time>");
	if (unit !== "") return read.has("<length>") && LENGTH_UNIT_NAMES.has(unit);
	return (
		read.has("<number>") ||
		(read.has("<integer>") && INTEGER_RE.test(value)) ||
		(read.has("<length>") && Number(value) === 0)
	);
};

/**
 * Whether a longhand reads a value of one component.
 * @param {string} value the value, as printed
 * @param {Set<string>} read what the longhand reads, as `SLOT_VALUES` states it
 * @returns {boolean} true when it does
 */
const slotReads = (value, read) => {
	const text = readEscapes(value);
	const open = text.indexOf("(");
	if (open !== -1) {
		// An escaped digit is part of a name, never of the number an argument wants.
		if (ESCAPED_DIGIT_RE.test(value)) return false;
		return slotReadsCall(toLowerCaseIfNeeded(text.slice(0, open)), text, read);
	}
	if (!WORD_COMPONENT_RE.test(value)) return slotReadsLiteral(text, read);
	// An escape the name keeps is one no keyword is matched through elsewhere.
	if (!WORD_RE.test(text)) return false;
	const word = toLowerCaseIfNeeded(text);
	if (text !== value && CSS_WIDE_KEYWORDS.has(word)) return false;
	return (
		read.has(word) ||
		(read.has("<custom-ident>") && !read.has(`!${word}`)) ||
		(read.has("<color>") && COLOR_KEYWORDS.has(word))
	);
};

/**
 * Whether one of a shorthand's values is one its longhand, or some target,
 * never reads, so the engine drops that one declaration and keeps the others,
 * where it would drop the one shorthand saying them all whole.
 * @param {string} shorthand the shorthand
 * @param {string[]} values a value per longhand, as printed
 * @returns {boolean} true when one of them is such a value
 */
const slotsUnreadable = (shorthand, values) => {
	const slots = SLOT_VALUES.get(shorthand);
	if (slots === undefined) return false;
	for (let i = 0; i < values.length; i++) {
		// One set stands for every slot, so a value it read once it reads again.
		if (slots.length === 1 && values.indexOf(values[i]) < i) continue;
		if (!slotReads(values[i], slots[slots.length === 1 ? 0 : i])) return true;
	}
	if (S._prefixBrowsers === null || S._prefixBrowsers.every((one) => !one)) {
		return false;
	}
	// Where a target reads none of them for one reason, nothing is lost by merging.
	const unread = unreadByTarget(values[0]);
	for (let i = 1; i < values.length; i++) {
		if (values.indexOf(values[i]) < i) continue;
		if (unreadByTarget(values[i]) !== unread) return true;
	}
	return false;
};

/**
 * Whether a shorthand's slots mix a bare non-zero number with a length or a
 * percentage. No box slot reads both, so one of them was never read at all.
 * @param {string[]} values one shorthand's slot values
 * @returns {boolean} true when the two kinds stand together
 */
const mixesBareNumberWithLength = (values) => {
	let bareNumber = false;
	let measured = false;
	for (const value of values) {
		const kind = componentKind(value);
		if (kind === COMPONENT_NUMBER) bareNumber = true;
		else if (kind !== COMPONENT_OTHER) measured = true;
	}
	return bareNumber && measured;
};

// What a shorthand component is, coarsely: a fold is safe only between two of a
// kind, a slot taking one taking the other. `0` is a length wherever a dimension
// is, and a bare non-zero number is neither - `padding:.25` is invalid.
const COMPONENT_OTHER = 0;
const COMPONENT_LENGTH = 1;
const COMPONENT_PERCENTAGE = 2;
const COMPONENT_NUMBER = 3;

/**
 * @param {string} component one printed component of a shorthand's value
 * @returns {number} one of the `_COMPONENT_*` kinds
 */
const componentKind = (component) => {
	if (!NUMERIC_COMPONENT_RE.test(component)) return COMPONENT_OTHER;
	const last = component.charCodeAt(component.length - 1);
	if (last === CC_PERCENTAGE) return COMPONENT_PERCENTAGE;
	// A unit is what makes a non-zero number a length, and a digit is no unit -
	// `.25` is a bare number, which no box slot taking a length accepts.
	if (!isDigit(last)) return COMPONENT_LENGTH;
	return ZERO_NUMBER_RE.test(component) ? COMPONENT_LENGTH : COMPONENT_NUMBER;
};

// A number with an optional sign and fraction, then a unit or `%` or nothing.
const NUMERIC_COMPONENT_RE = /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)(?:%|[a-z]+)?$/i;
// The same, written zero - every spelling of it, so `0.0` is a length too.
const ZERO_NUMBER_RE = /^[-+]?0*(?:\.0*)?$/;

/**
 * One box or pair shorthand's value read back as the slots it fills - `1px 2px`
 * as all four sides, so a longhand can take one of them over.
 * @param {string} value the shorthand's printed value
 * @param {number} slots how many the shorthand holds (4 for a box, 2 for a pair)
 * @returns {string[] | null} the filled slots, or null when it fills none of them
 */
const expandBox = (value, slots) => {
	const written = splitPrintedComponents(value);
	if (written.length === 0 || written.length > slots) return null;
	const out = [...written];
	// The `{1,4}` rule: an omitted slot takes the one two back, and the second
	// takes the first.
	for (let i = written.length; i < slots; i++) out.push(out[i < 2 ? 0 : i - 2]);
	return out;
};

/**
 * Split on the whitespace at the top of one value, a nested call's own spaces,
 * and a string's or an escape's, staying inside it.
 * @param {string} text one comma-separated piece of a call's body
 * @returns {string[]} its components
 */
const splitTopLevelSpaces = (text) => {
	/** @type {string[]} */
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (
			code === CC_QUOTATION_MARK ||
			code === CC_APOSTROPHE ||
			code === CC_REVERSE_SOLIDUS
		) {
			i = quotedTextEnd(text, i);
		} else if (code === CC_LEFT_PARENTHESIS) {
			depth++;
		} else if (code === CC_RIGHT_PARENTHESIS) {
			depth--;
		} else if (depth === 0 && isAsciiWhitespace(code)) {
			if (i > start) parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	if (text.length > start) parts.push(text.slice(start));
	return parts;
};

/**
 * The components of a printed value, where the print may have left out the
 * separator between two of them: `underline solid #fff` prints as
 * `underline solid#fff`, an ident and a hash being two tokens whatever stands
 * between them. Whitespace parts two components, and so does any junction the
 * print could have left bare - at the top level a component is one token or one
 * call, so a junction inside one is inside its parentheses.
 * @param {string} text a printed value
 * @returns {string[]} its top-level components
 */
const splitPrintedComponents = (text) => {
	const escaped = text.includes("\\");
	/** @type {string[]} */
	const parts = [];
	// The whitespace ending a component's last escape is its separator's to write.
	const push = (/** @type {number} */ from, /** @type {number} */ to) => {
		const part = text.slice(from, to);
		parts.push(
			escaped &&
				isAsciiWhitespace(part.charCodeAt(part.length - 1)) &&
				endsWithEscapeTerminator(part)
				? part.slice(0, part.endsWith("\r\n") ? -2 : -1)
				: part
		);
	};
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		// A parenthesis belongs to the call it opens or closes, so neither is a
		// junction two components meet at.
		if (code === CC_LEFT_PARENTHESIS) {
			depth++;
			continue;
		}
		if (code === CC_RIGHT_PARENTHESIS) {
			depth--;
			continue;
		}
		if (depth !== 0) continue;
		if (isAsciiWhitespace(code)) {
			// The one ending a hex escape is part of the name it stands in.
			if (
				escaped &&
				i > start &&
				endsWithEscapeTerminator(text.slice(0, i + 1))
			) {
				continue;
			}
			if (i > start) push(start, i);
			start = i + 1;
			continue;
		}
		if (i === start) continue;
		if (
			!wouldFuseTokens(text.charCodeAt(i - 1), text.slice(i), text.slice(0, i))
		) {
			push(start, i);
			start = i;
		}
	}
	if (text.length > start) push(start, text.length);
	return parts;
};

/**
 * Whether every target starts `outline-color` at CSS UI 4's `auto`, which is
 * `currentcolor` beside any style but `auto`.
 * @returns {boolean} true when no target starts it elsewhere
 */
const outlineColorStartsCurrent = () =>
	// WHY: An engine reading `outline:auto` paints by CSS UI 4's outline model;
	// Trident, EdgeHTML and Presto read no `auto` and started the color at `invert`.
	// No selection names no browser to answer for.
	S._prefixBrowsers !== null &&
	!S._someBrowserUnanswered &&
	readsAll(valueSupportedFrom("outline auto"));

/**
 * Drop each component of a family shorthand that holds its own slot's initial -
 * a slot nothing writes takes that value anyway, so writing it says nothing.
 * Where every slot holds its own, one of them says all of them.
 *
 * `familySlots` is what decides which slot a component fills, so a value it
 * cannot part unambiguously is one this leaves alone - and with it every value
 * naming a slot twice, which the engine drops whole.
 * @param {string} property the declaration's lowercased property name
 * @param {string[]} components the value's top-level components
 * @returns {string[] | null} the fragments to join, or `null` to keep the value
 */
const dropFamilyInitials = (property, components) => {
	const longhands = FAMILY_LONGHANDS.get(property);
	if (longhands === undefined || components.length < 2) return null;
	for (const component of components) {
		if (
			component === "/" ||
			(component.includes(",") && splitTopLevelArguments(component).length > 1)
		) {
			return null;
		}
	}
	const filled = familySlots(longhands, components);
	if (filled === null) return null;
	const style = property === "outline" && filled.get("outline-style");
	const currentColorIsInitial =
		typeof style === "string" &&
		!asciiCaseInsensitiveMatch(style, "auto") &&
		outlineColorStartsCurrent();
	/** @type {string[]} */
	const kept = [];
	for (const longhand of longhands) {
		const written = filled.get(longhand);
		if (written === undefined) continue;
		const initial = /** @type {string} */ (FAMILY_SLOT_INITIALS.get(longhand));
		if (asciiCaseInsensitiveMatch(written, initial)) continue;
		if (
			currentColorIsInitial &&
			longhand === "outline-color" &&
			asciiCaseInsensitiveMatch(written, "currentcolor")
		) {
			continue;
		}
		kept.push(written);
	}
	if (kept.length === components.length) return null;
	if (kept.length !== 0) return kept;
	// Every slot held its own initial, and `familySlots` already read each of
	// these as one slot's alone - so whichever is shortest says all of them.
	let shortest = components[0];
	for (const component of components) {
		if (component.length < shortest.length) shortest = component;
	}
	return [shortest];
};

// The length units, shared by the zero-unit drop and the value classifier. No
// dataset states the list, so it is the spec's, spelled out.
// cspell:ignore rlh cqmin cqmax vmin vmax dvmin dvmax lvmin lvmax svmin svmax whib
const LENGTH_UNITS =
	"px|em|rem|ex|ch|cap|ic|lh|rlh|v[wh]|vmin|vmax|v[ib]|[sld]v[wh]|[sld]vmin|[sld]vmax|[sld]v[ib]|cq[whib]|cqmin|cqmax|cm|mm|in|pt|pc|q";

const NUMERIC_RE = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?(%|[a-z]*)$/i;
// Only the four lengths `_minifyHash` accepts: a 5- or 7-digit hash is no
// color, and merging one would take the whole shorthand down with it.
const HEX_COLOR_RE = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const IDENT_RE = /^-?[a-z_][-\w]*$/i;
const URL_RE = /^(?:url|src)\(/i;
const LENGTH_UNIT_RE = new RegExp(`^(?:${LENGTH_UNITS})$`, "i");

/**
 * The value classes a printed component could be read as, for deciding which
 * slot of an order-free shorthand would claim it. Only the classes those slots
 * name, which the generator asserts is this list; anything else - a function
 * other than `url()`, an escape, a substitution - is `null`, which declines the
 * merge rather than guessing a slot.
 * @param {string} value one printed component
 * @param {string} lower the same, lowercased
 * @returns {Set<string> | null} the classes, or `null` when unclassifiable
 */
const valueClasses = (value, lower) => {
	const numeric = NUMERIC_RE.exec(value);
	if (numeric !== null) {
		const unit = toLowerCaseIfNeeded(numeric[1]);
		if (unit === "%") return new Set(["percentage"]);
		// CSS Values 4 §5: a zero length may drop its unit, so a bare `0` is a
		// `<length>`; any other bare number is a `<number>`, which no slot takes.
		if (unit === "") return Number(value) === 0 ? new Set(["length"]) : null;
		return LENGTH_UNIT_RE.test(unit) ? new Set(["length"]) : null;
	}
	if (HEX_COLOR_RE.test(value)) return new Set(["color"]);
	// Before the call below, which a `url()` would answer first and decline.
	if (URL_RE.test(value)) return new Set(["url", "image"]);
	// A call that is a color rather than one that takes one: it fills a color
	// slot as surely as a hex does, and nothing else it could be.
	const open = value.indexOf("(");
	if (open > 0 && value.endsWith(")")) {
		return readsColorCall(value) ? new Set(["color"]) : null;
	}
	if (value.charCodeAt(0) === 0x22 || value.charCodeAt(0) === 0x27) {
		return new Set(["string"]);
	}
	if (!IDENT_RE.test(value)) return null;
	if (CSS_WIDE_KEYWORDS.has(lower)) return null;
	const classes = new Set(["custom-ident", "ident"]);
	if (COLOR_KEYWORDS.has(lower)) classes.add("color");
	return classes;
};

/**
 * The one slot of an order-free shorthand a component fills.
 * @param {string[]} longhands the family's longhands, in grammar order
 * @param {string} component one printed component
 * @returns {number} its index, or -1 where no slot takes it, or more than one
 */
const familySlotOf = (longhands, component) => {
	const lower = toLowerCaseIfNeeded(component);
	const classes = valueClasses(component, lower);
	if (classes === null) return -1;
	const negative = NEGATIVE_NUMBER_RE.test(component);
	let owner = -1;
	for (let i = 0; i < longhands.length; i++) {
		const longhand = longhands[i];
		const keywords = /** @type {string[]} */ (
			FAMILY_SLOT_KEYWORDS.get(longhand)
		);
		if (!keywords.includes(lower)) {
			if (negative && !NEGATIVE_ACCEPTING_PROPERTIES.has(longhand)) continue;
			const slot = /** @type {string[]} */ (FAMILY_SLOT_CLASSES.get(longhand));
			if (slot.every((name) => !classes.has(name))) continue;
		}
		if (owner !== -1) return -1;
		owner = i;
	}
	return owner;
};

/**
 * Which of a family's longhands each component of its shorthand fills, by the
 * same question `familyValue` asks the other way round. Null where any of them
 * is ambiguous or belongs to none, which is a value this cannot part.
 * @param {string[]} longhands the family's longhands, in grammar order
 * @param {string[]} components the shorthand value's top-level components
 * @returns {Map<string, string> | null} the value per longhand, or null
 */
const familySlots = (longhands, components) => {
	/** @type {Map<string, string>} */
	const filled = new Map();
	for (const component of components) {
		const owner = familySlotOf(longhands, component);
		// A slot written twice is a value the engine drops whole.
		if (owner === -1 || filled.has(longhands[owner])) return null;
		filled.set(longhands[owner], component);
	}
	return filled;
};

/**
 * Whether the target reads every slot of a shorthand, so one holding its own
 * initial can come out. A `text-decoration` slot the target does not read is
 * one the engine drops the whole declaration for.
 * @param {string} property the shorthand's lowercased property name
 * @returns {boolean} true when an initial slot may be dropped
 */
const shorthandSlotsReadable = (property) =>
	property !== "text-decoration" ||
	((S._targetAllows & ALLOWS_TEXT_DECORATION_COLOR_STYLE) !== 0 &&
		(S._targetAllows & ALLOWS_TEXT_DECORATION_THICKNESS) !== 0);

/**
 * Join a merged shorthand's slots the way the printer joins any two fragments:
 * a separator only where leaving it out would fuse the tokens either side, so
 * the merge writes what the same value authored by hand would print as.
 * @param {string[]} slots the values the shorthand spells, in order
 * @returns {string} the value they spell
 */
const joinSlots = (slots) => {
	let out = slots[0];
	for (let i = 1; i < slots.length; i++) {
		const slot = slots[i];
		if (wouldFuseTokens(out.charCodeAt(out.length - 1), slot, out)) {
			out += separatorAfter(out);
		}
		out += slot;
	}
	return out;
};

// The `margin` and `padding` properties, whose CSS 2.1 values every engine reads.
const CSS21_BOX_PROPERTIES = new Set([
	"margin",
	"margin-top",
	"margin-right",
	"margin-bottom",
	"margin-left",
	"padding",
	"padding-top",
	"padding-right",
	"padding-bottom",
	"padding-left"
]);

// A CSS 2.1 length or percentage, the units every engine has always read.
const CSS21_LENGTH_RE =
	/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:px|em|ex|in|cm|mm|pt|pc|%)?$/i;

/**
 * Whether a `margin` or `padding` value is one every engine reads: one to four
 * CSS 2.1 lengths or percentages (a unitless one only `0`), `auto` in a margin,
 * nothing negative in a padding.
 * @param {string} property a property of `CSS21_BOX_PROPERTIES`
 * @param {string} value its printed value
 * @returns {boolean} true when every engine reads the value
 */
const css21BoxValue = (property, value) => {
	const margin = property.startsWith("margin");
	const components = value.split(" ");
	const max = property.includes("-") ? 1 : 4;
	if (components.length > max) return false;
	for (const component of components) {
		if (margin && asciiCaseInsensitiveMatch(component, "auto")) continue;
		if (!CSS21_LENGTH_RE.test(component)) return false;
		if (!margin && component.charCodeAt(0) === CC_HYPHEN_MINUS) return false;
		const last = component.charCodeAt(component.length - 1);
		if (last >= 0x30 && last <= 0x39 && Number(component) !== 0) return false;
	}
	return true;
};

// What a `var(` opens with: a custom property's name, then its end or fallback.
const VAR_ARGUMENTS_RE =
	/var\(\s*--(?:[-\w]|[^\0-\u007F]|\\(?:[\da-f]{1,6}(?:\r\n|\s)?|[^\da-f\n\r\f]))*\s*(?:[,)]|$)/iy;

/**
 * Whether a value holding a substitution parses at all: no bracket closes
 * one it never opened, and no `!` stands in it (CSS Variables 1 §3).
 * @param {string} value the printed value
 * @returns {boolean} true when it does
 */
const closesWhatItOpens = (value) => {
	/** @type {number[]} */
	const closers = [];
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (
			cc === CC_QUOTATION_MARK ||
			cc === CC_APOSTROPHE ||
			cc === CC_REVERSE_SOLIDUS
		) {
			i = quotedTextEnd(value, i);
		} else if (cc === CC_LEFT_SQUARE || cc === CC_LEFT_CURLY) {
			closers.push(cc === CC_LEFT_SQUARE ? CC_RIGHT_SQUARE : CC_RIGHT_CURLY);
		} else if (cc === CC_LEFT_PARENTHESIS) {
			closers.push(CC_RIGHT_PARENTHESIS);
			if (
				i > 2 &&
				toLowerCaseIfNeeded(value.slice(i - 3, i)) === "var" &&
				(i === 3 || !isIdentCodePoint(value.charCodeAt(i - 4)))
			) {
				VAR_ARGUMENTS_RE.lastIndex = i - 3;
				if (!VAR_ARGUMENTS_RE.test(value)) return false;
			}
		} else if (
			cc === CC_EXCLAMATION ||
			((cc === CC_RIGHT_PARENTHESIS ||
				cc === CC_RIGHT_SQUARE ||
				cc === CC_RIGHT_CURLY) &&
				closers.pop() !== cc)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether some target browser is stated not to read a keyword of a property.
 * @param {string} property the property
 * @param {string} keyword the keyword, or any value: only a stated one answers
 * @returns {boolean} true when one drops the declaration
 */
const keywordUnread = (property, keyword) => {
	if (S._prefixBrowsers === null) return false;
	const since = valueSupportedFrom(
		`${property} ${toLowerCaseIfNeeded(keyword)}`
	);
	return since !== undefined && !readsAllStated(since);
};

/**
 * The keyword a property's `initial` stands for, where every target reads it.
 * @param {string} property the lowercased property name
 * @returns {string | undefined} the keyword, or undefined to keep `initial`
 */
const initialKeywordRead = (property) => {
	const keyword = getInitialValueKeywords().get(property);
	return keyword === undefined || keywordUnread(property, keyword)
		? undefined
		: keyword;
};

/**
 * Whether every target browser reads a later declaration's whole value, which
 * leaves an earlier one of the same property carrying nothing rather than
 * standing as its fallback. Only a value whose every construct is named in
 * `getValueSupportPacked()` answers yes: a keyword the property's own grammar
 * states, or one color function over numbers and named colors.
 * @param {string} property the printed property name
 * @param {string} value the later declaration's printed value
 * @returns {boolean} true when no target is left reading the earlier one
 */
const valueReadByTarget = (property, value) => {
	// No selection names no browser to answer for, so the earlier one stands
	// unless the option assumes each engine shipping today, read against below.
	if (S._prefixBrowsers === null && !S._dropOverriddenDeclarations) {
		return false;
	}
	// A selection naming a browser the tables do not cover answers for less than
	// the whole of it. Naming a browser states a target, which the option that
	// assumes one does not override, so this stands whatever it says.
	if (S._someBrowserUnanswered) return false;
	// A declaration holding a substitution is valid when parsed, whatever it
	// holds, so the cascade never falls back past it where every target reads it.
	const substitutions = heldSubstitutions(value);
	if (substitutions !== null) {
		if (!closesWhatItOpens(value)) return false;
		for (const name of substitutions) {
			if (!readsOverridingValue(valueSupportedFrom(name))) return false;
		}
		return true;
	}
	const open = value.indexOf("(");
	if (open === -1) {
		if (CSS21_BOX_PROPERTIES.has(property)) {
			return css21BoxValue(property, value);
		}
		if (property === "text-decoration") {
			const components = splitPrintedComponents(value);
			if (components.length > 1) return textDecorationRead(components);
		}
		return readsOverridingValue(
			valueSupportedFrom(`${property} ${toLowerCaseIfNeeded(value)}`)
		);
	}
	if (
		open === 0 ||
		value.includes("(", open + 1) ||
		value.charCodeAt(value.length - 1) !== CC_RIGHT_PARENTHESIS
	) {
		return false;
	}
	const fn = toLowerCaseIfNeeded(value.slice(0, open));
	if (!readsOverridingValue(valueSupportedFrom(fn))) return false;
	if (fn.endsWith("gradient")) {
		if (!LONE_IMAGE_PROPERTIES.has(property)) return false;
		// A one-stop gradient is CSS Images 4's, which not every engine reads yet.
		return gradientArgumentsRead(value.slice(open + 1, -1), 2);
	}
	if (!LONE_COLOR_PROPERTIES.has(property) || !readsColorCall(value)) {
		return false;
	}
	const args = /** @type {string[]} */ (
		value.slice(open + 1, -1).match(COLOR_ARGUMENT_RE)
	);
	for (const argument of args) {
		if (COLOR_NUMBER_RE.test(argument) || COLOR_HUE_RE.test(argument)) {
			continue;
		}
		// A hex of three or six digits is read wherever a color is; four and eight
		// state an alpha, which is the target's own question and not asked here.
		if (LONE_HEX_RE.test(argument)) {
			if (argument.length === 4 || argument.length === 7) continue;
			return false;
		}
		// A named color reaches as far as naming one does, bar the two that
		// arrived after the list and carry a row of their own.
		const lowered = toLowerCaseIfNeeded(argument);
		if (getColorNameToRgb().has(lowered) && !LATER_COLOR_NAMES.has(lowered)) {
			continue;
		}
		return false;
	}
	return true;
};

// The words a gradient's line, shape and position are written with, which
// every engine reading the gradient reads.
const GRADIENT_KEYWORDS = new Set([
	"at",
	"bottom",
	"center",
	"circle",
	"closest-corner",
	"closest-side",
	"currentcolor",
	"ellipse",
	"farthest-corner",
	"farthest-side",
	"from",
	"left",
	"right",
	"to",
	"top",
	"transparent"
]);

// A number, a length, a percentage or an angle, its unit captured.
const GRADIENT_AMOUNT_RE = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)([a-z]+|%)?$/i;

/**
 * Whether a target reading the gradient function reads all of its arguments: a
 * line, shape or position of keywords and amounts, and stops of a color every
 * engine names. A call inside, or an interpolation space, is not asked here.
 * @param {string} inner the printed arguments
 * @param {number} stopsNeeded how many color stops the arguments must hold
 * @returns {boolean} true when the target reads every one
 */
const gradientArgumentsRead = (inner, stopsNeeded) => {
	const args = splitTopLevelArguments(inner);
	let stops = 0;
	for (let index = 0; index < args.length; index++) {
		// A line, shape or position opens the list alone; a stop is one color
		// and its amounts. Anything else, an empty argument too, is invalid.
		if (args[index].trim() === "") return false;
		let words = 0;
		let colors = 0;
		for (const component of splitPrintedComponents(args[index].trim())) {
			const lowered = toLowerCaseIfNeeded(component);
			if (GRADIENT_KEYWORDS.has(lowered)) {
				if (lowered === "transparent" || lowered === "currentcolor") {
					colors++;
				} else {
					words++;
				}
				if (words !== 0 && (index !== 0 || colors !== 0)) return false;
				if (colors > 1) return false;
				continue;
			}
			const amount = GRADIENT_AMOUNT_RE.exec(lowered);
			if (amount !== null) {
				// A unit some target does not read drops the gradient there.
				const unit = amount[1];
				if (unit === undefined || unit === "%") continue;
				if (!readsOverridingValue(valueSupportedFrom(`unit ${unit}`))) {
					return false;
				}
				continue;
			}
			let color = false;
			if (LONE_HEX_RE.test(component)) {
				if (
					component.length !== 4 &&
					component.length !== 7 &&
					(S._targetAllows & ALLOWS_HEX_ALPHA) === 0
				) {
					return false;
				}
				color = true;
			} else if (
				getColorNameToRgb().has(lowered) &&
				!LATER_COLOR_NAMES.has(lowered)
			) {
				color = true;
			}
			if (!color || ++colors > 1 || words !== 0) return false;
		}
		if (colors !== 0) stops++;
	}
	return stops >= stopsNeeded;
};

/**
 * Whether every target reads a `text-decoration` naming more than its line: the
 * multi-value shorthand itself, and each slot's keyword, color or amount.
 * @param {string[]} components the value's top-level components
 * @returns {boolean} true when the target reads every one
 */
const textDecorationRead = (components) => {
	if ((S._targetAllows & ALLOWS_TEXT_DECORATION_COLOR_STYLE) === 0) {
		return false;
	}
	const filled = familySlots(
		/** @type {string[]} */ (FAMILY_LONGHANDS.get("text-decoration")),
		components
	);
	if (filled === null) return false;
	for (const [longhand, written] of filled) {
		if (
			longhand === "text-decoration-thickness" &&
			(S._targetAllows & ALLOWS_TEXT_DECORATION_THICKNESS) === 0
		) {
			return false;
		}
		const keywords = /** @type {string[]} */ (
			FAMILY_SLOT_KEYWORDS.get(longhand)
		);
		if (keywords.includes(toLowerCaseIfNeeded(written))) continue;
		// A color or an amount, read as a gradient's stop or length is.
		if (!gradientArgumentsRead(written, 0)) return false;
	}
	return true;
};

/**
 * A block's declarations known by their text alone, answering what the passes
 * below ask of the walk and the print: its nodes are indexes into the texts.
 */
class PrintedBlock {
	/**
	 * @param {string[]} texts the declarations as printed, each with its `;`
	 */
	constructor(texts) {
		this.texts = texts;
	}

	/**
	 * @returns {number} the type of every item, a declaration
	 */
	type() {
		return NodeType.Declaration;
	}

	/**
	 * @param {Node} node a declaration's index
	 * @returns {string} its property
	 */
	name(node) {
		const text = this.texts[node];
		return text.slice(0, text.indexOf(":"));
	}

	/**
	 * @param {Node} node a declaration's index
	 * @returns {string} its text
	 */
	get(node) {
		return this.texts[node];
	}

	/**
	 * @returns {undefined} nothing: no node of the walk printed it
	 */
	lookup() {
		return undefined;
	}
}

/**
 * Whether a declaration is `!important`.
 * @param {CssPath | PrintedBlock} path the accessor, or the block it is read from
 * @param {Node} node the declaration
 * @returns {boolean} true when it is
 */
const importantIn = (path, node) =>
	path instanceof PrintedBlock
		? PRINTED_IMPORTANT_RE.test(path.texts[node].slice(0, -1))
		: isImportant(node);

/**
 * Whether a later declaration of one property leaves an earlier one carrying
 * nothing: the cascade reads the later, and it writes every name the earlier
 * does.
 * @param {CssPath | PrintedBlock} path the accessor positioned on the rule
 * @param {Node} later the later declaration
 * @param {string} laterValue its printed value
 * @param {Node} earlier the earlier declaration of the same property
 * @param {string} earlierValue its printed value
 * @param {string} property the printed property both write
 * @param {boolean} names whether the property takes a `<custom-ident>` list
 * @param {boolean} keyframe whether the block is a keyframe
 * @returns {boolean} true when the earlier one is read for nothing
 */
const laterWriteWins = (
	path,
	later,
	laterValue,
	earlier,
	earlierValue,
	property,
	names,
	keyframe
) => {
	const important = importantIn(path, later);
	// An `!important` one a keyframe ignores stands over nothing.
	if (keyframe && important) return false;
	// An `!important` earlier one still wins over a later plain declaration,
	// which leaves the later dead rather than it.
	if (!important && importantIn(path, earlier)) return false;
	// A target that reads the later value everywhere is one nothing falls back
	// from, whatever the two values have in common.
	if (valueReadByTarget(property, laterValue)) return true;
	return names
		? coveredByLater(laterValue, earlierValue)
		: sameVocabulary(laterValue, earlierValue, property);
};

/**
 * @param {Node} node a printed rule
 * @param {RuleEntry} entry its entry
 * @returns {void}
 */
const setRuleEntry = (node, entry) => {
	const i = node;
	// Grown by pushing so it stays a fast holey array however far apart ids are,
	// and here rather than with the columns: only a print writes an entry.
	while (S._ruleEntries.length <= i) S._ruleEntries.push(undefined);
	if (S._ruleEntries[i] === undefined) {
		S._ruleEntryNodes[S._ruleEntryCount++] = i;
	}
	S._ruleEntries[i] = entry;
};

/**
 * Forget every entry set since the last call.
 * @returns {void}
 */
const clearRuleEntries = () => {
	for (let i = 0; i < S._ruleEntryCount; i++) {
		S._ruleEntries[S._ruleEntryNodes[i]] = undefined;
	}
	S._ruleEntryCount = 0;
};

// Whether a rule's prelude may join another's selector list. Answered only when
// a join asks - two adjacent rules printing the same block, which is rare - so
// the shape test does not run per rule.
const LIST_UNKNOWN = 0;
const LIST_YES = 1;
const LIST_NO = 2;
// Which shape answers it, kept because the parent it is read from is gone by the
// time a join asks.
const LIST_KIND_SELECTOR = 0;
const LIST_KIND_KEYFRAME = 1;
const LIST_KIND_NESTED = 2;

// Anything else standing in a block: it parts a run rather than joining one.
/** @type {(text: string) => RuleEntry} */
const opaqueEntry = (text) => ({
	text,
	prelude: -1,
	atRule: false,
	plain: false,
	listable: LIST_NO,
	listKind: LIST_KIND_SELECTOR,
	children: null,
	head: "",
	unordered: false,
	list: null,
	block: null,
	declarations: null
});

/**
 * Whether this rule's prelude may join another's selector list, running the
 * shape test the first time a join asks and remembering the answer.
 * @param {RuleEntry} entry a printed rule
 * @returns {boolean} true when its selectors may join a list
 */
const entryListable = (entry) => {
	if (entry.listable === LIST_UNKNOWN) {
		entry.listable = isJoinablePrelude(
			entryPrelude(entry),
			entry.listKind === LIST_KIND_KEYFRAME,
			entry.listKind === LIST_KIND_NESTED
		)
			? LIST_YES
			: LIST_NO;
	}
	return entry.listable === LIST_YES;
};

/**
 * A node's entry, or an opaque one where the text it printed is not the text the
 * block ended up carrying.
 * @param {Node} node a block item
 * @param {string} text the text the block carries for it
 * @returns {RuleEntry} its entry
 */
const ruleEntryOf = (node, text) => {
	const entry = S._ruleEntries[node];
	return entry !== undefined && entry.text === text ? entry : opaqueEntry(text);
};

// WHY: a selector every engine parses - compounds of a type, universal, class,
// id or attribute selector joined by a combinator, and nothing else. One
// selector an engine cannot parse invalidates the whole list, so joining a
// selector it keeps to one it drops loses the first: a pseudo it does not know,
// or a shape the parser passed through without validating. Widening this to the
// pseudos `mdn-data` names earns nothing a user downloads: over Bootstrap 5 it
// saves 195 raw bytes and costs one gzip byte, and which engine reads a pseudo
// is already `pseudosReadable`'s answer rather than this shape's.
const IDENT = String.raw`(?:--|-?(?:[A-Za-z_\u00A0-\uFFFF]|\\[\s\S]))(?:[-\w\u00A0-\uFFFF]|\\[\s\S])*`;
const STRING = String.raw`"(?:[^"\\]|\\[\s\S])*"|'(?:[^'\\]|\\[\s\S])*'`;
// The matchers Selectors 4 §6 defines, and only `i` after one: an engine that
// cannot read the `s` modifier drops the selector, and with it the list.
const ATTRIBUTE = String.raw`\[(?:${IDENT}\|)?${IDENT}(?:[~|^$*]?=(?:${IDENT}|${STRING})(?: [iI])?)?\]`;
// CSS whitespace: U+00A0 is an identifier's character, not a separator.
const SPACE = "[ \\t\\n\\f\\r]";
/**
 * A pattern matching the word in any ASCII case, where an `i` flag would make V8
 * case-fold the whole `\u00A0-\uFFFF` class too, costing milliseconds to compile.
 * @param {string} word a lowercase word
 * @returns {string} the pattern
 */
const anyCase = (word) =>
	word.replace(/[a-z]/g, (letter) => `[${letter}${letter.toUpperCase()}]`);
const LEGACY_ELEMENT_NAMES = [...LEGACY_PSEUDO_ELEMENTS].map(anyCase).join("|");
// A pseudo-class with no selector inside it: argument-less, or the `An+B` of an
// `:nth-*()`, whose grammar is closed - the one argument a shape may carry.
const PSEUDO_CLASS = String.raw`:(?!(?:${LEGACY_ELEMENT_NAMES})(?![-\w]))(?:(?:${[
	...NTH_PSEUDO_FUNCTIONS
]
	.map(anyCase)
	.join("|")})\(${SPACE}*(?:${anyCase("odd")}|${anyCase(
	"even"
)}|[-+]?(?:\d*[nN](?:${SPACE}*[-+]${SPACE}*\d+)?|\d+))${SPACE}*\)|[-\w]+(?![-\w(]))`;
// A pseudo-element ends the selector it is in: anything after it is no shape
// an engine parses.
const PSEUDO_ELEMENT = String.raw`(?:::[-\w]+|:(?:${LEGACY_ELEMENT_NAMES}))(?![-\w(])`;
const COMPOUND = `(?:\\*|${IDENT}|[.#]${IDENT}|${ATTRIBUTE})(?:[.#]${IDENT}|${ATTRIBUTE}|${PSEUDO_CLASS})*`;
const COMBINATOR = `(?:${SPACE}*[>+~]${SPACE}*|${SPACE}+)`;
const JOINABLE_SELECTOR_RE = new RegExp(
	`^(?:${COMPOUND}${COMBINATOR})*${COMPOUND}(?:${PSEUDO_ELEMENT})?$`
);

// The same, for a rule nested in another: `&` joins there because an engine that
// cannot read it cannot read the block holding it either, so both selectors are
// dropped together rather than one taking the other down.
const NESTED_COMPOUND = `(?:&(?:${COMPOUND})?|${COMPOUND})`;
const JOINABLE_NESTED_RE = new RegExp(
	`^(?:${NESTED_COMPOUND}${COMBINATOR})*${NESTED_COMPOUND}(?:${PSEUDO_ELEMENT})?$`
);

// A keyframe selector is a percentage or `to` - `from` is already printed `0%`.
// Its grammar is closed, so every one of them joins.
const JOINABLE_KEYFRAME_RE = /^(?:\d+(?:\.\d+)?%|to)$/i;

/**
 * Whether a printed prelude is a list of selectors every engine parses, so
 * another may be joined onto it without risking the whole list.
 * @param {string} prelude the printed prelude
 * @param {boolean} keyframe whether the rule sits in a `@keyframes`
 * @param {boolean} nested whether the rule sits in another qualified rule
 * @returns {boolean} true when it may be joined
 */
const isJoinablePrelude = (prelude, keyframe, nested) => {
	const shape = keyframe
		? JOINABLE_KEYFRAME_RE
		: nested
			? JOINABLE_NESTED_RE
			: JOINABLE_SELECTOR_RE;
	// One selector is the common case and needs no list built to walk it.
	if (prelude.includes(",")) {
		for (const one of splitSelectorList(prelude)) {
			if (!shape.test(one)) return false;
		}
	} else if (!shape.test(prelude)) {
		return false;
	}
	return keyframe || pseudosReadable(prelude);
};

// Whether the selection reads each pseudo spelling met, which is the same answer
// for every prelude carrying it and for every stylesheet built for it - so it is
// kept until the selection itself changes rather than cleared per print.
/** @type {Map<string, boolean>} */
const selectorReadMemo = new Map();
/** @type {(number[] | undefined)[] | null} */
let selectorReadFor = null;

/**
 * Whether every target browser reads every pseudo in a prelude. One selector an
 * engine cannot parse invalidates the whole list it is joined into, so a pseudo
 * no target is known to read keeps the selector out of one. An escape and a
 * quoted attribute value are stepped over: the `:` of `.sm\:flex` and of
 * `[href="a:b"]` starts no pseudo.
 * @param {string} prelude a printed prelude the shape accepted
 * @returns {boolean} true when the target reads all of them
 */
const pseudosReadable = (prelude) => {
	if (!prelude.includes(":")) return true;
	if (selectorReadFor !== S._prefixBrowsers) {
		selectorReadMemo.clear();
		selectorReadFor = S._prefixBrowsers;
	}
	for (let i = 0; i < prelude.length; i++) {
		PSEUDO_SCAN_PLAIN.lastIndex = i;
		PSEUDO_SCAN_PLAIN.test(prelude);
		i = PSEUDO_SCAN_PLAIN.lastIndex;
		if (i === prelude.length) break;
		const code = prelude.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
			continue;
		}
		if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < prelude.length; i++) {
				const inner = prelude.charCodeAt(i);
				if (inner === CC_REVERSE_SOLIDUS) i++;
				else if (inner === code) break;
			}
			continue;
		}
		if (code !== CC_COLON) continue;
		let end = i + 1;
		if (prelude.charCodeAt(end) === CC_COLON) end++;
		const from = end;
		IDENT_RUN.lastIndex = end;
		IDENT_RUN.test(prelude);
		end = IDENT_RUN.lastIndex;
		if (end === from) return false;
		// A pseudo taking an argument is a different entry from the bare one.
		const spelling = `${toLowerCaseIfNeeded(prelude.slice(i, end))}${
			prelude.charCodeAt(end) === CC_LEFT_PARENTHESIS ? "(" : ""
		}`;
		let reads = selectorReadMemo.get(spelling);
		if (reads === undefined) {
			// A pseudo-element reads with one colon as well as two, and the table
			// carries whichever spelling the standard names.
			const since =
				getSelectorSupportedFrom().get(spelling) ||
				(spelling.charCodeAt(1) === CC_COLON
					? undefined
					: getSelectorSupportedFrom().get(`:${spelling}`));
			// A pseudo the table does not name is one no engine is known to parse -
			// a vendor spelling, a CSS-modules one, or simply newer than the data -
			// and no selection makes it safe, so this precedes the target check.
			reads =
				since !== undefined &&
				(S._prefixBrowsers === null
					? readByEveryEngine(since)
					: readsAll(since));
			selectorReadMemo.set(spelling, reads);
		}
		if (!reads) return false;
		i = end - 1;
	}
	return true;
};

/**
 * Where a piece a walk over a printed block reads whole ends: an escape, or an
 * unquoted `url()`, whose body is the token's rather than CSS to read.
 * @param {string} body the printed text
 * @param {number} i index of a backslash or a `u` outside any string
 * @returns {number} index of the piece's last character, or `i` where none starts
 */
const printedPieceEnd = (body, i) => {
	if (body.charCodeAt(i) === CC_REVERSE_SOLIDUS) return i + 1;
	UNQUOTED_URL_START_RE.lastIndex = i;
	const before = body.charCodeAt(i - 1);
	if (isIdentCodePoint(before) || !UNQUOTED_URL_START_RE.test(body)) {
		return i;
	}
	// An escaped code point, or the whitespace ending a hex escape, carries the
	// ident before on: `a\"url(` is the function `a"url(`, not a url.
	if (
		(!isNewline(before) && isEscapedAt(body, i - 1)) ||
		(isAsciiWhitespace(before) && endsWithEscapeTerminator(body.slice(0, i)))
	) {
		return i;
	}
	let end = UNQUOTED_URL_START_RE.lastIndex;
	while (end < body.length && body.charCodeAt(end) !== CC_RIGHT_PARENTHESIS) {
		if (body.charCodeAt(end) === CC_REVERSE_SOLIDUS) end++;
		end++;
	}
	return end;
};

/**
 * The properties a printed block declares at its top level. A nested rule is not
 * one, and neither is anything inside a string, a call or a block.
 * @param {string} body the block's text, its braces excluded
 * @returns {Set<string>} the property names, lowercased
 */
const blockProperties = (body) => {
	/** @type {Set<string>} */
	const out = new Set();
	let depth = 0;
	let quote = 0;
	let start = 0;
	let colon = -1;
	let block = false;
	for (let i = 0; i < body.length; i++) {
		const cc = body.charCodeAt(i);
		if (quote !== 0) {
			if (cc === CC_REVERSE_SOLIDUS) {
				i++;
			} else if (cc === quote) {
				quote = 0;
			}
			continue;
		}
		if (cc === CC_REVERSE_SOLIDUS || (cc | 0x20) === CC_LOWER_U) {
			i = printedPieceEnd(body, i);
			continue;
		}
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			quote = cc;
		} else if (
			cc === CC_LEFT_PARENTHESIS ||
			cc === CC_LEFT_SQUARE ||
			cc === CC_LEFT_CURLY
		) {
			if (depth === 0 && cc === CC_LEFT_CURLY) block = true;
			depth++;
		} else if (
			cc === CC_RIGHT_PARENTHESIS ||
			cc === CC_RIGHT_SQUARE ||
			cc === CC_RIGHT_CURLY
		) {
			depth--;
		} else if (depth === 0) {
			if (cc === CC_COLON && colon === -1) {
				colon = i;
			} else if (cc === CC_SEMICOLON) {
				if (colon !== -1 && !block) {
					out.add(toLowerCaseIfNeeded(body.slice(start, colon)));
				}
				start = i + 1;
				colon = -1;
				block = false;
			}
		}
	}
	if (colon !== -1 && !block) {
		out.add(toLowerCaseIfNeeded(body.slice(start, colon)));
	}
	return out;
};

// The `!important` a printed declaration ends in, whatever it was written as.
// An even run of `\` before the `!` escapes only itself.
const PRINTED_IMPORTANT_RE =
	/(?<=(?:^|[^\\])(?:\\\\)*)![\t\n\r\f ]*important$/i;

/** @type {Map<string, { most: number, words: Set<string> }>} */
const prefixedPropertyReads = new Map();

/**
 * Whether no engine reads a value of a property that has vendor spellings, so
 * the declaration wins over none of them. Only what its grammar rules out
 * answers yes; a call, a string or an escape is not looked into.
 * @param {string} property the property, by its standard name
 * @param {string} value its value, as printed
 * @returns {boolean} true when the declaration is one every engine drops
 */
const neverReadValue = (property, value) => {
	if (value.length === 0) return true;
	let known = prefixedPropertyReads.get(property);
	if (known === undefined) {
		const stated = getPrefixedPropertyReads().get(property);
		if (stated === undefined) return false;
		const [most, ...words] = stated.split(" ");
		known = { most: Number(most), words: new Set(words) };
		prefixedPropertyReads.set(property, known);
	}
	if (CSS_WIDE_KEYWORDS.has(toLowerCaseIfNeeded(value))) return false;
	if (containsSubstitutionFunction(value)) return false;
	const { most, words: reads } = known;
	// A string is one component whatever it holds and whatever it touches.
	const plain = /["']/.test(value)
		? value.replace(STRING_OR_COMMENT_RE, (one) =>
				one.charCodeAt(0) === CC_REVERSE_SOLIDUS ? one : " string() "
			)
		: value;
	for (const item of valueItems(plain)) {
		let count = 0;
		for (const component of splitPrintedComponents(item)) {
			if (component === "/") continue;
			count++;
			if (URL_RE.test(component)) {
				if (!reads.has("<url>") && !reads.has("<image>")) return true;
				continue;
			}
			if (component === "string()" && !reads.has("<string>")) return true;
			if (/["'()\\/]/.test(component)) continue;
			if (WORD_COMPONENT_RE.test(component)) {
				// A vendor keyword is some engine's own.
				if (component.charCodeAt(0) === CC_HYPHEN_MINUS) continue;
				const word = toLowerCaseIfNeeded(component);
				if (
					!reads.has(word) &&
					!(value.includes("/") && reads.has(`/${word}`)) &&
					!reads.has("<custom-ident>") &&
					!reads.has("<ident>") &&
					!(reads.has("<color>") && COLOR_KEYWORDS.has(word))
				) {
					return true;
				}
				continue;
			}
			if (!literalMayRead(component, reads)) return true;
		}
		if (count > most) return true;
	}
	return false;
};

/**
 * Whether a property may read a number, a dimension or a hash.
 * @param {string} component the component, as printed
 * @param {Set<string>} reads what the property can hold
 * @returns {boolean} false when no engine reads it
 */
const literalMayRead = (component, reads) => {
	if (component.charCodeAt(0) === CC_NUMBER_SIGN) return reads.has("<color>");
	const number = NUMERIC_RE.exec(component);
	if (number === null) return true;
	const unit = toLowerCaseIfNeeded(number[1]);
	if (unit === "%") return reads.has("<percentage>");
	if (unit === "s" || unit === "ms") return reads.has("<time>");
	if (unit !== "") {
		return LENGTH_UNIT_NAMES.has(unit) ? reads.has("<length>") : true;
	}
	return (
		reads.has("<number>") ||
		reads.has("<integer>") ||
		(Number(component) === 0 && (reads.has("<length>") || reads.has("<angle>")))
	);
};

/**
 * Whether a vendor spelling carries nothing beside the property it copies. An
 * engine still reading the vendor name as an alias cascades the two as one
 * property, so it is dead only behind a twin that wins, or behind one of the
 * same importance saying the same thing with nothing writing it in between.
 * @param {string[]} texts what the block's children print
 * @param {number} i where the vendor spelling stands among them
 * @param {string} base the property it copies
 * @param {(at: number) => boolean} importantAt whether the declaration there is `!important`
 * @param {number | undefined} importantBase where the property's last `!important` write stands
 * @param {number | undefined} plainBase where its last other write stands
 * @param {Set<number> | null} superseded the children already dropped
 * @returns {boolean} true when it is dead
 */
const vendorCopyDead = (
	texts,
	i,
	base,
	importantAt,
	importantBase,
	plainBase,
	superseded
) => {
	/**
	 * @param {number} at where a write of the property stands
	 * @returns {string} its value
	 */
	const valueAt = (at) => printedValue(texts[at], texts[at].indexOf(":"));
	/**
	 * @param {number} at where a write of the property stands
	 * @returns {boolean} whether every target reads it, as far as is known
	 */
	const reads = (at) => {
		const value = valueAt(at);
		return !keywordUnread(base, value) && !neverReadValue(base, value);
	};
	const important = importantAt(i);
	if (!important && importantBase !== undefined && reads(importantBase)) {
		return true;
	}
	const twin = important ? importantBase : plainBase;
	if (twin === undefined) return false;
	const value = valueAt(i);
	const same = valueAt(twin) === value;
	if (twin > i) return same || reads(twin);
	if (!same) return false;
	const canonical = canonicalProperty(base);
	for (let k = twin + 1; k < i; k++) {
		const text = texts[k];
		if (
			text.length === 0 ||
			text.charCodeAt(text.length - 1) === CC_RIGHT_CURLY ||
			(superseded !== null && superseded.has(k)) ||
			importantAt(k) !== important
		) {
			continue;
		}
		const colon = text.indexOf(":");
		const property = canonicalProperty(printedProperty(text, colon));
		if (property === canonical && printedValue(text, colon) === value) continue;
		if (orderMatters(canonical, property)) return false;
	}
	return true;
};

/**
 * The vendor spellings a target needs beside what a block still writes, the last
 * write of each: with one gone, a later print would write the property's own
 * value there. One a copy was folded into carries that copy.
 * @param {string[]} texts what the block's children print
 * @param {(i: number) => boolean} gone whether the child there is dropped already
 * @returns {Set<number>} where they stand
 */
const neededVendorCopies = (texts, gone) => {
	/** @type {Set<number>} */
	const out = new Set();
	if (S._prefixing === null) return out;
	/** @type {Map<string, number> | null} */
	let copies = null;
	for (let i = 0; i < texts.length; i++) {
		const text = texts[i];
		if (
			text.charCodeAt(0) !== CC_HYPHEN_MINUS ||
			text.charCodeAt(1) === CC_HYPHEN_MINUS ||
			text.charCodeAt(text.length - 1) === CC_RIGHT_CURLY
		) {
			continue;
		}
		const property = printedProperty(text, text.indexOf(":"));
		const base = prefixedPropertyName(property);
		if (base === undefined) continue;
		const needed = neededPrefixes(getPrefixedProperties(), base);
		if (needed === null || !needed.has(property)) continue;
		if (copies === null) copies = new Map();
		copies.set(property, i);
	}
	if (copies === null) return out;
	/** @type {Set<string>} */
	const standing = new Set();
	for (let i = 0; i < texts.length; i++) {
		if (texts[i].length === 0 || gone(i)) continue;
		standing.add(printedProperty(texts[i], texts[i].indexOf(":")));
	}
	for (const name of standing) {
		if (name.charCodeAt(0) === CC_HYPHEN_MINUS) continue;
		const needed = neededPrefixes(getPrefixedProperties(), name);
		if (needed === null) continue;
		for (const spelling of needed) {
			const own = copies.get(spelling);
			if (own !== undefined) {
				out.add(own);
				continue;
			}
			const canonical = canonicalProperty(name);
			const vendor = spelling.slice(0, spelling.indexOf("-", 1) + 1);
			for (const [property, i] of copies) {
				if (
					property.startsWith(vendor) &&
					orderMatters(canonicalProperty(property), canonical)
				) {
					out.add(i);
				}
			}
		}
	}
	return out;
};

/**
 * `vendorCopyDead` over the declarations a block prints, for the passes that
 * read a block before the prefix pass drops anything from it.
 * @param {string[]} texts what the block's children print
 * @param {Set<number> | null} superseded the children already dropped
 * @returns {(i: number) => boolean} whether the prefix pass drops the one there
 */
const vendorCopyDrops = (texts, superseded) => {
	/** @type {Map<string, number> | null} */
	let plainAt = null;
	/** @type {Map<string, number>} */
	const importantAt = new Map();
	/**
	 * @param {number} at a declaration's index
	 * @returns {boolean} whether it is `!important`
	 */
	const isImportant = (at) => PRINTED_IMPORTANT_RE.test(texts[at].slice(0, -1));
	return (i) => {
		const text = texts[i];
		if (S._prefixing === null || text.charCodeAt(0) !== CC_HYPHEN_MINUS) {
			return false;
		}
		const property = printedProperty(text, text.indexOf(":"));
		const base = prefixedPropertyName(property);
		if (base === undefined || !prefixedPropertyRemovable(base, property)) {
			return false;
		}
		if (plainAt === null) {
			plainAt = new Map();
			for (let at = 0; at < texts.length; at++) {
				const one = texts[at];
				if (
					one.length === 0 ||
					one.charCodeAt(one.length - 1) === CC_RIGHT_CURLY ||
					(superseded !== null && superseded.has(at))
				) {
					continue;
				}
				(isImportant(at) ? importantAt : plainAt).set(
					printedProperty(one, one.indexOf(":")),
					at
				);
			}
		}
		return vendorCopyDead(
			texts,
			i,
			base,
			isImportant,
			importantAt.get(base),
			plainAt.get(base),
			superseded
		);
	};
};

/**
 * The declarations one printed block holds, each as the whole of what it is
 * written as. Built on the same walk `blockProperties` makes, since what a
 * declaration is here is the same question. Null where the block holds anything
 * else - a nested rule of its own, whose declarations are read at its place
 * rather than at the block's.
 * @param {string} body the block's printed body, between its braces
 * @returns {PrintedDeclaration[] | null} the declarations, in order, or null
 */
const blockDeclarations = (body) => {
	/** @type {PrintedDeclaration[]} */
	const out = [];
	// The closer each open block waits for: §5.4.8 ends a block only on its own,
	// so the `]` of `f(]` is a token inside the call and leaves the depth alone.
	/** @type {number[]} */
	const closers = [];
	let depth = 0;
	let quote = 0;
	let start = 0;
	let colon = -1;
	let block = false;
	/**
	 * @param {number} end where the declaration ends
	 * @returns {boolean} true where it is one, or nothing at all
	 */
	const take = (end) => {
		// A printed block holds no empty declaration - the printer drops those -
		// so anything without a value is a block this cannot answer for. Only a
		// custom property's value may be a `{}` block.
		if (colon === -1 || (block && !body.startsWith("--", start))) return false;
		out.push({
			property: toLowerCaseIfNeeded(body.slice(start, colon)),
			value: body.slice(colon + 1, end),
			text: body.slice(start, end)
		});
		return true;
	};
	for (let i = 0; i < body.length; i++) {
		const cc = body.charCodeAt(i);
		if (quote !== 0) {
			if (cc === CC_REVERSE_SOLIDUS) {
				i++;
			} else if (cc === quote) {
				quote = 0;
			}
			continue;
		}
		if (cc === CC_REVERSE_SOLIDUS || (cc | 0x20) === CC_LOWER_U) {
			i = printedPieceEnd(body, i);
			continue;
		}
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			quote = cc;
		} else if (
			cc === CC_LEFT_PARENTHESIS ||
			cc === CC_LEFT_SQUARE ||
			cc === CC_LEFT_CURLY
		) {
			if (depth === 0 && cc === CC_LEFT_CURLY) block = true;
			// `)` follows `(`, and `]` and `}` stand two past `[` and `{`.
			closers[depth++] = cc + (cc === CC_LEFT_PARENTHESIS ? 1 : 2);
		} else if (
			cc === CC_RIGHT_PARENTHESIS ||
			cc === CC_RIGHT_SQUARE ||
			cc === CC_RIGHT_CURLY
		) {
			if (depth !== 0 && closers[depth - 1] === cc) depth--;
		} else if (depth === 0) {
			if (cc === CC_COLON && colon === -1) {
				colon = i;
			} else if (cc === CC_SEMICOLON) {
				if (!take(i)) return null;
				start = i + 1;
				colon = -1;
				block = false;
			}
		}
	}
	return take(body.length) ? out : null;
};

/**
 * Whether two ranges of two strings read the same, without cutting either out.
 * @param {string} a the first string
 * @param {number} aStart where its range starts
 * @param {number} aEnd where its range ends
 * @param {string} b the second string
 * @param {number} bStart where its range starts
 * @param {number} bEnd where its range ends
 * @returns {boolean} true when the two ranges are equal
 */
const rangesEqual = (a, aStart, aEnd, b, bStart, bEnd) => {
	const length = aEnd - aStart;
	if (length !== bEnd - bStart) return false;
	// A long range, as a printed block body is, takes one builtin call where
	// the loop makes two a character in unoptimized code.
	if (length > 8) return a.startsWith(b.slice(bStart, bEnd), aStart);
	for (let i = 0; i < length; i++) {
		if (a.charCodeAt(aStart + i) !== b.charCodeAt(bStart + i)) return false;
	}
	return true;
};

/**
 * A rule's prelude, read from where a join holds it.
 * @param {RuleEntry} entry the rule
 * @returns {string} its prelude, as printed
 */
const entryPrelude = (entry) =>
	entry.list === null ? entry.text.slice(0, entry.prelude) : entry.list;

/**
 * Whether two rules' blocks say the same, each read from where it is held.
 * @param {RuleEntry} a one rule
 * @param {RuleEntry} b another
 * @returns {boolean} true when the blocks are equal
 */
const blocksEqual = (a, b) => {
	const aText = a.block === null ? a.text : a.block;
	const aStart = a.block === null ? a.prelude : 0;
	const bText = b.block === null ? b.text : b.block;
	const bStart = b.block === null ? b.prelude : 0;
	return rangesEqual(aText, aStart, aText.length, bText, bStart, bText.length);
};

// A layer with no name: the one at-rule prelude that is not the same rule twice.
const ANONYMOUS_LAYER_RE = /^@layer[ \t\n\r\f]*$/i;

/**
 * Whether a prelude opens a layer of its own rather than naming one, which no
 * join may treat as the same rule written twice. The plain spelling answers
 * from the regexp, and only a prelude carrying a backslash is read again.
 * @param {string} prelude the printed prelude, `@` included
 * @returns {boolean} true for an anonymous `@layer`
 */
const isAnonymousLayerPrelude = (prelude) => {
	if (ANONYMOUS_LAYER_RE.test(prelude)) return true;
	if (!prelude.includes("\\")) return false;
	const match = AT_RULE_NAME_RE.exec(prelude);
	return (
		match !== null &&
		atKeyword(match[1]) === "layer" &&
		trimCssWhiteSpace(prelude.slice(match[0].length)).length === 0
	);
};

/**
 * Join two adjacent at-rules of one prelude into one that holds the children of
 * both, those meeting at the seam offered the same join.
 * @param {RuleEntry} before the earlier rule
 * @param {RuleEntry} entry the later rule
 * @param {boolean} owned whether `before` is this run's own accumulator, whose
 * children may be extended rather than copied
 * @returns {RuleEntry | null} the one rule, or `null` when they do not join
 */
const joinAtRuleEntries = (before, entry, owned) => {
	const beforePrelude = entryPrelude(before);
	// CSS Cascade 5 §6.4.1: every `@layer {` opens a layer of its own, and a
	// later layer beats an earlier one whatever the selectors say - so joining
	// the two hands the block back to specificity.
	if (isAnonymousLayerPrelude(beforePrelude)) return null;
	// An at-rule's entry always lists its children, opaque ones included.
	const beforeChildren = /** @type {RuleEntry[]} */ (before.children);
	const children = /** @type {RuleEntry[]} */ (entry.children);
	// An empty block can be the whole point of the rule - `@layer a{}` declares
	// where the layer sits in the cascade - so it is never folded away.
	if (beforeChildren.length === 0 || children.length === 0) return null;
	// A run of them extends one array rather than copying a growing one.
	const joined = owned ? beforeChildren : [...beforeChildren];
	let at = joined.length - 1;
	// Whether the seam reached back past the last child, so the head names text
	// that is gone.
	let refolded = false;
	// A list either side already carries concatenated is still one to settle,
	// so the block it lands in says so too.
	let unordered = before.unordered || entry.unordered;
	// The same block twice is one block: nothing stands between them, so the
	// later copy only restates what the earlier already says.
	let from = children.length;
	/** @type {RuleEntry | null} */
	let tail = null;
	if (
		!rangesEqual(
			before.text,
			before.prelude,
			before.text.length,
			entry.text,
			entry.prelude,
			entry.text.length
		)
	) {
		// Both sides are joined already, so the pair meeting at the seam is the
		// one new adjacency. A run whose blocks nest one block each grows the
		// last child every join, which this run then owns as it owns the block.
		const seam = joinRuleEntries(
			joined[at],
			children[0],
			owned && S._joinedTails.get(before) === joined[at]
		);
		from = seam === null ? 0 : 1;
		// The seam concatenates like any other join, and is noted rather than
		// ordered: ordering each as it is made re-reads a list still growing.
		// `settleJoinedSeams` orders it where the run ends.
		if (
			seam === null &&
			!children[0].atRule &&
			getCompressionPlugin().ruleWrittenAgain(joined[at], children[0])
		) {
			S._childTextReads.delete(joined);
			joined[at] = children[0];
			from = 1;
			refolded = true;
		}
		if (seam !== null) {
			S._childTextReads.delete(joined);
			joined[at] = seam;
			unordered = unordered || seam.unordered;
			// A seam that joined two blocks can now print what the child before it
			// does, which makes that pair one more adjacency to offer the join.
			while (at > 0) {
				const folded = joinRuleEntries(joined[at - 1], joined[at], false);
				if (folded === null) break;
				joined.splice(at - 1, 2, folded);
				at--;
				unordered = unordered || folded.unordered;
				refolded = true;
			}
			// An at-rule join writes a new entry, which no other block holds.
			if (from === children.length && joined[at].atRule) tail = joined[at];
		}
	}
	let head = refolded ? joinedHead(joined) : before.head;
	// Whatever the join leaves before the new last child joins the head, which
	// is why a run costs what it adds rather than what it has.
	if (from < children.length) {
		head += joined[at].text;
		for (let i = from; i < children.length - 1; i++) head += children[i].text;
	}
	for (let i = from; i < children.length; i++) joined.push(children[i]);
	// The same rule twice in a block is read once: the later writes the same
	// declarations to the same elements and wins the tie.
	if (from < children.length && S._transforms.removeDeadRules) {
		const added = children.length - from;
		const repeated = dropRepeatedChildren(joined, added);
		// A repeat drop shortens the run, never the appended tail it read.
		const dropped =
			dropOverriddenDeclarations(joined, Math.min(added, joined.length)) ||
			repeated;
		if (dropped) {
			head = joinedHead(joined);
			// The drop leaves two children side by side and joins them, which is a
			// seam of its own - read back off the children rather than through the
			// boolean the drop answers with.
			unordered = unordered || anyUnordered(joined);
		}
	}
	/** @type {RuleEntry} */
	const merged = {
		text: joinedBlockText(beforePrelude, head, joined),
		prelude: before.prelude,
		atRule: true,
		plain: false,
		listable: LIST_NO,
		listKind: LIST_KIND_SELECTOR,
		children: joined,
		head,
		unordered,
		list: beforePrelude,
		block: null,
		declarations: null
	};
	if (tail !== null) S._joinedTails.set(merged, tail);
	return merged;
};

/**
 * Join two adjacent qualified rules of one selector into one that holds the
 * declarations of both, those the later one replaces dropped.
 * @param {RuleEntry} before the earlier rule
 * @param {RuleEntry} entry the later rule, its block another one
 * @returns {RuleEntry | null} the one rule, or `null` when they do not join
 */
const joinSelectorBlocks = (before, entry) => {
	// Declarations after a nested rule are the implicit `& {...}` the engine
	// builds for them, which is a rule the sheet did not have.
	if (!before.plain) return null;
	const beforePrelude = entryPrelude(before);
	const rest = entry.text.slice(entry.prelude + 1, -1);
	// One block holds a property once, so two blocks join only where the later
	// declaration is one the earlier could not have been read behind.
	const earlier =
		before.declarations === null
			? blockDeclarations(before.text.slice(before.prelude + 1, -1))
			: before.declarations;
	if (earlier === null) return null;
	// Each join reads and orders the whole block again, so a run of them stops
	// growing one past a bound and starts the next: two rules are as good.
	if (earlier.length >= JOINED_DECLARATIONS_LIMIT) return null;
	// The later block's declarations, and only where it holds nothing else: a
	// nested rule leaves the properties readable but not their values.
	const later = S._transforms.removeDeadRules ? blockDeclarations(rest) : null;
	const names =
		later === null
			? blockProperties(rest)
			: new Set(later.map((one) => one.property));
	/** @type {Set<number>} */
	const dropped = new Set();
	for (const [at, one] of earlier.entries()) {
		for (const other of names) {
			if (one.property === other) {
				/** @type {string | null} */
				let value = null;
				// The last of that property, not the first: it is what the later
				// block leaves standing, and a `revert` there reads back to it.
				if (later !== null) {
					for (const held of later) {
						if (held.property === other) value = held.value;
					}
				}
				// An `!important` earlier declaration still wins, so it is not
				// behind the later one at all.
				if (
					value === null ||
					PRINTED_IMPORTANT_RE.test(one.text) ||
					!sameVocabulary(value.trim(), one.value.trim(), one.property)
				) {
					return null;
				}
				dropped.add(at);
				continue;
			}
			if (
				one.property === "all" ||
				other === "all" ||
				one.property.startsWith(`${other}-`) ||
				other.startsWith(`${one.property}-`)
			) {
				return null;
			}
		}
	}
	const kept =
		dropped.size === 0 ? earlier : earlier.filter((_, at) => !dropped.has(at));
	const added =
		later !== null ? later : rest.length === 0 ? [] : blockDeclarations(rest);
	/** @type {PrintedDeclaration[] | null} */
	let declarations = null;
	let joined;
	// Carried as a list only where reading the joined text back would split it
	// the same way, which a quote the split reads as left open would not.
	if (
		added === null ||
		!lastDeclarationCloses(added) ||
		(before.declarations === null && !lastDeclarationCloses(earlier))
	) {
		const keptText = joinDeclarationTexts(kept);
		joined = orderJoinedBody(
			keptText.length === 0 || rest.length === 0
				? keptText + rest
				: settleJoinedBody(`${keptText};${rest}`),
			before.plain && entry.plain
		);
	} else {
		declarations = orderJoinedDeclarations(
			kept.length === 0 || added.length === 0
				? [...kept, ...added]
				: settleJoinedDeclarations([...kept, ...added]),
			before.plain && entry.plain
		);
		// Each block already dropped the `;` its own `}` made redundant, so the
		// one that is no longer last needs it back.
		joined = joinDeclarationTexts(declarations);
	}
	return {
		text: `${beforePrelude}{${joined}}`,
		prelude: before.prelude,
		atRule: false,
		plain: entry.plain,
		// The same prelude answers the same way, so the join carries the state it
		// is in rather than resolving it - unless the block it took on is not one
		// a list may lend its selectors to.
		listable: entry.plain ? before.listable : LIST_NO,
		listKind: before.listKind,
		children: null,
		head: "",
		// The two preludes are equal, so the list this keeps is the one `before`
		// already carried - settled or not.
		unordered: before.unordered,
		list: beforePrelude,
		block: null,
		declarations
	};
};

/**
 * Join two adjacent rules into one. A qualified rule keeps its block and gathers
 * the other's selectors; an at-rule keeps its prelude and gathers the other's
 * block - the block of a condition the sheet already opened once, whose own
 * rules then meet at the seam and are offered the same join.
 * @param {RuleEntry} before the earlier rule
 * @param {RuleEntry} entry the later rule
 * @param {boolean} owned whether `before` is this run's own accumulator, whose
 * children may be extended rather than copied
 * @returns {RuleEntry | null} the one rule, or `null` when they do not join
 */
/**
 * The one declaration a block child is, or null for a rule or an at-rule.
 * @param {RuleEntry} child one child of a joined block
 * @returns {PrintedDeclaration | null} the declaration it writes
 */
const childDeclaration = (child) => {
	if (child.prelude !== -1 || child.atRule) return null;
	const text = child.text.endsWith(";") ? child.text.slice(0, -1) : child.text;
	const declarations = blockDeclarations(text);
	return declarations !== null && declarations.length === 1
		? declarations[0]
		: null;
};

/**
 * Take back each declaration a later one a join appended overrides: the same
 * property, with only declarations between, which the later one wins against
 * unless the earlier is `!important` or a fallback the later may not be read in.
 * @param {RuleEntry[]} joined the joined block's children, in order
 * @param {number} added how many of them the join appended
 * @returns {boolean} true when any earlier declaration was taken back
 */
const dropOverriddenDeclarations = (joined, added) => {
	let dropped = false;
	for (let i = joined.length - added; i < joined.length; i++) {
		const later = childDeclaration(joined[i]);
		if (later === null) continue;
		for (let j = i - 1; j >= 0; j--) {
			const earlier = childDeclaration(joined[j]);
			if (earlier === null) break;
			if (earlier.property !== later.property) continue;
			if (
				!PRINTED_IMPORTANT_RE.test(earlier.text) &&
				sameVocabulary(later.value.trim(), earlier.value.trim(), later.property)
			) {
				joined.splice(j, 1);
				i--;
				dropped = true;
			}
			break;
		}
	}
	return dropped;
};

/**
 * Take back each child an identical later one makes dead, reading only the ones
 * a join has just appended. A child whose place is what it says is never one.
 * @param {RuleEntry[]} joined the joined block's children, in order
 * @param {number} added how many of them the join appended
 * @returns {boolean} true when any earlier child was taken back
 */
const dropRepeatedChildren = (joined, added) => {
	let dropped = false;
	let i = joined.length - added;
	// The texts of every child before `i`, so one no earlier child repeats is
	// told so without reading them all again.
	let earlier = childTexts(joined, i);
	while (i < joined.length) {
		const text = joined[i].text;
		if (!earlier.has(text) || namesPositionalAtRule(text)) {
			earlier.add(text);
			i++;
			continue;
		}
		let j = i - 1;
		while (joined[j].text !== text) j--;
		joined.splice(j, 1);
		dropped = true;
		i--;
		// The two the drop leaves side by side meet here for the first time, and
		// the join that takes them leaves the pair before that one meeting too.
		let at = j;
		while (at > 0 && at < joined.length) {
			const merged = joinRuleEntries(joined[at - 1], joined[at], false);
			if (merged === null) break;
			joined[at - 1] = merged;
			joined.splice(at, 1);
			// The drop was at or before `i`, and so is each join walking back from it.
			i--;
			at--;
		}
		i++;
		// The drop and the joins rewrote children before `i`, which a splice
		// already pays for reading.
		S._childTextReads.delete(joined);
		earlier = childTexts(joined, i);
	}
	S._childTextReads.set(joined, { texts: earlier, count: joined.length });
	return dropped;
};

/**
 * The texts of a block's first children, read on from those of the children
 * the last drop of the same block read.
 * @param {RuleEntry[]} joined the block's children, in order
 * @param {number} end how many of them to read
 * @returns {Set<string>} their texts
 */
const childTexts = (joined, end) => {
	const read = S._childTextReads.get(joined);
	const known = read !== undefined && read.count <= end;
	/** @type {Set<string>} */
	const texts = known ? read.texts : new Set();
	for (let i = known ? read.count : 0; i < end; i++) {
		texts.add(joined[i].text);
	}
	return texts;
};

/**
 * What a joined block says up to its last child, which is held apart so the `;`
 * a `}` makes redundant is dropped from it alone.
 * @param {RuleEntry[]} joined the joined block's children, in order
 * @returns {string} the text of every child but the last
 */
const joinedHead = (joined) => {
	let head = "";
	for (let i = 0; i < joined.length - 1; i++) head += joined[i].text;
	return head;
};

/**
 * The text a joined block prints. Each block dropped the `;` its own `}` made
 * redundant; the one that is no longer last brings its own back, so the joined
 * body drops it again - only the last child can end in one.
 * @param {string} prelude the block's prelude, as printed
 * @param {string} head the text of every child but the last
 * @param {RuleEntry[]} joined the joined block's children, in order
 * @returns {string} the rule the block prints as
 */
const joinedBlockText = (prelude, head, joined) => {
	const last = joined[joined.length - 1];
	let lastText = last.text;
	// Read off the block where a join holds one: the text before it is a list a
	// run of joins is still growing, which reading any of the text flattens. An
	// at-rule ends in its `}`, and is a block a run may be growing too.
	if (last.block !== null || last.atRule) {
		return `${prelude}{${head}${lastText}}`;
	}
	while (
		lastText.length !== 0 &&
		lastText.charCodeAt(lastText.length - 1) === CC_SEMICOLON
	) {
		lastText = lastText.slice(0, -1);
	}
	return `${prelude}{${head}${lastText}}`;
};

/**
 * Whether any of a block's children carries a list a join left concatenated.
 * @param {RuleEntry[]} joined the joined block's children
 * @returns {boolean} true when one of them is still to settle
 */
const anyUnordered = (joined) => {
	for (let i = 0; i < joined.length; i++) {
		if (joined[i].unordered) return true;
	}
	return false;
};

// The most declarations a join of two same-selector rules grows a block to.
const JOINED_DECLARATIONS_LIMIT = 256;

/**
 * What each of a block's declarations prints as, in an array of exactly that
 * size as {@link composeBlockBody} builds its own: what reads either sees one
 * kind, where `map` gives one or the other as V8 inlines it or not.
 * @param {PrintedDeclaration[]} declarations the declarations, in order
 * @returns {string[]} their texts
 */
const declarationTexts = (declarations) => {
	/** @type {string[]} */
	// eslint-disable-next-line unicorn/no-new-array
	const texts = new Array(declarations.length);
	for (let i = 0; i < declarations.length; i++) {
		texts[i] = declarations[i].text;
	}
	return texts;
};

/**
 * What a block's declarations print as together, each joined to the next by a `;`.
 * @param {PrintedDeclaration[]} declarations the declarations, in order
 * @returns {string} their text
 */
const joinDeclarationTexts = (declarations) =>
	declarationTexts(declarations).join(";");

/**
 * Join two adjacent rules into one. A qualified rule keeps its block and gathers
 * the other's selectors; an at-rule keeps its prelude and gathers the other's
 * block - the block of a condition the sheet already opened once, whose own
 * rules then meet at the seam and are offered the same join.
 * @param {RuleEntry} before the earlier rule
 * @param {RuleEntry} entry the later rule
 * @param {boolean} owned whether `before` is this run's own accumulator, whose
 * children may be extended rather than copied
 * @returns {RuleEntry | null} the one rule, or `null` when they do not join
 */
const joinRuleEntries = (before, entry, owned) => {
	if (!S._transforms.mergeRules) return null;
	if (before.prelude === -1 || entry.prelude === -1) return null;
	if (before.atRule !== entry.atRule) return null;
	// Compared where they stand: two rules meet far more often than they join, and
	// cutting each one's prelude and block out to answer that is two pieces of
	// string per meeting for an answer that is usually no.
	const preludesEqual = rangesEqual(
		before.list === null ? before.text : before.list,
		0,
		before.prelude,
		entry.list === null ? entry.text : entry.list,
		0,
		entry.prelude
	);
	if (before.atRule) {
		return preludesEqual ? joinAtRuleEntries(before, entry, owned) : null;
	}
	const sameBlocks = blocksEqual(before, entry);
	// The same selector twice is one rule: nothing stands between them, so its
	// declarations are read in the order they were written either way.
	if (preludesEqual) {
		// Two identical rules are one: only the last of a set of identical
		// declarations can be read, so the earlier block says nothing.
		if (sameBlocks) return before;
		return joinSelectorBlocks(before, entry);
	}
	if (!sameBlocks || !entryListable(before) || !entryListable(entry)) {
		return null;
	}
	// Concatenated, never canonicalized here: a run of joins would then re-read
	// the whole list once per rule. It is noted as a list still to settle, and
	// the run that grew it orders it once where it ends.
	const list = `${entryPrelude(before)},${entryPrelude(entry)}`;
	const block =
		before.block === null ? before.text.slice(before.prelude) : before.block;
	return {
		text: list + block,
		prelude: list.length,
		atRule: false,
		plain: true,
		listable: LIST_YES,
		listKind: before.listKind,
		children: null,
		head: "",
		unordered: true,
		list,
		block,
		declarations: null
	};
};

/**
 * `settleJoinedDeclarations` over a joined block's text, up to the first rule it
 * nests: what follows one is read at its own place.
 * @param {string} body the joined block's body
 * @returns {string} the body, its leading declarations settled
 */
const settleJoinedBody = (body) => {
	const end = leadingDeclarationsEnd(body);
	const declarations = blockDeclarations(body.slice(0, end));
	if (declarations === null) return body;
	// One left open takes the rest of the block in, so it is left where it stands.
	const open = lastDeclarationCloses(declarations)
		? []
		: declarations.splice(-1, 1);
	const settled = settleJoinedDeclarations(declarations);
	return settled === declarations
		? body
		: joinDeclarationTexts([...settled, ...open]) + body.slice(end);
};

/**
 * Where the declarations a block opens with end: at the `;` before the first
 * rule it nests, or at its own end.
 * @param {string} body the block's printed body
 * @returns {number} the offset past the last of them
 */
const leadingDeclarationsEnd = (body) => {
	// Closed as `blockDeclarations` closes them: only by their own closer.
	/** @type {number[]} */
	const closers = [];
	let end = 0;
	for (let i = 0; i < body.length; i++) {
		const cc = body.charCodeAt(i);
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			i = quotedTextEnd(body, i);
		} else if (cc === CC_REVERSE_SOLIDUS || (cc | 0x20) === CC_LOWER_U) {
			i = printedPieceEnd(body, i);
		} else if (cc === CC_LEFT_CURLY && closers.length === 0) {
			return end;
		} else if (cc === CC_LEFT_PARENTHESIS) {
			closers.push(CC_RIGHT_PARENTHESIS);
		} else if (cc === CC_LEFT_SQUARE || cc === CC_LEFT_CURLY) {
			closers.push(cc + 2);
		} else if (closers.length !== 0) {
			if (closers[closers.length - 1] === cc) closers.pop();
		} else if (cc === CC_SEMICOLON) {
			end = i;
		}
	}
	return body.length;
};

/**
 * `orderJoinedDeclarations` over a joined block's text.
 * @param {string} body the joined body, its braces excluded
 * @param {boolean} plain whether it holds declarations and nothing else
 * @returns {string} the body, reordered where that is allowed
 */
const orderJoinedBody = (body, plain) => {
	if (!plain || !S._transforms.reorderDeclarations) return body;
	const declarations = blockDeclarations(body);
	if (declarations === null) return body;
	const ordered = orderJoinedDeclarations(declarations, plain);
	return ordered === declarations ? body : joinDeclarationTexts(ordered);
};

/**
 * Whether the last of a printed block's declarations leaves the split that read
 * them where it started: outside a string and every bracket. Only the last can
 * end elsewhere, since the split parts the others only there.
 * @param {PrintedDeclaration[]} declarations the declarations, in order
 * @returns {boolean} true when a text joined after them is read on its own
 */
const lastDeclarationCloses = (declarations) => {
	if (declarations.length === 0) return true;
	const text = declarations[declarations.length - 1].text;
	let depth = 0;
	let quote = 0;
	for (let i = 0; i < text.length; i++) {
		const cc = text.charCodeAt(i);
		if (quote !== 0) {
			if (cc === CC_REVERSE_SOLIDUS) {
				i++;
			} else if (cc === quote) {
				quote = 0;
			}
		} else if (cc === CC_REVERSE_SOLIDUS || (cc | 0x20) === CC_LOWER_U) {
			i = printedPieceEnd(text, i);
		} else if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			quote = cc;
		} else if (
			cc === CC_LEFT_PARENTHESIS ||
			cc === CC_LEFT_SQUARE ||
			cc === CC_LEFT_CURLY
		) {
			depth++;
		} else if (
			cc === CC_RIGHT_PARENTHESIS ||
			cc === CC_RIGHT_SQUARE ||
			cc === CC_RIGHT_CURLY
		) {
			depth--;
		}
	}
	return quote === 0 && depth === 0;
};

/**
 * A joined style rule's declarations in the order `declarationOrder` prints
 * one in, which each half was already in but the two concatenated need not be.
 * @param {PrintedDeclaration[]} declarations the joined block's declarations
 * @param {boolean} plain whether it holds declarations and nothing else
 * @returns {PrintedDeclaration[]} them, reordered where that is allowed
 */
const orderJoinedDeclarations = (declarations, plain) => {
	if (!plain || !S._transforms.reorderDeclarations) return declarations;
	if (declarations.length < 2) return declarations;
	/** @type {number[]} */
	const at = [];
	for (let i = 0; i < declarations.length; i++) at.push(i);
	const order = getCompressionPlugin().declarationOrder(
		declarationTexts(declarations),
		null,
		at
	);
	return order === null
		? declarations
		: order.map((from) => declarations[from]);
};

// The group rules whose declarations, nested in a style rule, are the implicit
// `& {}` rule CSS Nesting 1 §3.2 reads them as.
const NESTED_GROUP_AT_RULES = new Set([
	"container",
	"layer",
	"media",
	"scope",
	"starting-style",
	"supports"
]);

// The at-rules whose prelude may open with `(` right after the name, as the
// join writes them: every engine reading one tokenizes `@supports(` as the
// at-keyword and a block. `@media` keeps its space for engines older than that.
const PAREN_OPENER_SPACED_RE = /^@(?:container|scope|supports) \(/;

// A named layer block, up to the `{` its body opens with: an escaped `{` is
// part of the name, and a quote or a `(` is no layer name's (a `url(` may hold
// a `{` of its own).
const NAMED_LAYER_BLOCK_RE = /^@layer (?:[^{;\\"'(]|\\[\s\S])+\{/;

/**
 * Settle a parent's record of the layers already out against a block that
 * streamed past it. Only the layer that block wrote ends here - another is a
 * layer of its own, whose order against this one the cascade fixes.
 * @param {Map<string, SeenLayer>} layers what the parent has noted
 * @param {string | null} opener the block's `@layer <name>{`, null when it names none
 * @returns {void}
 */
const closeStreamedLayer = (layers, opener) => {
	if (opener === null) {
		layers.clear();
		return;
	}
	// Read as opening a layer of its own: its body is not there to say otherwise.
	noteLayerBlock(
		layers,
		trimCssWhiteSpace(opener.slice(NAMED_LAYER_OPENER_HEAD, -1)),
		true
	);
	layers.delete(opener);
};

/**
 * The `@layer <name> {` a printed sibling opens with, when the whole of it is
 * one named layer block. An anonymous `@layer {` is a layer of its own and is
 * not one of these (see `ANONYMOUS_LAYER_RE`).
 * @param {string} text a sibling's printed text
 * @returns {string | null} its opener, or null when it is not such a block
 */
const namedLayerOpener = (text) => {
	if (text.length === 0 || text.charCodeAt(0) !== CC_AT_SIGN) return null;
	if (text.charCodeAt(text.length - 1) !== CC_RIGHT_CURLY) return null;
	const opener = NAMED_LAYER_BLOCK_RE.exec(text);
	return opener === null ? null : opener[0];
};

// `@layer ` - what an opener carries in front of the layer it names.
const NAMED_LAYER_OPENER_HEAD = "@layer ".length;

// Where an unquoted `url(` starts: its body is the token's, not CSS to read.
const UNQUOTED_URL_START_RE = /url\((?![ \t\n\f\r]*["'])/iy;

/**
 * Drop the blocks a node standing between them could reorder. Only a write into
 * the very same layer does: a layer's own declarations outrank its sublayers
 * whichever side they are written, and two layers that are not one are ordered
 * where each was first named, so neither moves when a block folds across it.
 * @param {Map<string, SeenLayer>} layers the blocks seen so far, by opener
 * @param {string} text the node's printed text
 * @returns {void}
 */
const forgetLayersWritten = (layers, text) => {
	if (layers.size === 0 || !text.includes("@layer")) return;
	/** @type {Set<string>} */
	const written = new Set();
	// Read only what the parser would: `@layer` inside a string or a comment is
	// text. An anonymous `@layer{` names nothing, so it collides with nothing.
	for (let i = 0; i < text.length; i++) {
		const c = text.charCodeAt(i);
		// An escaped code point opens nothing, and an unquoted `url(` holds a `/*`
		// as part of the address, so neither starts a string or a comment.
		if (c === CC_REVERSE_SOLIDUS) {
			i++;
			continue;
		}
		UNQUOTED_URL_START_RE.lastIndex = i;
		if (
			(c | 0x20) === CC_LOWER_U &&
			!isIdentCodePoint(text.charCodeAt(i - 1)) &&
			UNQUOTED_URL_START_RE.test(text)
		) {
			while (++i < text.length && text.charCodeAt(i) !== CC_RIGHT_PARENTHESIS) {
				if (text.charCodeAt(i) === CC_REVERSE_SOLIDUS) i++;
			}
			continue;
		}
		if (c === CC_QUOTATION_MARK || c === CC_APOSTROPHE) {
			while (++i < text.length && text.charCodeAt(i) !== c) {
				if (text.charCodeAt(i) === CC_REVERSE_SOLIDUS) i++;
			}
			continue;
		}
		if (c === CC_SOLIDUS && text.charCodeAt(i + 1) === CC_ASTERISK) {
			const close = text.indexOf("*/", i + 2);
			i = close === -1 ? text.length : close + 1;
			continue;
		}
		if (c !== CC_AT_SIGN || !text.startsWith("@layer", i)) continue;
		let end = i + "@layer".length;
		if (end >= text.length || !isAsciiWhitespace(text.charCodeAt(end))) {
			continue;
		}
		while (
			end < text.length &&
			text.charCodeAt(end) !== CC_LEFT_CURLY &&
			text.charCodeAt(end) !== CC_SEMICOLON
		) {
			end++;
		}
		for (const name of text.slice(i + "@layer".length, end).split(",")) {
			const trimmed = trimCssWhiteSpace(name);
			if (trimmed !== "") written.add(trimmed);
		}
		i = end;
	}
	for (const opener of layers.keys()) {
		if (
			written.has(trimCssWhiteSpace(opener.slice(NAMED_LAYER_OPENER_HEAD, -1)))
		) {
			layers.delete(opener);
		}
	}
};

/**
 * Record what a named block about to go out does to the ones already out. A
 * block writes into its own layer, and into layers under it only when it opens
 * one - and a block for `a.b` writes where a block for `a` opening `b` inside
 * itself writes, so the two spellings are one layer and the order within it is
 * one the cascade reads. A block whose subtree a later sibling wrote into may
 * still be folded into, but only by one that stays in its own layer.
 * @param {Map<string, SeenLayer>} layers the blocks seen so far, by opener
 * @param {string} name the layer this block opens
 * @param {boolean} deep whether it opens a layer of its own
 * @returns {void}
 */
const noteLayerBlock = (layers, name, deep) => {
	for (const [opener, seen] of layers) {
		const other = trimCssWhiteSpace(opener.slice(NAMED_LAYER_OPENER_HEAD, -1));
		if (other === name) continue;
		if (name.startsWith(`${other}.`)) seen.subtree = true;
		else if (deep && other.startsWith(`${name}.`)) layers.delete(opener);
	}
};

/**
 * Whether a named layer block opens a layer of its own inside itself.
 * @param {string} text the block's printed text
 * @param {string} opener its `@layer <name> {`
 * @returns {boolean} whether it writes past its own layer
 */
const opensNestedLayer = (text, opener) =>
	text.includes("@layer", opener.length);

// The at-rules whose place in the sheet is what they say: where a layer is first
// named fixes its order, and `@charset`, `@import` and `@namespace` are read
// only ahead of what they precede. A rule holding one is never dropped.
const POSITIONAL_AT_RULE_RE = /@(?:charset|import|layer|namespace)\b/i;
/** @type {Set<string>} */
const POSITIONAL_AT_RULES = new Set([
	"charset",
	"import",
	"layer",
	"namespace"
]);

/**
 * Whether a printed text names an at-rule whose place in the sheet is part of
 * what it means, so nothing moves across it. The plain spellings answer from a
 * regexp, and only a text carrying a backslash is read a second time.
 * @param {string} text printed CSS
 * @returns {boolean} true where one is named
 */
const namesPositionalAtRule = (text) =>
	// An at-keyword is written with a literal `@`, so a text without one names
	// none, and a native scan answers that before the regexp runs.
	text.includes("@") &&
	(POSITIONAL_AT_RULE_RE.test(text) ||
		(text.includes("\\") && namesAtRule(text, POSITIONAL_AT_RULES)));

/**
 * Whether a node is an `@layer` at-rule carrying a name - the only shape a
 * named layer block can have, answered from the node rather than from the text
 * it printed. Its name is read raw, unlike every other at-keyword here, because
 * what gathers these slices the name at a fixed `NAMED_LAYER_OPENER_HEAD` that
 * an escape makes wrong - so a layer named with one is gathered by nothing.
 * @param {Node} node a block item
 * @returns {boolean} true for `@layer <name>`
 */
const isNamedLayerAtRule = (node) => {
	const i = node;
	return (
		T._types[i] === NodeType.AtRule &&
		rangeAsciiCaseInsensitiveMatch(
			S._input,
			T._starts[i] + 1,
			T._aux0[i],
			"layer"
		)
	);
};

// The last compound of a selector the joinable shape accepted, once attribute
// selectors and pseudos are gone: what either holds may look like a combinator.
const SUBJECT_STRIP_RE = new RegExp(
	`${ATTRIBUTE}|${PSEUDO_CLASS}|${PSEUDO_ELEMENT}`,
	"g"
);
const SUBJECT_TYPE_RE = /(?:^|[\s>+~])([-\w\u00A0-\uFFFF]+)[^\s>+~]*$/;

/**
 * The element types a selector list's subjects are, lowercased, or null where a
 * selector names none, escapes one or has a shape the joinable pattern rejects.
 * @param {string} prelude a printed selector list
 * @returns {Set<string> | null} the type names
 */
const subjectTypes = (prelude) => {
	if (prelude.includes("\\")) return null;
	/** @type {Set<string>} */
	const out = new Set();
	for (const one of prelude.includes(",")
		? splitSelectorList(prelude)
		: [prelude]) {
		if (!JOINABLE_SELECTOR_RE.test(one)) return null;
		const match = SUBJECT_TYPE_RE.exec(one.replace(SUBJECT_STRIP_RE, ""));
		if (match === null) return null;
		out.add(match[1].toLowerCase());
	}
	return out;
};

/**
 * The element types a printed rule's subjects are, and for a condition those of
 * every rule it holds, or null where one may match any element.
 * @param {RuleEntry} entry a plain rule, or an at-rule `atRuleDeclaredProperties` reads
 * @returns {Set<string> | null} the type names
 */
const entrySubjectTypes = (entry) => {
	if (!entry.atRule) return subjectTypes(entryPrelude(entry));
	/** @type {Set<string>} */
	const out = new Set();
	for (const child of /** @type {RuleEntry[]} */ (entry.children)) {
		const types = subjectTypes(entryPrelude(child));
		if (types === null) return null;
		for (const type of types) out.add(type);
	}
	return out;
};

/**
 * Whether this at-rule states a condition its own rules are read under, so what
 * it declares is what they declare. `@layer` is not one: where a layer is first
 * named fixes its order, and a block written into it from anywhere is read where
 * the layer sits rather than where it stands.
 * @param {RuleEntry} entry a printed at-rule
 * @returns {boolean} true where its block may be read for what it declares
 */
const readableCondition = (entry) => {
	const name = atRuleName(entryPrelude(entry));
	return name !== "layer" && MERGEABLE_AT_RULES.has(name);
};

/**
 * The properties an at-rule's block declares, or null where it holds a child
 * this cannot read the declarations of - and so cannot say what moving the
 * block past a rule would shadow.
 * @param {RuleEntry} entry a printed at-rule
 * @returns {Set<string> | null} the property names, lowercased
 */
const atRuleDeclaredProperties = (entry) => {
	// An at-rule's entry always lists its children, opaque ones included.
	const children = /** @type {RuleEntry[]} */ (entry.children);
	/** @type {Set<string>} */
	const out = new Set();
	for (const child of children) {
		if (child.prelude === -1 || child.atRule || !child.plain) return null;
		for (const property of blockProperties(
			child.text.slice(child.prelude + 1, -1)
		)) {
			out.add(property);
		}
	}
	return out;
};

// CSS Values 4 §5: "for zero lengths the unit identifier is optional". Only the
// length units - a zero time, angle, frequency, resolution or `<flex>` still
// needs its unit, and `0%` is a percentage, a different type.
const ZERO_LENGTH_RE = new RegExp(`^0(?:${LENGTH_UNITS})$`, "i");

/**
 * Drop a zero length's unit. Only a whole component: anything inside `calc()`
 * or a `var()` fallback stays, since there a bare `0` is a `<number>` and the
 * expression would stop parsing. `_dropZeroLengthUnitInCall` reaches into the
 * calls where it is a length instead.
 * @param {string} fragment one printed top-level component
 * @returns {string} the component, its zero unit dropped
 */
const dropZeroLengthUnit = (fragment) =>
	S._transforms.shortenNumbers &&
	fragment.charCodeAt(0) === CC_0 &&
	ZERO_LENGTH_RE.test(fragment)
		? "0"
		: fragment;

/**
 * Whether a string token closed with its own quote rather than running to EOF.
 * §4.3.5 ends an unterminated string at EOF, so its text has no closing quote
 * and `slice(1, -1)` would drop a real character (`_minifyString` and
 * `_minifyUrlFunction` refuse to rewrite one for the same reason).
 * @param {string} text a string token's text
 * @returns {boolean} true when the string is closed
 */
const isClosedString = (text) => {
	const quote = text.charCodeAt(0);
	const n = text.length;
	if (n < 2 || text.charCodeAt(n - 1) !== quote) return false;
	for (let i = 1; i < n - 1; i++) {
		if (text.charCodeAt(i) !== CC_REVERSE_SOLIDUS) continue;
		// The escape swallows what follows, the final quote included (`"a\"`).
		if (i + 1 === n - 1) return false;
		i++;
	}
	return true;
};

/**
 * Write a token's terminator back. A `\` left dangling at EOF has to be replaced
 * rather than kept: kept, it would escape the terminator and leave the token open
 * on exactly the input this repairs. What it stands for differs by token - nothing
 * in a string (§4.3.5), U+FFFD in a url (§4.3.6 reads it as an escape, §4.3.7 ends
 * one at EOF with the replacement character).
 * @param {string} raw the token's source text, missing its terminator
 * @param {string} terminator the character that closes it
 * @param {string} dangling what a `\` left at EOF contributed to the token's value
 * @param {number=} first where an escape can start in `raw`: past a string's quote
 * @returns {string} the terminated token
 */
const terminate = (raw, terminator, dangling, first = 1) => {
	let backslashes = 0;
	while (
		raw.length - first > backslashes &&
		raw.charCodeAt(raw.length - 1 - backslashes) === CC_REVERSE_SOLIDUS
	) {
		backslashes++;
	}
	const body = backslashes % 2 === 1 ? `${raw.slice(0, -1)}${dangling}` : raw;
	return `${body}${terminator}`;
};

/**
 * The `url()` counterpart of `isClosedString`: §4.3.6 ends a url-token at EOF, so
 * it has no closing `)` and the printer's next byte would land inside it.
 * @param {string} raw the url-token's source text
 * @returns {boolean} true when the `)` is absent or itself escaped
 */
const isUnterminatedUrl = (raw) => {
	const n = raw.length;
	if (n < 2 || raw.charCodeAt(n - 1) !== CC_RIGHT_PARENTHESIS) return true;
	let backslashes = 0;
	for (let i = n - 2; i > 0 && raw.charCodeAt(i) === CC_REVERSE_SOLIDUS; i--) {
		backslashes++;
	}
	return backslashes % 2 === 1;
};

/**
 * Run a scan over text that is not the running parse's own, keeping that
 * parse's error reporting and open-comment record out of the scan's reach.
 * @template R
 * @param {() => R} scan the scan
 * @returns {R} what the scan returns
 */
const outsideParse = (scan) => {
	const parseError = S._parseError;
	const openCommentStart = S._openCommentStart;
	S._parseError = undefined;
	try {
		return scan();
	} finally {
		S._parseError = parseError;
		S._openCommentStart = openCommentStart;
	}
};

/**
 * The scan behind `closeAtEof`.
 * @param {string} text source text
 * @returns {string} what `closeAtEof` returns
 */
const scanCloseAtEof = (text) => {
	const stream = new Tokenizer(text);
	/** @type {string[]} */
	const open = [];
	let lastType = TT_EOF;
	let lastStart = 0;
	let lastEnd = 0;
	for (;;) {
		const token = stream.consume();
		const type = token.type;
		if (type === TT_EOF) break;
		lastType = type;
		lastStart = token.start;
		lastEnd = token.end;
		if (type === TT_FUNCTION || type === TT_LEFT_PARENTHESIS) {
			open.push(")");
		} else if (type === TT_LEFT_SQUARE_BRACKET) {
			open.push("]");
		} else if (type === TT_LEFT_CURLY_BRACKET) {
			open.push("}");
		} else if (
			// §5.4.8 ends a block only on its own closer; any other is a token in it.
			open.length !== 0 &&
			((type === TT_RIGHT_PARENTHESIS && open[open.length - 1] === ")") ||
				(type === TT_RIGHT_SQUARE_BRACKET && open[open.length - 1] === "]") ||
				(type === TT_RIGHT_CURLY_BRACKET && open[open.length - 1] === "}"))
		) {
			open.pop();
		}
	}
	let out = text;
	// Comments are consumed between tokens, so one left open is what follows the
	// last; whitespace between them would be a token itself.
	let at = lastEnd;
	for (;;) {
		if (!out.startsWith("/*", at)) break;
		const end = out.indexOf("*/", at + 2);
		if (end === -1) {
			out += "*/";
			break;
		}
		at = end + 2;
	}
	if (out === text && lastEnd === text.length) {
		const last = text.slice(lastStart, lastEnd);
		if (lastType === TT_STRING && !isClosedString(last)) {
			out = text.slice(0, lastStart) + terminate(last, last[0], "");
		} else if (
			(lastType === TT_URL || lastType === TT_BAD_URL_TOKEN) &&
			isUnterminatedUrl(last)
		) {
			// A bad url's remnants (§4.3.14) also run to the next `)`.
			out = text.slice(0, lastStart) + terminate(last, ")", "\uFFFD");
		} else {
			// §4.3.7 reads a `\` at EOF as U+FFFD; kept, it would escape the closer.
			// Any token may start with it, so the first character counts too.
			out = terminate(text, "", "\uFFFD", 0);
		}
	}
	for (let i = open.length - 1; i >= 0; i--) out += open[i];
	return out;
};

/**
 * Text the input ran out inside, closed where the tokenizer and parser closed it
 * (§4.3, §5.4): its last token's terminator, then each block and function still
 * open, innermost first. Printed as written instead, the next byte the printer
 * writes - a `;` or the rule's `}` - would be read as part of what was left open.
 * @param {string} text source text that runs to the end of the input
 * @returns {string} the text with what it left open closed
 * @experimental exposed as `webpack.css.syntax.parser.closeAtEof`; unstable API
 */
const closeAtEof = (text) => outsideParse(() => scanCloseAtEof(text));

/**
 * The canonical order of two selectors in a list: by code unit, save that an
 * attribute selector's `[` sorts after the letters, so a type name leads its
 * attribute variants (`button,[type=button]`) as authors write them.
 * @param {string} a one selector
 * @param {string} b another
 * @returns {number} negative, zero or positive, as `a` sorts before, with or after `b`
 */
const compareSelectors = (a, b) => {
	const length = a.length < b.length ? a.length : b.length;
	for (let i = 0; i < length; i++) {
		const x = a.charCodeAt(i);
		const y = b.charCodeAt(i);
		if (x === y) continue;
		// `{` is the code unit after `z`; an escaped one still sorts apart.
		const order =
			(x === CC_LEFT_SQUARE ? CC_LEFT_CURLY : x) -
			(y === CC_LEFT_SQUARE ? CC_LEFT_CURLY : y);
		return order === 0 ? x - y : order;
	}
	return a.length - b.length;
};

/**
 * A selector list is a set: the same selectors in any order match the same
 * elements at the same specificity, so a repeat inside it says nothing and one
 * canonical order lets equal lists compress alike. Only ever the author's own
 * list - a join seam concatenates, so a run of them stays linear.
 * @param {string} prelude the printed selector list
 * @returns {string} it, or `prelude` when nothing there is shorter
 */
const canonicalSelectorList = (prelude) => {
	if (!S._transforms.shortenSelectors) return prelude;
	// A list needs a comma; the great majority of preludes are one selector, and
	// without one there is nothing to split, deduplicate or order.
	if (!prelude.includes(",")) return prelude;
	const list = splitSelectorList(prelude);
	if (list.length < 2) return prelude;
	// Strictly increasing answers both questions the common case turns on -
	// every selector distinct, and already in order - without a set: only two
	// equal selectors compare as zero.
	let i = 1;
	while (i < list.length && compareSelectors(list[i - 1], list[i]) < 0) i++;
	if (i === list.length) return prelude;
	// No selector starts with `@`: moved to the front, the invalid list that
	// holds one would read as an at-rule.
	for (const selector of list) {
		if (selector.charCodeAt(0) === CC_AT_SIGN) return prelude;
	}
	list.sort(compareSelectors);
	let kept = 1;
	for (let j = 1; j < list.length; j++) {
		if (list[j] !== list[kept - 1]) list[kept++] = list[j];
	}
	list.length = kept;
	return list.join(",");
};

/**
 * A joined at-rule whose block holds no list a join left concatenated. Two
 * blocks join at the seam their texts hide, and the pair meeting there joins
 * like any other adjacency - by concatenating, so that a run of joins costs
 * what it appends. The run ends here, which is where those seams are ordered:
 * once per block, whatever the run put through it, rather than once per join
 * over a list that was still growing.
 *
 * The block's text is written again only where a seam actually moved, and only
 * the children that carry one are read at all.
 * @param {RuleEntry} entry a rule a run of joins built
 * @returns {RuleEntry} it, every list under it canonical
 */
const settleJoinedSeams = (entry) => {
	if (!entry.unordered || !entry.atRule) return entry;
	// An at-rule's entry always lists its children, opaque ones included.
	const children = /** @type {RuleEntry[]} */ (entry.children);
	/** @type {RuleEntry[] | null} */
	let settled = null;
	for (let i = 0; i < children.length; i++) {
		const child = children[i];
		if (!child.unordered) continue;
		const canonical = canonicalizeJoined(child);
		if (canonical === child) continue;
		if (settled === null) settled = [...children];
		settled[i] = canonical;
	}
	if (settled === null) {
		// Canonical is canonical wherever the block goes on to stand, so a later
		// settle of it reads nothing again.
		entry.unordered = false;
		return entry;
	}
	const head = joinedHead(settled);
	return {
		...entry,
		text: joinedBlockText(entryPrelude(entry), head, settled),
		children: settled,
		head,
		unordered: false,
		list: null,
		block: null,
		declarations: null
	};
};

/**
 * A joined rule with its selector list canonical. The joins concatenate to keep
 * a run of them linear, so the list is ordered and deduplicated once here, where
 * the run that built it ends - its own list, and the ones its block's seams
 * left behind.
 * @param {RuleEntry} entry the rule a run of joins built
 * @returns {RuleEntry} it, its selector list canonical
 */
const canonicalizeJoined = (entry) => {
	if (entry.atRule) return settleJoinedSeams(entry);
	// Never an opaque entry: only a join's product, or a child carrying one, is
	// unordered.
	const prelude = entryPrelude(entry);
	const canonical = canonicalSelectorList(prelude);
	if (canonical === prelude) {
		entry.unordered = false;
		return entry;
	}
	return {
		...entry,
		text: canonical + entry.text.slice(entry.prelude),
		prelude: canonical.length,
		unordered: false,
		list: null,
		block: null,
		declarations: null
	};
};

/**
 * Where the printed `@name` an at-rule's prelude leads with ends: an escape
 * the name was written with may print shorter than the source spells it.
 * @param {string[]} parts the prelude's printed parts, the `@name` first
 * @param {Node} node the at-rule
 * @returns {number} the offset just past the printed `@name`
 */
const printedAtKeywordEnd = (parts, node) =>
	parts.length !== 0 && parts[0].charCodeAt(0) === CC_AT_SIGN
		? parts[0].length
		: rawName(node).length + 1;

/**
 * Read a contiguous legacy deep combinator as one selector operator.
 * @param {CssPath} path the selector accessor
 * @param {string[]} parts aligned token spellings
 * @param {number} index first operator token
 * @returns {number} its number of direct children
 */
const selectorCombinatorLength = (path, parts, index) => {
	if (
		parts[index] !== ">" ||
		parts[index + 1] !== ">" ||
		parts[index + 2] !== ">"
	) {
		return 1;
	}
	const second = path.child(index + 1);
	return originalEnd(path.child(index)) === originalStart(second) &&
		originalEnd(second) === originalStart(path.child(index + 2))
		? 3
		: 1;
};

/**
 * Preserve authored comment seams without inserting another selector separator.
 * @param {CssPath} path the selector's rule
 * @param {PrintContext} writer its printed children
 * @param {string[]} parts pure child spellings
 * @param {number} from first selector child
 * @param {import("./syntax-layout").ComponentComment[]} comments owned comments
 * @returns {import("../util/printDoc").Doc | undefined} the selector layout, or no answer after reordered source spans
 */
const commentedSelectorDocument = (path, writer, parts, from, comments) => {
	const { hardline } = require("../util/printDoc");

	const bom =
		S._beautifyLineBreak !== "" &&
		from === 0 &&
		parts[0] === "\uFEFF" &&
		originalStart(path.child(0)) === 0;
	let previousOperator = false;
	for (let i = from; i < parts.length; i++) {
		if (parts[i] === "" || path.type(path.child(i)) === NODE_TYPE_WHITESPACE) {
			continue;
		}
		const operator =
			path.type(path.child(i)) === NodeType.Delim && /^[>+~]$/.test(parts[i]);
		if (operator && previousOperator) return;
		previousOperator = operator;
		if (operator) i += selectorCombinatorLength(path, parts, i) - 1;
	}

	const owned = comments.filter((comment) => comment.childIndex >= from);
	/** @type {import("../util/printDoc").Doc[]} */
	const documents = [];
	let end = -1;
	let previousComment = false;
	let previousCombinator = false;
	let valid = true;
	let index = 0;
	/**
	 * @param {number} start original start
	 * @param {number} finish original end
	 * @param {import("../util/printDoc").Doc} document its printed layout
	 * @param {boolean} comment whether this is a comment
	 * @param {boolean} combinator whether this is a selector combinator
	 * @returns {void}
	 */
	const append = (start, finish, document, comment, combinator) => {
		if (end !== -1) {
			const gap = S._originalInput.slice(end, start);
			if (start < end || !/^[ \t\r\n\f]*$/.test(gap)) valid = false;
			if (bom && end === 1) {
				// The stylesheet prefix stays adjacent to its first printed component.
			} else if (/[\r\n]/.test(gap)) {
				documents.push(hardline);
				if (bom && hasEmptyLine(S._originalInput, end, start)) {
					documents.push(hardline);
				}
			} else if (
				gap !== "" ||
				(!comment && !previousComment && (combinator || previousCombinator))
			) {
				documents.push(" ");
			}
		}
		// A hex escape before a combinator takes its terminator now, as the
		// source will hold it when the print is read again.
		const last = documents.length - 2;
		if (combinator && typeof documents[last] === "string") {
			documents[last] = terminateIdentifier(
				(documents[last])
			);
		}
		documents.push(document);
		end = finish;
		previousComment = comment;
		previousCombinator = combinator;
	};
	for (let i = from; i <= parts.length; i++) {
		while (index < owned.length && owned[index].childIndex <= i) {
			const comment = owned[index++];
			append(comment.start, comment.end, comment.text, true, false);
		}
		if (
			i === parts.length ||
			parts[i] === "" ||
			path.type(path.child(i)) === NODE_TYPE_WHITESPACE
		) {
			continue;
		}
		const child = path.child(i);
		const combinator =
			path.type(child) === NodeType.Delim && /^[>+~]$/.test(parts[i]);
		const width = combinator ? selectorCombinatorLength(path, parts, i) : 1;
		// A comma ends the selector, so a combinator left open stands against it.
		if (path.type(child) === NodeType.Comma) previousCombinator = false;
		append(
			originalStart(child),
			originalEnd(width === 1 ? child : path.child(i + width - 1)),
			width === 1
				? parts[i] === writer.get(child)
					? writer.getDocument(child)
					: parts[i]
				: ">>>",
			false,
			combinator
		);
		i += width - 1;
	}
	return valid && index === owned.length ? documents : undefined;
};

/**
 * Keep authored continuation lines in a header whose grammar is unrecognized.
 * Component payloads remain atomic, including misspelled URL-like functions.
 * @param {CssPath} path the at-rule accessor
 * @param {string[]} parts aligned child text
 * @param {import("./syntax-layout").ComponentComment[]} comments owned comments
 * @returns {import("../util/printDoc").Doc | undefined} its authored-line layout
 */
const authoredHeaderDocument = (path, parts, comments) => {
	if (parts.length !== path.childCount() || comments.length !== 0) return;
	let from = 0;
	let to = parts.length;
	while (from < to && path.type(path.child(from)) === NODE_TYPE_WHITESPACE) {
		from++;
	}
	while (to > from && path.type(path.child(to - 1)) === NODE_TYPE_WHITESPACE) {
		to--;
	}
	if (from === to) return;

	const { hardline, indent } = require("../util/printDoc");

	/** @type {import("../util/printDoc").Doc[]} */
	const contents = [];
	let continued = false;
	for (let i = from + 1; i < to; i++) {
		const child = path.child(i);
		if (path.type(child) === NODE_TYPE_WHITESPACE) {
			const newline = /[\r\n]/.test(printedSource(child));
			contents.push(newline ? hardline : " ");
			continued = continued || newline;
		} else {
			// Use serialized text, not an inner function Doc, in this raw fallback.
			contents.push(parts[i]);
		}
	}
	if (!continued) return;
	return [parts[from], indent(contents)];
};

/**
 * Wrap a recognized header without splitting component payloads.
 * @param {CssPath} path the at-rule accessor
 * @param {PrintContext} writer its printed children
 * @param {string[]} parts pure child text
 * @param {import("./syntax-layout").ComponentComment[]} comments owned comments
 * @param {boolean} importRule whether the header requires a URL
 * @returns {import("../util/printDoc").Doc | undefined} the header layout, or no answer for opaque syntax
 */
const headerListDocument = (path, writer, parts, comments, importRule) => {
	const significant = path
		.children()
		.filter((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
	if (significant.length === 0) return;
	const namespace = atKeywordOf(path.node) === "namespace";
	const atomic =
		atKeywordOf(path.node) === "media" &&
		comments.some((comment) => comment.text !== "");
	if (namespace) {
		const last = significant[significant.length - 1];
		if (
			significant.length > 2 ||
			(significant.length === 2 &&
				path.type(significant[0]) !== NODE_TYPE_IDENT)
		) {
			return;
		}
		if (path.type(last) === NODE_TYPE_FUNCTION) {
			const argumentsList = materializeList(last).filter(
				(child) => path.type(child) !== NODE_TYPE_WHITESPACE
			);
			if (
				!asciiCaseInsensitiveMatch(rawName(last), "url") ||
				argumentsList.length !== 1 ||
				path.type(argumentsList[0]) !== NodeType.String
			) {
				return;
			}
		} else if (
			path.type(last) !== NodeType.String &&
			path.type(last) !== NodeType.Url
		) {
			return;
		}
	}
	if (importRule && !importHasUrl(path.node)) {
		return authoredHeaderDocument(path, parts, comments);
	}
	if (importRule) {
		const first = significant[0];
		if (
			path.type(first) !== NodeType.String &&
			path.type(first) !== NodeType.Url &&
			!(
				path.type(first) === NODE_TYPE_FUNCTION &&
				asciiCaseInsensitiveMatch(rawName(first), "url")
			)
		) {
			return;
		}
	}

	for (let i = 1; i < significant.length; i++) {
		const child = significant[i];
		const type = path.type(child);
		if (namespace) continue;
		if (type === NODE_TYPE_IDENT || type === NodeType.Comma) continue;
		if (type === NODE_TYPE_SIMPLE_BLOCK && blockTokenOf(child) === "(") {
			continue;
		}
		if (
			type === NODE_TYPE_FUNCTION &&
			/^(?:layer|supports)$/.test(asciiLowercaseName(rawName(child)))
		) {
			continue;
		}
		return;
	}

	const {
		fill,
		group,
		indent,
		join: joinDocuments,
		line
	} = require("../util/printDoc");

	/** @type {import("../util/printDoc").Doc[]} */
	const items = [];
	/** @type {import("../util/printDoc").Doc[]} */
	let runs = [];
	let previous = -1;
	let commentIndex = 0;
	let previousBlock = false;
	/** @returns {import("../util/printDoc").Doc} one query's component and comment layout */
	const finish = () =>
		atomic
			? runs.map((part, i) => (i % 2 === 1 ? " " : part))
			: group(indent(fill(runs)));
	/**
	 * @param {number} start the original component start
	 * @param {number} end the original component end
	 * @param {import("../util/printDoc").Doc} document its layout
	 * @param {boolean=} comma whether this is a comma delimiter
	 * @param {boolean=} block whether this component closes a parenthesized feature
	 * @returns {void}
	 */
	const append = (start, end, document, comma = false, block = false) => {
		if (previous === -1) {
			runs.push(document);
		} else if (
			!comma &&
			(importRule ||
				namespace ||
				(atomic && previousBlock) ||
				/[ \t\r\n\f]/.test(S._originalInput.slice(previous, start)))
		) {
			runs.push(line, document);
		} else {
			runs[runs.length - 1] = [runs[runs.length - 1], document];
		}
		previous = end;
		previousBlock = block;
	};
	for (let i = 0; i <= parts.length; i++) {
		while (
			commentIndex < comments.length &&
			comments[commentIndex].childIndex <= i
		) {
			const comment = comments[commentIndex++];
			append(comment.start, comment.end, comment.text);
		}
		if (
			i === parts.length ||
			path.type(path.child(i)) === NODE_TYPE_WHITESPACE
		) {
			continue;
		}
		const child = path.child(i);
		append(
			originalStart(child),
			originalEnd(child),
			!atomic && parts[i] === writer.get(child)
				? writer.getDocument(child)
				: parts[i],
			path.type(child) === NodeType.Comma,
			path.type(child) === NODE_TYPE_SIMPLE_BLOCK
		);
		if (path.type(child) === NodeType.Comma) {
			items.push(finish());
			runs = [];
			previous = -1;
		}
	}
	if (namespace) return runs.map((part, i) => (i % 2 === 1 ? " " : part));
	if (runs.length !== 0) items.push(finish());
	return items.length === 1
		? items[0]
		: group(indent(joinDocuments(line, items)));
};

/**
 * Whether a qualified rule is a keyframe, its parent a `@keyframes` rule.
 * @param {CssPath} path the walk's accessors, at the rule
 * @returns {boolean} true inside `@keyframes` or a prefixed one
 */
const isKeyframeRule = (path) => {
	const parent = path.parent;
	return (
		S._inKeyframesRule &&
		parent !== null &&
		path.type(parent) === NODE_TYPE_AT_RULE
	);
};

/**
 * Fold the case of a rule prelude's printed parts in place, in every mode: pseudo
 * names in a selector, `from` and `to` in a keyframe, a media query's names and
 * the keywords joining conditions, all matched ASCII case-insensitively.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {string[]} parts the prelude's printed parts, the at-keyword first
 * @returns {void}
 */
const foldPreludeCase = (path, parts) => {
	if (!S._transforms.foldCase) return;
	if (path.type() === NODE_TYPE_QUALIFIED_RULE) {
		if (parts.includes(":")) foldPseudoNames(parts);
		if (isKeyframeRule(path)) {
			for (let i = 0; i < parts.length; i++) {
				if (/^(?:from|to)$/i.test(parts[i])) {
					parts[i] = asciiLowercaseName(parts[i]);
				}
			}
		}
	} else {
		const name = atKeywordOf(path.node);
		if (name === "page" || name === "custom-selector" || name === "nest") {
			foldPseudoNames(parts);
		}
		const start =
			name === "media"
				? 1
				: name === "import"
					? importMediaStart(parts)
					: name === "custom-media"
						? customMediaStart(parts)
						: -1;
		if (start !== -1) {
			lowercaseConditionParts(parts, true, start);
		} else if (
			name === "container" ||
			name === "supports" ||
			name === "scope"
		) {
			for (let i = 1; i < parts.length; i++) {
				if ((name === "scope" ? /^to$/i : /^(?:and|or|not)$/i).test(parts[i])) {
					parts[i] = asciiLowercaseName(parts[i]);
				}
			}
		}
	}
};

/**
 * Whether an at-keyword prints lowercase, in every mode. `@charset` is the one
 * read as bytes rather than matched (CSS Syntax 3 §3.2): lowercasing `@CHARSET`
 * would turn a rule the engine drops into one that sets the sheet's encoding.
 * @param {string} name the at-keyword as written, without its `@`
 * @returns {boolean} true when it folds
 */
const foldsAtKeyword = (name) =>
	S._transforms.foldCase && !asciiCaseInsensitiveMatch(name, "charset");

/**
 * Lay out a minified prelude's parts: joined with only the separators they
 * need, and no space between an at-keyword and the `(` after it.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {string[]} parts the prelude's printed parts, the at-keyword first
 * @returns {string} the minified prelude
 */
const joinMinifiedPrelude = (path, parts) => {
	// Only a qualified rule's prelude is a selector - trim combinator spaces
	// there; an at-rule prelude (media / container query) keeps its spacing.
	const atRule = path.type() === NODE_TYPE_AT_RULE;
	const prelude = join(parts, false, atRule ? TRIM_NOTHING : TRIM_COMBINATORS);
	// An at-keyword ends where `(` starts, so the space before it says nothing.
	if (!atRule || !PAREN_OPENER_SPACED_RE.test(prelude)) return prelude;
	const space = prelude.indexOf(" ");
	return prelude.slice(0, space) + prelude.slice(space + 1);
};

/**
 * Minify a rule's prelude: its parts, their case folded, laid out by
 * {@link joinMinifiedPrelude}.
 * @param {CssPath} path the walk's accessors, at the rule
 * @param {PrintContext} writer the print context
 * @returns {string} the minified prelude
 */
const minifiedRulePrelude = (path, writer) => {
	/** @type {string[]} */
	const parts = [];
	if (path.type() === NODE_TYPE_AT_RULE) {
		const name = rawName(path.node);
		parts.push(`@${foldsAtKeyword(name) ? asciiLowercaseName(name) : name}`);
	}
	appendChildTexts(path.node, writer, parts);
	foldPreludeCase(path, parts);
	return joinMinifiedPrelude(path, parts);
};

/**
 * A rule's prelude: everything before its `{`, which depends on nothing but the
 * prelude itself. Split out of the printer so a rule whose block is streamed can
 * print its opener when the block opens, long before the block's children exist.
 * @param {CssPath} path the accessor positioned on the rule
 * @param {PrintContext} writer the print context
 * @param {boolean} minify whether printing minified
 * @param {string[]=} outParts filled with the prelude's tokens, for prefixing
 * @param {import("../util/printDoc").Doc[]=} outDocuments filled with a query prelude layout
 * @returns {string} the rule's prelude text
 */
const rulePrelude = (path, writer, minify, outParts, outDocuments) => {
	if (minify) return minifiedRulePrelude(path, writer);
	const parts = outParts || [];
	// Fold the `@name` in first so the join keeps the separator before the
	// prelude's first token (e.g. `@media screen`, unmerged).
	if (path.type() === NODE_TYPE_AT_RULE) {
		const name = rawName(path.node);
		parts.push(
			terminateIdentifier(
				`@${foldsAtKeyword(name) ? asciiLowercaseName(name) : name}`
			)
		);
	}
	for (const child of path.children()) parts.push(writer.get(child));
	foldPreludeCase(path, parts);
	/** @type {import("./syntax-layout").ComponentComment[]} */
	const comments = [];
	const tokenParts = [...parts];
	parts.length = path.type() === NODE_TYPE_AT_RULE ? 1 : 0;
	appendChildTexts(
		path.node,
		writer,
		parts,
		tokenParts.slice(parts.length),
		comments
	);

	// A beautified condition keeps its keywords' comments as a minified one does.
	if (path.type() === NODE_TYPE_AT_RULE) {
		const name = atKeywordOf(path.node);
		if (
			name === "media" ||
			name === "container" ||
			asciiCaseInsensitiveMatch(name, "supports")
		) {
			keepKeywordComments(parts);
		}
	}
	// A comment after a comma that ends the list is no part of the comma.
	const final = parts.length - 1;
	if (
		path.type() === NODE_TYPE_QUALIFIED_RULE &&
		final !== -1 &&
		parts[final].startsWith(",/*")
	) {
		parts.splice(final, 1, ",", parts[final].slice(1));
	}
	// Only a qualified rule's prelude is a selector - trim combinator spaces
	// there; an at-rule prelude (media / container query) keeps its spacing.
	let prelude = join(
		parts,
		true,
		path.type() === NODE_TYPE_QUALIFIED_RULE ? TRIM_COMBINATORS : TRIM_NOTHING
	);
	if (hasBackslashDelimiter(path, writer)) return prelude;
	prelude = trimCssWhiteSpace(prelude);
	// A bad string ends at a newline the tokenizer leaves outside its span, and
	// makes the prelude no list to lay out by its selectors or its comments.
	let last = true;
	for (let i = path.childCount() - 1; i >= 0; i--) {
		const type = path.type(path.child(i));
		if (type === NODE_TYPE_WHITESPACE) continue;
		if (type === NodeType.BadString) return last ? `${prelude}\n` : prelude;
		last = false;
	}
	if (outDocuments !== undefined) {
		const qualified = path.type() === NODE_TYPE_QUALIFIED_RULE;
		const custom = !qualified && atKeywordOf(path.node) === "custom-selector";
		const offset = qualified ? 0 : 1;
		let first = qualified ? 0 : -1;
		if (custom) {
			for (let i = 1; i < parts.length; i++) {
				if (
					path.type(path.child(i - 1)) === NODE_TYPE_IDENT &&
					parts[i].startsWith("--")
				) {
					first = i + 1;
					break;
				}
			}
		}
		if (first !== -1) {
			const selectorTools = require("../util/printDoc");

			if (
				comments.some(
					(comment) =>
						comment.previousIndex >= 0 &&
						path.type(path.child(comment.previousIndex)) !== NodeType.Comma
				)
			) {
				// The last fragment keeps no space after a hex escape: the rule
				// writes that terminator itself.
				const fragments = tokenParts.slice(offset);
				let end = fragments.length - 1;
				while (end >= 0 && trimCssWhiteSpace(fragments[end]) === "") end--;
				if (end >= 0) fragments[end] = trimCssWhiteSpace(fragments[end]);
				const document = commentedSelectorDocument(
					path,
					writer,
					fragments,
					first - offset,
					comments
				);
				if (document !== undefined) {
					const prefix = qualified
						? ""
						: join(parts.slice(0, first), true, TRIM_NOTHING);
					outDocuments.push(prefix === "" ? document : [prefix, " ", document]);
					return prelude;
				}
			}

			const layouts =
				comments.length === 0
					? undefined
					: listCommentDocuments(
							path,
							writer,
							tokenParts.slice(offset),
							comments
						);
			const selectorParts = layouts === undefined ? parts : tokenParts;

			/** @type {string[]} */
			const selectors = [];
			/** @type {import("../util/printDoc").Doc[]} */
			const documents = [];
			let from = first;
			for (let i = first; i <= selectorParts.length; i++) {
				if (
					i !== selectorParts.length &&
					path.type(path.child(i - offset)) !== NodeType.Comma
				) {
					continue;
				}
				const joined = joinSelectorFragments(
					selectorParts.slice(from, i === selectorParts.length ? i : i + 1)
				);
				const selector = trimCssWhiteSpace(
					i === selectorParts.length ? joined : joined.slice(0, -1)
				);
				if (selector === "") break;
				selectors.push(selector);
				documents.push([
					selector.includes("/*") || terminateIdentifier(selector) !== selector
						? selector
						: selectorDocument(
								path,
								writer,
								selectorParts,
								from,
								i,
								offset,
								layouts
							),
					i < selectorParts.length
						? layouts === undefined
							? ","
							: layouts[i - offset]
						: ""
				]);
				from = i + 1;
			}
			if (from === selectorParts.length + 1) {
				const prefix = qualified
					? ""
					: join(selectorParts.slice(0, first), true, TRIM_NOTHING);
				if (layouts === undefined) {
					prelude = `${prefix === "" ? "" : `${prefix} `}${selectors.join(
						", "
					)}`;
				}
				outDocuments.push(
					qualified
						? selectorTools.join(selectorTools.hardline, documents)
						: selectorTools.group([
								prefix,
								selectorTools.indent([
									selectorTools.line,
									selectorTools.join(selectorTools.line, documents)
								])
							])
				);
			}
		}
	}
	if (
		outDocuments !== undefined &&
		path.type() === NODE_TYPE_AT_RULE &&
		atKeywordOf(path.node) === "supports" &&
		comments.every((comment) => comment.text === "")
	) {
		/** @type {import("../util/printDoc").Doc[]} */
		const documents = [];
		/** @type {string[]} */
		const words = [];
		let expectAtom = true;
		let negated = false;
		let operator = "";
		let valid = true;
		for (let i = 1; i < parts.length; i++) {
			const text = parts[i];
			if (text === "" || text === SEP) continue;
			const child = path.child(i - 1);
			const type = path.type(child);
			const word = asciiLowercaseName(text);
			if (words.length === 0 && type === NODE_TYPE_IDENT && word === "not") {
				negated = true;
				words.push(text);
				documents.push(text);
				continue;
			}
			if (expectAtom) {
				if (
					type !== NODE_TYPE_FUNCTION &&
					(type !== NODE_TYPE_SIMPLE_BLOCK || blockTokenOf(child) !== "(")
				) {
					valid = false;
					break;
				}
				words.push(text);
				documents.push(writer.getDocument(child));
			} else {
				if (
					negated ||
					type !== NODE_TYPE_IDENT ||
					(word !== "and" && word !== "or") ||
					(operator !== "" && operator !== word)
				) {
					valid = false;
					break;
				}
				operator = word;
				words.push(text);
				documents.push(text);
			}
			expectAtom = !expectAtom;
		}
		if (valid && !expectAtom) {
			const documentTools = require("../util/printDoc");

			const condition = negated
				? [documents[0], " ", documents[1]]
				: documentTools.fill(documentTools.join(documentTools.line, documents));
			prelude = `${parts[0]} ${words.join(" ")}`;

			outDocuments.push([
				`${parts[0]} `,
				documents.length === 1 || negated
					? condition
					: documentTools.indent(condition)
			]);
		}
	}
	if (
		outDocuments !== undefined &&
		path.type() === NODE_TYPE_AT_RULE &&
		/^(?:media|custom-media)$/.test(atKeywordOf(path.node)) &&
		comments.every((comment) => comment.text === "")
	) {
		const name = atKeywordOf(path.node);
		const start = name === "media" ? 1 : customMediaStart(parts);
		if (start !== -1) {
			const prefix = join(parts.slice(0, start), true, TRIM_NOTHING);
			/** @type {string[]} */
			const queries = [];
			let from = start;
			for (let i = start; i < parts.length; i++) {
				if (path.type(path.child(i - 1)) === NodeType.Comma) {
					queries.push(
						`${trimCssWhiteSpace(
							join(parts.slice(from, i), true, TRIM_NOTHING)
						)},`
					);
					from = i + 1;
				}
			}
			queries.push(
				trimCssWhiteSpace(join(parts.slice(from), true, TRIM_NOTHING))
			);
			if (queries.every((query) => query !== "" && query !== ",")) {
				prelude = `${prefix} ${queries.join(" ")}`;

				const {
					group,
					indent,
					join: joinDocuments,
					line
				} = require("../util/printDoc");

				outDocuments.push([
					`${prefix} `,
					group(indent(joinDocuments(line, queries)))
				]);
			}
		}
	}
	if (
		outDocuments !== undefined &&
		path.type() === NODE_TYPE_AT_RULE &&
		/^(?:import|namespace)$/.test(atKeywordOf(path.node))
	) {
		const document = headerListDocument(
			path,
			writer,
			tokenParts.slice(1),
			comments,
			atKeywordOf(path.node) === "import"
		);
		if (document !== undefined) outDocuments.push([`${parts[0]} `, document]);
	}

	if (
		outDocuments !== undefined &&
		path.type() === NODE_TYPE_AT_RULE &&
		/^(?:media|supports)$/.test(atKeywordOf(path.node)) &&
		comments.length !== 0
	) {
		const first = path
			.children()
			.find((child) => path.type(child) !== NODE_TYPE_WHITESPACE);
		if (
			first !== undefined &&
			(path.type(first) === NODE_TYPE_SIMPLE_BLOCK ||
				path.type(first) === NODE_TYPE_IDENT)
		) {
			const document = headerListDocument(
				path,
				writer,
				tokenParts.slice(1),
				comments,
				false
			);
			if (document !== undefined) outDocuments.push([`${parts[0]} `, document]);
		}
	}

	if (
		outDocuments !== undefined &&
		outDocuments.length === 0 &&
		path.type() === NODE_TYPE_AT_RULE &&
		!/^(?:charset|import|namespace|media|custom-media|supports|container|scope|custom-selector|nest|page)$/.test(
			atKeywordOf(path.node)
		)
	) {
		const layout = require("./syntax-layout").headerComponentLayout(
			path,
			writer,
			tokenParts.slice(1),
			comments
		);

		if (layout !== undefined) {
			const headerTools = require("../util/printDoc");

			prelude = parts[0] + (layout.text === "" ? "" : ` ${layout.text}`);
			outDocuments.push(
				layout.text === ""
					? parts[0]
					: [
							`${parts[0]} `,
							headerTools.group(
								headerTools.indent(
									headerTools.fill(
										headerTools.join(headerTools.line, layout.runs)
									)
								)
							)
						]
			);
		}
	}

	return prelude;
};

/**
 * Whether a rule is one `unusedSymbols` marked - its selectors all name an
 * unused symbol, or it is an `@keyframes` under an unused name. Reading the
 * mark clears it: a finished rule's node goes back to the pool, and a mark left
 * on it would land on whatever is built over it next.
 * @param {Node} rule the rule
 * @returns {boolean} true when it is to be dropped
 */
const takeUnusedRule = (rule) =>
	S._unusedRules !== null && S._unusedRules.delete(rule);

/**
 * Whether text ends in an escape the input ran out of - a `\` no character
 * follows. The tokenizer already read it as one, so the raw text is not what the
 * token holds, and writing it out would escape whatever the printer puts next.
 * @param {string} text raw source text
 * @returns {boolean} true when the last `\` has nothing to escape
 */
const endsInLoneEscape = (text) => {
	let at = text.length;
	while (at > 0 && text.charCodeAt(at - 1) === CC_REVERSE_SOLIDUS) at--;
	return (text.length - at) % 2 === 1;
};

/**
 * Text whose trailing escape the input ran out of, resolved to what it names:
 * nothing inside a string (§4.3.5) and the replacement character anywhere else
 * (§4.3.7). Text ending in anything else is handed back as written.
 * @param {string} text raw source text ending at end of input
 * @param {boolean} inString whether the text is a string token's
 * @returns {string} the text the token holds
 */
const resolveTrailingEscape = (text, inString) => {
	if (!endsInLoneEscape(text)) return text;
	const kept = text.slice(0, -1);
	return inString ? kept : `${kept}\uFFFD`;
};

// The three longhands `grid-template` sets and nothing else, in the order a
// merge reads them.
const GRID_TEMPLATE_LONGHANDS = [
	"grid-template-rows",
	"grid-template-columns",
	"grid-template-areas"
];

/** @type {Int32Array | null} */
let mergeableNameShapes = null;
/**
 * @returns {Int32Array} the lengths, by the two letters a mergeable longhand starts with
 */
const mergeableNames = () => {
	if (mergeableNameShapes === null) {
		const shapes = new Int32Array(26 * 26);
		// The two placement shorthands `mergeGridPlacement` joins and the three
		// longhands `mergeGridTemplate` does, beside the table.
		for (const name of [
			...MERGE_LONGHANDS,
			"grid-row",
			"grid-column",
			...GRID_TEMPLATE_LONGHANDS
		]) {
			// Each opens on two letters and is shorter than 31 (a test pins both).
			const slot = nameShapeSlot(name.charCodeAt(0), name.charCodeAt(1));
			shapes[slot] |= 1 << name.length;
		}
		mergeableNameShapes = shapes;
	}
	return mergeableNameShapes;
};

/**
 * Whether a name of this shape may be a mergeable longhand.
 * @param {number} first the name's first code point
 * @param {number} second its second code point
 * @param {number} length its length
 * @returns {boolean} false only when the name is certainly not one
 */
const mayBeMergeableShape = (first, second, length) => {
	const slot = nameShapeSlot(first, second);
	if (slot === -1) return length > 31 || first > 127 || second > 127;
	return ((mergeableNames()[slot] >>> (length > 31 ? 31 : length)) & 1) !== 0;
};

/**
 * Whether a declaration's name has the shape of a mergeable longhand.
 * @param {Node} node the declaration
 * @returns {boolean} false only when the name is certainly not one
 */
const mayBeMergeableName = (node) => {
	const i = node;
	const start = T._starts[i];
	const end = T._aux0[i];
	if (!rangeHasEscape(start, end)) {
		return mayBeMergeableShape(
			S._input.charCodeAt(start),
			S._input.charCodeAt(start + 1),
			end - start
		);
	}
	// An escape spells the same name, which is the one the shape is read off.
	const name = unescapeIdentifier(S._input.slice(start, end));
	return mayBeMergeableShape(
		name.charCodeAt(0),
		name.charCodeAt(1),
		name.length
	);
};
// Up to this many items a block's dead writes are found by comparing pairs: a
// block holds two declarations on average, and hashing each text costs more.
const PAIRWISE_ITEMS = 32;

/**
 * Whether a block's winning `display` is one the 2009 flexbox draft lays out:
 * the last `!important` one where there is any, else the last one written. Only
 * that draft's displays and the flex ones replacing them count, since any other
 * may be one an engine drops.
 * @param {CssPath} path the walk's accessors
 * @param {Declaration[]} decls the block's declarations, in source order
 * @param {PrintContext} writer the print context (children's printed text)
 * @returns {boolean} true when that display names the draft
 */
const laysOutAsLegacyBox = (path, decls, writer) => {
	// Only the block's vendor-spelled declarations are read by its draft.
	let vendor = false;
	for (let i = 0; i < decls.length && !vendor; i++) {
		const start = T._starts[decls[i]];
		const first = S._input.charCodeAt(start);
		vendor =
			first === CC_REVERSE_SOLIDUS ||
			(first === CC_HYPHEN_MINUS &&
				S._input.charCodeAt(start + 1) !== CC_HYPHEN_MINUS);
	}
	if (!vendor) return false;
	const twins = /** @type {Map<string, [string, number][]>} */ (
		getPrefixedValues().get("display")
	);
	let legacy = false;
	let winnerImportant = false;
	for (const decl of decls) {
		if (!asciiCaseInsensitiveMatch(path.name(decl), "display")) continue;
		const important = isImportant(decl);
		if (winnerImportant && !important) continue;
		const text = writer.get(decl);
		const value = toLowerCaseIfNeeded(
			text
				.slice(text.indexOf(":") + 1)
				.replace(/;$/, "")
				.replace(PRINTED_IMPORTANT_RE, "")
				.trim()
		);
		const isLegacy = LEGACY_BOX_DISPLAYS.has(value);
		if (!isLegacy && !twins.has(value)) continue;
		legacy = isLegacy;
		winnerImportant = important;
	}
	return legacy;
};

/**
 * The property a printed declaration sets, its other spellings read as it.
 * @param {string} property a lowercased property name
 * @returns {string} the property every spelling of it shares
 */
const canonicalProperty = (property) => {
	const alias = getPropertyAliases().get(property);
	return alias === undefined ? property : alias;
};

/**
 * Whether the order of two declarations can decide what a block sets: one
 * property under two spellings, a shorthand and what it sets, two shorthands
 * sharing a longhand, or a flow-relative side and a physical one.
 * @param {string} a a property, read through `canonicalProperty`
 * @param {string} b another
 * @returns {boolean} true when the two must keep their order
 */
const orderMatters = (a, b) => {
	if (a === b || a === "all" || b === "all") return true;
	if (a.startsWith("--") || b.startsWith("--")) return false;
	let row = orderMattersMemo.get(a);
	let matters = row === undefined ? undefined : row.get(b);
	if (matters !== undefined) return matters;
	matters = computeOrderMatters(a, b);
	// The names are the author's, so a sheet of made-up ones starts again.
	if (orderMattersEntries === ORDER_MATTERS_ENTRIES) {
		orderMattersMemo.clear();
		orderMattersEntries = 0;
		row = undefined;
	}
	if (row === undefined) {
		row = new Map();
		orderMattersMemo.set(a, row);
	}
	row.set(b, matters);
	orderMattersEntries++;
	return matters;
};

// `orderMatters` by its first property, then its second: a sheet names few
// properties, and the walks back over a block ask of the same pairs again.
/** @type {Map<string, Map<string, boolean>>} */
const orderMattersMemo = new Map();
let orderMattersEntries = 0;
const ORDER_MATTERS_ENTRIES = 1 << 15;

/**
 * `orderMatters` without the memo.
 * @param {string} a a property, read through `canonicalProperty`
 * @param {string} b another
 * @returns {boolean} true when the two must keep their order
 */
const computeOrderMatters = (a, b) => {
	// A corner's radius is no side's: `border-bottom` sets no `-radius` it starts.
	if (
		a.charCodeAt(0) !== CC_HYPHEN_MINUS &&
		b.charCodeAt(0) !== CC_HYPHEN_MINUS &&
		a.endsWith("-radius") !== b.endsWith("-radius") &&
		sideRoot(a) === sideRoot(b)
	) {
		return false;
	}
	if (extendsProperty(a, b) || extendsProperty(b, a)) return true;
	// A vendor property no standard one aliases says nothing of what it sets
	// beyond its words: `-webkit-border-before` is a border side.
	if (
		a.charCodeAt(0) === CC_HYPHEN_MINUS ||
		b.charCodeAt(0) === CC_HYPHEN_MINUS
	) {
		return sideRoot(a) === sideRoot(b);
	}
	const table = getShorthandLonghands();
	const longA = table.get(a);
	const longB = table.get(b);
	// The closure includes intermediate shorthands; only leaves need comparing.
	if (longA !== undefined) {
		if (longA.has(b)) return true;
		for (const longhand of longA) {
			if (!table.has(longhand) && orderMatters(longhand, b)) return true;
		}
	}
	if (longB !== undefined) {
		if (longB.has(a)) return true;
		for (const longhand of longB) {
			if (!table.has(longhand) && orderMatters(a, longhand)) return true;
		}
	}
	if (sideRoot(a) !== sideRoot(b)) return false;
	const logical = LOGICAL_SIDE_RE.test(a) || LOGICAL_SIDE_RE.test(b);
	const physical = PHYSICAL_SIDE_RE.test(a) || PHYSICAL_SIDE_RE.test(b);
	return logical && physical;
};

/**
 * Whether a property name is another's followed by more words: `margin-top` of
 * `margin`. Read in place, as a `${base}-` prefix would be built on every call.
 * @param {string} name a property
 * @param {string} base another
 * @returns {boolean} true when `name` starts with `base` and a `-`
 */
const extendsProperty = (name, base) =>
	name.length > base.length &&
	name.charCodeAt(base.length) === CC_HYPHEN_MINUS &&
	name.startsWith(base);

// A box side, corner or axis a property names, physical or flow-relative.
const PHYSICAL_SIDE_RE =
	/-(?:top|right|bottom|left|x|y)(?=-|$)|^(?:(?:min|max)-)?(?:top|right|bottom|left|width|height)$|-(?:width|height)$/;
const LOGICAL_SIDE_RE = /(?:^|-)(?:inline|block|start|end)(?=-|$)/;

/**
 * Whether a declaration between a merge's slots keeps the later slots from
 * moving above it. Of a property no dataset names only the words are known:
 * a vendor one may set anything, another its own family.
 * @param {string} between the property standing between, lowercased
 * @param {string[]} later the slots written after it
 * @param {string[]} families the prefixes an unnamed property is read by
 * @returns {boolean} true when the merge must not step over it
 */
const blocksMerge = (between, later, families) => {
	if (between.startsWith("--")) return false;
	if (getDeclarationRanks().has(between)) {
		const property = canonicalProperty(between);
		for (const slot of later) {
			if (orderMatters(property, canonicalProperty(slot))) return true;
		}
		return false;
	}
	if (between.charCodeAt(0) === CC_HYPHEN_MINUS) return true;
	return families.some(
		(family) => between === family || between.startsWith(`${family}-`)
	);
};

// The properties `sideRoot` reads as `inset`'s and as `size`'s sides.
const INSET_SIDE_RE = /^(?:top|right|bottom|left)$/;
const SIZE_PROPERTY_RE =
	/^(?:(?:min|max)-)?(?:width|height|inline-size|block-size)$/;

/**
 * The word a property's sides share: `margin` for `margin-left` and
 * `margin-inline-start`, `inset` for `top`, `size` for `width` and `inline-size`.
 * @param {string} property a lowercased property name
 * @returns {string} that word
 */
const sideRoot = (property) => {
	const bare =
		property.charCodeAt(0) === CC_HYPHEN_MINUS
			? property.replace(VENDOR_ITEM_PREFIX_RE, "")
			: property;
	if (INSET_SIDE_RE.test(bare)) return "inset";
	if (SIZE_PROPERTY_RE.test(bare)) return "size";
	const dash = bare.indexOf("-");
	return dash === -1 ? bare : bare.slice(0, dash);
};

/**
 * A run of printed declarations settled, as a print of it alone would be.
 * @param {string} body the declarations, each with its `;`
 * @param {boolean} keyframe whether the block is a keyframe's
 * @returns {string | null} the run settled, or null where nothing changes
 */
const settledBody = (body, keyframe) => {
	if (!body.endsWith(";")) return null;
	const declarations = blockDeclarations(body.slice(0, -1));
	if (declarations === null) return null;
	// One left open takes the rest of the block in, so it is left where it stands.
	const open = lastDeclarationCloses(declarations)
		? []
		: declarations.splice(-1, 1);
	const settled = getCompressionPlugin().settleDeclarations(
		declarations.map((one) => `${one.text};`),
		keyframe
	);
	return settled === null
		? null
		: settled.join("") + open.map((one) => `${one.text};`).join("");
};

/**
 * Note where each rule nested in a block's body lands in it, and its anchors:
 * once per body, so a child written again has V8 compile only this again.
 * @param {CssPath} path the walk's accessors
 * @param {PrintContext} writer the print context
 * @param {Node[]} items the block's children
 * @param {string[]} texts what each prints as
 * @param {number[]} childAt which of `items` each rule written is, which of `childSpans` it left and where it lands in the body, flat
 * @param {BlockSpans[]} childSpans what each rule recorded as it printed
 * @param {number[] | null} anchors the body's anchors, or null where no map is wanted
 * @returns {RuleSpan[]} the body's spans
 */
const noteChildBlocks = (
	path,
	writer,
	items,
	texts,
	childAt,
	childSpans,
	anchors
) => {
	/** @type {RuleSpan[]} */
	const spans = [];
	for (let i = 0; i < childAt.length; i += 3) {
		const node = items[childAt[i]];
		const text = texts[childAt[i]];
		const own = childSpans[childAt[i + 1]];
		const at = childAt[i + 2];
		let inner = own;
		// A join or drop wrote the child again, so what it recorded names text
		// that moved: an at-rule's spans are read off the join's children.
		if (text !== writer.lookup(node)) {
			const entry = ruleEntryOf(node, text);
			inner = entry.atRule ? joinedAtRuleSpans(entry) : WHOLE_TEXT_SPANS;
		}
		collectRuleSpans(spans, node, text, at, path, inner);
		if (anchors === null) continue;
		// Read now: `resetEdits` drops the moves before the node is taken.
		anchors.push(at, formerOffset(startOf(node)));
		// A child written again keeps only its own start: what it nests moved.
		const nested = inner === own ? inner.anchors : null;
		if (nested === null) continue;
		const base = at + inner.bodyAt;
		for (let k = 0; k < nested.length; k += 2) {
			anchors.push(base + nested[k], nested[k + 1]);
		}
	}
	return spans;
};

/**
 * Put one declaration list together: the list-wide transforms (merge a family's
 * longhands into their shorthand, drop what a later declaration supersedes, add
 * and drop vendor prefixes, join adjacent rules) and the body text they make.
 * A rule's block and a whole `block-contents` parse are the same production, so
 * both go through here - what differs is only what is written around the body.
 * @param {CssPath} path the walk's accessors
 * @param {Declaration[]} decls the list's declarations
 * @param {Rule[] | null} rules the rules interleaved with them, if any
 * @param {PrintContext} writer the print context holding each node's text
 * @param {boolean} minify whether to run the transforms
 * @param {string} nl what prefixes each item: nothing minifying, a line break beautifying (declarations end in `;`, rules don't)
 * @param {Node | null} owner the block this is the body of, or null at top level
 * @param {boolean=} unusedRule whether `unusedSymbols` marked this block's rule, so nothing in it is written
 * @returns {{ body: string, items: Node[], texts: string[], superseded: Set<number> | null, droppedPrefix: Set<number> | null, addedPrefix: Map<number, string> | null, deadPrefixed: Set<Node> | null, spans: RuleSpan[] | null, anchors: number[] | null }} the body, and what went into it
 */
const composeBlockBody = (
	path,
	decls,
	rules,
	writer,
	minify,
	nl,
	owner,
	unusedRule = false
) => {
	// Merge the split declarations + child rules back into source order
	// (§5.4.5 loses their interleaving; reordering would change the cascade).
	/** @type {Node[]} */
	let items = decls;
	if (rules !== null && rules.length !== 0) {
		items =
			decls.length === 0
				? rules
				: [...decls, ...rules].sort((a, b) => startOf(a) - startOf(b));
	}
	// CSS Animations 1 §3: a keyframe ignores an `!important` declaration, so
	// one there is read for nothing and stands over nothing before it.
	const keyframe = owner !== null && isKeyframeRule(path);
	S._legacyBoxBlock =
		minify && S._prefixing !== null && laysOutAsLegacyBox(path, decls, writer);
	// A family's longhands are their shorthand, so they print as it: four sides or
	// corners, the two a pair shorthand sets, or an order-free one's slots.
	// Earlier tables win, though no property is in two.
	/** @type {Map<Node, string>[] | null} */
	let merges = null;
	// A write a later one of the same property leaves carrying nothing, found
	// before the merge so the family reads as the output will carry it.
	/** @type {Set<Node> | null} */
	let deadWrites = null;
	if (minify && decls.length >= 2) {
		const merged = getCompressionPlugin().mergeLonghands(
			path,
			decls,
			items,
			writer,
			keyframe
		);
		if (merged !== null) {
			merges = merged.merges;
			deadWrites = merged.deadWrites;
		}
	}
	// Sized up front, as `printedChildren` is.
	/** @type {string[]} */
	// eslint-disable-next-line unicorn/no-new-array
	const texts = new Array(items.length);
	// A rule `unusedSymbols` marked writes nothing, which is what the empty-block
	// drop below - and `streamClose`'s - then takes out; a custom property it
	// named goes on its own, wherever it stands.
	const dropAll = unusedRule;
	for (let i = 0; i < items.length; i++) {
		const item = items[i];
		/** @type {string | undefined} */
		let replacement;
		if (merges !== null) {
			for (const merged of merges) {
				replacement = merged.get(item);
				if (replacement !== undefined) break;
			}
		}
		let text = replacement === undefined ? writer.get(item) : replacement;
		if (minify && (dropAll || S._unusedSymbols !== null)) {
			text =
				dropAll || getCompressionPlugin().unusedCustomProperty(path, item, text)
					? ""
					: text;
		}
		texts[i] = text;
	}
	// The block's children have all printed, so their sibling state is final:
	// which a twin has made dead, and which still wait for one. A rule that may
	// yet be taken back stays one rule, so it is kept out of a join.
	const childScope =
		S._seenPrefixRules === null ? undefined : S._seenPrefixRules.get(owner);
	// One signature holds every twin written under it, so the rules are the
	// lists flattened rather than the values themselves.
	/** @type {Set<Node> | null} */
	let pendingRules = null;
	if (childScope !== undefined && childScope.pending !== null) {
		pendingRules = new Set();
		for (const held of childScope.pending.values()) {
			for (const node of held) pendingRules.add(node);
		}
	}
	// A block of declarations alone, most of them, holds no rule to join or drop.
	if (minify && items !== decls) {
		getCompressionPlugin().ruleList(path, items, texts, pendingRules);
	}
	// WHY: only the last of a set of declarations of one property can be read, so
	// the earlier carry nothing, whatever stands between them. Identical text
	// always resolves that way; a differently spelled value where the later writes
	// every name the earlier does, or where every target reads it
	// (`valueReadByTarget`), since otherwise the earlier is its fallback -
	// dropping those is how esbuild and lightningcss lose a `color(display-p3 ...)`
	// pair.
	// With no selection there are no engines to name, so the same question is
	// answered only where `dropOverriddenDeclarations` asks for it - csso and
	// cssnano answer it unconditionally, and give up the same fallback pair.
	/** @type {Set<number> | null} */
	let superseded = null;
	// CSS Animations 1 §3: a keyframe ignores an `!important` declaration, so one
	// there is read for nothing and stands over nothing. One item supersedes
	// nothing, and most rules hold one or none.
	const dropDead = minify && S._transforms.removeDeadRules && items.length > 1;
	const foldLonghands =
		minify && S._transforms.mergeLonghands && items.length > 1;
	if (dropDead || foldLonghands) {
		superseded = getCompressionPlugin().supersede(
			path,
			items,
			texts,
			writer,
			deadWrites,
			pendingRules,
			keyframe,
			dropDead,
			foldLonghands
		);
	}
	// Vendor prefixes: drop a prefixed declaration no target needs (its
	// unprefixed sibling already covers them), and before an unprefixed one
	// add the prefixes a target still needs. Off with no target list.
	/** @type {Set<number> | null} */
	let droppedPrefix = null;
	/** @type {Map<number, string> | null} */
	let addedPrefix = null;
	const prefixing = S._prefixing;
	if (prefixing !== null) {
		const decisions = prefixing.declarations(
			path,
			items,
			texts,
			nl,
			superseded
		);
		if (decisions !== null) {
			droppedPrefix = decisions.dropped;
			addedPrefix = decisions.added;
		}
	}
	const lowering = S._lowering;
	if (
		dropDead &&
		prefixing !== null &&
		lowering !== null &&
		S._transforms.lowerUnsupported
	) {
		droppedPrefix = prefixing.dropShadowedByLowered(
			path,
			items,
			texts,
			keyframe,
			droppedPrefix,
			lowering
		);
	}
	// A color the target cannot read gets the declaration it names written again
	// before it, in a spelling it does. Only where the selection names a function
	// no target reads, which keeps this off every other block.
	/** @type {Map<number, string> | null} */
	let addedFallback = null;
	if (
		minify &&
		lowering !== null &&
		S._colorFallbacksNeeded &&
		S._transforms.colorFallbacks
	) {
		addedFallback = lowering.colorFallbacks(
			path,
			items,
			texts,
			superseded,
			droppedPrefix,
			dropDead,
			keyframe
		);
	}
	// Every child has printed by now, so the sibling set they shared goes.
	if (S._seenPrefixRules !== null && owner !== null) {
		S._seenPrefixRules.delete(owner);
	}
	// A nested prefixed rule an unprefixed twin has since made dead weight:
	// the twin could not take it back out of the output, since the text was
	// still on its way here, so it is left out as the body is put together.
	const deadPrefixed = childScope === undefined ? null : childScope.dead;
	let body = "";
	// One per child with a body, in the order they finished - which is what
	// `rules` holds, so there is nothing to count. Nothing reads them while
	// not minifying, when no block records any.
	const bodies = minify && rules !== null ? rules.length : 0;
	const childSpans =
		bodies === 0 ? NO_BLOCK_SPANS : S._blockSpans.splice(-bodies, bodies);
	let atChild = 0;
	/** @type {number[]} */
	const childAt = [];
	// Where each rule nested in the body starts, for the source map's anchors.
	/** @type {number[] | null} */
	const anchors = bodies !== 0 && writer.mapWanted ? [] : null;
	// What each written declaration prints as, its fallback and vendor copies
	// with it, where the block's order is one `declarationOrder` may choose.
	/** @type {string[] | null} */
	const pieces =
		minify &&
		S._transforms.reorderDeclarations &&
		items.length > 1 &&
		owner !== null &&
		(path.type(owner) === NODE_TYPE_QUALIFIED_RULE ||
			NESTED_GROUP_AT_RULES.has(atKeywordOf(owner))) &&
		getCompressionPlugin().writesOnlyDeclarations(path, items, texts)
			? []
			: null;
	/** @type {number[]} */
	const pieceAt = [];
	// Whether a merge, a fold or a drop left what no pass above has read, or a
	// shorthand came out as its longhands.
	let unsettled =
		minify &&
		(merges !== null ||
			(superseded !== null && superseded.size !== 0) ||
			// A copy written beside the author's own vendor names may join them.
			(addedPrefix !== null &&
				texts.some(
					(text) =>
						text.charCodeAt(0) === CC_HYPHEN_MINUS &&
						text.charCodeAt(1) !== CC_HYPHEN_MINUS
				)));
	// Where the declarations since the last rule start in the body.
	let runAt = 0;
	/**
	 * Settle the declarations a lowering left at the body's end, up to its last.
	 * @returns {void}
	 */
	const settleRun = () => {
		if (!unsettled) return;
		const settled = settledBody(body.slice(runAt), keyframe);
		if (settled === null) return;
		prior = body.slice(0, runAt);
		last = settled;
		body = prior + last;
	};
	// The body before its last piece, and that piece: the `;` a `}` makes
	// redundant is cut off the piece, as reading the body's end would flatten it.
	let prior = "";
	let last = "";
	for (let i = 0; i < texts.length; i++) {
		const isBlock =
			bodies !== 0 && path.type(items[i]) !== NODE_TYPE_DECLARATION;
		if (isBlock) atChild++;
		if (droppedPrefix !== null && droppedPrefix.has(i)) continue;
		let text = texts[i];
		if (text.length === 0) continue;
		if (superseded !== null && superseded.has(i)) continue;
		if (deadPrefixed !== null && deadPrefixed.has(items[i])) continue;
		// Before the vendor spellings: this one is the oldest of the set, and the
		// only one an engine reading none of the others is left with.
		if (addedFallback !== null) {
			const fallback = addedFallback.get(i);
			if (fallback !== undefined) {
				body +=
					nl + (S._oldTokenizer ? spaceForOldTokenizer(fallback) : fallback);
				const add = addedPrefix === null ? undefined : addedPrefix.get(i);
				if (add !== undefined) {
					const colon = text.indexOf(":");
					const property = printedProperty(text, colon);
					const needed = neededPrefixes(getPrefixedProperties(), property);
					if (needed !== null) {
						for (const spelling of needed) {
							const original = prefixedDeclaration(spelling, text, colon);
							if (original.length === 0 || !add.includes(original)) continue;
							const prefixed = prefixedDeclaration(spelling, fallback, colon);
							if (prefixed.length !== 0) {
								body +=
									nl +
									(S._oldTokenizer ? spaceForOldTokenizer(prefixed) : prefixed);
							}
						}
					}
				}
			}
		}
		if (addedPrefix !== null) {
			const add = addedPrefix.get(i);
			if (add !== undefined) {
				body += S._oldTokenizer ? spaceForOldTokenizer(add) : add;
			}
		}
		// Last, over what every list-wide pass above left: those read a
		// declaration's property out of its text, and a shorthand lowered into its
		// longhands is no longer one declaration to read.
		if (minify && !isBlock) {
			if (lowering !== null) {
				const expanded = lowering.shorthand(text);
				if (expanded !== null) {
					unsettled = true;
					text = lowering.expandedShorthand(
						path,
						i,
						expanded,
						items,
						texts,
						superseded,
						droppedPrefix,
						addedFallback,
						dropDead,
						keyframe
					);
				}
			}
			if (S._oldTokenizer) text = spaceForOldTokenizer(text);
		}
		if (pieces !== null) {
			pieces.push(body + text);
			pieceAt.push(i);
			body = "";
			continue;
		}
		if (isBlock) settleRun();
		body += nl;
		const at = body.length;
		prior = body;
		last = text;
		body += text;
		if (isBlock) {
			childAt.push(i, atChild - 1, at);
			runAt = body.length;
		}
	}
	const settledPieces =
		pieces !== null && unsettled
			? settledBody(pieces.join(""), keyframe)
			: null;
	if (settledPieces !== null) {
		last = orderJoinedBody(settledPieces.slice(0, -1), true);
		body = last;
	} else if (pieces !== null) {
		const order = getCompressionPlugin().declarationOrder(
			texts,
			items,
			pieceAt,
			writer
		);
		for (let i = 0; i < pieces.length; i++) {
			prior = body;
			last = pieces[order === null ? i : order[i]];
			body += last;
		}
	} else {
		settleRun();
	}
	// Where each rule this block carries lands in it, so the copy making one dead
	// finds it without a second read of the sheet. A nested block's spans move in
	// with its text and its prelude joins their keys.
	const spans =
		childAt.length === 0
			? null
			: noteChildBlocks(
					path,
					writer,
					items,
					texts,
					childAt,
					childSpans,
					anchors
				);
	// Drop the redundant `;` a following `}` - or, at top level, the end of the
	// input - makes so, when minifying.
	if (
		minify &&
		last.length !== 0 &&
		last.charCodeAt(last.length - 1) === CC_SEMICOLON
	) {
		body = prior + last.slice(0, -1);
	}

	return {
		body,
		items,
		texts,
		superseded,
		droppedPrefix,
		addedPrefix,
		deadPrefixed,
		spans,
		anchors
	};
};

/**
 * The printed text of every child of a node, in order, in an array of exactly
 * that size: pushing into an empty one reserves room for 17, most of it unused.
 * @param {Node} n the node
 * @param {PrintContext} writer the print context of a minifying print
 * @param {number} lead how many slots to leave in front for the caller to fill
 * @returns {string[]} the texts
 */
const printedChildren = (n, writer, lead) => {
	const start = T._listStarts[n];
	const len = T._listLengths[n];
	/** @type {string[]} */
	// eslint-disable-next-line unicorn/no-new-array
	const out = new Array(lead + len);
	for (let k = 0; k < len; k++) {
		out[lead + k] = writer.get(T._listItems[start + k]);
	}
	return out;
};

/**
 * Append the printed text of every child of `n` to `out`, in order - read where
 * the child list lies rather than materialized into a list of its own first.
 * @param {Node} n the node
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {string[]} out the array to append to
 * @param {string[]=} parts normalized token text before comment injection
 * @param {import("./syntax-layout").ComponentComment[]=} comments filled with owned comment positions
 */
const appendChildTexts = (n, writer, out, parts, comments) => {
	const i = n;
	const start = T._listStarts[i];
	const len = T._listLengths[i];
	if (writer.options.mode !== "beautify") {
		for (let k = 0; k < len; k++) out.push(writer.get(T._listItems[start + k]));
		return;
	}
	const type = T._types[n];
	const own = originalSpan(n);
	let at = own[0];
	let end = own[1];
	// A delimiter inside an unfinished EOF comment does not close the block.
	const complete =
		(type !== NODE_TYPE_FUNCTION && type !== NODE_TYPE_SIMPLE_BLOCK) ||
		end !== S._locConverter.inputLength ||
		closeAtEof(S._originalInput.slice(own[0], end)) ===
			S._originalInput.slice(own[0], end);
	if (type === NODE_TYPE_FUNCTION) {
		at = own[2] + 1;
		if (
			complete &&
			S._originalInput.charCodeAt(end - 1) === CC_RIGHT_PARENTHESIS
		) {
			end--;
		}
	} else if (type === NODE_TYPE_SIMPLE_BLOCK) {
		at++;
		if (complete && /^[)\]}]$/.test(S._originalInput[end - 1])) end--;
	} else if (type === NODE_TYPE_DECLARATION) {
		at = len === 0 ? end : originalStart(T._listItems[start]);
	} else if (type === NODE_TYPE_AT_RULE || type === NODE_TYPE_QUALIFIED_RULE) {
		if (type === NODE_TYPE_AT_RULE) at = own[2];
		end = own[3] === -1 ? end : own[3];
	}
	/** @type {import("./syntax-layout").CommentGap[] | undefined} */
	const spans = comments === undefined ? undefined : [];
	// The children other than whitespace around the last comment, where the line
	// breaks between them start and end, and how many children were looked at.
	let previousIndex = -1;
	let nextIndex = -1;
	let firstBreak = -1;
	let lastBreak = -1;
	let looked = 0;
	/**
	 * Finds what is around a gap's comments, once for all the gaps between two
	 * children other than whitespace.
	 * @param {number} childIndex following child, or the child count
	 * @returns {void}
	 */
	const lookAround = (childIndex) => {
		if (childIndex <= nextIndex) return;
		for (; looked < childIndex; looked++) {
			if (T._types[T._listItems[start + looked]] !== NODE_TYPE_WHITESPACE) {
				previousIndex = looked;
			}
		}
		nextIndex = childIndex;
		while (
			nextIndex < len &&
			T._types[T._listItems[start + nextIndex]] === NODE_TYPE_WHITESPACE
		) {
			nextIndex++;
		}
		const before =
			previousIndex < 0
				? own[0]
				: originalEnd(T._listItems[start + previousIndex]);
		const after =
			nextIndex === len ? end : originalStart(T._listItems[start + nextIndex]);
		const between = S._originalInput.slice(before, after);
		const first = between.search(/[\r\n]/);
		firstBreak = first === -1 ? Infinity : before + first;
		lastBreak =
			first === -1
				? -1
				: before +
					Math.max(between.lastIndexOf("\n"), between.lastIndexOf("\r"));
	};
	/**
	 * @param {number} to the gap end
	 * @param {number} childIndex following child, or the child count
	 * @returns {string} retained gap text
	 */
	const gap = (to, childIndex) => {
		const text = commentGapText(S._originalInput, at, to, writer, spans);
		if (comments !== undefined && spans !== undefined && spans.length !== 0) {
			lookAround(childIndex);
			for (const span of spans) {
				comments.push({
					...span,
					childIndex: nextIndex,
					previousIndex,
					beforeLine: firstBreak < span.start,
					afterLine: lastBreak >= span.end
				});
			}
			spans.length = 0;
		}
		return text;
	};
	for (let k = 0; k < len; k++) {
		const child = T._listItems[start + k];
		out.push(
			gap(originalStart(child), k) +
				(parts === undefined ? writer.get(child) : parts[k])
		);
		at = originalEnd(child);
	}
	const trailing = type === NODE_TYPE_DECLARATION ? "" : gap(end, len);
	if (trailing !== "") {
		if (len === 0) out.push(trailing);
		else out[out.length - 1] += trailing;
	}
};

/**
 * Read the authored boundaries of a node, including gaps collapsed by an edit.
 * @param {Node} node the node
 * @returns {[number, number, number, number]} original start, end, name end and block start
 */
const originalSpan = (node) => {
	const span =
		S._originalSpans === null ? undefined : S._originalSpans.get(node);
	return span === undefined
		? [
				formerOffset(T._starts[node]),
				formerOffset(T._ends[node]),
				formerOffset(T._aux0[node]),
				T._aux1[node] === -1 ? -1 : formerOffset(T._aux1[node])
			]
		: span;
};

/**
 * Read where a node starts in the authored source, as `originalSpan` does,
 * without building the span.
 * @param {Node} node the node
 * @returns {number} its original start
 */
const originalStart = (node) => {
	const span =
		S._originalSpans === null ? undefined : S._originalSpans.get(node);
	return span === undefined ? formerOffset(T._starts[node]) : span[0];
};

/**
 * Read where a node ends in the authored source, as `originalSpan` does,
 * without building the span.
 * @param {Node} node the node
 * @returns {number} its original end
 */
const originalEnd = (node) => {
	const span =
		S._originalSpans === null ? undefined : S._originalSpans.get(node);
	return span === undefined ? formerOffset(T._ends[node]) : span[1];
};

// A fresh (safely retainable) array of a node's flat content span: a
// function's or block's value, a rule's prelude.
/** @type {(n: Node) => Node[]} */
const materializeList = (n) => {
	const i = n;
	const start = T._listStarts[i];
	const len = T._listLengths[i];
	/** @type {Node[]} */
	const out = [];
	for (let k = 0; k < len; k++) out.push(T._listItems[start + k]);
	return out;
};

/**
 * Adds a list of nodes to the flat buffer.
 * @param {Node[]} nodes the nodes
 * @returns {number} where it starts
 */
const appendList = (nodes) => {
	const start = T._listItemTop;
	const end = start + nodes.length;
	if (end > T._listItems.length) growListItems(end);
	for (let i = 0; i < nodes.length; i++) T._listItems[start + i] = nodes[i];
	T._listItemTop = end;
	return start;
};

// The source the nodes a print adds read, appended to the input once a run.
const ADDED_SOURCE = "\n:is() :not(), and or all\n";

/**
 * Adds text to the end of the input, for nodes the source does not hold.
 * @param {string} text the text
 * @returns {number} where it starts
 */
const appendSource = (text) => {
	const at = S._input.length;
	const same = S._originalInput === S._input;
	S._input += text;
	S._originalInput = same ? S._input : S._originalInput + text;
	return at;
};

/**
 * @param {string} text what a node a print adds reads, as {@link ADDED_SOURCE} holds it
 * @returns {number} where it stands in the input
 */
const addedSource = (text) => {
	if (S._addedSource === -1) S._addedSource = appendSource(ADDED_SOURCE);
	return S._addedSource + ADDED_SOURCE.indexOf(text);
};

/**
 * @param {number} type the token's `NodeType`
 * @param {string} text its text, one {@link ADDED_SOURCE} holds
 * @returns {Node} the token
 */
const makeAdded = (type, text) => {
	const start = addedSource(text);
	return makeLeaf(type, start, start + text.length);
};

/**
 * How much text nodes print as, at most: a container a print made stands for
 * more than its own span.
 * @param {Node[]} nodes the nodes
 * @returns {number} its length
 */
const textLength = (nodes) => {
	let length = 0;
	for (const node of nodes) {
		const type = T._types[node];
		if (type === NodeType.Whitespace) {
			length++;
		} else if (type === NodeType.Function) {
			length +=
				T._aux0[node] - T._starts[node] + 2 + textLength(materializeList(node));
		} else if (type === NodeType.SimpleBlock) {
			length += 2 + textLength(materializeList(node));
		} else {
			length += T._ends[node] - T._starts[node];
		}
	}
	return length;
};

/**
 * Makes a `:is()` or `:not()` around nodes.
 * @param {"is" | "not"} name its name
 * @param {Node[]} nodes what it holds
 * @returns {Node[]} its colon and function
 */
const makePseudo = (name, nodes) => {
	const start = addedSource(`:${name}(`);
	const colon = makeLeaf(NodeType.Colon, start, start + 1);
	const fn = makeContainer(
		NodeType.Function,
		start + 1,
		start + name.length + 3
	);
	T._aux0[fn] = start + name.length + 1;
	T._listStarts[fn] = appendList(nodes);
	T._listLengths[fn] = nodes.length;
	return [colon, fn];
};

/**
 * Makes a `(...)` around nodes.
 * @param {Node[]} nodes what it holds
 * @returns {Node} the block
 */
const makeGroup = (nodes) => {
	const start = addedSource("(");
	const group = makeContainer(NodeType.SimpleBlock, start, start + 2);
	T._listStarts[group] = appendList(nodes);
	T._listLengths[group] = nodes.length;
	return group;
};

/**
 * @param {Node} node a function or block
 * @param {Node[]} nodes what its copy holds
 * @returns {Node} the copy
 */
const copyContainer = (node, nodes) => {
	const copy = makeContainer(T._types[node], T._starts[node], T._ends[node]);
	T._aux0[copy] = T._aux0[node];
	T._flags[copy] = T._flags[node];
	T._listStarts[copy] = appendList(nodes);
	T._listLengths[copy] = nodes.length;
	return copy;
};

/**
 * Give a function or block other children, already printed.
 * @param {Node} node the function or block
 * @param {Node[]} nodes its children
 * @returns {void}
 */
const replaceChildren = (node, nodes) => {
	if (S._keptRun) {
		S._keptLists.push(node, T._listStarts[node], T._listLengths[node]);
	}
	T._listStarts[node] = appendList(nodes);
	T._listLengths[node] = nodes.length;
};

/**
 * Make a node another type, which a kept tree takes back after the run.
 * @param {Node} node the node
 * @param {number} type its `NodeType`
 * @returns {void}
 */
const changeType = (node, type) => {
	if (S._keptRun) S._keptTypes.push(node, T._types[node]);
	T._types[node] = type;
};

/**
 * Give a function another name.
 * @param {Node} node the function
 * @param {string} name its name
 * @returns {void}
 */
const renameFunction = (node, name) => {
	S._givenNames.set(node, name);
};

/**
 * Turn a function into the `(...)` its arguments stand in.
 * @param {Node} node the function
 * @returns {void}
 */
const turnIntoGroup = (node) => {
	changeType(node, NodeType.SimpleBlock);
	S._givenNames.set(node, "(");
};

/**
 * Turn a token or a function into one token of another text.
 * @param {Node} node the token or function
 * @param {number} type the token's `NodeType`
 * @param {string} text its text
 * @returns {void}
 */
const turnIntoToken = (node, type, text) => {
	changeType(node, type);
	S._tokenTexts.set(node, text);
};

/**
 * Make a token the source does not hold, printed: its text is what it prints as.
 * @param {PrintContext} writer the print context
 * @param {number} type the token's `NodeType`
 * @param {string} text its text
 * @param {Node} from the node it stands for, whose place in the source it has
 * @returns {Node} the token
 */
const makeToken = (writer, type, text, from) => {
	const token = makeLeaf(type, T._starts[from], T._ends[from]);
	// An ordinal counts the nodes of the source alone.
	S._ordinalCount--;
	S._tokenTexts.set(token, text);
	writer.printedAs(token, text);
	return token;
};

// How many numbers {@link keepNodes} writes a node as.
const KEPT_NODE_SIZE = 7;

/**
 * Writes nodes out of the tree, whose ids the next top-level node takes over.
 * @param {Node[]} nodes component values
 * @param {(node: Node) => void=} wrote called with each node as it is written
 * @returns {Int32Array} them and what they hold, each before what it holds
 */
const keepNodes = (nodes, wrote) => {
	/**
	 * @param {Node[]} list nodes
	 * @returns {number} how many they are, with what they hold
	 */
	const count = (list) => {
		let total = list.length;
		for (const node of list) {
			if (HAS_CHILD_LIST[T._types[node]] === 1) {
				total += count(materializeList(node));
			}
		}
		return total;
	};
	const out = new Int32Array(count(nodes) * KEPT_NODE_SIZE);
	let at = 0;
	/**
	 * @param {Node} node a node
	 * @returns {void}
	 */
	const keep = (node) => {
		const type = T._types[node];
		const holds = HAS_CHILD_LIST[type] === 1;
		out[at] = type;
		out[at + 1] = T._starts[node];
		out[at + 2] = T._ends[node];
		if (HAS_NAME[type] === 1 || type === NodeType.Url) {
			out[at + 3] = T._aux0[node];
		}
		if (type === NodeType.Url) out[at + 4] = T._aux1[node];
		if (holds) {
			out[at + 5] = T._flags[node];
			out[at + 6] = T._listLengths[node];
		}
		at += KEPT_NODE_SIZE;
		if (wrote !== undefined) wrote(node);
		if (holds) for (const item of materializeList(node)) keep(item);
	};
	for (const node of nodes) keep(node);
	return out;
};

/**
 * Puts nodes {@link keepNodes} wrote out back into the tree, as new ones.
 * @param {Int32Array} kept the nodes as it wrote them
 * @param {(node: Node, index: number) => void=} made called with each node and where it stands among them
 * @returns {Node[]} the nodes
 */
const makeKeptNodes = (kept, made) => {
	let at = 0;
	/**
	 * @returns {Node} the node standing next
	 */
	const make = () => {
		const from = at;
		at += KEPT_NODE_SIZE;
		const type = kept[from];
		if (HAS_CHILD_LIST[type] !== 1) {
			const leaf = makeLeaf(type, kept[from + 1], kept[from + 2]);
			if (type === NodeType.Url) {
				T._aux0[leaf] = kept[from + 3];
				T._aux1[leaf] = kept[from + 4];
			}
			if (made !== undefined) made(leaf, from / KEPT_NODE_SIZE);
			return leaf;
		}
		/** @type {Node[]} */
		const items = [];
		for (let i = 0; i < kept[from + 6]; i++) items.push(make());
		const node = makeContainer(type, kept[from + 1], kept[from + 2]);
		T._aux0[node] = kept[from + 3];
		T._flags[node] = kept[from + 5];
		T._listStarts[node] = appendList(items);
		T._listLengths[node] = items.length;
		if (made !== undefined) made(node, from / KEPT_NODE_SIZE);
		return node;
	};
	/** @type {Node[]} */
	const nodes = [];
	while (at < kept.length) nodes.push(make());
	return nodes;
};

/**
 * @param {Node} node a node
 * @returns {string} the `--name` an identifier spells, escapes resolved, or `""`
 */
const customNameOf = (node) => {
	if (T._types[node] !== NodeType.Ident) return "";
	const name = unescapeIdentifier(printedSource(node));
	return name.startsWith("--") ? name : "";
};

/**
 * Give a rule another prelude, which a kept tree takes back after the run.
 * @param {Node} rule the rule
 * @param {Node[]} nodes the prelude
 * @returns {void}
 */
const replacePrelude = (rule, nodes) => {
	if (S._keptRun) {
		S._keptLists.push(rule, T._listStarts[rule], T._listLengths[rule]);
	}
	T._listStarts[rule] = appendList(nodes);
	T._listLengths[rule] = nodes.length;
};

// A longer prelude is written out each time rather than kept.
const MEMOIZED_PRELUDE_NODES = 256;

/**
 * Put what each `@custom-media` or `@custom-selector` name a rule's prelude
 * asks for stands for in the tree, and print the nodes that adds.
 * @param {Node} rule the rule, its prelude walked and the walk still in it
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const writeCustomNames = (rule, writer) => {
	const { media, selectors, preludes } = /** @type {CustomNames} */ (
		S._customNames
	);
	settle(rule);
	const before = T._nodeCount;
	const ordinals = S._ordinalCount;
	const name =
		T._types[rule] === NodeType.AtRule
			? atKeyword(S._input.slice(T._starts[rule] + 1, T._aux0[rule]))
			: "";
	// Most sheets ask for a name in the same words each time.
	const end = T._aux1[rule];
	const key =
		name === "media" && end !== -1 && !S._edited
			? S._input.slice(T._aux0[rule], end)
			: "";
	const known = key === "" ? undefined : preludes.get(key);
	if (known !== undefined && spendCustomExpansion(known.length)) {
		const { nodes, texts } = known;
		const made = makeKeptNodes(nodes, (node, index) => {
			writer.printedAs(node, texts[index]);
		});
		replacePrelude(rule, made);
		S._ordinalCount = ordinals;
		return;
	}
	const left = S._customExpansionLeft;
	/** @type {Node[] | null} */
	let list = null;
	if (name === "media" || name === "import" || name === "custom-media") {
		if (media.size !== 0) list = getCustomMediaPlugin().prelude(rule, name);
	} else if ((name === "" || name === "scope") && selectors.size !== 0) {
		list = getCustomSelectorPlugin().prelude(rule);
	}
	S._ordinalCount = ordinals;
	if (list === null) return;
	replacePrelude(rule, list);
	// The visitors read the name; only the print reads what stands for it.
	const visitors = S._walkVisitors;
	const edited = S._edited;
	S._walkVisitors = STOPPED_VISITORS;
	S._edited = false;
	for (let i = 0; i < list.length; i++) {
		if (list[i] <= before) continue;
		walkValue(list[i], rule, i, writer);
		if (edited) {
			/** @type {EditContext} */ (S._editContext).mark(list[i], true);
		}
	}
	S._edited = edited;
	S._walkVisitors = visitors;
	if (key !== "" && T._nodeCount - before < MEMOIZED_PRELUDE_NODES) {
		/** @type {string[]} */
		const texts = [];
		preludes.set(key, {
			nodes: keepNodes(list, (node) => {
				texts.push(writer.get(node));
			}),
			texts,
			length: left - S._customExpansionLeft
		});
	}
};

/**
 * Hold every visitor back for a skipped node's subtree, which a print walks.
 * @returns {false} the skip the walk goes on with: none
 */
const holdSkippedVisitors = () => {
	S._skippedVisitors = haltVisitors(S._walkVisitors);
	return false;
};

/**
 * Put back what {@link holdSkippedVisitors} held, as the skipped node exits.
 * @returns {void}
 */
const resumeSkippedVisitors = () => {
	resumeVisitors(/** @type {VisitorFn[][]} */ (S._skippedVisitors));
	S._skippedVisitors = null;
	S._skippedFrame = -1;
};
/** @type {CompiledVisitorMap} the map a stopped walk dispatches from */
const STOPPED_VISITORS = [];

/**
 * The node and list columns one parse writes: the stylesheet as typed-array
 * columns indexed by node id. `T` is the tree being read; a nested run parks
 * it in a spare beside the parser's (see `swapTrees`).
 */
class SyntaxTree {
	constructor() {
		// WHY: the struct-of-arrays store - nodes live in reused typed-array columns. A
		// node ref is its integer id and fields live in parallel arrays indexed by it,
		// with two reused int slots (`_aux0/1`) and a flags byte for the per-type
		// extras, and child lists on three object arrays. Aux slot meaning by type:
		//   url:         aux0 contentStart, aux1 contentEnd
		//   function:    aux0 nameEnd
		//   declaration: aux0 nameEnd, flags bit0 important, aux1 spelling id once
		//                `FLAG_PROPERTY_ID_READ` says it was read (see `spellingIdOf`)
		//   at-rule:     aux0 nameEnd, aux1 blockStart (blockEnd == end)
		//   qualified:   aux1 blockStart (blockEnd == end)
		// `name` / `nameStart` / a simple block's `token` are derived from the source
		// on read (see the accessors), so they need no slot. A node's main content
		// (value | prelude | stylesheet rules) is a `_listItems` span (see below).
		// `grammar` resets `_nodeCount` to 0 after each top-level rule's walk, so the
		// buffers are reused across rules and the parse allocates almost nothing.
		this._nodeCapacity = 0;
		this._nodeCount = 0;
		this._types = EMPTY_U8;
		this._starts = EMPTY_I32;
		this._ends = EMPTY_I32;
		this._aux0 = EMPTY_I32;
		this._aux1 = EMPTY_I32;
		this._flags = EMPTY_U8;
		// Content-list spans: a container's value / prelude is `_listItems[start, start+len)`
		// (node refs), recycled per top-level rule like the node columns.
		this._listStarts = EMPTY_I32;
		this._listLengths = EMPTY_I32;
		this._listItems = EMPTY_I32;
		this._listItemTop = LIST_ITEMS_FLOOR;
		// Peak usage of the current parse, and use-once regrow hints: after an
		// over-capacity shrink the next grow jumps straight back to the previous
		// parse's peak (one exact-fit allocation instead of re-doubling up).
		this._nodePeak = 0;
		this._listItemPeak = 0;
		this._nodeGrowHint = 0;
		this._listItemGrowHint = 0;
		// Rule bodies sit behind an id-indexed Int32 column holding `1 + index` into two
		// dense append-only arrays, since scattered id-indexed stores degrade a plain
		// array to dictionary elements.
		this._bodyIdx = EMPTY_I32;
		/** @type {TreeSource | null} the source a taken tree reads, null in `T` and once released */
		this._source = null;
	}

	/**
	 * Hand the columns back once nothing reads the tree: the next take refills
	 * `T` with small ones, and large ones are let go.
	 * @returns {void}
	 */
	release() {
		if (lentTree === this) returnLent();
		if (this._source === null) return;
		if (this._source.active) {
			throw new Error(
				"css syntax: release() was called on a tree a run is still reading"
			);
		}
		this._source = null;
		this._nodeCount = 0;
		this._listItemTop = LIST_ITEMS_FLOOR;
		if (
			spareTree === null &&
			this._nodeCapacity <= SHRINK_CAPACITY &&
			this._listItems.length <= SHRINK_CAPACITY
		) {
			spareTree = this;
			return;
		}
		this._nodeCapacity = 0;
		this._types = EMPTY_U8;
		this._starts = EMPTY_I32;
		this._ends = EMPTY_I32;
		this._aux0 = EMPTY_I32;
		this._aux1 = EMPTY_I32;
		this._flags = EMPTY_U8;
		this._listStarts = EMPTY_I32;
		this._listLengths = EMPTY_I32;
		this._listItems = EMPTY_I32;
		this._bodyIdx = EMPTY_I32;
	}
}

/**
 * What a taken tree's reads need besides its columns: the source they slice.
 */
class TreeSource {
	/**
	 * @param {string} input the source as parsed, its NULs read as U+FFFD
	 * @param {string} originalInput the source before that
	 * @param {number} sourceEnd where the parsed source ends
	 * @param {LocConverter} locConverter its loc converter
	 */
	constructor(input, originalInput, sourceEnd, locConverter) {
		this.input = input;
		this.originalInput = originalInput;
		this.sourceEnd = sourceEnd;
		this.locConverter = locConverter;
		/** @type {(Rule | Declaration)[]} a kept tree's top-level nodes, in source order */
		this.tops = [];
		/** @type {number[]} a kept tree's comments, as start and end pairs */
		this.comments = [];
		/** @type {number} how many leading characters the kept parse skipped as a BOM */
		this.bomOffset = 0;
		/** @type {string} the production a kept tree was parsed as */
		this.as = "stylesheet";
		/** @type {boolean} whether a print that edited the kept tree consumed it */
		this.spent = false;
		/** @type {boolean} whether a run is reading the kept tree, whose columns it holds */
		this.active = false;
		/** @type {number} the kept tree's node count, which a run's comments grow only for the run */
		this.nodeCount = 0;
		/** @type {number} the kept tree's list cursor, which a run's refused inserts grow only for the run */
		this.listItemTop = 0;
	}
}

/**
 * The state of the walk and print reading one stylesheet: the streaming frames,
 * the per-run options and caches; the columns are its `SyntaxTree`. A run a
 * visitor or renderer starts parks it in a spare (see `swapTrees`).
 * @experimental exposed as `webpack.css.syntax.parser.Parser`; unstable API
 */
class SyntaxParser extends Tokenizer {
	constructor() {
		super("");
		// The declaration whose value is being walked, for the printer's property-scoped
		// guards; only tracked while printing, and read lazily (naming it costs a slice).
		/** @type {Node | null} */
		this._valueDeclaration = null;
		this._inSubstitutedValue = false;
		// Which rewrites this print makes. One object rather than a flag apiece: it is
		// read straight off the options, and a fixed shape keeps each read monomorphic.
		/** @type {Required<CssTransformOptions>} */
		this._transforms = DEFAULT_TRANSFORMS;
		// What `renameKeyframes` renames each keyframes name to, and what
		// `rebaseZIndex` rebases each `z-index` level to; null where nothing is.
		/** @type {Map<string, string> | null} */
		this._keyframeRenames = null;
		/** @type {Map<number, string> | null} */
		this._zIndexRenames = null;
		// The spelling a plugin gave a token this print, which the printer writes
		// in place of its source; empty outside a print.
		/** @type {Map<Node, string>} */
		this._spellings = new Map();
		/** @type {Map<Node, string>} the text of each token a plugin made or changed, which the source does not hold */
		this._tokenTexts = new Map();
		/** @type {Map<Node, string>} the name of each function a plugin renamed, and the bracket of each one it made a block */
		this._givenNames = new Map();
		// The node whose print visitors run now, and the spelling they gave it: a
		// slot, as the printer takes it straight after. -1 for none.
		/** @type {Node} */
		this._exitNode = -1;
		/** @type {string | undefined} */
		this._exitSpelling = undefined;
		// A rule's composed body, which a plugin gives the printer in place of its
		// children's texts joined.
		/** @type {BlockBody | undefined} */
		this._exitBody = undefined;
		// The same for a declaration's name and value, which are fields, not nodes.
		/** @type {string | undefined} */
		this._exitName = undefined;
		/** @type {string | undefined} */
		this._exitValue = undefined;
		// The plugins' visitors, fired on each node just before it prints; apart
		// from the walk's, so a visitor's `skipChildren()` or `stop()` skips none.
		/** @type {PrintVisitorMap} */
		this._printVisitors = [];
		// Set by the walk while inside a `@supports` prelude: the declaration there is
		// the subject of a feature test, so a value rewrite would change the question.
		this._inSupportsPrelude = false;
		// Set by the walk while inside an at-rule prelude that is no selector, where a
		// `[...]` is a block of tokens rather than an attribute selector.
		this._inAtRulePrelude = false;
		this._beautifyMediaPrelude = false;
		/** @type {string} the enclosing header grammar while printing its components */
		this._beautifyHeaderName = "";
		this._beautifySelectorPrelude = false;
		// Set for a `block-contents` print, which is a `style=""` value: a string is
		// quoted so the list holds one quote kind, and the attribute escapes none.
		this._inStyleAttribute = false;
		// CSS fragments are emitted inline, so only stylesheets get document separators.
		this._beautifyLineBreak = "";
		this._beautifyLastSourceEnd = -1;
		this._beautifyLineBreakMark = -1;
		/** @type {Map<Node, [number, number, number, number]> | null} */
		this._originalSpans = null;
		// Set by the walk inside a `@supports` `selector()`: the selector is what the
		// condition tests, so only its whitespace and escapes are respelled.
		this._inSupportsSelector = false;
		// Set by the walk while inside a custom property's value. Its tokens are
		// squeezed, but a rewrite that restates a value in another notation is held
		// back: `getPropertyValue()` hands this text back, so a color stays as written.
		this._inCustomProperty = false;
		// How many stepped-value functions the walk is inside. Everything below one
		// keeps the unit it was written with, folds included.
		this._steppedFunctionDepth = 0;
		// How many math functions the walk is inside. Non-zero is where `*` and `/` are
		// operators that need no whitespace rather than value separators; above one is
		// where a folded term is an operand of an outer expression rather than a value.
		this._mathFunctionDepth = 0;
		// The prefixed rule just printed, and the signature of the unprefixed twin that
		// would make it dead weight - read by whoever writes that rule out, so it can go
		// as a piece of its own. Null when the rule just printed is not one.
		/** @type {{ node: Node, signature: string, missing: Set<string> | null } | null} */
		this._prefixDropCandidate = null;
		// The walk's current position (`A.node` / `A.parent` read these; on the tree
		// so the accessor methods' defaults avoid self-referential `this` typing).
		/** @type {Node} */
		this._walkNode = 0;
		// The declaration `_inKeywordOnlyValue` last answered for, and its answer: one
		// value's identifiers all ask it, and the read is a pointer compare after the
		// first. Cleared with the rest of the parse state, so no node outlives it.
		/** @type {Node | -1} */
		this._keywordOnlyFor = -1;
		// The same for whether the value holds a component that leaves its words unread.
		this._brokenValueFor = -1;
		// Off, that verbatim rule stands; on, a custom property's tokens print like any
		// other value's and `getPropertyValue()` hands back the rewritten text.
		this._rewriteCustomProperties = false;
		// A custom property's value the input ran out in, as printed and left open.
		/** @type {{ printed: string, source: string } | null} */
		this._openCustomValue = null;
		// The token the input ran out in, as printed closed and as it prints open.
		this._eofPrinted = "";
		this._eofOpen = "";
		this._input = "";
		// Set by the walk while inside a `@media` / `@container` prelude, where a `(...)`
		// is a media feature rather than a declaration or a selector list.
		this._inMediaConditionPrelude = false;
		// What the target can read, from `output.environment`, as `ALLOWS_*` bits -
		// resolved once per run rather than per color. A set bit means it can: only
		// browserslist reports otherwise.
		this._targetAllows = ALLOWS_ALL;
		// The lowering a print with a browser selection writes through; null without one.
		/** @type {import("./syntax-lowering-plugin") | null} */
		this._lowering = null;
		// Whether the color being printed is read as numbers rather than shown - a
		// gradient stop, a `color-mix()` argument, a relative color's origin - where an
		// 8-bit hex moves the color the engine computes, not only how it is spelled.
		this._inColorOperand = false;
		// Set by the printer while folding a math function among a color's channels,
		// a number no layout scales, so its result takes six digits as one written does.
		this._foldingColorChannel = false;
		// Set by the walk while inside an `@property` body, where `initial-value` is
		// typed by the sibling `syntax` descriptor rather than by any grammar webpack
		// reads - so no rewrite of it can be known to still match.
		this._inPropertyRule = false;
		// Set by the walk while inside an `@function` body, where `result` carries the
		// token stream the call substitutes - as opaque as a custom property's value,
		// and empty on purpose when the function returns the guaranteed-invalid one.
		this._inFunctionRule = false;
		// Set by the walk while inside an `@font-feature-values` body, where each
		// sub-rule's declaration names are `<custom-ident>` feature values - so they are
		// case-sensitive, and two spellings of one name are two distinct entries.
		this._inFeatureValuesRule = false;
		// Set by the walk to whether the innermost at-rule is a `@keyframes` one,
		// so a rule whose parent is an at-rule reads it without the parent's name.
		this._inKeyframesRule = false;
		// ICSS mapping keys and values remain case-sensitive throughout their body.
		this._inIcssRule = false;
		/** @type {Set<string> | null} declared module value names */
		this._moduleValueNames = null;
		// The plugin writing vendor prefixes, or null. The selection still answers
		// which spellings a target reads, so `vendorPrefixes: false` turns off only this.
		/** @type {import("./syntax-prefixing-plugin") | null} */
		this._prefixing = null;
		// WHY: whether a `@namespace` or an `@import` could still be read here. Only a rule
		// the engine keeps closes the run one may stand in (CSS Namespaces 3 §3.1), an
		// unknown at-rule being thrown away, so only a valid qualified rule closes it. Empty
		// or not, a rule dropped while this is open would carry a dead one
		// after it back to the head and bring it to life.
		this._prologueOpen = false;
		// Where a comment the source never closed opened, or -1. §4.3.2 runs one to
		// EOF, so at most one is open and only a span reaching the end sits inside it.
		this._openCommentStart = -1;
		/** @type {Map<string, [string, number]>} */
		this._unitScale = ABSOLUTE_UNIT_SCALE;
		// WHY: whether a length may be rewritten into a shorter unit it is exactly equal
		// in. Off by default - the rewrite is sound, CSS Values 4 fixing the absolute
		// units against each other so `1pc` is `16px` on every medium, but it fires ~10
		// times in all of Bootstrap and costs bytes as often as it saves them once the
		// asset is compressed, and `cssnano` disables it in its default preset too. Time
		// is not gated: it is uncontested and every minifier does it.
		this._convertLengthUnits = false;
		this._keywordOnly = false;
		this._brokenValue = false;
		// Where an asynchronous caller's embedded sources are recorded instead of
		// rendered, set per print. Each entry carries the text to print once the answer
		// is in, so the `url()` around it is spelled from what it actually holds.
		/** @type {DeferredEmbeddedSource[] | undefined} */
		this._deferEmbeddedSource = undefined;
		/** Whether a nested rule is written on its own instead of inside its parent. */
		this._loweringNesting = false;
		// Where the tokens a print adds stand in the input, `-1` before the first.
		this._addedSource = -1;
		// What a print reports work it left undone to, how many more bytes lowered
		// selectors and prefixed copies may add, and which reports it already made.
		/** @type {((message: string) => void) | undefined} */
		this._warning = undefined;
		this._expansionLeft = 0;
		this._customExpansionLeft = 0;
		/** @type {Set<string>} */
		this._expansionWarned = new Set();
		// Whether `light-dark()` is written as the custom-property pair below, and
		// whether this print has written one - the defaults rule goes out only then.
		this._loweringLightDark = false;
		this._lightDarkUsed = false;
		// Whether this print deferred a gathered layer's text (`GatheredLayerText`).
		this._layersGathered = false;
		// The `@charset` piece a minified stylesheet starts with, taken back where
		// its output holds no non-ASCII character (-1 for none).
		this._charsetPiece = -1;
		// Whether the output is read as UTF-8 without a `@charset` saying so.
		this._assumeUtf8 = false;
		// The caller's renderer for source this stylesheet embeds, set per print.
		/** @type {EmbeddedSourceRenderer | undefined} */
		this._renderEmbeddedSource = undefined;
		this._sourceNamesLightDark = false;
		// ---- per-parse and per-run state ----
		/** @type {CssParseOptions["parseError"]} the running `parseA*` call's callback */
		this._parseError = undefined;
		// Each `offset:code` reported this parse: a backtracked span is read again.
		/** @type {Set<string>} */
		this._parseErrorsSeen = new Set();
		this._blockStart = 0;
		this._blockEnd = 0;
		// The body is where its record starts in `_listItems` (see `_bodyIdx`).
		this._blockBody = 0;
		this._bcBody = 0;
		// Whether the block just consumed streamed: read with `_bcDecls` / `_bcRules`.
		// A frame slot cannot answer this, because a block that never streamed may never
		// have written one (see `streamPublishFrame`).
		this._bcStreamed = false;
		/** @type {Uint8Array} */
		this._skipTypes = NO_SKIP_TYPES;
		// Fast-path flag: true only when a real skip set is active, so the (dominant)
		// no-skip parses pay one boolean test instead of a node-type lookup per value.
		this._skipActive = false;
		this._skipSelectorPrelude = false;
		this._skipAtRulePrelude = false;
		// Whether a qualified rule's prelude may be read as text, making no nodes,
		// since nothing in this run reads them. The texts of the top-level node being
		// read, each rule's `_aux0` one past the index of its own, 0 for none.
		this._readsPlainPreludes = false;
		/** @type {string[]} */
		this._plainPreludes = [];
		// Whether the last `consumeAListOfComponentValues` dropped a non-whitespace
		// value, which still stands beside a `{}` block for §5.4.6 step 8.
		this._listDropped = false;
		// Whether that list consumed a top-level `{}` block, the only value step 8 of
		// §5.4.6 has to look for.
		this._listHeldCurlyBlock = false;
		// The children of every block still open, innermost on top, in source order:
		// blocks nest, so each collects above the ones enclosing it and leaves the
		// stack as it was.
		this._childStack = EMPTY_I32;
		this._childTop = 0;
		// Each node's place in parse order, by id, from 1: a walk reuses ids once
		// a top-level rule is walked, so `A.ordinal` reads this instead.
		this._ordinals = EMPTY_I32;
		this._ordinalCount = 0;
		this._locConverter = /** @type {LocConverter} */ (
			/** @type {LocConverter | null} */ (null)
		);
		// The caller's input before §3.3 replaced its NULs, the same length, which
		// `A.source` slices so a node reads exactly as written.
		this._originalInput = "";
		/** @type {CompiledVisitorMap} */
		this._walkVisitors = /** @type {CompiledVisitorMap} */ (
			/** @type {CompiledVisitorMap | never[]} */ ([])
		);
		this._recurseBlocks = true;
		// Whether a walk has anything to call: a visitor or a printer. Without either a
		// streamed block still releases each child, but walks none of it.
		this._walkWanted = true;
		// Whether the run reads a kept tree, whose nodes the walk must not recycle.
		this._keptRun = false;
		// Whether that run prints nothing, so edits would outlast the run's records.
		this._keptWalkOnly = false;
		// Whether that run's print edited the tree, which then goes with the run.
		this._keptEdited = false;
		/** @type {number[]} each kept rule given another prelude, and the list it is given back */
		this._keptLists = [];
		/** @type {number[]} each node a plugin made another type and the one it was, which a kept tree takes back */
		this._keptTypes = [];
		/** @type {number[]} each streamed kept rule and the body record it is given back */
		this._keptBodies = [];
		// Per node type, 1 where visiting a node of it does nothing: a leaf with no
		// visitor while nothing prints. The walk loops step over those without a call.
		this._walkSkipsLeaf = new Uint8Array(32);
		// WHY: a block of declarations alone prints the same wherever its source text
		// and the few rules read around it are the same, and half the blocks a sheet
		// holds are written again; each body is composed once and handed back after.
		/** @type {Map<string, string> | null} */
		this._blockMemo = null;
		/** @type {Node | null} the rule `_blockMemoBody` was found for */
		this._blockMemoNode = null;
		/** @type {string | undefined} the body found for it, undefined to compose one */
		this._blockMemoBody = undefined;
		/** @type {string} the key a miss stores its body under, "" for none */
		this._blockMemoKey = "";
		// The tables a block is looked up in, one per what encloses it: the top level's
		// is `_blockMemo`. `_blockMemoTable` is the last one keyed, and
		// `_blockMemoKeyTable` the one `_blockMemoKey` belongs to.
		/** @type {Map<string, Map<string, string>>} */
		this._blockMemoScopes = new Map();
		/** @type {Map<string, string>} */
		this._blockMemoTable = new Map();
		/** @type {Map<string, string>} */
		this._blockMemoKeyTable = this._blockMemoTable;
		// The same for one declaration, where its block is not one written before.
		/** @type {Map<string, string> | null} */
		this._declarationMemo = null;
		/** @type {string} the key the declaration being walked stores its text under */
		this._declarationMemoKey = "";
		// How many payloads this print offered a renderer: each occurrence is offered
		// on its own, so neither memo keeps what holds one.
		this._embeddedOffers = 0;
		// The declaration memo's keys whose value is one component.
		/** @type {Set<string> | null} */
		this._singleValueKeys = null;
		// Printing needs a faithful serialization, so it keeps dropped input as `NodeType.Raw`
		// nodes; a walk-only parse leaves this false and allocates none.
		this._printing = false;
		// WHY: the selectors and at-rules met so far in each open block, so a prefixed
		// rule is added or dropped against the sibling it needs without buffering the
		// stylesheet, of which streaming holds about one node. Keyed by the block's
		// rule, null for the stylesheet itself, and dropped as that block finishes, so
		// it holds one set per open ancestor and never a recycled node. Null unless
		// minifying for a target. The markers are `signature`, meaning the unprefixed
		// rule is present, and `signature\0prefix`.
		/** @type {Map<Node | null, PrefixScope> | null} */
		this._seenPrefixRules = null;
		// The names `unusedSymbols` gave, and the rules this print has decided name
		// nothing else - both null unless the option is set, which keeps every read of
		// them off a print that was given none.
		/** @type {Set<string> | null} */
		this._unusedSymbols = null;
		// Each pseudo-class to write as a class instead, or null where none is asked for.
		/** @type {Map<string, string> | null} */
		this._pseudoClasses = null;
		/** @type {Set<Node> | null} */
		this._unusedRules = null;
		// The browserslist selection this parse prefixes for, as the versions selected
		// for each browser by its `SUPPORT_BROWSERS` slot; null unless minifying for
		// one, which is what turns prefixing on.
		/** @type {(number[] | undefined)[] | null} */
		this._prefixBrowsers = null;
		/** @type {CompiledVisitorBucket | undefined} */
		this._commentBucket = undefined;
		// WHY: nested-block streaming.
		// Top-level nodes already stream, but inside one big block nothing could be
		// released until the whole subtree finished. Enter an open rule once its block
		// has grown enough to be worth it, then walk and recycle each later child as it
		// completes: peak storage becomes the open path rather than the block.
		// Printing streams with it: a rule's `prelude{` is held back when the block
		// opens (`streamOpen`), each finished child is emitted straight after it
		// (`streamEmitChild`), and the `}` closes it (`streamClose`) - so the printer
		// never assembles a parent from children a streamed body has already released.
		// The two things that need a whole block at once still hold: a longhand family
		// only merges in a block with no child rule, which is exactly the block this
		// declines to stream, and the last of a set of identical declarations is reached
		// by taking the earlier ones back out of the output rather than by looking ahead.
		// On for every walk, and not an option: a block under the threshold is collected
		// and walked in one batch exactly as it always was, so there is nothing to trade
		// off. It is still a flag because the standalone `parseA*` entry points hand back
		// a materialized tree and must not stream - `setupParse` leaves it off for them,
		// and only `grammar` turns it on.
		this._streamBlocks = false;
		/** @type {Node | null} node already walked inline, so its sink only recycles */
		this._streamWalked = null;
		this._depth = 0;
		// The deepest frame this parse wrote, so the reset clears what was used rather
		// than all `STREAM_MAX_DEPTH` slots - nesting is 1 deep in almost every sheet.
		this._frameHighWater = 0;
		/** @type {Int32Array} node id of the open rule */
		this._frameRule = new Int32Array(STREAM_MAX_DEPTH);
		this._frameMark = new Int32Array(STREAM_MAX_DEPTH);
		this._frameFlatMark = new Int32Array(STREAM_MAX_DEPTH);
		this._frameActive = new Uint8Array(STREAM_MAX_DEPTH);
		// Sibling counters, kept apart because the walk indexes declarations and child
		// rules independently (see `walkRule`) and a streamed block must agree with it.
		this._frameDeclIndex = new Int32Array(STREAM_MAX_DEPTH);
		this._frameRuleIndex = new Int32Array(STREAM_MAX_DEPTH);
		// Whether a finished child of this frame is walked at all: `skipChildren()` and
		// `recurseBlocks: false` both decline them, folded into one test per child.
		this._frameWalk = new Uint8Array(STREAM_MAX_DEPTH);
		// What the block buffered before it activated: its children from this
		// `_childStack` index up to the next frame's, so a descendant crossing the
		// threshold can drain them.
		this._frameChildBase = new Int32Array(STREAM_MAX_DEPTH);
		this._frameParentIndex = new Int32Array(STREAM_MAX_DEPTH);
		// The `@property` / `@function` / `@font-feature-values` state this frame was
		// entered under. A streamed block outlives the call that set it, so it is
		// restored when the frame closes.
		this._framePrevProperty = new Uint8Array(STREAM_MAX_DEPTH);
		this._framePrevFunction = new Uint8Array(STREAM_MAX_DEPTH);
		this._framePrevFeatureValues = new Uint8Array(STREAM_MAX_DEPTH);
		this._framePrevKeyframes = new Uint8Array(STREAM_MAX_DEPTH);
		this._framePrevIcss = new Uint8Array(STREAM_MAX_DEPTH);
		// Whether a streamed rule counts in `_within` until its block closes (not skipped).
		this._frameWithin = new Uint8Array(STREAM_MAX_DEPTH);
		// Printing a streamed block: where its first item landed, how deep its opener
		// sits in the writer's pending stack, and the direct declarations emitted so
		// far, the earlier of a set of identical ones being taken back.
		this._frameFirstChunk = new Int32Array(STREAM_MAX_DEPTH);
		this._framePendingDepth = new Int32Array(STREAM_MAX_DEPTH);
		/** @type {(Map<string, number> | null)[]} */
		this._frameSeenDeclarations = Array.from(
			{ length: STREAM_MAX_DEPTH },
			() => null
		);
		// The child rules a streamed block has emitted, by their printed text: the last
		// of a set of identical ones is the only one read, and the earlier are taken
		// back as each later one arrives.
		/** @type {(Map<string, number> | null)[]} */
		this._frameSeenRules = Array.from({ length: STREAM_MAX_DEPTH }, () => null);
		// The rule a streamed block wrote last, so the next one printing the same block
		// can put its selectors into it - `mergeAdjacentRules` for a collected body.
		/** @type {(PriorTopLevel | null)[]} */
		this._framePrior = Array.from({ length: STREAM_MAX_DEPTH }, () => null);
		// The openers enclosing each streamed depth, joined: what a rule there is read
		// under, so one elsewhere under the same conditions keys the same.
		/** @type {(string | null)[]} */
		this._frameChainKey = Array.from({ length: STREAM_MAX_DEPTH }, () => null);
		// Where each finished block's rules landed in it, youngest last - by print
		// order, since a node id is a slot the next top-level node reuses.
		/** @type {BlockSpans[]} */
		this._blockSpans = [];
		// Every rule taken so far, sheet-wide, by what encloses it and then by the text
		// it printed to - neither of which changes once written (see `RuleSpan`).
		/** @type {Map<string, RuleScope> | null} */
		this._ruleScopes = null;
		/** @type {RuleScope | null} */
		this._rootRuleScope = null;
		// CSS Cascade 5 §6.4.1: an `!important` declaration is read from the earliest
		// layer, so a copy in a later `@layer {` makes nothing dead.
		this._anonymousLayers = 0;
		// The named layer blocks a streamed block has emitted, by their opener: a later
		// one of the same name is folded into the piece the first went out as.
		/** @type {(Map<string, SeenLayer> | null)[]} */
		this._frameSeenLayers = Array.from(
			{ length: STREAM_MAX_DEPTH },
			() => null
		);
		// Where each rule of a streamed block stands, as `_topLevelRules` holds the
		// sheet's own - the list a cut's neighbors are put back together from.
		/** @type {((PriorTopLevel | null)[] | null)[]} */
		this._frameRuleRun = Array.from({ length: STREAM_MAX_DEPTH }, () => null);
		// Whether what a streamed block wrote so far ends in a `;`, which its `}` drops
		// and a body a later block of its layer folds in behind it needs back.
		this._frameEndsInSemicolon = new Uint8Array(STREAM_MAX_DEPTH);
		this._frameBeautifyLastSourceEnd = new Int32Array(STREAM_MAX_DEPTH);
		// The `@layer <name>{` a streamed block opens, read again when it closes: what
		// it wrote is never gathered, so only that layer's record ends with it.
		/** @type {(string | null)[]} */
		this._frameLayerOpener = Array.from(
			{ length: STREAM_MAX_DEPTH },
			() => null
		);
		// Set for the one block about to be consumed, and read as it opens: a named
		// `@layer` block a sibling already opened that layer in is held rather than
		// streamed, so the gather still reads its body whole (`heldForLayerGather`).
		this._holdForLayerGather = false;
		// The named layers each block has already opened among its children, read off
		// the source as they are consumed. The printer's own record is written as a
		// child is emitted, which a parent that has not activated yet has not done.
		/** @type {(Set<string> | null)[]} */
		this._frameSourceLayers = Array.from(
			{ length: STREAM_MAX_DEPTH },
			() => null
		);
		/** @type {Set<string> | null} the same, for what the stylesheet itself opens */
		this._sheetSourceLayers = null;
		// WHY: one object rather than one binding each, so the printer module reads
		// the same fields the walk writes - every slot is initialized here, so the
		// shape never transitions (see AGENTS.md "Keep instance shapes stable").
		this._stream = {
			/** @type {PrintContext | undefined} the print context while streaming, else undefined */
			writer: undefined
		};
		// The one top-level rule held back, so the next can be joined onto it (see
		// `mergeAdjacentRules` - the same merge, across nodes the writer takes one at a
		// time). Null when nothing is held.
		/** @type {HeldTopLevel | null} */
		this._heldTopLevel = null;
		// The rule written out before the held one, kept so a join only its settled
		// block qualifies for can still be made. Null when that was not one whole rule.
		/** @type {PriorTopLevel | null} */
		this._priorTopLevel = null;
		// Every top-level rule written out, in order: the piece anything else went out
		// as, or null where there is none. A cut lands late, so what ends up beside what
		// is known only at the end - and a piece a cut emptied parts nothing.
		/** @type {(PriorTopLevel | TakenPiece | null)[] | null} */
		this._topLevelRules = null;
		// The pieces prefixed rules went out as at the top level, by piece: the twin that
		// takes one back empties its entry, so the run reads it as gone, not standing.
		/** @type {Map<number, TakenPiece> | null} */
		this._prefixPieces = null;
		// The named layer blocks the stylesheet's own children have emitted, by their
		// opener: a later one of the same name is folded into the piece the first went
		// out as, as `_frameSeenLayers` does inside a block.
		/** @type {Map<string, SeenLayer> | null} */
		this._seenTopLevelLayers = null;
		// What each prior `shadowEarlierRule` compared against declares, with the text
		// that was read from, so a prior a later rule writes nothing of is passed over.
		/** @type {Map<RuleSpan, { text: string, names: Set<string> }>} */
		this._shadowDeclared = new Map();
		// WHY: a browser list's parse, and each list's per-property prefix decision,
		// memoized on the list: one process minifies for one target, so the work is done
		// once and every later lookup is a `Map.get`. A build minifies every asset
		// against one browserslist selection, but in a worker each asset arrives with a
		// freshly deserialized array - so the memo is keyed on the joined text, and
		// holds one selection at a time.
		/** @type {string[] | null} */
		this._browsersArray = null;
		/** @type {string | null} */
		this._browsersKey = null;
		/** @type {(number[] | undefined)[] | null} */
		this._parsedBrowsersMemo = null;
		// Whether the selection named a browser no compat dataset answers for, which
		// is what a rewrite taking a declaration away has to decline on.
		this._someBrowserUnanswered = false;
		this._someBrowserUnansweredMemo = false;
		// The prefixes those browsers read, by their engines; null for every prefix.
		/** @type {Set<string> | null} */
		this._unstatedPrefixes = null;
		/** @type {Set<string> | null} */
		this._unstatedPrefixesMemo = null;
		// Each axis' table -> its per-construct decision for the selection in hand. Kept
		// per table rather than under one tagged key, so a lookup allocates no string.
		/** @type {Map<Map<string, [string, number][]>, Map<string, Set<string> | null>>} */
		this._neededPrefixMemo = new Map();
		// The sRGB channels the last fallback conversion produced, before rounding, and
		// whether clamping them into the gamut moved one - read by the wider-gamut
		// fallback, which is only worth writing for a color sRGB cannot show.
		/** @type {number[] | null} */
		this._fallbackChannels = null;
		this._fallbackAlpha = 1;
		this._fallbackClipped = false;
		// ...and what the conversion that produced them passed through, which a mix or a
		// relative color reading this origin inherits.
		this._fallbackConversion = ENCODED_ALREADY;
		// The hue interpolation method the mix being read names, or `""`.
		this._hueMethod = "";
		// Whether folding the calls below clamped one into the sRGB gamut, read by the
		// caller: a second result, and no object built per value to carry it.
		this._wholeCallClipped = false;
		this._substitutionSearchFrom = -1;
		this._substitutionSearchOpening = -1;
		// No `\` in the input from `_escapeSearchFrom` up to `_escapeSearchAt`, the
		// next one or -1, as `rangeHasEscape` last found.
		this._escapeSearchFrom = -1;
		this._escapeSearchAt = -1;
		// The span `hasSubstitutionInSpan` last answered for. Offsets index the current
		// input, so a new stylesheet resets them.
		this._substitutionSpanFrom = -1;
		this._substitutionSpanTo = -1;
		this._substitutionSpanHas = false;
		// Each printed rule the merge can join -> its entry, by node id. Emptied per
		// top-level node by writing back only the ids set, which `_ruleEntryNodes` keeps.
		/** @type {(RuleEntry | undefined)[]} */
		this._ruleEntries = [];
		/** @type {number[]} */
		this._ruleEntryNodes = [];
		this._ruleEntryCount = 0;
		/** @type {string[]} */
		this._pairProperties = [];
		this._pairGone = new Uint8Array(PAIRWISE_ITEMS);
		/** @type {DeclarationTable | undefined} */
		this._declarationTableValue = undefined;
		// Children-only skip: set by `A.skipChildren()` during an
		// `enter` dispatch, consumed by the walk.
		this._walkSkipped = false;
		// Set by `A.stop()` for the rest of the parse: no visitor fires after it, and a
		// walk-only parse ends once the top-level node it was called in is done.
		this._walkStopped = false;
		// The visitor lists `A.stop()` emptied in place, put back when the parse ends.
		/** @type {VisitorFn[][] | null} */
		this._walkHalted = null;
		// What a `skipChildren()` during a print empties until its node exits: a print
		// still writes what the node holds (docs/syntax.md), with no visitor below it.
		// No visitor fires inside, so no second skip can nest in the first.
		/** @type {VisitorFn[][] | null} */
		this._skippedVisitors = null;
		// The streamed block whose rule took `_skippedVisitors`, -1 for none.
		this._skippedFrame = -1;
		/** @type {Node | null} */
		this._walkParent = null;
		// Index of the current node within its sibling list (a rule body's declarations
		// and child rules are separate lists, so each indexes from 0 independently).
		this._walkIndex = 0;
		// How many nodes of each type enclose the current one (`A.within`): a hash inside
		// a declaration is a color, elsewhere (a selector prelude) it is an id.
		this._within = new Int32Array(32);
		// Whether a declaration a later one overrides is dropped with no `browserslist`
		// selection to say the later value is readable. Off by default: it gives up the
		// fallback pair an engine that cannot read the later spelling depends on.
		this._dropOverriddenDeclarations = false;
		// Whether the block being composed lays out by the 2009 flexbox draft, which
		// keeps that draft's properties however their replacements are spelled.
		this._legacyBoxBlock = false;
		// Whether a color may be written as the nearest hex where that hex only
		// approximates it. Off by default: webpack converts where it can prove an
		// engine's own conversion lands on the same bytes, and declines the rest.
		this._convertApproximateColors = false;
		// Whether a rule may take the selectors of a later one printing the same block,
		// past what stands between them. Off by default: it reorders the cascade.
		this._mergingDistantRules = false;
		// The rules a later one printing the same block may still take its selectors
		// into, keyed by that block, and how far the walk had got when each was taken.
		/** @type {Map<string, { rule: PriorTopLevel, seq: number }>} */
		this._distantRules = new Map();
		// The last plain rule under each selector list, which a later one under the
		// same list may still write its declarations into, keyed by that list.
		/** @type {Map<string, { rule: PriorTopLevel, seq: number }>} */
		this._distantSelectors = new Map();
		// The at-rules a later one stating the same condition may still fold its block
		// into, keyed by that condition. Held apart from `_distantRules`: those join by
		// printing one block under two selectors, these by stating one condition twice.
		/** @type {Map<string, { at: number, entry: RuleEntry, seq: number }>} */
		this._distantAtRules = new Map();
		// Whether the at-rule just emitted folded into an earlier one instead, so the
		// walk numbers it nowhere: what it declares moved with it.
		this._distantAtRuleFolded = false;
		// Where each property, and every name a shorthand of it would carry, was last
		// declared by a rule that may match any element; `*` for any property at all.
		/** @type {Map<string, number>} */
		this._distantDeclaredAt = new Map();
		// The same for rules whose subjects name element types: by name, and by `type
		// name`, since only a rule matching one of a candidate's types can shadow it.
		/** @type {Map<string, number>} */
		this._distantTypedDeclaredAt = new Map();
		/** @type {Map<string, number>} */
		this._distantTypeDeclaredAt = new Map();
		this._distantSeq = 0;
		// The list the last lend grew, and its text cut at each `,`: a run of lends to
		// one list asks the set rather than reading the list it grows again.
		/** @type {TakenPiece | null} */
		this._lentPiece = null;
		this._lentAt = -1;
		this._lentEnd = -1;
		this._lentEdits = -1;
		/** @type {Set<string>} */
		this._lentPieces = new Set();
		// The rule a run of lends grew, keyed again by its text only once a key is read:
		// keying it at each lend hashes the whole list it grows again.
		/** @type {RuleSpan | null} */
		this._deferredKeySpan = null;
		/** @type {TakenPiece | null} */
		this._deferredKeyTaken = null;
		// What `dropRepeatedChildren` read of each block, keyed by its children: a
		// run of joins reads only the children it appended, and two blocks taking
		// turns each keep theirs. Weak, so a block's read goes with its parse.
		/** @type {WeakMap<RuleEntry[], ChildTextRead>} */
		this._childTextReads = new WeakMap();
		// The last child of a block a join wrote, where that join wrote the child
		// too: no other block holds it, so the next join of a run growing the block
		// may extend the child's own children rather than copy them.
		/** @type {WeakMap<RuleEntry, RuleEntry>} */
		this._joinedTails = new WeakMap();
		// Which comments this print keeps, with a pattern already compiled to the
		// predicate it stands for - `true` every one, `false` none, `"some"` the ones
		// that carry something (see `isKeptComment`).
		/** @type {boolean | "some" | ((comment: string, line: number, column: number) => boolean)} */
		this._commentsKept = "some";
		// Where a `block-contents` print holds its top-level nodes instead of emitting
		// them one by one: that production is a declaration list, and the list-wide
		// transforms need the whole list. Null for a stylesheet, which streams.
		/** @type {(Rule | Declaration)[] | null} */
		this._blockContentsNodes = null;
		// Whether a target may predate CSS Syntax 3 tokenizing, see `spaceForOldTokenizer`.
		this._oldTokenizer = false;
		// Whether a target runs Trident, whose `flex` reads omitted parts its own way.
		this._tridentTarget = false;
		/**
		 * What each `@custom-media` and `@custom-selector` name stands for, null
		 * where the print writes none out.
		 * @type {CustomNames | null}
		 */
		this._customNames = null;
		// Whether any color function this print may meet is one the target cannot read,
		// so a block holding none is never scanned for a fallback.
		this._colorFallbacksNeeded = false;
		// The preludes a prefix copy wrote this rule as, read by the caller: every copy
		// carries the rule's own block, so a rule written as several is still one block
		// under several preludes.
		/** @type {string[]} */
		this._prefixCopyPreludes = [];
		// Whether a visitor edited the tree, so the walk reads the marks the edits
		// keep as it goes on; a field so the walk's loops check it for a single read.
		this._edited = false;
		// Whether the visitors go over the rest of an edited top-level node first,
		// which then prints whole: what printed before the edit read it unedited.
		this._visitsBeforePrint = false;
		// Whether the visitors firing are `exit` ones, which find their node's children walked.
		this._exiting = false;
		/** @type {EditContext | undefined} the edits every language makes alike, made by the first */
		this._editContext = undefined;
		// The top-level node the walk is in, and once an edit is made the stylesheet
		// node holding it, whose rules are what prints in its place.
		/** @type {Node} */
		this._topLevelNode = 0;
		/** @type {Node} */
		this._editSheet = 0;
		/** @type {Node[]} the stylesheet node's rules, the top-level node and those edits put beside it */
		this._sheetRules = [];

		// Nodes whose span no longer spells what they hold, by the fields (as
		// `1 << field`) to compose from their children when their text is written
		// anew; what holds one is one too.
		/** @type {Map<Node, number>} */
		this._staleNodes = new Map();
		// Text written anew, as new start, new end and old start triples in the order
		// written: where a map and the kept comments read it from.
		/** @type {number[]} */
		this._moves = [];
		// The nodes the input ran out in, the top-level node first, each mapped to
		// whether it is left open; read before an edit moves any of them.
		/** @type {Map<Node, boolean>} */
		this._eofChain = new Map();
		// Where the source parsed ends: the text edits append to the input is past it.
		this._sourceEnd = 0;
		/** @type {number} how many `grammar` runs are in progress, the innermost reading `S` */
		this._grammarDepth = 0;
		// How many direct parses are running: a callback may nest one, but may not
		// move the tree or start a run until the outermost returns.
		this._directParseDepth = 0;
		// Whether `T` holds the last direct parse's tree, which no take has taken yet.
		this._parsedHeld = false;
	}
}

// WHY: the tree being read, which every per-run read goes through. A `const`,
// so the optimizer keeps one load and map check of it across calls; a nested
// run swaps the tree's contents with a spare from `spareTrees` instead.
const S = new SyntaxParser();
setParseTree(S);
const T = new SyntaxTree();
const COLUMN_FIELDS = /** @type {(keyof SyntaxTree)[]} */ (
	Object.keys(T)
).filter((key) => key !== "_source");
/**
 * Exchange one column of `T` with the same column of `parkedColumns`.
 * @template {keyof SyntaxTree} K
 * @param {SyntaxTree} parkedColumns the spare to exchange with
 * @param {K} key the column
 */
const swapColumn = (parkedColumns, key) => {
	const value = T[key];
	const other = parkedColumns[key];
	if (value === other) return;
	T[key] = other;
	parkedColumns[key] = value;
};
/** @type {SyntaxTree | null} a released tree's columns, which the next take refills `T` with */
let spareTree = null;
/** @type {SyntaxTree | null} the taken tree `readParsedTree` lent to `T`, holding `T`'s own columns meanwhile */
let lentTree = null;

/**
 * Give `T` back its own columns where `readParsedTree` lent it a tree.
 * @returns {void}
 */
const returnLent = () => {
	if (lentTree === null) return;
	for (const key of COLUMN_FIELDS) swapColumn(lentTree, key);
	lentTree = null;
};

/**
 * Move the tree in `T` out into one of its own, refilling `T` from the spare.
 * @returns {SyntaxTree | null} the tree, null where `T` holds no parse's
 */
const takeTree = () => {
	if (!S._parsedHeld) return null;
	S._parsedHeld = false;
	const tree = new SyntaxTree();
	for (const key of COLUMN_FIELDS) swapColumn(tree, key);
	tree._source = new TreeSource(
		S._input,
		S._originalInput,
		S._sourceEnd,
		S._locConverter
	);
	const spare = spareTree;
	if (spare === null) {
		T._nodeGrowHint = tree._nodeCount + 1;
		T._listItemGrowHint = tree._listItemTop;
	} else {
		spareTree = null;
		for (const key of COLUMN_FIELDS) swapColumn(spare, key);
	}
	clearRuleEntries();
	return tree;
};

/**
 * Start a direct parse: give a lent tree back and mark `T` as holding the
 * tree this parse builds.
 * @returns {void}
 */
const beginParse = () => {
	returnLent();
	S._parsedHeld = true;
};

/**
 * Lend a taken tree to `A`, which reads it until the next parse; its taker
 * still owns it and releases it.
 * @param {SyntaxTree} tree a tree `takeParsedTree` returned
 * @returns {void}
 */
const readParsedTree = (tree) => {
	if (S._grammarDepth !== 0 || S._directParseDepth !== 0) {
		refuseDuringRun("readParsedTree");
	}
	const source = tree._source;
	if (source === null) {
		throw new Error("css syntax: readParsedTree was given a released tree");
	}
	returnLent();
	S._parsedHeld = false;
	for (const key of COLUMN_FIELDS) swapColumn(tree, key);
	lentTree = tree;
	S._input = source.input;
	S._originalInput = source.originalInput;
	S._sourceEnd = source.sourceEnd;
	S._locConverter = source.locConverter;
	S._substitutionSpanFrom = -1;
	S._substitutionSpanTo = -1;
	S._substitutionSearchFrom = -1;
	S._substitutionSearchOpening = -1;
	S._escapeSearchFrom = -1;
	S._escapeSearchAt = -1;
	clearRuleEntries();
};

// WHY: a class keeps the path's getters on the prototype, so `A` itself keeps
// fast properties; an object literal holding a getter falls into dictionary
// mode, which makes every read through it a lookup.
/**
 * The path every visitor of a CSS `SourceProcessor` run receives, its reads
 * defaulting to the node the walk is at; outside a walk it is `A`, read by
 * passing the node a parse returned. Every field `CssParser` reads goes through
 * it, with `n` an integer node id into the columns, so the storage stays behind it.
 * @experimental exposed through `webpack.css.syntax.SourceProcessor`; unstable API
 */
class SyntaxPath {
	// === path position (rebound by the walk before every visitor call) ===
	/**
	 * @returns {Node} current node - only valid during a visitor callback
	 */
	get node() {
		return S._walkNode;
	}

	/**
	 * @returns {Node | null} enclosing node (null = a top-level node)
	 */
	get parent() {
		return S._walkParent;
	}

	/**
	 * @returns {number} index of the current node within its sibling list (0 for a top-level node) - only valid during a visitor callback
	 */
	get index() {
		return S._walkIndex;
	}

	/** Stop the walk descending into the current node (enter only). */
	skipChildren() {
		S._walkSkipped = true;
	}

	/** Stop the walk: no visitor fires after the current one returns. */
	stop() {
		if (S._walkStopped) return;
		S._walkStopped = true;
		S._walkHalted = haltVisitors(S._walkVisitors);
		S._walkVisitors = STOPPED_VISITORS;
		S._commentBucket = undefined;
	}

	// === edits - `n` defaults to the current node ===
	/**
	 * Sets a declaration's, at-rule's or function's name, or a dimension's
	 * unit, which later reads return and the print writes.
	 * @param {string} name the name, decoded
	 * @param {Node=} n node
	 * @returns {void}
	 */
	setName(name, n = S._walkNode) {
		editWalk("setName");
		getEditor().setName(editedTree, n, name);
		noteKeptEdit();
	}

	/**
	 * Sets a token's value, as `value` reads it: text for an ident, string,
	 * hash, url or delim, a number for a number, percentage or dimension.
	 * @param {string | number} value the value
	 * @param {Node=} n node
	 * @returns {void}
	 */
	setValue(value, n = S._walkNode) {
		editWalk("setValue");
		getEditor().setValue(editedTree, n, value);
		noteKeptEdit();
	}

	/**
	 * Sets or clears a declaration's `important`; a token's type flags follow
	 * from its text.
	 * @param {number} flag a `Flag`
	 * @param {boolean} on whether it is set
	 * @param {Node=} n node
	 * @returns {void}
	 */
	setFlag(flag, on, n = S._walkNode) {
		editWalk("setFlag");
		getEditor().setFlag(editedTree, flag, on, n);
		noteKeptEdit();
	}

	/**
	 * CSS nodes have no text beyond their name and value, so this throws.
	 * @param {number} part a `Part`
	 * @param {string} text its text
	 * @param {Node=} n node
	 * @returns {void}
	 */
	setText(part, text, n = S._walkNode) {
		const ctx = editWalk("setText");
		ctx.checkNode(n);
		throw ctx.error(`${ctx.describe(n)} has no text part ${part}`);
	}

	/**
	 * Puts nodes where the node is, text parsed as what the field holding it
	 * takes; the walk visits them, and the node leaves the tree.
	 * @param {string | Node | (string | Node)[]} replacement source text or a node, or several
	 * @param {Node=} n node
	 * @returns {Node[]} the nodes put in its place
	 */
	replaceWith(replacement, n = S._walkNode) {
		const result = editWalk("replaceWith").replaceWith(replacement, n);
		noteKeptEdit();
		return result;
	}

	/**
	 * Inserts nodes just before or after the node, or at the end of one of its
	 * fields; the walk visits them.
	 * @param {"before" | "after" | number} where `"before"` or `"after"` the node, or a `Field` of it
	 * @param {string | Node | (string | Node)[]} nodes source text or a node, or several
	 * @param {Node=} n node
	 * @returns {Node[]} the nodes inserted
	 */
	insert(where, nodes, n = S._walkNode) {
		const result = editWalk("insert").insert(where, nodes, n);
		noteKeptEdit();
		return result;
	}

	/**
	 * Takes the node out of the tree; it reads as before until its top-level
	 * node is printed.
	 * @param {Node=} n node
	 * @returns {void}
	 */
	remove(n = S._walkNode) {
		editWalk("remove").remove(n);
		noteKeptEdit();
	}

	/**
	 * A top-level rule and a comment have none; a hash within a declaration is
	 * a color, elsewhere an id.
	 * @param {number} type a `NodeType`
	 * @returns {boolean} whether an ancestor of the current node has that type
	 */
	within(type) {
		return S._walkParent !== null && S._within[type] !== 0;
	}

	// === field reads - `n` defaults to the current node ===
	/**
	 * @param {Node=} n node
	 * @returns {number} node type
	 */
	type(n = S._walkNode) {
		return T._types[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {[number, number]} start and end offsets in the input
	 */
	range(n = S._walkNode) {
		const i = n;
		return [T._starts[i], T._ends[i]];
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} where the node starts in the input
	 */
	start(n = S._walkNode) {
		return T._starts[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {number} where the node ends in the input
	 */
	end(n = S._walkNode) {
		return T._ends[n];
	}

	/**
	 * @param {Node=} n node
	 * @returns {[number, number, number, number]} start line and column, end line and column (lines from 1, columns from 0)
	 */
	loc(n = S._walkNode) {
		const i = n;
		const lc = S._locConverter;
		const s = lc.get(formerOffset(T._starts[i]));
		const line = s.line;
		const column = s.column;
		const e = lc.get(formerOffset(T._ends[i]));
		return [line, column, e.line, e.column];
	}

	/**
	 * A node's text exactly as the input wrote it (`name` and `value` decode).
	 * @param {Node | number=} n node, or the start offset when `end` is given
	 * @param {number=} end end offset, to read the input between two offsets
	 * @returns {string} the node's source, or the input between the offsets
	 */
	source(n, end) {
		if (end !== undefined) {
			return S._originalInput.slice(/** @type {number} */ (n), end);
		}
		const i = n === undefined ? S._walkNode : n;
		return S._originalInput.slice(T._starts[i], T._ends[i]);
	}

	/**
	 * The token's value as CSS Syntax defines it: a number for a number,
	 * percentage or dimension, otherwise text with escapes resolved (a string
	 * without its quotes, a hash without its `#`, a `url()`'s contents, a
	 * comment's text); "" for a rule, declaration, function or block.
	 * @param {Node=} n node
	 * @returns {string | number} the decoded value
	 */
	value(n = S._walkNode) {
		const i = n;
		const type = T._types[i];
		if (HAS_CHILD_LIST[type] === 1) {
			return type === NodeType.SimpleBlock ? S._input[T._starts[i]] : "";
		}
		if (
			type === NodeType.Number ||
			type === NodeType.Percentage ||
			type === NodeType.Dimension
		) {
			const v = valueOf(i);
			return Number(v.slice(0, consumeANumber(v, 0)));
		}
		if (type === NodeType.Comment) {
			const start = T._starts[i] + 2;
			const end = T._ends[i];
			const closed = end - start >= 2 && S._input.endsWith("*/", end);
			return S._input.slice(start, closed ? end - 2 : end);
		}
		return decodedValue(n);
	}

	/**
	 * @param {Node=} n node
	 * @returns {string} an at-rule's, declaration's or function's name, escapes
	 * resolved (an at-rule's without the `@`); a dimension's unit; "" for other nodes
	 */
	name(n = S._walkNode) {
		const i = n;
		if (HAS_NAME[T._types[i]] === 0) {
			return T._types[i] === NodeType.Dimension ? unitOf(i) : "";
		}
		return unescapeIdentifier(rawName(n));
	}

	/**
	 * A walk reuses node ids, so a node outlives its run only as this number. A
	 * kept tree numbers its comments after its other nodes.
	 * @param {Node=} n node
	 * @returns {number} the node's place in parse order, from 1, the same in every parse of the same input with the same options
	 */
	ordinal(n = S._walkNode) {
		return S._grammarDepth !== 0 && !S._keptRun ? S._ordinals[n] : n;
	}

	/**
	 * Puts text where the node is in a `mode: "copy"` run's output; the tree, and
	 * so what later visitors read, stays as parsed.
	 * @param {string} text the text
	 * @param {Node=} n node
	 * @returns {void}
	 */
	replaceText(text, n = S._walkNode) {
		if (isOpenRule(n)) {
			getTextEdits().recordOpen(
				"css",
				"replaceText",
				this.ordinal(n),
				this.start(n),
				text
			);
			return;
		}
		getTextEdits().record(
			"css",
			"replaceText",
			this.start(n),
			this.end(n),
			text
		);
	}

	/**
	 * Puts text just before or after the node in a `mode: "copy"` run's output.
	 * @param {"before" | "after"} where which side of the node
	 * @param {string} text the text
	 * @param {Node=} n node
	 * @returns {void}
	 */
	insertText(where, text, n = S._walkNode) {
		if (where === "after" && isOpenRule(n)) {
			getTextEdits().recordOpen("css", "insertText", this.ordinal(n), -1, text);
			return;
		}
		const at = where === "before" ? this.start(n) : this.end(n);
		getTextEdits().record("css", "insertText", at, at, text);
	}

	/**
	 * A rule's children are its prelude; its block is read with {@link field}.
	 * @param {Node=} n node
	 * @returns {number} number of children
	 */
	childCount(n = S._walkNode) {
		const i = n;
		return HAS_CHILD_LIST[T._types[i]] === 0 ? 0 : T._listLengths[i];
	}

	/**
	 * @param {number} i child index
	 * @param {Node=} n node
	 * @returns {ComponentValue} the i-th child (0 = none)
	 */
	child(i, n = S._walkNode) {
		const k = n;
		if (HAS_CHILD_LIST[T._types[k]] === 0 || i >= T._listLengths[k]) {
			return 0;
		}
		return T._listItems[T._listStarts[k] + i];
	}

	/**
	 * Every child as a new array, for a reader that keeps or searches them.
	 * @param {Node=} n node
	 * @returns {ComponentValue[]} its children (empty for a leaf)
	 */
	children(n = S._walkNode) {
		return HAS_CHILD_LIST[T._types[n]] === 0 ? [] : materializeList(n);
	}

	/**
	 * A block big enough to stream hands its children to the visitors as each
	 * one finishes rather than collecting them, so its lists read as empty here.
	 * @param {number} field a `Field`
	 * @param {Node=} n node
	 * @returns {number} number of items in that field (0 when the node has none)
	 */
	fieldCount(field, n = S._walkNode) {
		const i = n;
		const type = T._types[i];
		if (LIST_FIELD[type] === field) return T._listLengths[i];
		if (
			(field !== Field.declarations && field !== Field.rules) ||
			(type !== NodeType.AtRule && type !== NodeType.QualifiedRule) ||
			T._bodyIdx[i] === 0
		) {
			return 0;
		}
		const bi = T._bodyIdx[i];
		return T._listItems[field === Field.declarations ? bi : bi - 1];
	}

	/**
	 * @param {number} i item index
	 * @param {number} field a `Field`
	 * @param {Node=} n node
	 * @returns {Node} the i-th item of that field (0 = none)
	 */
	field(i, field, n = S._walkNode) {
		const k = n;
		if (i < 0 || i >= A.fieldCount(field, n)) {
			return 0;
		}
		if (LIST_FIELD[T._types[k]] === field) {
			return T._listItems[T._listStarts[k] + i];
		}
		const bi = T._bodyIdx[k];
		return T._listItems[
			(field === Field.declarations ? bi + 1 : bi + 1 + T._listItems[bi]) + i
		];
	}

	/**
	 * @param {number} field a `Field`
	 * @param {string} name the decoded name to look for
	 * @param {Node=} n node
	 * @returns {Node} the first item of that field with this name (0 = none)
	 */
	fieldNamed(field, name, n = S._walkNode) {
		for (let i = 0, count = A.fieldCount(field, n); i < count; i++) {
			const item = A.field(i, field, n);
			if (A.name(item) === name) return item;
		}
		return 0;
	}

	/**
	 * `important` is a container's bit, cleared when its id is reused; a token's
	 * type flags are read off its text.
	 * @param {number} flag a `Flag`
	 * @param {Node=} n node
	 * @returns {boolean} whether that flag is set
	 */
	flag(flag, n = S._walkNode) {
		const i = n;
		const type = T._types[i];
		if (flag === Flag.important) {
			return HAS_CHILD_LIST[type] === 1 && (T._flags[i] & flag) !== 0;
		}
		if (flag === Flag.integer) {
			return (
				(type === NodeType.Number ||
					type === NodeType.Percentage ||
					type === NodeType.Dimension) &&
				isIntegerToken(i)
			);
		}
		return flag === Flag.id && type === NodeType.Hash && isIdHash(i);
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {[number, number] | null} where that part is written (null without one)
	 */
	rangeOf(part, n = S._walkNode) {
		const start = A.startOf(part, n);
		return start === -1 ? null : [start, A.endOf(part, n)];
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {number} where that part starts (-1 without one)
	 */
	startOf(part, n = S._walkNode) {
		const i = n;
		const type = T._types[i];
		if (part === Part.name) {
			if (HAS_NAME[type] === 1) return nameStartOf(n);
			if (type === NodeType.Hash || type === NodeType.AtKeyword) {
				return T._starts[i] + 1;
			}
			return type === NodeType.Dimension
				? T._starts[i] + consumeANumber(valueOf(i), 0)
				: -1;
		}
		if (part === Part.value) {
			switch (type) {
				case NodeType.Url:
					return T._aux0[i];
				case NodeType.String:
				case NodeType.BadString:
					return T._starts[i] + 1;
				case NodeType.Number:
				case NodeType.Percentage:
				case NodeType.Dimension:
					return T._starts[i];
			}
			return type === NodeType.Declaration && T._listLengths[i] !== 0
				? T._starts[T._listItems[T._listStarts[i]]]
				: -1;
		}
		return part === Part.block &&
			(type === NodeType.AtRule || type === NodeType.QualifiedRule)
			? T._aux1[i]
			: -1;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {number} where that part ends (-1 without one)
	 */
	endOf(part, n = S._walkNode) {
		const i = n;
		const type = T._types[i];
		if (part === Part.name) {
			if (HAS_NAME[type] === 1) return T._aux0[i];
			return type === NodeType.Dimension ||
				type === NodeType.Hash ||
				type === NodeType.AtKeyword
				? T._ends[i]
				: -1;
		}
		if (part === Part.value) {
			switch (type) {
				case NodeType.Url:
					return T._aux1[i];
				case NodeType.String:
					return T._starts[i] + 1 + stringContent(valueOf(i)).length;
				case NodeType.BadString:
				case NodeType.Number:
					return T._ends[i];
				case NodeType.Percentage:
					return T._ends[i] - 1;
				case NodeType.Dimension:
					return T._starts[i] + consumeANumber(valueOf(i), 0);
			}
			return type === NodeType.Declaration && T._listLengths[i] !== 0
				? T._ends[T._listItems[T._listStarts[i] + T._listLengths[i] - 1]]
				: -1;
		}
		return part === Part.block &&
			(type === NodeType.AtRule || type === NodeType.QualifiedRule) &&
			T._aux1[i] !== -1
			? T._ends[i]
			: -1;
	}

	/**
	 * Escapes stay as written; `name` and `value` read them resolved.
	 * @param {number} part a `Part`
	 * @param {Node=} n node
	 * @returns {string | null} that part's source text (null without one)
	 */
	textOf(part, n = S._walkNode) {
		const start = A.startOf(part, n);
		return start === -1
			? null
			: S._originalInput.slice(start, A.endOf(part, n));
	}
}

const A = new SyntaxPath();
// The path the visitors are handed: the run's processor's own, which reads
// through `A` and holds the run's `state`.
/** @type {CssPath} */
let visitorPath = A;

/**
 * Hand the visitors another path, as a run starts or ends.
 * @param {CssPath} path the path the visitors are handed from now on
 * @returns {CssPath} the path they were handed until now
 */
const swapVisitorPath = (path) => {
	const outer = visitorPath;
	visitorPath = path;
	return outer;
};

// Scalar position reads for the parser and printers, which must not allocate
// the arrays the path's `range`, `loc` and `rangeOf` return.
/** @type {(n: Node) => number} */
const startOf = (n) => T._starts[n];
/** @type {(n: Node) => number} */
const endOf = (n) => T._ends[n];
/** @type {(n: Node) => number} where a name starts, an at-rule's after the `@` */
const nameStartOf = (n) => {
	const i = n;
	return T._types[i] === NodeType.AtRule ? T._starts[i] + 1 : T._starts[i];
};

/**
 * A token's text value with escapes resolved, as `A.value` reads every token
 * but a number, percentage, dimension or comment.
 * @param {Node} n node
 * @returns {string} the decoded text
 */
const decodedValue = (n) => {
	const i = n;
	const v = valueOf(i);
	if (T._types[i] !== NodeType.String) {
		const ranOut = T._ends[i] === S._sourceEnd;
		return unescapeIdentifier(ranOut ? resolveTrailingEscape(v, false) : v);
	}
	return unescapeStringValue(stringContent(v));
};

/**
 * A node's text as the printer reads it: as written, but for an escape the
 * input ran out of, which is the character it names (§4.3.5, §4.3.7).
 * @param {Node} n node
 * @returns {string} its text
 */
const printedSource = (n) => {
	const i = n;
	if (S._tokenTexts.size !== 0) {
		const given = S._tokenTexts.get(i);
		if (given !== undefined) return given;
	}
	const end = T._ends[i];
	const text = S._input.slice(T._starts[i], end);
	if (end !== S._sourceEnd || !endsInLoneEscape(text)) return text;
	// A block or function ends in the escape of its last token.
	let last = i;
	while (HAS_CHILD_LIST[T._types[last]] !== 0 && T._listLengths[last] !== 0) {
		const child = T._listItems[T._listStarts[last] + T._listLengths[last] - 1];
		if (T._ends[child] !== end) break;
		last = child;
	}
	return resolveTrailingEscape(text, T._types[last] === NODE_TYPE_STRING);
};

/**
 * Give a token the spelling a print writes for it, as a plugin's visitor does
 * before the token is printed.
 * @param {Node} n the token
 * @param {string} text its new spelling
 * @returns {void}
 */
const setSpelling = (n, text) => {
	if (n === S._exitNode) S._exitSpelling = text;
	else S._spellings.set(n, text);
};

/**
 * Whether a plugin already gave a token its spelling this print, which a later
 * plugin's visitor leaves alone.
 * @param {Node} n the token
 * @returns {boolean} true when it has one
 */
const hasSpelling = (n) =>
	(n === S._exitNode && S._exitSpelling !== undefined) ||
	(S._spellings.size !== 0 && S._spellings.has(n));

/**
 * The print visitors of the plugins before this one, with this one's after them,
 * so it rewrites what the others leave. Cached per map.
 * @param {WeakMap<PrintVisitorMap, PrintVisitorMap>} cache the plugin's merged maps
 * @param {PrintVisitorMap} visitors the earlier plugins' print visitors
 * @param {[number, PrintVisitor][]} enters each node type with its enter visitor
 * @param {[number, PrintVisitor][]} exits each node type with its exit visitor
 * @returns {PrintVisitorMap} the visitors, the plugin's added
 */
const withPrintVisitors = (cache, visitors, enters, exits) => {
	let merged = cache.get(visitors);
	if (merged !== undefined) return merged;
	merged = [...visitors];
	for (const [type, enter] of enters) {
		const existing = merged[type];
		merged[type] =
			existing === undefined
				? { enter: [enter], exit: [] }
				: { enter: [...existing.enter, enter], exit: existing.exit };
	}
	for (const [type, exit] of exits) {
		const existing = merged[type];
		merged[type] =
			existing === undefined
				? { enter: [], exit: [exit] }
				: { enter: existing.enter, exit: [...existing.exit, exit] };
	}
	cache.set(visitors, merged);
	return merged;
};

/**
 * Give a rule's block the body the printer writes in place of its children's
 * texts joined, from the rule's own print visitor.
 * @param {Node} n the rule
 * @param {BlockBody} body its composed body
 * @returns {void}
 */
const setBodySpelling = (n, body) => {
	if (n === S._exitNode) S._exitBody = body;
};

/**
 * Take the body a plugin gave a rule's block, as it prints.
 * @param {Node} n the rule
 * @returns {BlockBody | undefined} its body, or `undefined` when none was given
 */
const takeBodySpelling = (n) => {
	if (n !== S._exitNode) return undefined;
	const body = S._exitBody;
	S._exitBody = undefined;
	return body;
};

/**
 * A block's body as written: its children's texts in source order, each after
 * `nl`, the empty ones left out.
 * @param {Node[]} decls the block's declarations
 * @param {Node[] | null} rules the block's rules
 * @param {PrintContext} writer the print context
 * @param {string} nl what prefixes each item: nothing minifying, a line break beautifying
 * @returns {BlockBody} the body, with its items and their texts
 */
const plainBlockBody = (decls, rules, writer, nl) => {
	/** @type {Node[]} */
	let items = decls;
	if (rules !== null && rules.length !== 0) {
		items =
			decls.length === 0
				? rules
				: [...decls, ...rules].sort((a, b) => startOf(a) - startOf(b));
	}
	/** @type {string[]} */
	const texts = [];
	let body = "";
	for (const item of items) {
		const text = writer.get(item);
		texts.push(text);
		if (text.length !== 0) body += nl + text;
	}
	return { body, items, texts };
};

/**
 * Give a declaration's name the spelling the printer writes in place of its
 * source, from the declaration's own print visitor.
 * @param {Node} n the declaration
 * @param {string} text its name's spelling
 * @returns {void}
 */
const setNameSpelling = (n, text) => {
	if (n === S._exitNode) S._exitName = text;
};

/**
 * Take the spelling a plugin gave a declaration's name, as it prints.
 * @param {Node} n the declaration
 * @returns {string | undefined} its name's spelling, or `undefined` when none was given
 */
const takeNameSpelling = (n) => (n === S._exitNode ? S._exitName : undefined);

/**
 * Give a declaration's value the spelling the printer writes in place of its
 * children's, from the declaration's own print visitor.
 * @param {Node} n the declaration
 * @param {string} text its value's spelling
 * @returns {void}
 */
const setValueSpelling = (n, text) => {
	if (n === S._exitNode) S._exitValue = text;
};

/**
 * Take the spelling a plugin gave a declaration's value, as it prints.
 * @param {Node} n the declaration
 * @returns {string | undefined} its value's spelling, or `undefined` when none was given
 */
const takeValueSpelling = (n) => (n === S._exitNode ? S._exitValue : undefined);

/**
 * Take the spelling a plugin gave a token, as the token is printed: ids are
 * recycled once a node is written, so none may outlive its print.
 * @param {Node} n the token
 * @returns {string | undefined} its spelling, or `undefined` when none was given
 */
const takeSpelling = (n) => {
	if (n === S._exitNode) {
		const spelling = S._exitSpelling;
		S._exitSpelling = undefined;
		if (spelling !== undefined) return spelling;
	}
	// Each is taken as soon as its token prints, so the map is all but always empty.
	if (S._spellings.size === 0) return undefined;
	const spelling = S._spellings.get(n);
	if (spelling !== undefined) S._spellings.delete(n);
	return spelling;
};

/**
 * Whether a rule's, declaration's or function's name holds an escape, so what
 * it means differs from how it is written.
 * @param {Node} n node
 * @returns {boolean} true when it holds a backslash
 */
const nameHoldsEscape = (n) => {
	const i = n;
	const end = T._aux0[i];
	const input = S._input;
	for (
		let at =
			T._types[i] === NODE_TYPE_AT_RULE ? T._starts[i] + 1 : T._starts[i];
		at < end;
		at++
	) {
		if (input.charCodeAt(at) === CC_REVERSE_SOLIDUS) return true;
	}
	return false;
};

/**
 * A rule's, declaration's or function's name as written, but for an escape the
 * input ran out of, which is the replacement character it names (§4.3.7).
 * @param {Node} n node
 * @returns {string} the raw name
 */
const rawName = (n) => {
	const i = n;
	if (S._givenNames.size !== 0) {
		const given = S._givenNames.get(i);
		if (given !== undefined) return given;
	}
	const end = T._aux0[i];
	const text = S._input.slice(
		T._types[i] === NODE_TYPE_AT_RULE ? T._starts[i] + 1 : T._starts[i],
		end
	);
	if (end !== S._sourceEnd) return text;
	return resolveTrailingEscape(text, false);
};

/**
 * @param {Node} n at-rule
 * @returns {string} its name, escapes resolved and ASCII lowercased
 */
const atKeywordOf = (n) => atKeyword(rawName(n));

// Nodes are integer ids into the store, read through the `A` accessor, which is
// exported at runtime with the `parseA*` entry points, the `Tokenizer` and the
// string utilities.
/**
 * Note where one child of a block lands in it. A qualified rule is one rule
 * whatever it nests, so it is a span of its own; an at-rule is a condition its
 * body is read under, so its own spans move in, its prelude joining their keys.
 * @param {RuleSpan[]} spans the block's spans, added to
 * @param {Node} item the child
 * @param {string} text the child's printed text
 * @param {number} at where the text lands in the block's body
 * @param {CssPath} path the accessor
 * @param {BlockSpans} inner what the child recorded: every rule and raw item records one
 * @returns {void}
 */
const collectRuleSpans = (spans, item, text, at, path, inner) => {
	// A qualified rule is one rule, and each rule it nests is another read under
	// it - the parent first, so a cut that takes the whole rule is seen before
	// anything inside it.
	if (path.type(item) === NodeType.QualifiedRule) {
		for (const span of ownRuleSpans(inner, text, at)) spans.push(span);
	} else if (
		inner.prelude.charCodeAt(0) === CC_AT_SIGN &&
		DROPPABLE_WHEN_EMPTY_AT_RULES.has(atRuleName(inner.prelude))
	) {
		// Not a rule of its own - a condition its body is read under - so it is
		// noted only to be cut once the cuts inside it have left it empty.
		spans.push({
			scope: rootScope(),
			key: UNKEYED,
			at,
			len: text.length,
			taken: null
		});
	}
	const base = at + inner.bodyAt;
	for (const span of inner.spans) {
		spans.push({
			scope: enclosingRuleScope(span.scope, inner.keyPrelude),
			key: span.key,
			at: base + span.at,
			len: span.len,
			taken: null
		});
	}
};

/**
 * A CSS Syntax §5.4 top-level consumer that streams each top-level node it
 * produces to `onNode` (in source order) rather than collecting it. Each `as`
 * mode picks one, so the walk's `grammar` drives any mode through one call.
 * @typedef {(ts: Tokenizer, onNode: (node: Rule | Declaration) => void) => void} TopLevelConsumer
 */
/**
 * A rule the printer has written, at `[at, at + len)` of the piece holding it.
 * `key` is the text it printed to and `scope` what encloses it; a later rule
 * with both the same is this one written again. Neither is rewritten as the span
 * travels outward - only `scope` is replaced, by one standing for more - so the
 * collected and the streamed path split a rule the same way, which is what makes
 * the two agree on what a duplicate is.
 * @typedef {{ scope: RuleScope, key: string, at: number, len: number, taken: TakenPiece | null }} RuleSpan
 * @typedef {{ prefix: string, rules: Map<string, RuleSpan>, selectors: Map<string, RuleSpan | ShadowPriors>, inner: Map<string, RuleScope>, noShadow: boolean }} RuleScope
 * @typedef {{ bodyAt: number, prelude: string, keyPrelude: string, qualified: boolean, spans: RuleSpan[], parts: number[] | null, query: { prelude: string, rules: number[] } | null, anchors: number[] | null }} BlockSpans
 *
 * `anchors` holds, where a source map is wanted, an `at, sourceOffset` pair per
 * rule nested in the block at any depth, `at` counted from `bodyAt`, in output order.
 */
/** @typedef {{ texts: Set<string>, count: number }} ChildTextRead the texts of a block's first children `dropRepeatedChildren` read, and how many it read */
/** @typedef {{ node: Node, offset: number, end: number, line: number | undefined, column: number | undefined, entry: RuleEntry, owned: boolean, own: BlockSpans | undefined, parted: boolean }} HeldTopLevel one top-level rule held back for a join, with where it stood, what it recorded, and whether a kept comment stands above it */
/** @typedef {{ taken: TakenPiece, span: RuleSpan, entry: RuleEntry, prelude: number, grown: boolean, query?: PriorTopLevel }} PriorTopLevel the top-level rule last written out, the piece it stands in, how far into it its block starts, and whether a later rule's selectors joined its list */
/**
 * The earlier rules under one selector {@link shadowEarlierRule} reads a later
 * one against, found by the names they declare: `order` is when each was noted,
 * `byName` the latest of them declaring each name, and `dirty` those written
 * again since, whose names are read once more.
 * @typedef {{ order: Map<RuleSpan, number>, byName: Map<string, RuleSpan[]>, dirty: RuleSpan[] }} ShadowPriors
 */
/**
 * What a block's rules have shown so far: the signatures met (`seen`), and the
 * prefixed ones an unprefixed twin would make dead - as an output piece the
 * writer can take back (`retractable`, for a rule written straight out), or as
 * the node itself (`pending`, for a rule whose parent still has to assemble it).
 * @typedef {object} PrefixScope
 * @property {Set<string>} seen the signatures met, and the `signature\0prefix`
 * markers of the prefixed spellings among them
 * @property {Map<string, number[]> | null} retractable each dead-if-twinned
 * rule's piece index, by the signature of the twin that would make it dead
 * @property {Map<string, Node[]> | null} pending each dead-if-twinned nested
 * rule, by that same signature
 * @property {Set<Node> | null} dead the nested rules a twin has since made dead,
 * read by their parent as it assembles its body
 * @property {{ missing: Set<string>, piece: number, node: Node | null }[] | null}
 * covering each prefixed list still short of a twin for some of its selectors,
 * with the signatures it is still waiting for
 */
/**
 * A printed rule the merge can take apart again. `prelude` is how much of `text`
 * comes before the `{`, so a parent parts it without re-scanning; `children` is
 * what a mergeable at-rule's block is made of, so two blocks join at the seam
 * their texts would otherwise hide.
 * @typedef {object} RuleEntry
 * @property {string} text the rule as printed
 * @property {number} prelude the prelude's length, `-1` for a rule that cannot join
 * @property {boolean} atRule whether it is an at-rule
 * @property {boolean} plain whether its block holds declarations and no rule,
 * so another's declarations may follow them without crossing one
 * @property {number} listable whether its prelude may also join another's
 * selector list, which a plain block under a plain selector may: `LIST_UNKNOWN`
 * until a join asks, then `LIST_YES` / `LIST_NO`
 * @property {number} listKind which shape answers that - a selector, a keyframe
 * selector or a nested selector
 * @property {RuleEntry[] | null} children a mergeable at-rule's block, else null
 * @property {string} head the block's text but for its last child, so a run of
 * joins appends what it adds rather than re-reading what it has
 * @property {boolean} unordered whether a join left a selector list under it
 * concatenated: its own, or one a child carries. The run that grew it settles
 * it where the run ends (`settleJoinedSeams`), so a join stays what it costs
 * to append rather than re-reading the list it has
 * @property {string | null} list its prelude where a join wrote it, so the next
 * join reads or appends to it rather than cutting it back out of `text`, which
 * would flatten the whole run so far; null to read it off `text`
 * @property {string | null} block the text from its `{` on, held beside `list`
 * for the same reason
 * @property {PrintedDeclaration[] | null} declarations its block's declarations
 * where a join of two blocks under one prelude wrote them, so the next join
 * reads them rather than parsing the whole block again; null to parse `text`
 */
/** @typedef {{ property: string, value: string, text: string }} PrintedDeclaration one declaration of a printed block: its lowercased property, its value and its whole text */
/** @typedef {{ at: number, subtree: boolean, taken?: TakenPiece, entry?: RuleEntry, owned?: boolean, gathered?: GatheredLayerText, statement?: boolean, semicolon?: boolean, last?: PriorTopLevel | null }} SeenLayer a named block already out, whether a later sibling wrote inside its layer's subtree, the piece its rules are keyed in, the entry a later block of its layer joins against, whether a gather wrote that entry, the text a gather defers, whether it is still the `@layer <name>;` statement its first block takes the place of, whether its `}` dropped a `;` a body folded in behind needs back, and the rule a streamed block wrote last, which a body folded in behind stands next to */
/**
 * Every property `getDeclarationRanks` names by a small number: its rank, the
 * number of the property `canonicalProperty` reads it as, and `orderMatters`
 * of two such numbers, filled in as pairs are asked of.
 * @typedef {object} DeclarationTable
 * @property {Map<string, number>} ids each property's number
 * @property {Int32Array} ranks the rank of each number
 * @property {Int32Array} canonical the number of the property each is read as
 * @property {string[]} names the property each number stands for
 * @property {number} all the number of `all`
 * @property {(Uint8Array | undefined)[]} matters `orderMatters` at `matters[a][b]`, a row made by the first pair it leads: 0 unknown, 1 no, 2 yes
 * @property {Int32Array} slots open-addressed by `nameHashStep` of each name: its number + 1, 0 empty
 * @property {number} mask `slots.length - 1`
 */
/**
 * What a `@custom-media` or `@custom-selector` name stands for.
 * @typedef {object} CustomName
 * @property {Int32Array} nodes the query or selector list, as `keepNodes` writes it
 * @property {number} length how much text it is
 */
/**
 * A prelude with the names in it written out.
 * @typedef {object} CustomPrelude
 * @property {Int32Array} nodes its nodes, as `keepNodes` writes them
 * @property {string[]} texts what each prints as
 * @property {number} length what writing it took of the expansion budget
 */
/**
 * @typedef {object} CustomNames
 * @property {Map<string, CustomName>} media the `@custom-media` names
 * @property {Map<string, CustomName>} selectors the `@custom-selector` names
 * @property {Map<string, CustomPrelude>} preludes each `@media` prelude written out, by its source
 */

/** @type {PrintVisitorMap} no plugin print visitors, the map they merge into */
const NO_PRINT_VISITORS = [];

// CSS-typed views over the generic visitor machinery (`util/SourceProcessor`),
// re-exported so consumers keep importing them from this module.

/**
 * Numbers a comment no visitor reads, so a node's ordinal is the same whether
 * or not a run visits comments.
 * @type {(input: string, start: number, end: number) => number}
 */
const countComment = (_src, _start, end) => {
	S._ordinalCount++;
	return end;
};

/**
 * Forgets a top-level node's edits once it is printed: the next one reuses
 * its ids, but for a declaration list's, which is printed whole at the end.
 * @returns {void}
 */
const resetEdits = () => {
	if (S._editSheet === 0) return;
	/** @type {EditContext} */ (S._editContext).reset();
	S._edited = false;
	S._visitsBeforePrint = false;
	if (S._blockContentsNodes !== null) return;
	S._editSheet = 0;
	S._sheetRules = [];
	S._staleNodes.clear();
	S._moves.length = 0;
	S._originalSpans = null;
	S._eofChain.clear();
};
/**
 * Whether a gathered layer block's last rule takes a later block's one rule as
 * it would once settled: printing the same block, the two lists join into one
 * set whatever order the earlier is in. Through at-rules stating the same
 * condition, the later one holding one rule each, it is their last rules.
 * @param {RuleEntry} gathered the block the gather holds, only the last rule down its last children unsettled
 * @param {RuleEntry} later the later block of the same layer
 * @returns {boolean} true when the join reads nothing the order changes
 */
const growsGatheredList = (gathered, later) => {
	let last = gathered;
	let next = later;
	do {
		const children = /** @type {RuleEntry[]} */ (last.children);
		const added = /** @type {RuleEntry[]} */ (next.children);
		if (children.length === 0 || added.length !== 1) return false;
		last = children[children.length - 1];
		next = added[0];
		if (last.atRule !== next.atRule || next.prelude === -1) return false;
		if (
			last.atRule &&
			(!rangesEqual(
				last.list === null ? last.text : last.list,
				0,
				last.prelude,
				next.list === null ? next.text : next.list,
				0,
				next.prelude
			) ||
				isAnonymousLayerPrelude(entryPrelude(last)))
		) {
			return false;
		}
	} while (last.atRule);
	return (
		last.prelude !== -1 &&
		blocksEqual(last, next) &&
		entryListable(last) &&
		entryListable(next)
	);
};

/**
 * A gathered named layer block's text, its seams settled once something reads
 * it; the block settled is the one a later block of the layer then joins.
 */
class GatheredLayerText {
	/**
	 * @param {SeenLayer} layer the block, as the gather holds it
	 */
	constructor(layer) {
		/** @type {SeenLayer} */
		this.layer = layer;
	}

	/**
	 * @returns {string} the block as it prints
	 */
	get text() {
		const layer = this.layer;
		const merged = settleJoinedSeams(/** @type {RuleEntry} */ (layer.entry));
		layer.entry = merged;
		return merged.text;
	}
}

/**
 * Note where one rule of a streamed block stands, or that the run parts there.
 * Null for anything the join cannot read, which nothing folds across.
 * @param {number} d the block's depth
 * @param {PriorTopLevel | null} rule the rule written out, or null
 * @returns {void}
 */
const noteFrameRule = (d, rule) => {
	const list = S._frameRuleRun[d];
	if (list !== null) list.push(rule);
};
// A comment in a layer prelude, including one the sheet never closes.
const LAYER_COMMENT_RE = /\/\*[^]*?(?:\*\/|$)/g;

/**
 * Make an open block's frame readable, so a descendant that crosses the
 * threshold can enter and drain it on the way in. Called at most once per block,
 * and only by blocks that could still need it.
 * @param {number} d the block's depth
 * @param {Rule | undefined} rule the rule whose block this is
 * @param {number} markNode `_nodeCount` when the block opened
 * @param {number} markFlat `_listItemTop` when the block opened
 * @param {number} childBase where the block's declarations start on `_childStack`
 */
const streamPublishFrame = (d, rule, markNode, markFlat, childBase) => {
	S._frameRule[d] = /** @type {Rule} */ (rule);
	S._frameMark[d] = markNode;
	S._frameFlatMark[d] = markFlat;
	S._frameActive[d] = 0;
	S._frameChildBase[d] = childBase;
};

/**
 * Hold back the opener of a streamed rule - `prelude{`, which its prelude
 * already determines. Held rather than emitted so a block that prints to nothing
 * can still be dropped whole at its `}`.
 * @param {number} d the block's depth
 * @param {Rule} rule the open rule
 */
const streamOpen = (d, rule) => {
	const writer = /** @type {PrintContext} */ (S._stream.writer);
	const minify = writer.options.mode === "minify";
	// Bind the whole path rather than the node, since a prelude can be read in
	// terms of what encloses it: a keyframe selector is `from` only inside
	// `@keyframes`, and `streamEnterRule` binds the parent only for an `enter`.
	S._walkNode = rule;
	S._walkParent = d === 0 ? null : S._frameRule[d - 1];
	S._walkIndex = S._frameParentIndex[d];
	// A readable print starts each child on a line of its own, as
	// `streamEmitChild` does each one this block writes.
	/** @type {string} */
	let opener;
	if (minify) {
		opener = `${getCompressionPlugin().streamedPrelude(A, writer)}{`;
	} else {
		const { hardline, lineSuffix, printDoc } = require("../util/printDoc");

		if (d !== 0) streamCommentGap(d - 1, formerOffset(startOf(rule)));

		/** @type {import("../util/printDoc").Doc[] | undefined} */
		const documents = [];
		const prelude = rulePrelude(A, writer, minify, undefined, documents);

		const gap =
			d !== 0 &&
			S._frameBeautifyLastSourceEnd[d - 1] >
				formerOffset(T._aux1[S._frameRule[d - 1]]) + 1 &&
			hasEmptyLine(
				S._originalInput,
				S._frameBeautifyLastSourceEnd[d - 1],
				formerOffset(startOf(rule))
			);
		opener = printDoc(
			[
				d === 0 ? "" : hardline,
				gap ? hardline : "",
				documents !== undefined && documents.length !== 0
					? documents[0]
					: prelude,
				documents !== undefined &&
				documents.length !== 0 &&
				atKeywordOf(rule) === "supports"
					? lineSuffix(" {")
					: " {"
			],
			{
				...writer.options,
				initialIndent:
					(writer.options.initialIndent || 0) +
					d *
						(writer.options.tabWidth === undefined
							? 2
							: writer.options.tabWidth)
			}
		);
	}
	// A streamed rule writes straight through, so the rule held back for a join
	// lands before its opener - after the opener is read, since taking one clears
	// the store the prelude's own children were printed into.
	flushTopLevel(writer);
	if (d === 0 && S._beautifyLineBreak !== "") {
		emitStylesheetGap(writer, formerOffset(startOf(rule)));
	}
	// The parent never emits this child, so it parts the parent's run here: a
	// rule after the child joining one before it would move across the child.
	if (d !== 0) {
		const prior = S._framePrior[d - 1];
		if (prior !== null && prior.grown) orderRuleList(writer, prior);
		S._framePrior[d - 1] = null;
		noteFrameRule(d - 1, null);
	}
	S._framePendingDepth[d] = writer.pushPending(opener);
	S._frameSeenDeclarations[d] = null;
	S._frameSeenRules[d] = null;
	S._framePrior[d] = null;
	S._frameSeenLayers[d] = null;
	S._frameRuleRun[d] = minify && S._transforms.mergeRules ? [] : null;
	const layerOpener = minify ? NAMED_LAYER_BLOCK_RE.exec(opener) : null;
	S._frameLayerOpener[d] = layerOpener === null ? null : layerOpener[0];
	S._frameFirstChunk[d] = writer.markCut();
	S._frameEndsInSemicolon[d] = 0;
	S._frameBeautifyLastSourceEnd[d] = minify
		? -1
		: formerOffset(T._aux1[rule]) + 1;
	const above = d === 0 ? "" : S._frameChainKey[d - 1];
	S._frameChainKey[d] =
		!minify || above === null ? null : `${above}${openerKey(opener)}`;
	// The outermost opener carries the whole run's source anchor: it is the one
	// the kept comments precede and the mapping points at.
	if (d === 0) {
		const i0 = rule;
		const start = T._starts[i0];
		const loc = S._locConverter.get(start);
		writer.anchorPending(start, loc.line - 1, loc.column);
	}
};

/**
 * Emit one finished child of a streamed block, and with it every opener still
 * held back - something inside them printed, so they are not empty after all.
 * @param {number} d the block's depth
 * @param {Node} child the finished child
 */
const streamEmitChild = (d, child) => {
	const writer = /** @type {PrintContext} */ (S._stream.writer);
	const text = writer.get(child);
	// A declaration the minifier dropped prints to nothing, and an empty rule to
	// nothing as well: neither makes the block it sits in non-empty.
	if (text.length === 0) return;
	writer.flushPending();
	const endedInSemicolon = S._frameEndsInSemicolon[d];
	S._frameEndsInSemicolon[d] =
		text.charCodeAt(text.length - 1) === CC_SEMICOLON ? 1 : 0;
	const minify = writer.options.mode === "minify";
	// Taking a dead rule or declaration back and folding two named layer blocks
	// into one are two options, so each gather below runs only where its own
	// is on.
	const dropping = minify && S._transforms.removeDeadRules;
	const merging = minify && S._transforms.mergeRules;
	if (!minify || nodeTypeOf(child) !== NodeType.Declaration) {
		let body = text;
		if (!minify) {
			const { hardline, printDoc } = require("../util/printDoc");

			streamCommentGap(d, formerOffset(startOf(child)));

			const gap =
				S._frameBeautifyLastSourceEnd[d] >
					formerOffset(T._aux1[S._frameRule[d]]) + 1 &&
				hasEmptyLine(
					S._originalInput,
					S._frameBeautifyLastSourceEnd[d],
					formerOffset(startOf(child))
				);
			S._frameBeautifyLastSourceEnd[d] = formerOffset(endOf(child));
			body = printDoc(
				[hardline, gap ? hardline : "", writer.getDocument(child)],
				{
					...writer.options,
					initialIndent:
						(writer.options.initialIndent || 0) +
						(d + 1) *
							(writer.options.tabWidth === undefined
								? 2
								: writer.options.tabWidth)
				}
			);
		}
		// Drained here and nowhere else: every path out of this branch has to take
		// the child's entry with it, or the next child reads it as its own.
		const own = drainTopLevelSpans(child);
		// A named layer block is gathered rather than written out, and a rule still
		// open to being taken back must stay one rule, so neither is offered a join.
		const positional = merging && namesPositionalAtRule(text);
		const candidate = S._prefixDropCandidate;
		const retractable = candidate !== null && candidate.node === child;
		const entry = minify ? ruleEntryOf(child, text) : null;
		// Read and cleared together: the rule before this one is offered it, and
		// anything the offer cannot take parts the run, settling the list it grew.
		const prior = S._framePrior[d];
		S._framePrior[d] = null;
		if (prior !== null) {
			if (
				dropping &&
				!positional &&
				!retractable &&
				entry !== null &&
				getCompressionPlugin().joinsPriorEntry(writer, prior, entry, false)
			) {
				// The grown rule is still the one the rule after it is offered.
				S._framePrior[d] = prior;
				return;
			}
			if (prior.grown) orderRuleList(writer, prior);
		}
		// The one child rule that can be taken back: a prefixed one an unprefixed
		// twin later in this block would make dead weight. Its parent never
		// assembles a body here, so the piece is what the twin drops.
		if (retractable) {
			S._prefixDropCandidate = null;
			const scope = prefixScope(S._frameRule[d]);
			// A list waiting on a twin per selector is held as the node its parent
			// would skip, and a streamed parent assembles no body - so hold the piece.
			const covering = scope.covering;
			if (covering !== null) {
				for (const one of covering) {
					if (one.node !== child) continue;
					one.piece = writer.emitRetractable(body);
					one.node = null;
					noteFrameRule(d, null);
					return;
				}
			}
			const pending = scope.pending;
			const held =
				pending === null ? undefined : pending.get(candidate.signature);
			const at = held === undefined ? -1 : held.indexOf(child);
			if (at !== -1) {
				// A streamed block's child is printed and emitted before the next one
				// prints, so it is the one rule held under its signature.
				/** @type {Map<string, Node[]>} */ (pending).delete(
					candidate.signature
				);
				if (scope.retractable === null) scope.retractable = new Map();
				holdBySignature(
					scope.retractable,
					candidate.signature,
					writer.emitRetractable(body)
				);
				noteFrameRule(d, null);
				return;
			}
		}
		// WHY: a named layer block is one layer however far its siblings stand
		// apart, so a repeat of one folds into the first, `mergeNamedLayerBlocks`
		// being that same gather for a body assembled in one go. A sibling naming a
		// layer any other way writes into one of these, and order within a layer is
		// the cascade's, so nothing folds back over it.
		if (positional) {
			// Where a layer is first named fixes its order, so nothing folds over it.
			noteFrameRule(d, null);
			const opener = namedLayerOpener(text);
			if (opener === null) {
				if (S._frameSeenLayers[d] !== null) {
					forgetLayersWritten(S._frameSeenLayers[d], text);
				}
			} else {
				let layers = S._frameSeenLayers[d];
				if (layers === null) {
					layers = new Map();
					S._frameSeenLayers[d] = layers;
				}
				const first = layers.get(opener);
				const deep = opensNestedLayer(text, opener);
				noteLayerBlock(
					layers,
					trimCssWhiteSpace(opener.slice(NAMED_LAYER_OPENER_HEAD, -1)),
					deep
				);
				// Gathering is a minifying print's, whose frames all have a chain.
				const chain = /** @type {string} */ (S._frameChainKey[d]);
				const inner = topLevelSpans(own, text);
				if (first !== undefined && !(deep && first.subtree)) {
					// Folded into a block already out, so this one ends nothing here.
					S._frameEndsInSemicolon[d] = endedInSemicolon;
					const folded = layerFoldBody(
						first,
						text.slice(opener.length),
						/** @type {RuleEntry} */ (entry)
					);
					const grown = first.taken;
					// Whatever folds in now stands between the rule a streamed block
					// ended on and any block folded in after it.
					const last = first.last;
					first.last = null;
					if (grown === undefined || inner === null) {
						writer.foldIntoRetractable(first.at, folded);
						return;
					}
					// The body lands in front of the piece's own `}`, past everything
					// already keyed in it, so only what arrives now needs moving.
					const base = grown.text.length - 1 + folded.length - text.length;
					grown.text = `${grown.text.slice(0, -1)}${folded}`;
					writer.rewriteRetractable(grown.piece, grown.text);
					for (const span of inner) span.at += base;
					getCompressionPlugin().noteSpans(writer, grown, inner, chain);
					getCompressionPlugin().joinGatheredSeam(
						writer,
						grown,
						base + opener.length,
						/** @type {RuleEntry} */ (entry),
						last
					);
					return;
				}
				const at = writer.emitRetractable(body);
				layers.set(opener, {
					at,
					subtree: false,
					semicolon: entryEndsInSemicolon(/** @type {RuleEntry} */ (entry)),
					taken:
						inner === null
							? undefined
							: getCompressionPlugin().takeDeduped(
									writer,
									at,
									body,
									inner,
									own,
									chain
								)
				});
				return;
			}
		}
		// The same rule twice in a block is read once: the later writes the same
		// declarations to the same elements and wins the tie, so it takes the
		// earlier back - as each identical declaration does below.
		if (dropping && !positional) {
			// Dropping is a minifying print's, whose frames all have a chain.
			const chain = /** @type {string} */ (S._frameChainKey[d]);
			const piece = writer.emitRetractable(body);
			// Sheet-wide, keyed on what the rule is read under: the same map the
			// collected path registers into, so the two agree across a sheet that
			// takes both.
			const spans = topLevelSpans(own, text);
			if (spans !== null) {
				const taken = getCompressionPlugin().takeDeduped(
					writer,
					piece,
					text,
					spans,
					own,
					chain
				);
				// Dropping is minifying, so the entry was read above.
				const next = priorOf(taken, /** @type {RuleEntry} */ (entry));
				S._framePrior[d] = next;
				noteFrameRule(d, next);
				return;
			}
			let rules = S._frameSeenRules[d];
			if (rules === null) {
				rules = new Map();
				S._frameSeenRules[d] = rules;
			}
			const previous = rules.get(text);
			if (previous !== undefined) writer.retract(previous);
			rules.set(text, piece);
			noteFrameRule(d, null);
			return;
		}
		writer._emit(body);
		noteFrameRule(d, null);
		return;
	}
	// A declaration is read at its own place, so nothing folds across it.
	noteFrameRule(d, null);
	// A declaration is read at its own place, so it parts the run of rules a join
	// gathers - as it does in a block whose body is assembled in one go.
	const parted = S._framePrior[d];
	if (parted !== null) {
		S._framePrior[d] = null;
		if (parted.grown) orderRuleList(writer, parted);
	}
	// Only the last of a set of identical declarations can be read, so each takes
	// back the one it repeats - the only thing here needing a piece of its own.
	// Keyed on the printed text, as the collected printer keys its own pass.
	if (!dropping) {
		writer._emit(text);
		return;
	}
	const at = writer.emitRetractable(text);
	let seen = S._frameSeenDeclarations[d];
	if (seen === null) {
		seen = new Map();
		S._frameSeenDeclarations[d] = seen;
	}
	const previous = seen.get(text);
	if (previous !== undefined) writer.retract(previous);
	seen.set(text, at);
};

/**
 * A block at `d` has grown past the threshold. Every ancestor still buffering
 * must be entered first, outermost in, so `enter` stays in source order; each
 * one then walks what it buffered (its two lists are each source-ordered, so
 * merging on start offset restores source order) before the deeper level does.
 * @param {number} d depth of the block that crossed the threshold
 */
const streamActivate = (d) => {
	for (let k = 0; k <= d; k++) {
		if (S._frameActive[k] === 1) continue;
		S._frameActive[k] = 1;
		/** @type {Rule} */
		const rule = S._frameRule[k];
		// Claim the body slot before `enter` reads it: a streamed rule hands its
		// children to the visitors, so its block reports as empty rather than the
		// `null` of a rule with none. A later child claims above this.
		if (T._listItems.length < LIST_ITEMS_FLOOR) {
			growListItems(LIST_ITEMS_FLOOR);
		}
		// Given back once the run ends, even where a visitor below throws.
		if (S._keptRun) S._keptBodies.push(rule, T._bodyIdx[rule]);
		T._bodyIdx[rule] = 1;
		// The enclosing block has just been activated and drained, so its rule
		// counter is exactly how many siblings precede this one.
		const parentIndex = k === 0 ? 0 : S._frameRuleIndex[k - 1]++;
		S._frameParentIndex[k] = parentIndex;
		const skipped = streamEnterRule(
			rule,
			k === 0 ? null : S._frameRule[k - 1],
			parentIndex,
			k
		);
		if (S._stream.writer !== undefined) streamOpen(k, rule);
		const walk = !skipped && S._recurseBlocks && S._walkWanted;
		S._frameWalk[k] = walk ? 1 : 0;
		const childBase = S._frameChildBase[k];
		// Every open block below the deepest is published, its children ending
		// where the next one's begin, in source order.
		const childEnd = k < d ? S._frameChildBase[k + 1] : S._childTop;
		let rn = 0;
		for (let at = childBase; at < childEnd; at++) {
			if (T._types[S._childStack[at]] !== NodeType.Declaration) rn++;
		}
		// Both counters end at what was buffered, so the children still to come
		// carry on from there whether or not this block's body was walked.
		S._frameDeclIndex[k] = childEnd - childBase - rn;
		S._frameRuleIndex[k] = rn;
		if (!walk) continue;
		// Each child keeps the sibling index the batch walk gives it.
		let di = 0;
		let ri = 0;
		for (let at = childBase; at < childEnd; at++) {
			const child = S._childStack[at];
			if (T._types[child] === NodeType.Declaration) {
				walkRule(child, rule, di++, S._stream.writer);
			} else {
				walkRule(child, rule, ri++, S._stream.writer);
			}
			if (S._stream.writer !== undefined) {
				streamEmitChild(k, child);
				S._stream.writer.dropStore();
			}
		}
	}
	// Only the deepest block may release: an ancestor's mark sits below the ids
	// its still-open descendants are using. A kept tree's ids are never released.
	forgetGivenTexts();
	if (S._keptRun) return;
	if (T._nodeCount > T._nodePeak) T._nodePeak = T._nodeCount;
	if (T._listItemTop > T._listItemPeak) T._listItemPeak = T._listItemTop;
	T._nodeCount = S._frameMark[d];
	T._listItemTop = S._frameFlatMark[d];
};

/**
 * Walk a rule or declaration, printing it where there is a writer. A minify's
 * plugins change its nodes, so its visitors see the whole of it before.
 * @param {Rule | Declaration} node the node
 * @param {Node | null} parent enclosing node
 * @param {number} index node's index within its sibling list
 * @param {PrintContext | undefined} writer print context when printing, else undefined
 * @returns {void}
 */
const walkAndPrint = (node, parent, index, writer) => {
	const visitors = S._walkVisitors;
	if (
		writer === undefined ||
		visitors.length === 0 ||
		writer.options.mode !== "minify"
	) {
		walkRule(node, parent, index, writer);
		return;
	}
	walkRule(node, parent, index, undefined);
	// The print of an edited node comes later.
	if (S._edited) return;
	S._walkVisitors = STOPPED_VISITORS;
	walkRule(node, parent, index, writer);
	S._walkVisitors = visitors;
};

/**
 * Per-child sink of an *activated* block: walk the finished child, then release
 * every id it used. Module-level (no per-rule closure) - the depth-indexed frame
 * carries the open rule, its sibling counters and its mark. A block only reaches
 * for this once it has activated, so a small block never calls it.
 * @param {Rule | Declaration} node the finished child
 */
const streamOnNode = (node) => {
	const d = S._depth - 1;
	// A child rule that streamed on its own already entered, walked and exited
	// inline and released its ids; it reaches the sink already finished.
	if (node === S._streamWalked) {
		// Already entered, printed and closed itself inline, straight into the
		// output - there is nothing left of it to emit here.
		S._streamWalked = null;
		if (
			S._stream.writer !== undefined &&
			S._stream.writer.options.mode === "beautify"
		) {
			S._frameBeautifyLastSourceEnd[d] = formerOffset(endOf(node));
		}
	} else if (S._frameWalk[d] === 1) {
		const index =
			nodeTypeOf(node) === NodeType.Declaration
				? S._frameDeclIndex[d]++
				: S._frameRuleIndex[d]++;
		walkAndPrint(node, S._frameRule[d], index, S._stream.writer);
		if (S._stream.writer !== undefined) {
			streamEmitChild(d, node);
			S._stream.writer.dropStore();
		}
	}
	forgetGivenTexts();
	if (S._keptRun) return;
	if (T._nodeCount > T._nodePeak) T._nodePeak = T._nodeCount;
	if (T._listItemTop > T._listItemPeak) T._listItemPeak = T._listItemTop;
	T._nodeCount = S._frameMark[d];
	T._listItemTop = S._frameFlatMark[d];
};

/**
 * Whether this block is a named `@layer` one whose layer a sibling already
 * opened. Such a block gathers into that sibling once it finishes, and the
 * gather reads its body whole - so a streamed one, whose text is out before it
 * closes, never reaches it. Holding it keeps which blocks gather off whether one
 * was small enough to assemble, as `mergeNamedLayerBlocks` says.
 *
 * Read off the source, the block's own text not being printed yet: a name the
 * printer writes differently is simply not matched, and the block streams as it
 * did before.
 * @param {Rule} rule the rule whose block follows
 * @param {number} blockStart offset of the block's `{`
 * @returns {boolean} true when the block is held for the gather
 */
const heldForLayerGather = (rule, blockStart) => {
	if (S._stream.writer === undefined || !S._transforms.mergeRules) {
		return false;
	}
	if (!isNamedLayerAtRule(rule)) return false;
	let written = S._input.slice(T._aux0[rule], blockStart);
	// A comment stands where a space may and says nothing about the name, which
	// carries no whitespace of its own - so one is taken out rather than spelled.
	// Tested for before it is taken, the great majority of preludes carrying none.
	if (written.includes("/*")) written = written.replace(LAYER_COMMENT_RE, "");
	const name = trimCssWhiteSpace(written);
	// An anonymous `@layer {` is a layer of its own and gathers with nothing.
	if (name.length === 0) return false;
	const d = S._depth;
	let opened = d === 0 ? S._sheetSourceLayers : S._frameSourceLayers[d - 1];
	if (opened === null) {
		opened = new Set();
		if (d === 0) S._sheetSourceLayers = opened;
		else S._frameSourceLayers[d - 1] = opened;
	}
	// Noted whether or not it is held, since the block after it reads this.
	if (opened.has(name)) return true;
	opened.add(name);
	return false;
};

/**
 * Consume a rule's block, streaming its children once the block grows past
 * `STREAM_MIN_NODES`. A block that stays small is handed back materialized for
 * the ordinary walk, so it costs a collect and nothing else.
 * @param {Tokenizer} ts token stream
 * @param {Rule} rule the rule whose block follows
 */
const streamConsumeBlock = (ts, rule) => {
	const d = S._depth;
	const writer = S._stream.writer;
	const ignored =
		writer !== undefined &&
		writer.options.mode === "beautify" &&
		isFormattingIgnored(writer, S._originalInput, formerOffset(startOf(rule)));
	const blockStart = ts.next().start;
	ts.advance();
	// Set before the descent: a streamed rule's `enter` runs inside it.
	parseSteps.setBlock(rule, blockStart);
	// Deeper than the frame table, lowering nesting (which writes a block's rules
	// once their parent is done) or printing a declaration list (composed whole,
	// its nodes kept) falls back to the materializing path.
	if (
		d >= STREAM_MAX_DEPTH ||
		S._loweringNesting ||
		S._blockContentsNodes !== null ||
		ignored
	) {
		const streamBlocks = S._streamBlocks;
		if (ignored) S._streamBlocks = false;
		try {
			parseSteps.consumeABlocksContentsInto(ts);
		} finally {
			S._streamBlocks = streamBlocks;
		}
		const body = S._bcBody;
		const c = ts.next();
		ts.discard();
		setBody(rule, body);
		parseSteps.setEnd(
			rule,
			c.type === TT_RIGHT_CURLY_BRACKET ? c.end : c.start
		);
		return;
	}
	// Nothing is written to the frame here: the block keeps its state in locals
	// and writes one only if it could still be read (see `streamPublishFrame`),
	// so a rule whose block is all declarations costs what it always did.

	// Read before the descent, which is where a child block writes it next. The
	// helper notes this block in its parent's set; the set at this depth is what
	// this block's own children write into, so it starts empty.
	S._holdForLayerGather = heldForLayerGather(rule, blockStart);
	S._frameSourceLayers[d] = null;
	S._depth = d + 1;
	if (S._depth > S._frameHighWater) S._frameHighWater = S._depth;
	parseSteps.consumeABlocksContentsInto(ts, undefined, d, rule);
	S._depth = d;
	const streamed = S._bcStreamed;
	const body = S._bcBody;
	const close = ts.next();
	const end = close.type === TT_RIGHT_CURLY_BRACKET ? close.end : close.start;
	if (close.type !== TT_EOF) ts.advance();
	parseSteps.setEnd(rule, end);
	if (!streamed) {
		// Never grew: hand the body back, so the ordinary walk visits it and
		// `A.declarations` / `A.childRules` still read it.
		setBody(rule, body);
		return;
	}
	// Streamed: `streamActivate` already claimed the body slot, empty.
	streamFinishBlock(d, rule);
};

/**
 * What a finished top-level node recorded while it printed. A node id is a slot
 * the next top-level node reuses, so this reads at the one moment the node still
 * names itself - the writer holds a rule back a node, and by then it does not.
 * @param {Node} node the top-level node, freshly printed
 * @returns {BlockSpans | undefined} its entry, or undefined when it records none
 */
const drainTopLevelSpans = (node) => {
	// A child's entries were spliced off as their parent assembled its body, but a
	// block a streamed parent emitted leaves its entry behind, so only a lone
	// entry is this node's own.
	const own = S._blockSpans.length === 1 ? S._blockSpans[0] : undefined;
	S._blockSpans.length = 0;
	if (own !== undefined) return own;
	return nodeTypeOf(node) === NodeType.QualifiedRule
		? WHOLE_TEXT_SPANS
		: undefined;
};

/**
 * The rules a finished top-level node carries, where they land in its text. A
 * qualified rule is one rule however it nests; an at-rule states conditions its
 * body is read under, so its spans come out with its prelude on their keys.
 * @param {BlockSpans | undefined} own what it recorded, from {@link drainTopLevelSpans}
 * @param {string} text its printed text
 * @returns {RuleSpan[] | null} the spans, or null when it carries no rule
 */
const topLevelSpans = (own, text) => {
	if (own === undefined) return null;
	if (own === WHOLE_TEXT_SPANS) {
		return [
			{ scope: rootScope(), key: text, at: 0, len: text.length, taken: null }
		];
	}
	/** @type {RuleSpan[]} */
	const out = own.qualified ? ownRuleSpans(own, text, 0) : [];
	const spans = own.spans;
	for (let i = 0; i < spans.length; i++) {
		const span = spans[i];
		out.push({
			scope: enclosingRuleScope(span.scope, own.keyPrelude),
			key: span.key,
			at: own.bodyAt + span.at,
			len: span.len,
			taken: null
		});
	}
	return out;
};

/** @type {string[]} */
const NO_ANCHOR_NAMES = [];

/**
 * Have the writer's next `take` or `takeRetractable` map every rule a top-level
 * node nests, not only the node's own start, so a rule inside an at-rule or a
 * nested rule keeps the source it came from.
 * @param {PrintContext} writer the print context
 * @param {BlockSpans | undefined} own what the node recorded while printing
 * @param {string} text the text the node goes out as
 * @param {number} offset the node's source offset
 * @param {number | undefined} line 0-based source line of the node's start
 * @param {number | undefined} column 0-based source column of the node's start
 */
const anchorNestedRules = (writer, own, text, offset, line, column) => {
	if (line === undefined || own === undefined || own.anchors === null) return;
	const anchors = own.anchors;
	const mappings = [0, line, /** @type {number} */ (column), -1];
	for (let i = 0; i < anchors.length; i += 2) {
		const at = own.bodyAt + anchors[i];
		// Recorded against the text the node printed, which this may outgrow.
		if (at >= text.length) break;
		// A rule an edit inserted was read past the input: it has no source.
		// Edits move `_sourceEnd`, never the text the converter reads.
		if (anchors[i + 1] >= S._locConverter.inputLength) continue;
		const loc = S._locConverter.get(anchors[i + 1]);
		mappings.push(at, loc.line - 1, loc.column, -1);
	}
	// Placed ahead of the mappings, as `take` places them ahead of its anchor.
	writer.flushInsertsBefore(offset);
	writer.anchorWithin(mappings, NO_ANCHOR_NAMES);
};

/**
 * Write kept comments no rule holds, each on a line of its own.
 * @param {PrintContext} writer the print context
 * @param {string} text the comments, one after another
 * @returns {void}
 */
const emitCommentLines = (writer, text) => {
	if (text === "") return;
	const comments = text.match(/\/\*[\s\S]*?(?:\*\/|$)/g);
	if (comments !== null && comments.join("") === text) {
		text = comments
			.map((comment) =>
				comment.length >= 4 && comment.endsWith("*/")
					? comment
					: closeAtEof(comment)
			)
			.join(S._beautifyLineBreak);
	}
	// An unfinished comment owns its EOF whitespace as part of its contents.
	writer.emitStreamed(
		text.endsWith("*/") ? `${text}${S._beautifyLineBreak}` : text
	);
};

/**
 * Preserve one empty line in whitespace between two emitted stylesheet rules.
 * @param {PrintContext} writer the print context
 * @param {number} offset the next rule's original source offset
 * @param {boolean=} final whether this is the stylesheet's final gap
 * @returns {void}
 */
const emitStylesheetGap = (writer, offset, final = false) => {
	let end = S._beautifyLastSourceEnd < 0 ? 0 : S._beautifyLastSourceEnd;
	const comments = commentGaps(
		S._originalInput,
		end,
		offset,
		writer,
		true,
		true
	);
	// A rule the grammar discards (`--:{}`) stands between, and has no node.
	if (comments.length === 0 && !final) {
		emitCommentLines(writer, writer.takeInserts(end, offset));
	}
	let previousComment = false;
	for (const comment of comments) {
		if (comment.text !== "") {
			const inline =
				S._beautifyLineBreakMark !== -1 &&
				!/[\r\n]/.test(S._originalInput.slice(end, comment.start)) &&
				(previousComment || !/[\r\n]/.test(comment.text));
			if (inline) writer.dropTrailing(S._beautifyLineBreakMark, 10);
			if (end !== 0 && hasEmptyLine(S._originalInput, end, comment.start)) {
				writer.emitStreamed(S._beautifyLineBreak);
			}
			S._beautifyLineBreakMark = writer.markCut();
			writer.emitStreamed(
				`${inline ? " " : ""}${comment.text}${S._beautifyLineBreak}`
			);
			previousComment = true;
		}
		if (comment.text !== "") end = comment.end;
	}
	if (
		!final &&
		S._beautifyLineBreakMark !== -1 &&
		hasEmptyLine(S._originalInput, end, offset)
	) {
		writer.emitStreamed(S._beautifyLineBreak);
	}
};

/**
 * Hand one finished top-level node to the writer, gathering a named `@layer`
 * block into the first sibling of its name - they are one layer however far
 * apart they stand, and what separates them is in another layer or in none,
 * ordered against these by the cascade rather than by where it sits, so moving
 * the later body up is not a move the cascade can see. `mergeNamedLayerBlocks`
 * is the same gather one block down. The node goes out with whatever text it
 * ended up carrying, so a block a join already grew is the one gathered into.
 * @param {PrintContext} writer the print context
 * @param {Node} node the top-level node
 * @param {number} offset the node's source offset
 * @param {number} end the node's original source end, saved before its id is recycled
 * @param {number | undefined} line 0-based source line of the node's start
 * @param {number | undefined} column 0-based source column of the node's start
 * @param {string} text the text the node goes out as
 * @param {BlockSpans=} own what it recorded while printing
 * @param {RuleEntry=} entry the entry it printed, where the caller still holds it
 * @returns {TakenPiece | null} the piece it went out as, when it can still be rewritten
 */
const emitTopLevel = (
	writer,
	node,
	offset,
	end,
	line,
	column,
	text,
	own,
	entry
) => {
	const printing = writer.options.mode === "minify";
	// Folding two named layer blocks into one, and taking back a rule an
	// identical later one makes dead, each answer to their own option.
	const minify = printing && S._transforms.removeDeadRules;
	// Read off the text, not the node: a block held back for a join goes out a
	// rule late, by when its node index may name the rule after it.
	const opener =
		printing && S._transforms.mergeRules ? namedLayerOpener(text) : null;
	// Nothing folds back over a kept comment - it was written above what follows
	// it - nor over a sibling naming a layer any other way, since it writes into
	// one of these and the order within a layer is the cascade's.
	const named =
		opener === null &&
		minify &&
		S._transforms.mergeRules &&
		text.charCodeAt(0) === CC_AT_SIGN
			? LAYER_STATEMENT_RE.exec(text)
			: null;
	if (S._seenTopLevelLayers !== null) {
		if (writer.hasInsertBefore(offset)) {
			S._seenTopLevelLayers.clear();
		} else if (named !== null) {
			// A statement writes into no block, only names a layer in order - so a
			// block whose sublayer it names notes that, and the rest fold past it.
			noteLayerBlock(S._seenTopLevelLayers, named[1], false);
		} else if (opener === null && minify && namesPositionalAtRule(text)) {
			S._seenTopLevelLayers.clear();
		}
	}
	if (opener === null) {
		if (named !== null) {
			// Where a layer is first named is where its block may stand.
			if (S._seenTopLevelLayers === null) S._seenTopLevelLayers = new Map();
			const key = `@layer ${named[1]}{`;
			const at = writer.takeRetractable(node, offset, line, column, text);
			if (!S._seenTopLevelLayers.has(key)) {
				S._seenTopLevelLayers.set(key, {
					at,
					subtree: false,
					statement: true
				});
			}
			return null;
		}
		if (
			S._mergingDistantRules &&
			entry !== undefined &&
			entry.text === text &&
			entry.atRule &&
			entry.prelude !== -1 &&
			getCompressionPlugin().gatherDistantAtRule(
				writer,
				node,
				offset,
				line,
				column,
				text,
				entry
			)
		) {
			return null;
		}
		// Taking back a rule an identical later one makes dead is a rewrite, which
		// is minifying's to make: beautifying hands back every rule it was given.
		const spans = minify ? topLevelSpans(own, text) : null;
		if (S._beautifyLineBreak !== "") emitStylesheetGap(writer, offset);
		anchorNestedRules(writer, own, text, offset, line, column);
		if (spans === null) {
			writer.take(node, offset, line, column, text);
			if (S._beautifyLineBreak !== "") {
				S._beautifyLineBreakMark = writer.markCut();
				writer.emitStreamed(S._beautifyLineBreak);
				S._beautifyLastSourceEnd = end;
			}
			return null;
		}
		return getCompressionPlugin().takeDeduped(
			writer,
			writer.takeRetractable(node, offset, line, column, text),
			text,
			spans,
			own,
			""
		);
	}
	if (S._seenTopLevelLayers === null) S._seenTopLevelLayers = new Map();
	const first = S._seenTopLevelLayers.get(opener);
	const deep = opensNestedLayer(text, opener);
	noteLayerBlock(
		S._seenTopLevelLayers,
		trimCssWhiteSpace(opener.slice(NAMED_LAYER_OPENER_HEAD, -1)),
		deep
	);
	// The entry it was handed, never one read back by node index: that index is
	// recycled, and emission lags a node, so reading it back would find another's.
	if (first === undefined || (deep && first.subtree)) {
		anchorNestedRules(writer, own, text, offset, line, column);
		S._seenTopLevelLayers.set(opener, {
			at: writer.takeRetractable(node, offset, line, column, text),
			subtree: false,
			entry,
			owned: false
		});
		return null;
	}
	if (first.statement === true) {
		writer.rewriteRetractable(first.at, text);
		first.statement = false;
		first.entry = entry;
		first.owned = false;
		return null;
	}
	// Both bodies keep their order, so the layer reads as it was written.
	const grown = first.taken;
	if (grown === undefined) {
		// Read as rules where they can be, so the pair meeting at the seam joins too
		// - the gather is what makes those two neighbors. A layer block always went
		// out with the entry it printed, which is what both of these are.
		const owned = first.owned === true;
		let before = /** @type {RuleEntry} */ (first.entry);
		const later = /** @type {RuleEntry} */ (entry);
		// Its last rule's list may wait to settle only while each block adds to it.
		const grows = owned && growsGatheredList(before, later);
		if (owned && before.unordered && !grows) {
			before = settleJoinedSeams(before);
			first.entry = before;
		}
		// What an earlier gather wrote is held nowhere else, so it grows in place.
		const joined = joinRuleEntries(before, later, owned);
		if (joined === null) {
			writer.foldIntoRetractable(first.at, text.slice(opener.length));
			// Only an empty block refuses the join, and folding one adds nothing: the
			// piece reads as the other block.
			if (/** @type {RuleEntry[]} */ (before.children).length === 0) {
				first.entry = entry;
				first.owned = false;
			}
			return null;
		}
		// A list growing at the end settles where the text is read: settled at each
		// gather, it is sorted again whole. Anything else settles now, as the next
		// gather's join reads the order it ends in.
		first.entry = grows ? joined : settleJoinedSeams(joined);
		first.owned = true;
		if (!first.gathered) first.gathered = new GatheredLayerText(first);
		writer.deferRetractable(first.at, first.gathered);
		S._layersGathered = true;
		return null;
	}
	// A streamed block is closed by a piece of its own, which carries what has
	// been folded into it so far rather than the block's own body.
	let body = text.slice(opener.length);
	const last = first.last;
	first.last = null;
	const child = /** @type {RuleEntry} */ (entry).children;
	if (
		last &&
		child &&
		child.length !== 0 &&
		body.startsWith(child[0].text) &&
		getCompressionPlugin().joinsLastStreamed(writer, last, child[0])
	) {
		body = body.slice(child[0].text.length);
	}
	grown.text = `${grown.text.slice(0, -1)}${layerFoldBody(
		first,
		body,
		/** @type {RuleEntry} */ (entry)
	)}`;
	writer.rewriteRetractable(grown.piece, grown.text);
	return null;
};

/**
 * Emit the rule held back for a join, as it stands. Its own text is what a
 * grown join left it with, and what it recorded while printing goes with it.
 * @param {PrintContext} writer the print context
 * @param {HeldTopLevel} held the held rule
 * @returns {TakenPiece | null} the piece it went out as
 */
const emitHeld = (writer, held) => {
	// The run of joins that built it ends here, so its list is canonical now.
	if (held.owned) {
		const canonical = canonicalizeJoined(held.entry);
		// The joins leave their spans to be read here, once: off the children they
		// wrote end to end, or off the text where ordering a seam's list rewrote it.
		if (canonical.atRule) {
			held.own =
				canonical === held.entry
					? readAtRuleSpans(canonical, null)
					: joinedAtRuleSpans(canonical);
		}
		held.entry = canonical;
	}
	const prior = S._priorTopLevel;
	S._priorTopLevel = null;
	// Its block is settled only here, so the rule beside it - offered this one
	// before it had grown - is offered it again against the block it ends up with.
	if (
		prior !== null &&
		held.owned &&
		getCompressionPlugin().joinsPrior(writer, prior, held)
	) {
		writer.flushInsertsBefore(held.offset);
		S._priorTopLevel = prior;
		return null;
	}
	const taken = emitTopLevel(
		writer,
		held.node,
		held.offset,
		held.end,
		held.line,
		held.column,
		held.entry.text,
		held.own,
		held.entry
	);

	const next = priorOf(taken, held.entry);
	// A block that folded into an earlier sibling stands nowhere now, so it is
	// numbered nowhere either: what it declares moved with it.
	if (S._distantAtRuleFolded) {
		S._distantAtRuleFolded = false;
	} else if (S._mergingDistantRules) {
		getCompressionPlugin().noteDistantRule(next, held.entry);
	}
	settlePrior(writer);
	S._priorTopLevel = next;
	if (S._topLevelRules !== null) {
		// A kept comment was written above it, so it and the one before it are not
		// neighbors whatever a later cut leaves between them.
		if (held.parted) S._topLevelRules.push(null);
		S._topLevelRules.push(next === null ? taken : next);
	}

	return taken;
};

/**
 * The piece a rule went out as, when it went out as one whole qualified rule and
 * nothing else - the only shape a later rule can still write its selectors into.
 * @param {TakenPiece | null} taken the piece it went out as
 * @param {RuleEntry} entry the rule it went out as
 * @returns {PriorTopLevel | null} what to look back at, or null for neither
 */
const priorOf = (taken, entry) => {
	if (taken === null || entry.prelude === -1 || entry.atRule) return null;
	// The whole rule is the piece's first span - `topLevelSpans` puts a qualified
	// rule's first, and a cut inside it shortens it with the text. The spans a
	// nested rule adds ride along: growing the list moves them.
	const span = taken.spans[0];
	// A rule whose selectors may not join a list is still a neighbor: the copy
	// that only restates it goes whatever its block holds. Whether they may is
	// asked of `entry` once a later rule prints the same block.
	return {
		taken,
		span,
		entry,
		prelude: entry.prelude,
		grown: false
	};
};

/**
 * Order the list a run of look-back joins grew, once that run has ended - as
 * `canonicalizeJoined` does for the run the held rule itself makes.
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const settlePrior = (writer) => {
	const prior = S._priorTopLevel;
	S._priorTopLevel = null;
	if (prior !== null && prior.grown) orderRuleList(writer, prior);
};

/**
 * Join the top-level rules that ended up side by side. A rule a cut took out
 * parts nothing, so what it stood between only meets here, once every cut a
 * later rule makes has been made.
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const reconcileTopLevel = (writer) => {
	if (S._topLevelRules !== null) reconcileRun(writer, S._topLevelRules);
};

/**
 * Reads a finished top-level node's text, which emitting any other node clears.
 * @param {Node} node the top-level node
 * @param {PrintContext} writer the print context
 * @returns {string} its printed text
 */
const topLevelTextOf = (node, writer) =>
	writer.options.mode === "beautify"
		? require("../util/printDoc").printDoc(
				writer.getDocument(node),
				writer.options
			)
		: writer.get(node);

/**
 * Hand a finished top-level node to the writer, holding a qualified rule back
 * one node so an adjacent one printing the same block can join its selectors.
 * @param {Node} node the top-level node
 * @param {PrintContext} writer the print context
 * @param {string} own the node's text, which {@link topLevelTextOf} read
 * @param {number} offset the node's source offset
 * @param {number} end the node's original source end
 * @param {number=} line 0-based source line of the node's start, when mapping
 * @param {number=} column 0-based source column of the node's start, when mapping
 * @returns {void}
 */
const takeTopLevel = (node, writer, own, offset, end, line, column) => {
	const held = S._heldTopLevel;
	// Read where the node stands rather than where it is emitted: the writer holds
	// a rule back one node, by when the prologue has closed behind it. A rule in
	// front of a `@namespace` is never offered, as taking it back moves one up.
	const drained = drainTopLevelSpans(node);
	const spans = S._prologueOpen ? undefined : drained;
	const entry = ruleEntryOf(node, own);
	// A prefixed rule an unprefixed twin would make dead weight goes out as its own
	// piece, so the twin can take it back from wherever it stands. It is not
	// offered for joining: a rule that may be taken back is one piece.
	const candidate = S._prefixDropCandidate;
	S._prefixDropCandidate = null;
	if (candidate !== null && candidate.node === node) {
		if (held !== null) {
			S._heldTopLevel = null;
			emitHeld(writer, held);
		}
		const at = writer.takeRetractable(node, offset, line, column, own);
		settlePrior(writer);
		if (S._topLevelRules !== null) {
			const taken = new TakenPiece(at, own, -1);
			if (S._prefixPieces === null) S._prefixPieces = new Map();
			S._prefixPieces.set(at, taken);
			S._topLevelRules.push(taken);
		}
		// Noted without its piece: one still open to being retracted is not one a
		// later rule may put its selectors into.
		if (S._mergingDistantRules) {
			getCompressionPlugin().noteDistantRule(null, entry);
		}
		const scope = prefixScope(null);
		// A list still short of a twin for some selector waits on all of them, so
		// its piece is held with what it is waiting for rather than by signature.
		if (candidate.missing !== null) {
			if (scope.covering === null) scope.covering = [];
			scope.covering.push({
				missing: candidate.missing,
				piece: at,
				node: null
			});
			return;
		}
		if (scope.retractable === null) scope.retractable = new Map();
		holdBySignature(scope.retractable, candidate.signature, at);
		return;
	}
	takeTopLevelEntry(node, writer, offset, end, line, column, entry, spans);
};

/**
 * Take one top-level rule the writer can read an entry off: held for a join,
 * merged into a distant one, or emitted as it stands.
 * @param {Node} node the top-level node it came from
 * @param {PrintContext} writer the print context
 * @param {number} offset the node's source offset
 * @param {number} end the node's original source end
 * @param {number | undefined} line 0-based source line of the node's start
 * @param {number | undefined} column 0-based source column of the node's start
 * @param {RuleEntry} entry the rule
 * @param {BlockSpans | undefined} spans what it recorded while printing
 * @returns {void}
 */
const takeTopLevelEntry = (
	node,
	writer,
	offset,
	end,
	line,
	column,
	entry,
	spans
) => {
	const held = S._heldTopLevel;
	const own = entry.text;
	if (entry.prelude === -1) {
		// Not a rule this can join: flush what is held, then take it as it stands. A
		// node printing nothing leaves the two around it adjacent, its kept comments
		// queued where it stood, blocking a join across that gap until they land.
		if (own.length === 0) return;
		if (held !== null) {
			S._heldTopLevel = null;
			emitHeld(writer, held);
		}
		const taken = emitTopLevel(
			writer,
			node,
			offset,
			end,
			line,
			column,
			own,
			spans
		);
		settlePrior(writer);
		if (S._topLevelRules !== null) S._topLevelRules.push(taken);
		// Anything this cannot see into stands in the way of every later merge,
		// which is what noting a node that is not a plain rule spells.
		if (S._mergingDistantRules) {
			getCompressionPlugin().noteDistantRule(null, entry);
		}
		return;
	}
	// A kept comment between the two was written above the second rule. Read once:
	// the flush below clears it, and the hold carries the answer on to its release.
	const parted = writer.hasInsertBefore(offset);
	if (held !== null && !parted) {
		const before = held.entry;
		const merged = joinRuleEntries(before, entry, held.owned);
		if (merged !== null) {
			// The join writes a text of its own, so what either side recorded names a
			// text that is gone: rebased, a rule inside it is still one a copy can take.
			held.own = getCompressionPlugin().joinedSpans(
				before,
				held.own,
				entry,
				spans,
				merged
			);
			held.entry = merged;
			held.owned = true;
			held.end = end;
			return;
		}
	}
	if (held !== null) {
		emitHeld(writer, held);
	}
	if (
		S._mergingDistantRules &&
		(getCompressionPlugin().mergeIntoDistantRule(writer, entry) ||
			getCompressionPlugin().joinIntoDistantSelector(writer, entry))
	) {
		// Its selectors went into a rule already out, so it prints nothing itself
		// - and the one held is out too, so nothing is left to emit again.
		S._heldTopLevel = null;
		writer.flushInsertsBefore(offset);
		return;
	}
	// What was written above this rule is emitted above it now, so the next
	// node's check sees only the gap between the two - and nothing folds back
	// over it, so the layer blocks above it stop being ones to gather into.
	if (S._seenTopLevelLayers !== null && parted) {
		S._seenTopLevelLayers.clear();
	}
	if (S._distantAtRules.size !== 0 && parted) S._distantAtRules.clear();
	// Nor does a later rule shadow one written above the comment.
	if (parted && S._ruleScopes !== null) {
		for (const scope of S._ruleScopes.values()) scope.selectors.clear();
	}
	writer.flushInsertsBefore(offset);
	S._heldTopLevel = {
		node,
		offset,
		end,
		line,
		column,
		entry,
		owned: false,
		own: spans,
		parted
	};
};

/**
 * Emit the held top-level rule, if any. Called once the stylesheet is consumed.
 * @param {PrintContext=} writer the print context
 * @returns {void}
 */
const flushTopLevel = (writer) => {
	const held = S._heldTopLevel;
	S._heldTopLevel = null;
	if (writer === undefined) return;
	if (held !== null) emitHeld(writer, held);
	settlePrior(writer);
};

/**
 * Emit a whole `block-contents` print: the held nodes are one declaration list,
 * so they go through the same composition a rule's block does and land as one
 * piece. The list is what a `style=""` attribute holds, so it is small.
 * @param {(Rule | Declaration)[]} nodes the top-level nodes, in source order
 * @param {PrintContext} writer the print context holding each one's text
 * @returns {void}
 */
const emitBlockContents = (nodes, writer) => {
	/** @type {Declaration[]} */
	const decls = [];
	/** @type {Rule[]} */
	const rules = [];
	for (const node of nodes) {
		if (T._types[node] === NodeType.Declaration) {
			decls.push(node);
		} else {
			rules.push(node);
		}
	}
	const minify = writer.options.mode === "minify";
	const { body, items, texts } = composeBlockBody(
		A,
		decls,
		rules.length === 0 ? null : rules,
		writer,
		minify,
		minify ? "" : "\n",
		null
	);
	// The list prints as one piece, so it anchors as one: at where it starts. A
	// declaration list is what an attribute holds, so that is the whole of it.
	const offset = nodes.length === 0 ? 0 : formerOffset(startOf(nodes[0]));
	const at = writer.mapWanted ? S._locConverter.get(offset) : undefined;
	let printed = body;
	if (!minify) {
		const {
			group,
			hardline,
			ifBreak,
			line,
			printDoc
		} = require("../util/printDoc");

		/** @type {import("../util/printDoc").Doc[]} */
		const document = [];
		let end = 0;
		let previousComment = false;
		let keepTerminator = texts.some((text) => /[\r\n]/.test(text));
		let finalDeclaration = -1;
		/**
		 * Append retained comments and the separator before the next item.
		 * @param {number} to the next item's authored start
		 * @param {boolean=} final whether only trailing comments remain
		 * @returns {void}
		 */
		const appendGap = (to, final = false) => {
			let emptyLine = false;
			let sourceLine = false;
			const comments = commentGaps(S._originalInput, end, to, writer, true);
			for (const comment of comments) {
				emptyLine =
					emptyLine || hasEmptyLine(S._originalInput, end, comment.start);
				sourceLine =
					sourceLine ||
					/[\r\n]/.test(S._originalInput.slice(end, comment.start));
				if (comment.text !== "") {
					const closed =
						S._originalInput.slice(comment.end - 2, comment.end) === "*/";
					const text = closed
						? comment.text
						: S._originalInput.slice(comment.start, comment.end);
					if (document.length !== 0) {
						document.push(
							emptyLine ? [hardline, hardline] : sourceLine ? hardline : line
						);
					}
					document.push(text);
					keepTerminator = keepTerminator || !closed || /[\r\n]/.test(text);
					previousComment = true;
					emptyLine = sourceLine = false;
				}
				end = comment.end;
			}
			if (!final && document.length !== 0) {
				emptyLine = emptyLine || hasEmptyLine(S._originalInput, end, to);
				sourceLine =
					sourceLine || /[\r\n]/.test(S._originalInput.slice(end, to));
				document.push(
					emptyLine
						? [hardline, hardline]
						: previousComment && sourceLine
							? hardline
							: line
				);
			}
		};
		for (let i = 0; i < items.length; i++) {
			if (texts[i] === "") continue;
			const item = items[i];
			const span =
				S._originalSpans === null ? undefined : S._originalSpans.get(item);
			appendGap(span === undefined ? formerOffset(startOf(item)) : span[0]);
			const contents = writer.getDocument(item);
			if (
				i === items.length - 1 &&
				T._types[item] === NodeType.Declaration &&
				typeof contents !== "string" &&
				"length" in contents &&
				contents.length === 3 &&
				contents[1] === ";"
			) {
				finalDeclaration = document.length;
			}
			document.push(contents);
			previousComment = false;
			end = span === undefined ? formerOffset(endOf(item)) : span[1];
		}
		appendGap(S._sourceEnd, true);
		if (finalDeclaration !== -1) {
			const contents = /** @type {import("../util/printDoc").DocArray} */ (
				document[finalDeclaration]
			);
			document[finalDeclaration] = [
				contents[0],
				keepTerminator ? ";" : ifBreak(";", ""),
				contents[2]
			];
		}
		printed = printDoc(group(document), writer.options);
	}
	// A leading separator only ever parts one item from the one before it, and at
	// top level there is nothing before the first.
	writer.take(
		undefined,
		offset,
		at === undefined ? undefined : at.line - 1,
		at === undefined ? undefined : at.column,
		printed
	);
};

/**
 * Note that a top-level node stood here. Called once per top-level node, after
 * it has printed and before the next one does, so the empty-rule drop knows
 * whether taking a rule out could still move a `@namespace` or `@import` up.
 * @param {Rule | Declaration} node the finished top-level node
 * @returns {void}
 */
const closePrologue = (node) => {
	if (!S._prologueOpen || T._types[node] !== NodeType.QualifiedRule) return;
	const start = T._starts[node];
	const entry = S._ruleEntries[node];
	// As printed where it still stands, so a second pass answers the same.
	const prelude =
		entry === undefined
			? S._input.slice(start, S._input.indexOf("{", start))
			: entryPrelude(entry);
	// An engine throws an invalid rule away, so one not known valid closes nothing.
	if (
		splitSelectorList(prelude).every((one) =>
			isJoinablePrelude(trimCssWhiteSpace(one), false, false)
		)
	) {
		S._prologueOpen = false;
	}
};

/**
 * Hands a finished top-level node to the writer at where `at` stands.
 * @param {Rule | Declaration} node the node
 * @param {number} at where the top-level node the walk was in, which edits put `node` beside, starts in the source
 * @param {number} end where that top-level node ended before edits
 * @param {PrintContext} writer the print context
 * @param {string} own the node's text, which {@link topLevelTextOf} read
 * @returns {void}
 */
const takeTopLevelAt = (node, at, end, writer, own) => {
	// Only the start is wanted, and only for a map: `loc` would walk to the end
	// as well and box both, per top-level node, for a line nobody reads.
	if (writer.mapWanted) {
		const start = S._locConverter.get(at);
		takeTopLevel(node, writer, own, at, end, start.line - 1, start.column);
	} else {
		takeTopLevel(node, writer, own, at, end);
	}
};

/**
 * Walks the rules an edit put beside the top-level node the walk is in, as
 * top-level nodes of their own.
 * @param {PrintContext | undefined} writer the print context, when printing
 * @returns {(Rule | Declaration)[]} the top-level nodes to print in its place
 */
const walkEditedRules = (writer) => {
	if (S._edited) {
		/** @type {EditContext} */ (S._editContext).walkRest(
			S._editSheet,
			Field.rules,
			(rule, index) => {
				/** @type {EditContext} */ (S._editContext).mark(rule, false);
				restoreSourceEnd(rule);
				walkRule(rule, null, index, writer);
			}
		);
	}
	return [...S._sheetRules];
};

/**
 * Drops the comments of the nodes edits took out, but for those a minify keeps.
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const dropRemovedComments = (writer) => {
	const spans = S._originalSpans;
	if (spans === null) return;
	for (const node of /** @type {EditContext} */ (S._editContext).removed()) {
		const span = spans.get(node);
		if (span !== undefined) writer.takeInserts(span[0], span[1]);
	}
};

/**
 * Forgets what the nodes printed before an edit, for the print that follows
 * their visitors.
 * @param {PrintContext} writer the print context
 * @param {number} insertsFrom where the top-level node stood in the input
 * @returns {void}
 */
const forgetEditedPrint = (writer, insertsFrom) => {
	S._visitsBeforePrint = false;
	S._walkVisitors = STOPPED_VISITORS;
	// What the nodes printed before the edit recorded is recorded anew.
	S._spellings.clear();
	S._exitNode = -1;
	S._blockSpans.length = 0;
	S._openCustomValue = null;
	clearRuleEntries();
	writer.restoreInserts(insertsFrom);
	dropRemovedComments(writer);
};

/**
 * Prints an edited top-level node, and those put beside it, once their
 * visitors are done.
 * @param {PrintContext} writer the print context
 * @param {number} from the first of the stylesheet node's rules to print
 * @param {number} insertsFrom where the top-level node stood in the input
 * @returns {(Rule | Declaration)[]} the top-level nodes to print in its place
 */
const printEditedRules = (writer, from, insertsFrom) => {
	const visitors = S._walkVisitors;
	forgetEditedPrint(writer, insertsFrom);
	/** @type {EditContext} */ (S._editContext).printAnew(from);
	const rules = walkEditedRules(writer);
	S._walkVisitors = visitors;
	return rules;
};

/**
 * Prints top-level nodes with the rules nested in them written out, each rule
 * as a top-level node of its own, once their visitors are done.
 * @param {(Rule | Declaration)[]} nodes the top-level nodes
 * @param {PrintContext} writer the print context
 * @param {number} from where the node they stand for starts in the source
 * @param {number} to where it ends
 * @returns {void}
 */
const printLowered = (nodes, writer, from, to) => {
	const lowering = /** @type {import("./syntax-lowering-plugin")} */ (
		S._lowering
	);
	for (const node of nodes) {
		if (S._editSheet !== 0) {
			settle(node);
			restoreSourceEnd(node);
		}
		const ordinals = S._ordinalCount;
		const rules = lowering.nestedRules(node) || [node];
		S._ordinalCount = ordinals;
		for (let i = 0; i < rules.length; i++) {
			const rule = rules[i];
			walkRule(rule, null, 0, writer);
			takeTopLevelAt(
				rule,
				// What an edit wrote stands past the input, so it stands where its node did.
				startOf(rule) >= S._sourceEnd ? from : formerOffset(startOf(rule)),
				// The last stands to the node's end, which what follows is laid out after.
				i + 1 === rules.length ? to : formerOffset(endOf(rule)),
				writer,
				topLevelTextOf(rule, writer)
			);
			closePrologue(rule);
			clearRuleEntries();
		}
	}
};

/**
 * Prints a top-level node whose visitors are done, or what edits left in its
 * place, as {@link printLowered} does.
 * @param {Rule | Declaration} node the top-level node
 * @param {PrintContext} writer the print context
 * @param {number} insertsFrom where the node stood in the input
 * @param {number} to where it ended in the source
 * @returns {void}
 */
const finishLowered = (node, writer, insertsFrom, to) => {
	const visitors = S._walkVisitors;
	/** @type {(Rule | Declaration)[]} */
	let nodes = [node];
	if (S._edited) {
		nodes = [...S._sheetRules];
		forgetEditedPrint(writer, insertsFrom);
		S._edited = false;
	}
	S._walkVisitors = STOPPED_VISITORS;
	printLowered(nodes, writer, formerOffset(insertsFrom), to);
	S._walkVisitors = visitors;
	resetEdits();
	S._topLevelNode = 0;
	if (!S._keptRun) recycleTopLevel(node);
};

/**
 * Prints a top-level node with rules to write out, its visitors firing first,
 * as they read the rules the source nests.
 * @param {Rule | Declaration} node the top-level node
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const walkLowered = (node, writer) => {
	const insertsFrom = startOf(node);
	const to = formerOffset(endOf(node));
	S._topLevelNode = node;
	if (!S._edited && S._walkVisitors.length !== 0) {
		walkRule(node, null, 0, undefined);
		if (S._editSheet !== 0) walkEditedRules(undefined);
	}
	finishLowered(node, writer, insertsFrom, to);
};

/**
 * The `grammar` streaming sink: walk one top-level node, then recycle the
 * buffers for the next.
 * @param {Rule | Declaration} node top-level node
 * @param {PrintContext=} writer print context when printing, else undefined
 */
const walkTopLevel = (node, writer) => {
	if (node === S._streamWalked) {
		S._streamWalked = null;
		if (S._beautifyLineBreak !== "" && writer !== undefined) {
			S._beautifyLineBreakMark = writer.markCut();
			writer.emitStreamed(S._beautifyLineBreak);
			S._beautifyLastSourceEnd = formerOffset(endOf(node));
		}
		// A streamed rule's text is already out, so nothing can take it back - and
		// the node is about to be recycled, which its candidacy must not outlive.
		S._prefixDropCandidate = null;
		// Nothing read what it declares, so no distant merge may move past it.
		if (S._mergingDistantRules) {
			S._distantDeclaredAt.set("all", ++S._distantSeq);
		}
		closePrologue(node);
		if (!S._keptRun) recycleTopLevel(node);
		if (S._walkStopped && writer === undefined) throw WALK_STOPPED;
		return;
	}
	// A declaration list is composed as a whole, so its nodes are kept - their
	// printed text stays reachable through the writer, which recycling would lose.
	let from = 0;
	if (S._blockContentsNodes !== null && !S._edited) {
		from = S._blockContentsNodes.length;
		S._blockContentsNodes.push(node);
	}
	// Reset by `grammar` where a visitor throws.
	S._topLevelNode = node;
	const insertsFrom = startOf(node);
	const formerEnd = S._loweringNesting ? formerOffset(endOf(node)) : -1;
	const end = S._beautifyLineBreak === "" ? -1 : formerOffset(endOf(node));
	if (
		S._loweringNesting &&
		S._blockContentsNodes === null &&
		(S._edited ||
			/** @type {import("./syntax-lowering-plugin")} */ (
				S._lowering
			).nestsRules(node))
	) {
		walkLowered(node, /** @type {PrintContext} */ (writer));
		return;
	}
	// Visitors that were waited for edited it before the print.
	if (!S._edited) walkAndPrint(node, null, 0, writer);
	let rules = S._editSheet === 0 ? null : walkEditedRules(writer);
	if (
		rules !== null &&
		S._loweringNesting &&
		S._blockContentsNodes === null &&
		rules.some((rule) =>
			/** @type {import("./syntax-lowering-plugin")} */ (
				S._lowering
			).nestsRules(rule)
		)
	) {
		// An edit nested a rule in what held none.
		finishLowered(
			node,
			/** @type {PrintContext} */ (writer),
			insertsFrom,
			formerEnd
		);
		return;
	}
	if (writer !== undefined && S._visitsBeforePrint) {
		rules = printEditedRules(writer, from, insertsFrom);
	}
	// Where the node stood before an edit wrote its text anew.
	const start = rules === null ? 0 : formerOffset(startOf(node));
	if (rules !== null) resetEdits();
	S._topLevelNode = 0;
	if (S._blockContentsNodes !== null) return;
	// The walk fired each node's printer into the context, so this finished
	// top-level node goes to the writer with its source position: it flushes the
	// kept comments before it, records the source-map anchor and appends the text.
	if (writer !== undefined) {
		if (rules === null) {
			takeTopLevelAt(
				node,
				startOf(node),
				end,
				writer,
				topLevelTextOf(node, writer)
			);
		} else {
			const texts = rules.map((rule) => topLevelTextOf(rule, writer));
			for (let i = 0; i < rules.length; i++) {
				takeTopLevelAt(rules[i], start, end, writer, texts[i]);
			}
		}
	}
	closePrologue(node);
	// The held rule keeps its own entry, so the rest are done with.
	clearRuleEntries();
	forgetGivenTexts();
	S._plainPreludes.length = 0;
	if (S._keptRun) {
		if (S._walkStopped && writer === undefined) throw WALK_STOPPED;
		return;
	}
	if (T._nodeCount > T._nodePeak) T._nodePeak = T._nodeCount;
	if (T._listItemTop > T._listItemPeak) T._listItemPeak = T._listItemTop;
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	if (S._walkStopped && writer === undefined) throw WALK_STOPPED;
};

/**
 * The top-level sink of a kept tree's run that neither walks nor prints: its
 * nodes stay the tree's.
 * @returns {void}
 */
const ignoreTopLevel = () => {};

/**
 * `walkTopLevel` without the walk, for a visitor-less `process` call: the
 * walk's only effect is visitor dispatch, so just recycle the buffers.
 * @param {Rule | Declaration} node top-level node
 */
const recycleTopLevel = (node) => {
	forgetGivenTexts();
	if (T._nodeCount > T._nodePeak) T._nodePeak = T._nodeCount;
	if (T._listItemTop > T._listItemPeak) T._listItemPeak = T._listItemTop;
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
};

// `@license` / `@preserve` mark a comment for preservation (JavaScript minifiers
// keep the same annotations); the JS-only `@cc_on` is not meaningful in CSS.
const KEEP_COMMENT_RE = /@(?:license|preserve)/i;

/**
 * A comment worth carrying through minification, matching the JavaScript minifier's default set:
 * a `/*!` banner (fast char-code check, no allocation) or a `@license` /
 * `@preserve` annotated comment. `/*#` covers the `sourceMappingURL` /
 * `sourceURL` pragmas, which are a link to drop, not a comment.
 * @param {string} src source text
 * @param {number} start comment start offset (at `/`)
 * @param {number} end comment end offset (past the closing `/`)
 * @returns {boolean} whether the comment survives minification
 */
const isKeptComment = (src, start, end) => {
	const marker = src.charCodeAt(start + 2);
	const kept = S._commentsKept;
	if (typeof kept === "boolean") return kept;
	if (kept === "some") {
		return (
			marker === CC_EXCLAMATION || KEEP_COMMENT_RE.test(src.slice(start, end))
		);
	}
	// A pattern or a predicate of the author's, over the comment's own text -
	// which stands in for the banner rule rather than beside it, as the JavaScript
	// minifier's `format.comments` does. Its line and column follow, for a caller placing it.
	const loc = S._locConverter.get(start);
	return kept(src.slice(start + 2, end - 2), loc.line, loc.column);
};

/**
 * The `comments` option resolved to what it means per comment: `true` every
 * one, `false` none, `"some"` the ones that carry something, or a predicate
 * over the comment's own text - which is what a pattern compiles to here, so no
 * print re-reads one per comment. A pattern is matched from the start each
 * time, since a `g` flag would otherwise carry an index between comments.
 * @param {Required<CssTransformOptions>["comments"]} comments the option
 * @returns {boolean | "some" | ((comment: string) => boolean)} what it keeps
 */
const keptComments = (comments) => {
	if (comments === "all") return true;
	if (typeof comments === "boolean" || comments === "some") return comments;
	if (typeof comments === "function") return comments;
	const pattern =
		typeof comments === "string" ? new RegExp(comments) : comments;
	return (comment) => {
		pattern.lastIndex = 0;
		return pattern.test(comment);
	};
};

// A character outside ASCII, or an ESC (which switches ISO-2022-JP), that a
// stylesheet's `@charset` is kept for.
// eslint-disable-next-line no-control-regex
const NON_ASCII_RE = /[^\0-\u001A\u001C-\u007F]/;

/**
 * Whether an answer to an offer this print made writes a character outside
 * ASCII. Without the answers yet, an offer whose answer does is marked as
 * overturning the `@charset` taken back, so the print runs again with them.
 * @param {PrintContext} writer the print context
 * @param {number} from the first offer this print made
 * @returns {boolean} true when a known answer writes non-ASCII
 */
const answersNonAscii = (writer, from) => {
	const holes = S._deferEmbeddedSource;
	if (holes === undefined) return false;
	const answers = writer.options.embeddedAnswers;
	for (let i = from; i < holes.length; i++) {
		const hole = holes[i];
		if (answers !== undefined) {
			if (NON_ASCII_RE.test(hole.build(answers(hole)))) return true;
			continue;
		}
		const decides = hole.decides;
		hole.decides = (answer) =>
			(decides !== undefined && decides(answer)) ||
			NON_ASCII_RE.test(hole.build(answer));
	}
	return false;
};

// What a stylesheet whose output holds a non-ASCII character opens with, so it
// is read as UTF-8 whatever the page around it is in.
const CHARSET_RULE = '@charset "UTF-8";';

// Lowering nesting and prefixing a rule both copy text that may hold copies
// already: together they may add this many bytes per input byte, and this many
// more, before what is past it is left as written.
const EXPANSION_FACTOR = 16;
const EXPANSION_SLACK = 1 << 20;

// A `@custom-media` or `@custom-selector` may name others, each written out in
// full, so a chain doubles per link: past this many bytes a name stays as written.
const CUSTOM_EXPANSION_LIMIT = 1 << 20;

/**
 * Cut a kept tree's columns down to what it holds: growth leaves up to half of
 * each one unused, and the tree is held for as long as its caller keeps it.
 * @param {SyntaxTree} tree the kept tree
 * @returns {void}
 */
const trimColumns = (tree) => {
	const n = tree._nodeCount + 1;
	if (n < tree._nodeCapacity) {
		tree._nodeCapacity = n;
		tree._types = tree._types.slice(0, n);
		tree._starts = tree._starts.slice(0, n);
		tree._ends = tree._ends.slice(0, n);
		tree._aux0 = tree._aux0.slice(0, n);
		tree._aux1 = tree._aux1.slice(0, n);
		tree._flags = tree._flags.slice(0, n);
		tree._listStarts = tree._listStarts.slice(0, n);
		tree._listLengths = tree._listLengths.slice(0, n);
		tree._bodyIdx = tree._bodyIdx.slice(0, n);
	}
	if (tree._listItemTop < tree._listItems.length) {
		tree._listItems = tree._listItems.slice(0, tree._listItemTop);
	}
};

/**
 * Replay a kept rule's block the way `streamConsumeBlock` and
 * `consumeABlocksContentsInto` consume one while printing, so it streams where
 * a parse would have: kept ids are handed out in parse order, so the node count
 * after a child is the next one's id less one.
 * @param {Rule} rule the rule whose block it is
 * @param {number} bi its body record (see `_bodyIdx`)
 * @param {number} d the block's frame depth
 * @param {number} bound one past the last id the rule's subtree holds
 * @returns {void}
 */
const replayKeptBlock = (rule, bi, d, bound) => {
	if (d >= STREAM_MAX_DEPTH) return;
	const writer = S._stream.writer;
	if (
		writer !== undefined &&
		writer.options.mode === "beautify" &&
		isFormattingIgnored(writer, S._originalInput, formerOffset(startOf(rule)))
	) {
		return;
	}
	const held = heldForLayerGather(rule, T._aux1[rule]);
	// Below the threshold neither this block nor one inside it can stream.
	if (bound - rule <= STREAM_MIN_NODES) return;
	S._frameSourceLayers[d] = null;
	S._depth = d + 1;
	if (S._depth > S._frameHighWater) S._frameHighWater = S._depth;
	const childBase = S._childTop;
	let childTop = childBase;
	let ruleCount = 0;
	/** @type {((node: Rule | Declaration) => void) | undefined} */
	let sink;
	let published = false;
	// The body holds its declarations and rules apart, each in source order.
	let di = bi + 1;
	const de = di + T._listItems[bi];
	let ri = de;
	const re = ri + T._listItems[bi - 1];
	// Kept ids follow source order, so the lower id of the two heads is first.
	const declFirst = () =>
		di < de && (ri >= re || T._listItems[di] < T._listItems[ri]);
	const markNode = T._listItems[declFirst() ? di : ri] - 1;
	let limit = held ? STREAM_NO_LIMIT : markNode + STREAM_MIN_NODES;
	while (di < de || ri < re) {
		const child = T._listItems[declFirst() ? di++ : ri++];
		const next =
			di < de || ri < re ? T._listItems[declFirst() ? di : ri] : bound;
		const after = next - 1;
		if (T._types[child] === NodeType.Declaration) {
			if (sink !== undefined) {
				sink(child);
				continue;
			}
			if (childTop === S._childStack.length) parseSteps.growChildStack();
			S._childStack[childTop++] = child;
			if (after > limit) {
				if (ruleCount === 0) {
					limit = after + STREAM_MIN_NODES;
				} else {
					if (!published) {
						published = true;
						streamPublishFrame(d, rule, markNode, 0, childBase);
					}
					S._childTop = childTop;
					streamActivate(d);
					sink = streamOnNode;
					limit = STREAM_NO_LIMIT;
				}
			}
			continue;
		}
		if (!published && sink === undefined) {
			published = true;
			streamPublishFrame(d, rule, markNode, 0, childBase);
		}
		S._childTop = childTop;
		const childBody = T._bodyIdx[child];
		if (childBody !== 0) replayKeptBlock(child, childBody, d + 1, next);
		if (sink === undefined && published && S._frameActive[d] === 1) {
			sink = streamOnNode;
		}
		if (sink !== undefined) {
			sink(child);
			continue;
		}
		if (childTop === S._childStack.length) parseSteps.growChildStack();
		S._childStack[childTop++] = child;
		ruleCount++;
		if (after > limit) {
			S._childTop = childTop;
			streamActivate(d);
			sink = streamOnNode;
			limit = STREAM_NO_LIMIT;
		}
	}
	S._depth = d;
	S._childTop = childBase;
	if (published && S._frameActive[d] === 1) streamFinishBlock(d, rule);
};

/**
 * @param {NodeVisits} visits the visitors
 * @param {string} input the source
 * @param {number} start where the comment starts
 * @param {number} end where it ends
 * @returns {Generator<PromiseLike<void>, void, void>} the visit
 */
function* visitComment(visits, input, start, end) {
	if (visits.stopped) return;
	const count = T._nodeCount;
	S._walkNode = makeLeaf(NodeType.Comment, start, end);
	S._walkParent = null;
	S._walkIndex = 0;
	yield* visits.fire(S._walkNode, true);
	yield* visits.fire(S._walkNode, false);
	S._walkNode = 0;
	T._nodeCount = count;
}

/**
 * Fires the visitors of a top-level node's tree, which its print then reads
 * the edits of.
 * @param {NodeVisits} visits the visitors
 * @param {Node} node the top-level node
 * @returns {Generator<PromiseLike<void>, void, void>} the visit
 */
function* visitTopLevel(visits, node) {
	if (visits.stopped) return;
	const count = T._nodeCount;
	const ordinals = S._ordinalCount;
	const nodes = S._blockContentsNodes;
	if (nodes !== null) nodes.push(node);
	S._topLevelNode = node;
	const context = getEditContext();
	const edited = yield* context.visit(visits, node);
	S._within.fill(0);
	if (edited) {
		const writer = /** @type {PrintContext} */ (S._stream.writer);
		S._visitsBeforePrint = false;
		dropRemovedComments(writer);
		return;
	}
	if (nodes !== null) nodes.pop();
	resetEdits();
	S._topLevelNode = 0;
	if (nodes !== null) return;
	T._nodeCount = count;
	S._ordinalCount = ordinals;
}

/**
 * Hand a kept tree's top-level nodes to `sink` as a parse would, each after
 * the comments that come before its end.
 * @param {TreeSource} source the kept tree's source
 * @param {((input: string, start: number, end: number) => number) | undefined} onComment the comment sink
 * @param {(node: Rule | Declaration) => void} sink the top-level sink
 * @param {NodeVisits=} visits visitors to wait for, which go over each node before it prints
 * @returns {Generator<PromiseLike<void>, void, void>} the replay
 */
function* replayKept(source, onComment, sink, visits) {
	const { tops, comments, input } = source;
	// Where a parse would have streamed a block, so would this: see `streamConsumeBlock`.
	const streams =
		S._stream.writer !== undefined &&
		!S._loweringNesting &&
		S._blockContentsNodes === null;
	let at = 0;
	for (let i = 0; i < tops.length; i++) {
		const node = tops[i];
		const end = T._ends[node];
		for (; at < comments.length && comments[at] < end; at += 2) {
			if (visits !== undefined) {
				yield* visitComment(visits, input, comments[at], comments[at + 1]);
			}
			if (onComment !== undefined) {
				onComment(input, comments[at], comments[at + 1]);
			}
		}
		if (visits !== undefined) yield* visitTopLevel(visits, node);
		const bi = T._bodyIdx[node];
		if (streams && bi !== 0 && !S._edited) {
			replayKeptBlock(
				node,
				bi,
				0,
				i + 1 < tops.length ? tops[i + 1] : T._nodeCount + 1
			);
		}
		sink(node);
	}
	for (; at < comments.length; at += 2) {
		if (visits !== undefined) {
			yield* visitComment(visits, input, comments[at], comments[at + 1]);
		}
		if (onComment !== undefined) {
			onComment(input, comments[at], comments[at + 1]);
		}
	}
}

// WHY: `@value`, or a colon, whitespace and `import(`, each ASCII
// case-insensitive and cut short by any escape; or a colon before `/*`, which
// may be a comment or sit in a string. One native scan, not a call per colon.
const MAY_NAME_MODULE_VALUE_RE =
	/@(?:\\|v(?:\\|a(?:\\|l(?:\\|u(?:\\|e)))))|:[\t-\r ]*(?:\/\*|\\|i(?:\\|m(?:\\|p(?:\\|o(?:\\|r(?:\\|t(?:\\|\()))))))/i;

/**
 * Cheap pre-test for `namesModuleValue`: `@value` or a colon before `import(`.
 * Most stylesheets hold neither and skip the token scan.
 * @param {string} input stylesheet text
 * @returns {boolean} true when the text may declare a module value
 */
const mayNameModuleValue = (input) => MAY_NAME_MODULE_VALUE_RE.test(input);

/**
 * Whether the text can declare a module value, under escaped spellings too.
 * @param {string} input stylesheet text
 * @returns {boolean} true when a binding introducer occurs
 */
const namesModuleValue = (input) => {
	for (let at = input.indexOf("@"); at !== -1; at = input.indexOf("@", at)) {
		const end = atKeywordNameEnd(input, at + 1);
		if (atKeyword(input.slice(at + 1, end)) === "value") return true;
		at = end;
	}
	// One pass over the tokens: re-reading from each colon would read a long
	// comment once per colon inside it.
	const token = createToken();
	let afterColon = false;
	for (
		let next = readToken(input, 0, token);
		next !== undefined;
		next = readToken(input, next.end, token)
	) {
		if (next.type === TT_WHITESPACE || next.type === TT_COMMENT) continue;
		if (
			afterColon &&
			next.type === TT_FUNCTION &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(input.slice(next.start, next.end - 1)),
				"import"
			)
		) {
			return true;
		}
		afterColon = next.type === TT_COLON;
	}
	return false;
};

/**
 * Read names from their current declaration, including visitor edits.
 * @param {Set<string>} names local case-sensitive binding names
 * @returns {CompiledVisitorMap} binding readers
 */
const moduleValueVisitors = (names) => {
	/**
	 * @param {CssPath} path walk path
	 * @param {Node} node component owner
	 * @returns {Node[]} significant children
	 */
	const significant = (path, node) =>
		path
			.children(node)
			.filter(
				(child) =>
					path.type(child) !== NodeType.Whitespace &&
					path.type(child) !== NodeType.Comment
			);
	/**
	 * @param {CssPath} path walk path
	 * @param {Node} node identifier token
	 * @returns {string} its unescaped name
	 */
	const ident = (path, node) => unescapeIdentifier(path.source(node));
	/**
	 * @param {CssPath} path walk path
	 * @param {Node[]} item one imported name and its optional alias
	 * @returns {void}
	 */
	const addItem = (path, item) => {
		if (item.length === 1 && path.type(item[0]) === NodeType.Ident) {
			names.add(ident(path, item[0]));
		} else if (
			item.length === 3 &&
			path.type(item[0]) === NodeType.Ident &&
			path.type(item[2]) === NodeType.Ident
		) {
			if (path.type(item[1]) === NodeType.Colon) {
				names.add(ident(path, item[0]));
			} else if (
				path.type(item[1]) === NodeType.Ident &&
				asciiCaseInsensitiveMatch(ident(path, item[1]), "as")
			) {
				names.add(ident(path, item[2]));
			}
		}
	};
	/** @type {CompiledVisitorMap} */
	const visitors = [];
	visitors[NodeType.AtRule] = {
		enter: [],
		exit: [
			(path) => {
				if (!asciiCaseInsensitiveMatch(path.name(), "value")) return;
				const tokens = significant(path, path.node);
				const from = tokens.findIndex(
					(node, index) =>
						index > 0 &&
						path.type(node) === NodeType.Ident &&
						asciiCaseInsensitiveMatch(ident(path, node), "from")
				);
				if (
					from === -1 ||
					(tokens.length > 1 && path.type(tokens[1]) === NodeType.Colon)
				) {
					if (tokens.length > 1 && path.type(tokens[0]) === NodeType.Ident) {
						names.add(ident(path, tokens[0]));
					} else if (
						tokens.length > 1 &&
						path.type(tokens[0]) === NodeType.Dimension
					) {
						// A name like `4XLarge` reads as a dimension.
						names.add(path.source(tokens[0]));
					}
					return;
				}
				let items = tokens.slice(0, from);
				if (
					items.length === 1 &&
					path.type(items[0]) === NodeType.SimpleBlock &&
					path.source(items[0]).charAt(0) === "("
				) {
					items = significant(path, items[0]);
				}
				let start = 0;
				for (let i = 0; i <= items.length; i++) {
					if (i === items.length || path.type(items[i]) === NodeType.Comma) {
						addItem(path, items.slice(start, i));
						start = i + 1;
					}
				}
			}
		]
	};
	visitors[NodeType.Declaration] = {
		enter: [],
		exit: [
			(path) => {
				const parent = path.parent;
				if (parent === null || path.type(parent) !== NodeType.QualifiedRule) {
					return;
				}
				const tokens = significant(path, parent);
				if (
					tokens.length !== 2 ||
					path.type(tokens[0]) !== NodeType.Colon ||
					path.type(tokens[1]) !== NodeType.Function ||
					!asciiCaseInsensitiveMatch(path.name(tokens[1]), "import")
				) {
					return;
				}
				const args = significant(path, tokens[1]);
				if (args.length === 1 && path.type(args[0]) === NodeType.String) {
					names.add(path.name());
				}
			}
		]
	};
	return visitors;
};

/**
 * Read declared module value names before printing their references.
 * @param {string} input stylesheet text
 * @returns {Set<string>} local case-sensitive binding names
 */
const moduleValueNamesAhead = (input) => {
	/** @type {Set<string>} */
	const names = new Set();
	runGrammar(input, moduleValueVisitors(names), undefined, {}).next();
	return names;
};

// Loaded by the first print writing vendor prefixes, which most prints never are.
/** @type {import("./syntax-prefixing-plugin") | undefined} */
let prefixingPlugin;

// Loaded by the first print with a browser selection.
/** @type {import("./syntax-lowering-plugin") | undefined} */
let loweringPlugin;

/**
 * The CSS `SourceProcessor` grammar: consume top-level rules one at a time
 * (§5.4.1) and walk each immediately, firing `enter` / `exit` in source order
 * without building a whole-stylesheet array first. `recurseBlocks: false` skips
 * walking block bodies' (eagerly parsed) nested rules (caller drives nested
 * traversal itself). When `writer` is given the same walk also prints: it is
 * threaded down the walk and each node's printer builds its text into it as the
 * node finishes - one parse, no re-tokenization. `skip` is ignored while printing
 * (it needs every node).
 * @param {string | SyntaxTree} given source text, or a tree `tree: true` kept
 * @param {CompiledVisitorMap} visitors compiled visitor map
 * @param {PrintContext | undefined} writer the print context to build output into, or undefined (walk only)
 * @param {CssProcessOptions} options process options
 * @param {NodeVisits=} visits visitors to wait for, which go over each top-level node before it prints
 * @returns {Generator<PromiseLike<void>, SyntaxTree | undefined, void>} the kept tree, where `tree: true` asked for one
 */
function* runGrammar(given, visitors, writer, options, visits) {
	const kept = typeof given === "string" ? null : given;
	const keptSource = kept === null ? null : kept._source;
	if (kept !== null && keptSource === null) {
		throw new Error("css syntax: process was given a released tree");
	}
	if (keptSource !== null && keptSource.spent) {
		throw new Error("css syntax: process was given a tree a print consumed");
	}
	if (keptSource !== null && keptSource.active) {
		throw new Error(
			"css syntax: process was given a tree a run of it is still reading"
		);
	}
	const input =
		keptSource === null
			? /** @type {string} */ (given)
			: keptSource.originalInput;
	// A kept tree is parsed as a print parses, so any print can read it later.
	const keeping = kept === null && options.tree === true;
	// WHY: a `@value` reference can come before its declaration, and the case
	// fold must leave it as written, so a sheet naming `@value` is read ahead.
	const moduleValues =
		writer !== undefined &&
		(writer.options.mode === "beautify" || writer.options.mode === "minify") &&
		(writer.options.transforms === undefined ||
			writer.options.transforms.foldCase !== false) &&
		mayNameModuleValue(input) &&
		namesModuleValue(input)
			? moduleValueNamesAhead(input)
			: null;
	const text =
		keptSource === null
			? parseSteps.preprocessInputStream(input)
			: keptSource.input;
	const locConverter =
		keptSource === null
			? options.locConverter || new LocConverter(text, "css")
			: keptSource.locConverter;
	setupParse(text, locConverter, options.parseError);
	S._moduleValueNames = moduleValues;
	S._originalInput = input;
	// Printing (a writer) needs every node for a faithful serialization, so `skip`
	// is ignored while printing - it only applies to walk-only visitor passes.
	const skip = writer !== undefined || keeping ? undefined : options.skip;
	S._skipTypes = (skip && skip.types) || NO_SKIP_TYPES;
	S._skipActive = S._skipTypes !== NO_SKIP_TYPES;
	S._skipSelectorPrelude = skip !== undefined && skip.selectorPrelude === true;
	S._skipAtRulePrelude = skip !== undefined && skip.atRulePrelude === true;
	// ...and `recurseBlocks` is ignored there for the same reason: a block body
	// the walk never enters holds no children, and a block is printed from them.
	S._recurseBlocks =
		writer !== undefined || keeping || options.recurseBlocks !== false;
	// The walk always streams, there being nothing to trade off: a block under the
	// threshold is collected and walked in one batch as ever. Printing streams
	// with it, so no parent is assembled from text already released.
	S._streamBlocks = kept === null && !keeping;
	S._stream.writer = writer;
	S._printing = writer !== undefined || keeping;
	// Only a stylesheet naming one has an empty rule worth keeping, and a match
	// inside a comment or a string costs those bytes rather than changing meaning.
	S._prologueOpen = S._printing && namesPrologueAtRule(text);
	S._convertLengthUnits =
		writer !== undefined && writer.options.convertLengthUnits === true;
	S._assumeUtf8 = writer !== undefined && writer.options.charset === false;
	S._convertApproximateColors =
		writer !== undefined && writer.options.convertApproximateColors === true;
	const unused =
		writer === undefined ? undefined : writer.options.unusedSymbols;
	S._unusedSymbols =
		unused === undefined || unused.length === 0 ? null : new Set(unused);
	S._unusedRules = writer === undefined ? null : new Set();
	const pseudo =
		writer === undefined ? undefined : writer.options.pseudoClasses;
	const named = pseudo === undefined ? [] : Object.entries(pseudo);
	S._pseudoClasses = named.length === 0 ? null : new Map(named);
	S._mergingDistantRules =
		writer !== undefined && writer.options.mergeDistantRules === true;
	S._rewriteCustomProperties =
		writer !== undefined && writer.options.rewriteCustomProperties === true;
	S._dropOverriddenDeclarations =
		writer !== undefined && writer.options.dropOverriddenDeclarations === true;
	// `setupParse` left the default in place: only a caller's switches resolve.
	if (writer !== undefined && writer.options.transforms !== undefined) {
		S._transforms = transformsFrom(writer.options.transforms);
	}
	S._commentsKept = keptComments(
		writer !== undefined &&
			writer.options.mode === "beautify" &&
			(writer.options.transforms === undefined ||
				writer.options.transforms.comments === undefined)
			? "all"
			: S._transforms.comments
	);
	const renaming = writer !== undefined && writer.options.mode === "minify";
	S._keyframeRenames =
		renaming && S._transforms.renameKeyframes
			? getRenamePlugin().keyframeNames(text)
			: null;
	S._zIndexRenames =
		renaming && S._transforms.rebaseZIndex
			? getRenamePlugin().zIndexLevels(text)
			: null;
	// Only a minifying print that may join rules records where each one stands,
	// which is the one that can put the two a cut leaves side by side together.
	S._topLevelRules =
		writer !== undefined &&
		writer.options.mode === "minify" &&
		S._transforms.mergeRules
			? // Parts the first rule from none before it: an empty list is one of small
				// integers to V8, which each run's first push would change.
				[null]
			: null;
	S._unitScale = unitScaleFor(S._convertLengthUnits);
	S._renderEmbeddedSource =
		writer === undefined ? undefined : writer.options.renderEmbeddedSource;
	S._deferEmbeddedSource =
		writer === undefined ? undefined : writer.options.deferEmbeddedSource;
	S._warning = writer === undefined ? undefined : writer.options.warning;
	S._expansionLeft = EXPANSION_FACTOR * S._input.length + EXPANSION_SLACK;
	S._expansionWarned.clear();
	S._customExpansionLeft = CUSTOM_EXPANSION_LIMIT;
	const environment =
		writer !== undefined ? writer.options.environment : undefined;
	// Vendor prefixing is on for a minifying print with a browserslist selection,
	// and off for everything else - an empty selection names no browser to
	// prefix for, so it leaves prefixes alone rather than dropping every one.
	const browsers =
		writer !== undefined &&
		writer.options.mode === "minify" &&
		environment !== undefined &&
		environment.browsers !== undefined &&
		environment.browsers.length !== 0
			? environment.browsers
			: undefined;
	if (browsers === undefined) {
		S._seenPrefixRules = null;
		S._prefixBrowsers = null;
		S._someBrowserUnanswered = false;
		S._prefixing = null;
	} else {
		useBrowsers(browsers);
		// The selection answers two questions, and `vendorPrefixes` turns off only
		// the first: which prefixes to write, and which spellings a target reads.
		if (
			S._prefixBrowsers !== null &&
			/** @type {CssEnvironment} */ (environment).vendorPrefixes !== false
		) {
			if (prefixingPlugin === undefined) {
				prefixingPlugin = new (require("./syntax-prefixing-plugin"))();
			}
			S._prefixing = prefixingPlugin;
			S._seenPrefixRules = new Map();
		} else {
			S._prefixing = null;
			S._seenPrefixRules = null;
		}
	}
	// Read once per print: the selection cannot change under a single stylesheet,
	// and each of these is asked per declaration.
	// No selection reads everything, which is what `setupParse` just set.
	const selected = S._prefixBrowsers;
	if (selected !== null) {
		if (loweringPlugin === undefined) {
			loweringPlugin = new (require("./syntax-lowering-plugin"))();
		}
		S._lowering = loweringPlugin;
		S._lowering.resolveTargets(writer, selected);
	} else if (
		writer !== undefined &&
		writer.options.mode === "beautify" &&
		environment !== undefined &&
		environment.browsers !== undefined &&
		environment.browsers.length !== 0
	) {
		// Beautifying writes out nesting alone: it lowers and prefixes no value.
		useBrowsers(environment.browsers);
		if (S._prefixBrowsers !== null) {
			if (loweringPlugin === undefined) {
				loweringPlugin = new (require("./syntax-lowering-plugin"))();
			}
			S._lowering = loweringPlugin;
			S._lowering.resolveNesting();
			S._prefixBrowsers = null;
			S._someBrowserUnanswered = false;
		}
	}
	if (moduleValues !== null) {
		const bindings = moduleValueVisitors(moduleValues);
		visitors = [...visitors];
		for (const type of [NodeType.AtRule, NodeType.Declaration]) {
			const existing = visitors[type];
			visitors[type] =
				existing === undefined
					? bindings[type]
					: {
							enter: existing.enter,
							exit: [...existing.exit, ...bindings[type].exit]
						};
		}
	}
	let printVisitors = NO_PRINT_VISITORS;
	if (S._zIndexRenames !== null) {
		printVisitors = getRenamePlugin().withVisitors(printVisitors);
	}
	if (writer !== undefined && writer.options.mode === "minify") {
		printVisitors = getCompressionPlugin().withVisitors(printVisitors);
	} else if (
		S._prefixing !== null &&
		writer !== undefined &&
		writer.options.mode === "beautify"
	) {
		printVisitors = S._prefixing.withVisitors(printVisitors);
	}
	S._printVisitors = printVisitors;
	S._walkVisitors = visitors;
	S._commentBucket = visitors[NodeType.Comment];
	S._blockMemo =
		writer !== undefined &&
		writer.options.mode === "minify" &&
		visitors.length === 0 &&
		visits === undefined &&
		S._unusedSymbols === null
			? new Map()
			: null;
	S._readsPlainPreludes =
		S._blockMemo !== null &&
		kept === null &&
		!keeping &&
		S._pseudoClasses === null &&
		// The lowering rewrites a selector's nodes.
		!S._loweringNesting;
	S._declarationMemo = S._blockMemo === null ? null : new Map();
	S._blockMemoScopes.clear();
	S._singleValueKeys = S._blockMemo === null ? null : new Set();
	S._declarationMemoKey = "";
	S._walkStopped = false;

	// WHY: the comment sink fires the `Comment` visitor bucket and, while
	// printing, keeps the license comments `/*!`, `@license` and `@preserve` - the
	// ecosystem default, cssnano, clean-css and csso keeping `/*!` and JavaScript minifiers
	// the annotations. A kept comment goes to the writer, which re-emits it before the
	// next top-level node, and both print modes keep the same ones so beautifying
	// and minifying carry the same banners. With no comment visitor and no
	// printing there is no callback at all, and comments are skipped.
	/** @type {((input: string, start: number, end: number) => number) | undefined} */
	let onComment;
	/** @type {number[] | undefined} */
	const comments = keeping ? [] : undefined;
	if (comments !== undefined) {
		onComment = (src, start, end) => {
			comments.push(start, end);
			return end;
		};
	} else if (writer !== undefined) {
		const w = writer;
		onComment = (src, start, end) => {
			if (S._commentBucket !== undefined) grammarOnComment(src, start, end);
			else S._ordinalCount++;
			if (isKeptComment(src, start, end)) {
				w.insert(start, src.slice(start, end));
				if (w.options.mode === "beautify") {
					registerFormattingIgnore(w, src, start, end);
				}
			}
			return end;
		};
	} else if (S._commentBucket !== undefined) {
		onComment = grammarOnComment;
	} else {
		onComment = countComment;
	}

	// Stream each top-level node (selected by `as`) to the walker the moment it's
	// consumed, rather than collecting them first - so the whole AST is never
	// held at once; peak heap is ~one top-level node's subtree.
	const as = keptSource === null ? options.as || "stylesheet" : keptSource.as;
	const printOptions =
		writer !== undefined
			? writer.options
			: keeping
				? /** @type {CssProcessOptions & { mode?: string }} */ (options)
				: undefined;
	// A stylesheet asset's BOM is removed by decoding; embedded CSS is already
	// text, where U+FEFF is part of the first token.
	const bomOffset =
		printOptions !== undefined &&
		printOptions.mode === "minify" &&
		printOptions.declareCharset !== false &&
		as === "stylesheet" &&
		text.charCodeAt(0) === 0xfeff
			? 1
			: 0;
	if (
		keptSource !== null &&
		writer !== undefined &&
		bomOffset !== keptSource.bomOffset
	) {
		throw new Error(
			"css syntax: a kept tree prints only with the BOM handling it was parsed with"
		);
	}
	if (
		writer !== undefined &&
		writer.options.mode === "minify" &&
		(S._transforms.customMedia || S._transforms.customSelectors) &&
		namesAtRule(input, CUSTOM_AT_RULE_NAMES)
	) {
		try {
			readCustomNames(text, locConverter);
		} catch (err) {
			S._customNames = null;
			throw inputError(err, locConverter, 0);
		}
	}
	const ts = S.reset(text, bomOffset, locConverter, onComment);
	/** @type {TopLevelConsumer} */
	const consume =
		as === "block-contents"
			? parseSteps.consumeADeclarationList
			: /** @type {TopLevelConsumer} */ (
					parseSteps.consumeAStylesheetsContents
				);
	S._inStyleAttribute = as === "block-contents";
	if (
		as === "stylesheet" &&
		writer !== undefined &&
		writer.options.mode === "beautify"
	) {
		const { hardline, printDoc } = require("../util/printDoc");

		S._beautifyLineBreak = printDoc(hardline, writer.options);
	}
	// A block's contents are one declaration list, so printing them is composing
	// that list - the same production a rule's block is, and the only top-level
	// one that is held rather than streamed.
	if (as === "block-contents" && writer !== undefined) {
		S._blockContentsNodes = [];
	}
	// Written first or not at all: `@charset` is read only as a file's opening
	// bytes, and is taken back below where the output holds no non-ASCII one.
	if (
		writer !== undefined &&
		writer.options.mode === "minify" &&
		writer.options.declareCharset === true &&
		writer.options.charset !== false &&
		as === "stylesheet"
	) {
		S._charsetPiece = writer.emitRetractable(CHARSET_RULE);
	}
	// The offers this print makes, which an answer may fill with non-ASCII.
	const deferFrom =
		S._deferEmbeddedSource === undefined ? 0 : S._deferEmbeddedSource.length;
	// With zero registered buckets the walk is a pure no-op traversal - hand the
	// consumer a recycle-only sink instead.
	let anyVisitor = false;
	for (let i = 0; i < visitors.length; i++) {
		if (visitors[i] !== undefined) {
			anyVisitor = true;
			break;
		}
	}
	S._walkWanted = !keeping && (anyVisitor || writer !== undefined);
	for (let type = 0; type < S._walkSkipsLeaf.length; type++) {
		S._walkSkipsLeaf[type] =
			writer === undefined &&
			HAS_CHILD_LIST[type] === 0 &&
			visitors[type] === undefined
				? 1
				: 0;
	}
	try {
		// Bind the writer into the per-node sink only while printing, so the
		// walk-only path keeps passing the module function with no closure. A printer
		// consumes the walk, so only a writer-less call takes the recycle-only sink.
		if (kept !== null) {
			for (const key of COLUMN_FIELDS) swapColumn(kept, key);
			S._keptRun = true;
			/** @type {TreeSource} */ (keptSource).active = true;
			/** @type {TreeSource} */ (keptSource).nodeCount = T._nodeCount;
			/** @type {TreeSource} */ (keptSource).listItemTop = T._listItemTop;
			S._keptWalkOnly = writer === undefined;
			// Kept ids are never recycled, so the store spans the whole tree.
			if (writer !== undefined) writer.reserve(T._nodeCount + 1);
		}
		if (comments !== undefined) {
			/** @type {(Rule | Declaration)[]} */
			const tops = [];
			consume(ts, (node) => {
				tops.push(node);
			});
			S._parsedHeld = true;
			const tree = /** @type {SyntaxTree} */ (takeTree());
			trimColumns(tree);
			const source = /** @type {TreeSource} */ (tree._source);
			source.tops = tops;
			source.comments = comments;
			source.bomOffset = bomOffset;
			source.as = as;
			return tree;
		}
		const sink =
			writer === undefined
				? anyVisitor
					? walkTopLevel
					: kept !== null
						? ignoreTopLevel
						: recycleTopLevel
				: /** @type {(node: Rule | Declaration) => void} */ (
						(node) => walkTopLevel(node, writer)
					);
		if (keptSource === null) {
			consume(ts, sink);
		} else {
			yield* replayKept(keptSource, onComment, sink, visits);
		}
		if (S._blockContentsNodes === null) {
			flushTopLevel(writer);
			// A gathered layer's text is built off this parse's state, which is gone
			// by when the output is read.
			if (S._layersGathered && writer !== undefined) writer._settleDeferred();
			if (writer !== undefined) reconcileTopLevel(writer);
			if (S._mergingDistantRules && writer !== undefined) {
				getCompressionPlugin().orderDistantLists(writer);
			}
			// Last, and only where a `light-dark()` was written another way: the rule
			// has no specificity, so where it stands says nothing about which
			// declaration wins.
			if (S._lightDarkUsed && writer !== undefined) {
				writer.emitStreamed(LIGHT_DARK_DEFAULTS);
			}
			// A value the input ran out in ends the output as it ended the input: the
			// engine keeps a custom property's value as written, left open.
			const open = S._openCustomValue;
			if (
				open !== null &&
				writer !== undefined &&
				writer.options.closeAtEnd !== true
			) {
				writer.replaceEnd(open.printed, open.source, CC_RIGHT_CURLY);
			}
			if (S._beautifyLineBreak !== "" && writer !== undefined) {
				emitStylesheetGap(writer, S._locConverter.inputLength, true);
				emitCommentLines(writer, writer.takeInserts(0, Infinity));
			}
			if (
				S._charsetPiece !== -1 &&
				/** @type {PrintContext} */ (writer).options.charset !== "always" &&
				!(
					/** @type {PrintContext} */ (writer).writesNonAscii(S._charsetPiece)
				) &&
				!answersNonAscii(/** @type {PrintContext} */ (writer), deferFrom)
			) {
				/** @type {PrintContext} */ (writer).retract(S._charsetPiece);
			}
		} else {
			emitBlockContents(
				S._blockContentsNodes,
				/** @type {PrintContext} */ (writer)
			);
		}
	} catch (err) {
		if (err !== WALK_STOPPED) {
			throw inputError(err, locConverter, ts._pos);
		}
	} finally {
		if (S._keptRun) {
			S._keptRun = false;
			S._keptWalkOnly = false;
			const source = /** @type {TreeSource} */ (keptSource);
			source.active = false;
			// The edits rewrote the tree and the run's input, which go with the run.
			if (S._keptEdited) {
				S._keptEdited = false;
				source.spent = true;
			} else {
				T._nodeCount = source.nodeCount;
				T._listItemTop = source.listItemTop;
			}
			const lists = S._keptLists;
			// Backwards, so a list changed twice ends as it was first.
			for (let i = lists.length - 3; i >= 0; i -= 3) {
				T._listStarts[lists[i]] = lists[i + 1];
				T._listLengths[lists[i]] = lists[i + 2];
			}
			lists.length = 0;
			const types = S._keptTypes;
			for (let i = types.length - 2; i >= 0; i -= 2) {
				T._types[types[i]] = types[i + 1];
			}
			types.length = 0;
			const bodies = S._keptBodies;
			for (let i = 0; i < bodies.length; i += 2) {
				T._bodyIdx[bodies[i]] = bodies[i + 1];
			}
			bodies.length = 0;
			for (const key of COLUMN_FIELDS) {
				swapColumn(/** @type {SyntaxTree} */ (kept), key);
			}
		}
		S._parseError = undefined;
		S._walkStopped = false;
		S._topLevelNode = 0;
		S._blockContentsNodes = null;
		resetEdits();
		if (S._walkHalted !== null) {
			resumeVisitors(S._walkHalted);
			S._walkHalted = null;
		}
		if (S._skippedVisitors !== null) resumeSkippedVisitors();
		S._blockContentsNodes = null;
		// Each held write keeps its offered source - a decoded `data:` payload can
		// be a whole document - and a closure over it, so both go with the parse.
		S._renderEmbeddedSource = undefined;
		S._deferEmbeddedSource = undefined;
		S._openCustomValue = null;
		S._heldTopLevel = null;
		S._priorTopLevel = null;
		S._topLevelRules = null;
		S._prefixPieces = null;
		S._seenTopLevelLayers = null;
		S._sheetSourceLayers = null;
		clearRuleEntries();
		S._seenPrefixRules = null;
		// The parsed selection itself stays in `_parsedBrowsersMemo`, which the next
		// asset of the same build reuses; only this parse's pointer is dropped.
		S._prefixBrowsers = null;
		S._someBrowserUnanswered = false;
		S._prefixDropCandidate = null;
		// Drop the tree's column references so the last parsed source (and
		// its LocConverter / child lists / visitors) don't stay alive between
		// parses.
		S._streamBlocks = false;
		S._streamWalked = null;
		S._stream.writer = undefined;
		S._depth = 0;
		// A frame is left as the block closed it (nothing reads a closed one), so
		// the last open path's buffers are dropped here rather than per block.
		const used = S._frameHighWater + 1;
		S._frameSeenDeclarations.fill(null, 0, used);
		S._frameSeenRules.fill(null, 0, used);
		S._frameChainKey.fill(null, 0, used);
		S._frameSeenLayers.fill(null, 0, used);
		S._frameSourceLayers.fill(null, 0, used);
		S._framePrior.fill(null, 0, used);
		S._frameLayerOpener.fill(null, 0, used);
		S._frameRuleRun.fill(null, 0, used);
		S._frameHighWater = 0;
		S._blockSpans.length = 0;
		S._ruleScopes = null;
		S._rootRuleScope = null;
		S._shadowDeclared.clear();
		S._blockMemo = null;
		S._blockMemoScopes.clear();
		S._blockMemoTable = S._blockMemoKeyTable = new Map();
		S._declarationMemo = null;
		S._singleValueKeys = null;
		S._readsPlainPreludes = false;
		S._plainPreludes.length = 0;
		S._blockMemoNode = null;
		S._blockMemoBody = undefined;
		S._blockMemoKey = "";
		// Each holds a piece of the sheet just printed, so the last one printed
		// would be held until the next parse replaces them.
		S._distantRules.clear();
		S._distantSelectors.clear();
		S._distantAtRules.clear();
		S._distantAtRuleFolded = false;
		S._lentPiece = null;
		S._lentPieces = new Set();
		S._deferredKeySpan = null;
		S._deferredKeyTaken = null;
		S._distantDeclaredAt.clear();
		S._distantTypedDeclaredAt.clear();
		S._distantTypeDeclaredAt.clear();
		S._anonymousLayers = 0;
		S._input = "";
		S._originalInput = "";
		S._moduleValueNames = null;
		S._locConverter = /** @type {LocConverter} */ (
			/** @type {LocConverter | null} */ (null)
		);
		// The tree is the run's stream too: it lets go of the input the same way.
		S.input = "";
		S.locConverter = S._locConverter;
		S._onComment = undefined;
		T._listItemTop = LIST_ITEMS_FLOOR;
		parseSteps.listPool.length = 0;
		if (T._listItems.length > SHRINK_CAPACITY) {
			T._listItemGrowHint = T._listItemPeak;
			T._listItems = EMPTY_I32;
		}
		S._walkVisitors = /** @type {CompiledVisitorMap} */ (
			/** @type {CompiledVisitorMap | never[]} */ ([])
		);
		S._commentBucket = undefined;
		S._printVisitors = NO_PRINT_VISITORS;
		if (T._nodeCapacity > SHRINK_CAPACITY) {
			// +1: node ids are 1-based and grow fires at `id >= capacity`.
			T._nodeGrowHint = T._nodePeak + 1;
			T._nodeCapacity = 0;
			releaseColumns();
		}
		T._nodePeak = 0;
		T._listItemPeak = 0;
	}
}

// The absolute units that still convert once `convertLengthUnits` is off: every
// group but `length`, which is the one that option gates. Built on first use and
// kept, so a parse points at one table or the other rather than testing per token.
/** @type {Map<string, [string, number]> | null} */
let nonLengthUnitScale = null;

/**
 * The unit table a parse converts through, by what its options allow.
 * @param {boolean} lengths whether a length may be rewritten into another unit
 * @returns {Map<string, [string, number]>} the table to convert through
 */
const unitScaleFor = (lengths) => {
	if (lengths) return ABSOLUTE_UNIT_SCALE;
	if (nonLengthUnitScale === null) {
		nonLengthUnitScale = new Map();
		for (const [unit, scale] of ABSOLUTE_UNIT_SCALE) {
			if (scale[0] !== "length") nonLengthUnitScale.set(unit, scale);
		}
	}
	return nonLengthUnitScale;
};

// Where a browser's version sits in a `getSupportProfiles()` row, which is also the
// slot a prefix window names it by and the one the parsed selection holds it in.
// Built from the order the rows are stated in, so the three cannot drift apart.
/** @type {Map<string, number>} */
const SUPPORT_BROWSER_SLOT = new Map(
	SUPPORT_BROWSERS.map((browser, at) => [browser, at])
);

/**
 * Parse a browserslist selection into the versions selected for each browser
 * slot, memoized on the selection itself, and make it the one this parse
 * prefixes for. Null where it resolves to no browser at all, which is not a
 * target to prefix for.
 * @param {string[]} browsers the browserslist selection
 * @returns {void}
 */
const useBrowsers = (browsers) => {
	// The same selection usually arrives as the same array - one resolution per
	// target serves the whole build - so the text it joins to is read only where
	// it does not, which is a worker handed each asset's own copy.
	if (browsers === S._browsersArray) {
		S._prefixBrowsers = S._parsedBrowsersMemo;
		S._someBrowserUnanswered = S._someBrowserUnansweredMemo;
		return;
	}
	S._browsersArray = browsers;
	const key = browsers.join(",");
	if (key !== S._browsersKey) {
		S._browsersKey = key;
		S._neededPrefixMemo = new Map();
		// By the slot the tables name a browser with, so neither the profile rows
		// nor the prefix windows carry a name to look one up by.
		/** @type {(number[] | undefined)[]} */
		const parsed = Array.from({ length: SUPPORT_BROWSERS.length });
		let named = 0;
		let unanswered = false;
		/** @type {Set<string> | null} */
		let unstatedPrefixes = new Set();
		for (const entry of browsers) {
			const space = entry.indexOf(" ");
			const name = space === -1 ? entry : entry.slice(0, space);
			const version =
				space === -1 ? null : encodeBrowserVersion(entry.slice(space + 1));
			// A browserslist name no compat dataset covers, or a version that did
			// not parse, is skipped - the same browsers lightningcss's target
			// mapping drops, so both minifiers prefix for the same selection.

			// WHY: noted rather than only skipped, because the two readers of this
			// want opposite answers for a browser nothing states. Reaching for a
			// spelling it may not read costs it nothing, so prefixing goes on
			// without it; dropping the declaration before one takes away the only
			// spelling it could have read, so `valueReadByTarget` declines for the
			// whole selection instead.
			const slot =
				version === null ? undefined : SUPPORT_BROWSER_SLOT.get(name);
			if (slot === undefined) {
				const engine = UNSTATED_BROWSER_PREFIXES.get(name);
				// Node renders no CSS, so it is no target a stylesheet answers to.
				if (engine === null) continue;
				unanswered = true;
				if (engine === undefined) unstatedPrefixes = null;
				else if (unstatedPrefixes !== null) unstatedPrefixes.add(engine);
				continue;
			}
			// Every selected version is kept: a prefix window is an interval, so an
			// older selection outside it does not answer for a newer one inside.
			const versions = parsed[slot];
			if (versions === undefined) {
				parsed[slot] = [/** @type {number} */ (version)];
				named++;
			} else {
				versions.push(/** @type {number} */ (version));
			}
		}
		// Only browsers nothing states is still a target, which reads nothing known.
		S._parsedBrowsersMemo = named === 0 && !unanswered ? null : parsed;
		S._someBrowserUnansweredMemo = unanswered;
		S._unstatedPrefixesMemo = unstatedPrefixes;
	}
	S._prefixBrowsers = S._parsedBrowsersMemo;
	S._someBrowserUnanswered = S._someBrowserUnansweredMemo;
	S._unstatedPrefixes = S._unstatedPrefixesMemo;
};

/**
 * A browserslist version to the same `major * 100000 + minor` integer the table
 * is keyed in. A range (`10.0-10.2`) takes its low end, Safari `TP` is newest,
 * and `all` (Opera Mini) is oldest (`0`).
 * @param {string} version the version part of a `"name version"` entry
 * @returns {number | null} the encoded version, or null when unreadable
 */
const encodeBrowserVersion = (version) => {
	// Newer than any real version, but below `NEVER` - a still-prefixed feature
	// carries `to === NEVER`, and `TP < NEVER` must hold for TP to need it.
	if (version === "TP") return NEVER - 1;
	if (version === "all") return 0;
	const dash = version.indexOf("-");
	const low = dash === -1 ? version : version.slice(0, dash);
	const dot = low.indexOf(".");
	const major = Number.parseInt(dot === -1 ? low : low.slice(0, dot), 10);
	if (Number.isNaN(major)) return null;
	const minor = dot === -1 ? 0 : Number.parseInt(low.slice(dot + 1), 10) || 0;
	return major * 100000 + minor;
};
// No specificity at all, so every rule that sets `color-scheme` - `html` and
// `*` included - overrides it wherever it stands, which is what lets it be
// written last. The empty value carries no space: a second pass takes one off.
const LIGHT_DARK_DEFAULTS = `:where(:root){${LIGHT_PROPERTY}:initial;${DARK_PROPERTY}:}`;

/**
 * Whether a printed block's body ends in a declaration, or other item carrying
 * a `;`, which the block's `}` made redundant.
 * @param {RuleEntry} entry the block as printed
 * @returns {boolean} true when its last child carries a `;`
 */
const entryEndsInSemicolon = (entry) => {
	const children = entry.children;
	if (children === null || children.length === 0) return false;
	const last = children[children.length - 1].text;
	return last.charCodeAt(last.length - 1) === CC_SEMICOLON;
};

/**
 * The body of a later block of a named layer as it folds in behind the block
 * already out: with the `;` that block's `}` dropped back where it ended in one.
 * @param {SeenLayer} seen the block already out
 * @param {string} body the later block's body, its `}` included
 * @param {RuleEntry} entry the later block as printed
 * @returns {string} what to fold in
 */
const layerFoldBody = (seen, body, entry) => {
	const folded = seen.semicolon === true ? `;${body}` : body;
	seen.semicolon = entryEndsInSemicolon(entry);
	return folded;
};

// A statement naming one layer: where it stands, that layer's block may.
const LAYER_STATEMENT_RE = /^@layer ([^\s,;{}]+);$/;

/**
 * An `Error` keeps each function on its stack, and so its closure, alive: a
 * module-level one made while a build loads this file would keep that build.
 * @param {string} message the error's message
 * @returns {Error} an error that captured no stack
 */
const errorWithoutStack = (message) => {
	const limit = Error.stackTraceLimit;
	Error.stackTraceLimit = 0;
	try {
		return new Error(message);
	} finally {
		Error.stackTraceLimit = limit;
	}
};
// Thrown out of `consume` to end a stopped walk-only parse; `grammar` catches it.
const WALK_STOPPED = errorWithoutStack("css syntax: walk stopped");

// Inside a color the engine computes with rather than paints.

const CUSTOM_AT_RULE_NAMES = new Set(["custom-media", "custom-selector"]);

/**
 * Resolve what each name a kind of rule states stands for: the last rule stating
 * it holds, and a name on a cycle, or read through one that is, stands for nothing.
 * @param {import("./syntax-custom-media-plugin") | import("./syntax-custom-selector-plugin")} plugin the plugin of that kind
 * @param {Node[][]} preludes the rules' preludes, in source order
 * @param {Map<string, CustomName>} names each name to what it stands for, added to
 * @returns {void}
 */
const resolveCustomNames = (plugin, preludes, names) => {
	/** @type {Map<string, Node[]>} */
	const stated = new Map();
	for (const prelude of preludes) {
		const found = plugin.statement(prelude);
		if (found !== null) stated.set(found.name, found.nodes);
	}
	/** @type {Map<string, boolean>} */
	const settled = new Map();
	/**
	 * @param {string} name a name
	 * @returns {boolean} false where it is on a cycle, or reads a name that is
	 */
	const resolve = (name) => {
		const nodes = stated.get(name);
		if (nodes === undefined) return true;
		const known = settled.get(name);
		if (known !== undefined) return known;
		// What a name read from here finds, when it reads this one in turn.
		settled.set(name, false);
		let resolves = true;
		for (const read of plugin.references(nodes)) {
			if (!resolve(read)) resolves = false;
		}
		if (!resolves) return false;
		const count = T._nodeCount;
		const top = T._listItemTop;
		const written = plugin.write(nodes) || nodes;
		names.set(name, { nodes: keepNodes(written), length: textLength(written) });
		// Nothing reads what the write added from here on.
		T._nodeCount = count;
		T._listItemTop = top;
		settled.set(name, true);
		return true;
	};
	for (const name of stated.keys()) resolve(name);
};

/**
 * What a run fails with. A nesting deeper than the host's stack is an input the
 * caller can act on, so it fails as the JavaScript parser's does, not as a crash.
 * @param {ThrownValue} err what was thrown
 * @param {LocConverter} locConverter the input's line and column converter
 * @param {number} pos the offset the run stands at
 * @returns {ThrownValue} what to throw
 */
const inputError = (err, locConverter, pos) => {
	if (
		!(err instanceof Error) ||
		(!/\bstack\b.*\b(exceeded|overflow)\b/i.test(err.message) &&
			!/\btoo much recursion\b/i.test(err.message))
	) {
		return err;
	}
	const { line, column } = locConverter.get(pos);
	return new SyntaxError(
		`Not enough stack space to parse input (${line}:${column})`,
		{ cause: err }
	);
};

/**
 * Read every `@custom-media` and `@custom-selector` rule a source writes before
 * the walk, so a name is written wherever it is asked for. One opening a block
 * is no such rule.
 * @param {string} input the preprocessed source
 * @param {LocConverter} locConverter its line and column converter
 * @returns {void}
 */
const readCustomNames = (input, locConverter) => {
	const token = createToken();
	/** @type {Node[][]} */
	const media = [];
	/** @type {Node[][]} */
	const selectors = [];
	// Beyond the last `@`, only a rule already started can still be read.
	const lastAt = input.lastIndexOf("@");
	let pos = 0;
	while (pos <= lastAt) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		if (found.type !== TT_AT_KEYWORD) continue;
		const kind = atKeyword(input.slice(found.start + 1, found.end));
		if (!CUSTOM_AT_RULE_NAMES.has(kind)) continue;
		// WHY: a name can be asked for before the rule stating it, so these rules
		// are read here and again by the walk.
		const ts = new Tokenizer(input, pos, locConverter);
		const prelude = parseSteps.consumeAStatementPrelude(ts);
		pos = ts.next().start;
		if (prelude !== null) {
			(kind === "custom-media" ? media : selectors).push(prelude);
		}
	}
	/** @type {CustomNames} */
	const names = {
		media: new Map(),
		selectors: new Map(),
		preludes: new Map()
	};
	S._customNames = names;
	if (S._transforms.customMedia && media.length !== 0) {
		resolveCustomNames(getCustomMediaPlugin(), media, names.media);
	}
	if (
		S._transforms.customSelectors &&
		selectors.length !== 0 &&
		// What a name stands for is written in an `:is()`.
		(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0
	) {
		resolveCustomNames(getCustomSelectorPlugin(), selectors, names.selectors);
	}
	if (names.media.size === 0 && names.selectors.size === 0) {
		S._customNames = null;
	}
	S._customExpansionLeft = CUSTOM_EXPANSION_LIMIT;
	// The walk builds its tree from the start.
	T._nodeCount = 0;
	T._listItemTop = LIST_ITEMS_FLOOR;
	S._ordinalCount = 0;
};

/** @type {Set<string>} */
const NAMESPACE_AT_RULE = new Set(["namespace"]);
/** @type {Set<string>} */
const IMPORT_AT_RULE = new Set(["import"]);
/** @type {Set<string>} */
const PROLOGUE_AT_RULES = new Set([...NAMESPACE_AT_RULE, ...IMPORT_AT_RULE]);

// Set when the source names one at all, so a stylesheet without any pays a
// single scan and keeps nothing.
/**
 * Whether the source opens a top-level statement with `@namespace`, under any
 * spelling. The native search answers for nearly every sheet; one naming it is
 * walked for where it stands, as an empty rule kept for one that is not an
 * at-rule there would be dropped by the next print.
 * @param {string} input source
 * @returns {boolean} true when the source holds a top-level `@namespace` at-rule
 */
const namesNamespaceAtRule = (input) =>
	namesAtRule(input, NAMESPACE_AT_RULE) &&
	opensStatement(input, NAMESPACE_AT_RULE, false);

/**
 * Whether taking a rule out could bring an at-rule after it to life: a
 * `@namespace`, or an `@import` a block stands before (CSS Cascade 5 §2).
 * @param {string} input source
 * @returns {boolean} true when the source holds one
 */
const namesPrologueAtRule = (input) => {
	if (!namesAtRule(input, PROLOGUE_AT_RULES)) return false;
	if (namesNamespaceAtRule(input)) return true;
	const block = input.indexOf("{");
	return (
		block !== -1 &&
		namesAtRule(input.slice(block), IMPORT_AT_RULE) &&
		opensStatement(input, IMPORT_AT_RULE, true)
	);
};

/**
 * Whether the text from `from` opens on a string once whitespace is skipped,
 * which makes a `url(` a function token rather than a url token (§4.3.4).
 * @param {string} input source
 * @param {number} from the offset right after the `(`
 * @returns {boolean} true when a quote comes first
 */
const opensWithString = (input, from) => {
	let i = from;
	while (isAsciiWhitespace(input.charCodeAt(i))) i++;
	const code = input.charCodeAt(i);
	return code === CC_QUOTATION_MARK || code === CC_APOSTROPHE;
};

/**
 * Whether a top-level statement opens on one of `names`: one at the start, after
 * an at-rule's `;` or a block's `}`, outside every block, comment and string. A
 * stray closer is part of the prelude it stands in, so it opens no statement.
 * @param {string} input source
 * @param {Set<string>} names the at-rules asked about, unescaped and lowercased
 * @param {boolean} pastBlock whether only one after a top-level block counts
 * @returns {boolean} true when one does
 */
const opensStatement = (input, names, pastBlock) => {
	let counts = !pastBlock;
	// Whether the statement read is an at-rule, the one kind a `;` ends.
	let atRule = false;
	// The closer each open block waits for.
	/** @type {number[]} */
	const closers = [];
	let start = true;
	// Where the run of name code points and escapes before `i` opens, or -1.
	let nameStart = -1;
	for (let i = 0; i < input.length; i++) {
		const code = input.charCodeAt(i);
		// A `\` before a newline is a delim (§4.3.8), no escape.
		const escape =
			code === CC_REVERSE_SOLIDUS && !isNewline(input.charCodeAt(i + 1));
		if (
			escape ||
			isIdentCodePoint(code) ||
			// A hash or at-keyword spelling `url` opens no url token.
			code === CC_NUMBER_SIGN ||
			(code === CC_AT_SIGN && !(start && closers.length === 0))
		) {
			if (nameStart === -1) nameStart = i;
			if (escape) {
				const gobbled = gobbleHex(input, i + 1);
				i += gobbled === undefined ? 1 : gobbled[1];
			}
			if (closers.length === 0) start = false;
			continue;
		}
		const name = nameStart;
		nameStart = -1;
		if (
			code === CC_LEFT_PARENTHESIS &&
			name !== -1 &&
			atKeyword(input.slice(name, i)) === "url" &&
			!opensWithString(input, i + 1)
		) {
			// A url token (§4.3.6): what it holds up to its `)` is no structure.
			for (i++; i < input.length; i++) {
				const inner = input.charCodeAt(i);
				if (inner === CC_REVERSE_SOLIDUS) i++;
				else if (inner === CC_RIGHT_PARENTHESIS) break;
			}
			if (closers.length === 0) start = false;
		} else if (code === CC_SOLIDUS && input.charCodeAt(i + 1) === CC_ASTERISK) {
			const end = input.indexOf("*/", i + 2);
			if (end === -1) return false;
			i = end + 1;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			for (i++; i < input.length; i++) {
				const inner = input.charCodeAt(i);
				if (inner === CC_REVERSE_SOLIDUS) i++;
				else if (inner === code || inner === CC_LINE_FEED) break;
			}
			start = false;
		} else if (
			code === CC_LEFT_CURLY ||
			code === CC_LEFT_SQUARE ||
			code === CC_LEFT_PARENTHESIS
		) {
			closers.push(
				code === CC_LEFT_CURLY
					? CC_RIGHT_CURLY
					: code === CC_LEFT_SQUARE
						? CC_RIGHT_SQUARE
						: CC_RIGHT_PARENTHESIS
			);
			start = false;
		} else if (closers.length !== 0 && code === closers[closers.length - 1]) {
			closers.pop();
			start = closers.length === 0 && code === CC_RIGHT_CURLY;
			if (start) {
				counts = true;
				atRule = false;
			}
		} else if (closers.length !== 0 || isAsciiWhitespace(code)) {
			// Inside a block, or space between statements.
		} else if (code === CC_SEMICOLON) {
			start = atRule;
			atRule = false;
		} else {
			if (start && code === CC_AT_SIGN) {
				atRule = true;
				const end = atKeywordNameEnd(input, i + 1);
				if (counts && names.has(atKeyword(input.slice(i + 1, end)))) {
					return true;
				}
				i = end - 1;
			}
			start = false;
		}
	}
	return false;
};
/** @type {SyntaxParser[]} parked parsers for runs nested one deeper each, made on first use */
const spareTrees = [];
/** @type {SyntaxTree[]} the node columns parked beside each of `spareTrees` */
const spareColumns = [];
// The run's own state stays with the run: a nested run parks the tree, not it.
const RUN_FIELDS = new Set([
	"_grammarDepth",
	"_directParseDepth",
	"_parsedHeld"
]);
const TREE_FIELDS = /** @type {(keyof SyntaxParser)[]} */ (
	Object.keys(S).filter((key) => !RUN_FIELDS.has(key))
);

/**
 * Exchange one field of `S` with the same field of `parked`.
 * @template {keyof SyntaxParser} K
 * @param {SyntaxParser} parked the spare to exchange with
 * @param {K} key the field
 */
const swapField = (parked, key) => {
	const value = S[key];
	const other = parked[key];
	// Most fields rest at one value, and a write costs more than a read.
	if (value === other) return;
	S[key] = other;
	parked[key] = value;
};

/**
 * Exchange every field of `S` with `parked`'s and of `T` with `parkedColumns`':
 * the outer tree is parked on entry to a nested run and read again once the
 * same call puts it back.
 * @param {SyntaxParser} parked the spare parser to exchange with
 * @param {SyntaxTree} parkedColumns the spare columns to exchange with
 */
const swapTrees = (parked, parkedColumns) => {
	for (const key of TREE_FIELDS) swapField(parked, key);
	for (const key of COLUMN_FIELDS) swapColumn(parkedColumns, key);
};

/**
 * Refill or empty again, through `lend`, the visitor lists the run just parked
 * halted: a nested run on the same processor shares them, and the runs parked
 * further out lent theirs when that run started.
 * @param {SyntaxParser} parked the tree of the run the nested one interrupts
 * @param {(halted: VisitorFn[][]) => void} lend `resumeVisitors` or `haltVisitorsAgain`
 */
const lendHaltedVisitors = (parked, lend) => {
	if (parked._walkHalted !== null) lend(parked._walkHalted);
	if (parked._skippedVisitors !== null) lend(parked._skippedVisitors);
};

/**
 * The CSS `SourceProcessor` grammar (see `runGrammar`). A run a visitor or an
 * embedded-source renderer starts while another is active parks the outer tree
 * in a spare and takes it back on the way out, so the outer run goes on intact.
 * @param {string | KeptTree} input source text, or a tree `tree: true` kept
 * @param {CompiledVisitorMap} visitors compiled visitor map
 * @param {PrintContext | undefined} writer the print context to build output into, or undefined (walk only)
 * @param {CssProcessOptions} options process options
 * @param {CssPath=} path the processor's own path, handed to the visitors
 * @returns {SyntaxTree | undefined} the kept tree, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path = A) => {
	if (S._grammarDepth === 0) {
		if (S._directParseDepth !== 0) refuseDuringRun("process");
		returnLent();
		S._parsedHeld = false;
	}
	/** @type {SyntaxParser | undefined} */
	let parked;
	/** @type {SyntaxTree | undefined} */
	let parkedColumns;
	if (S._grammarDepth !== 0) {
		parked = spareTrees[S._grammarDepth - 1];
		parkedColumns = spareColumns[S._grammarDepth - 1];
		if (parked === undefined || parkedColumns === undefined) {
			parked = new SyntaxParser();
			parkedColumns = new SyntaxTree();
			spareTrees.push(parked);
			spareColumns.push(parkedColumns);
		}
		swapTrees(parked, parkedColumns);
		lendHaltedVisitors(parked, resumeVisitors);
	}
	S._grammarDepth++;
	const outerPath = swapVisitorPath(path);
	try {
		return /** @type {SyntaxTree | undefined} */ (
			runGrammar(
				/** @type {string | SyntaxTree} */ (input),
				visitors,
				writer,
				options
			).next().value
		);
	} finally {
		swapVisitorPath(outerPath);
		S._grammarDepth--;
		if (parked !== undefined && parkedColumns !== undefined) {
			lendHaltedVisitors(parked, haltVisitorsAgain);
			swapTrees(parked, parkedColumns);
		}
	}
};

/**
 * A print walks a source as it parses it, which cannot be left half way: the
 * source is kept as a tree first, which prints the same.
 * @param {string | SyntaxTree} input source text, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer the print context to build output into
 * @param {CssProcessOptions} options process options
 * @returns {Generator<PromiseLike<void>, void, void>} the run
 */
function* printVisited(input, visits, writer, options) {
	if (typeof input !== "string") {
		yield* runGrammar(input, [], writer, options, visits);
		return;
	}
	const kept = /** @type {SyntaxTree} */ (
		runGrammar(input, [], undefined, { ...options, tree: true }).next().value
	);
	try {
		yield* runGrammar(kept, [], writer, options, visits);
	} finally {
		kept.release();
	}
}

/**
 * Opens a run printing `input` once `visits` went over its tree, its state parked while a visitor is waited for.
 * @param {string | KeptTree} input source text, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer the print context to build output into
 * @param {CssProcessOptions} options process options
 * @param {CssPath} path the run's own path
 * @returns {OpenedRun} the run
 */
const openRun = (input, visits, writer, options, path) => {
	if (S._directParseDepth !== 0) refuseDuringRun("processAsync");
	if (S._grammarDepth === 0) returnLent();
	const parked = new SyntaxParser();
	const parkedColumns = new SyntaxTree();
	let outerPath = visitorPath;
	return {
		steps: printVisited(
			/** @type {string | SyntaxTree} */ (input),
			visits,
			writer,
			options
		),
		resume: () => {
			swapTrees(parked, parkedColumns);
			S._grammarDepth++;
			outerPath = swapVisitorPath(path);
		},
		suspend: () => {
			swapVisitorPath(outerPath);
			S._grammarDepth--;
			swapTrees(parked, parkedColumns);
		}
	};
};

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

// An input ending on an escape that escapes nothing: an odd run of backslashes.
const LONE_BACKSLASH_AT_END_REGEXP = /(?:^|[^\\])(?:\\\\)*\\$/;

/** What makes a token worth reading through rather than writing back whole. */
const CUSTOM_PROPERTY_REWRITABLE_RE = /[\t\n\f\r ,]|\/\*/;

// Block delimiters a token cannot fuse across, so whitespace beside one goes.
// `(` is not among the openers: an ident in front of it makes a function token.
const CUSTOM_PROPERTY_CLOSERS = ")]}";
const CUSTOM_PROPERTY_OPENERS = "[{";

/** @type {(n: Node) => number} */
const nameEndOf = (n) => T._aux0[n];

/** @typedef {{ groups: string[][], documents: import("../util/printDoc").Doc[][], forceBreak: boolean, flows?: import("../util/printDoc").Doc[][], prefixFlows?: import("../util/printDoc").Doc[][] } | { rows: string[] }} DeclarationValueLayout */
const NODE_TYPE_BAD_STRING = NodeType.BadString;
const NODE_TYPE_BAD_URL = NodeType.BadUrl;
const NODE_TYPE_NUMBER = NodeType.Number;
const NODE_TYPE_PERCENTAGE = NodeType.Percentage;
const NODE_TYPE_DIMENSION = NodeType.Dimension;
const NODE_TYPE_RAW = NodeType.Raw;
// === Safe (meaning-preserving) value transforms, applied by `printer`
// when minifying. Each is value-identical - the same computed style - so they
// never change what the stylesheet means.

/**
 * A numeric token with its unit lowercased, in every mode: a unit matches ASCII
 * case-insensitively, and `Q`, `Hz` and `kHz` take the capital they serialize with.
 * A dashed unit and a `@value` binding keep the author's spelling.
 * @param {string} text the number, dimension or percentage token
 * @param {boolean} fallback whether a parsed fallback requires its numeric kind
 * @returns {string} the token, its unit folded where the author's spelling is not kept
 */
const foldUnit = (text, fallback) => {
	if (
		!S._transforms.foldCase ||
		S._inCustomProperty ||
		(S._inSubstitutedValue && !fallback)
	) {
		return text;
	}
	// Only a capital folds, and only `Q`, `Hz` and `kHz` have a capital of their
	// own to take, each ending in a `q` or a `z`.
	const last = text.charCodeAt(text.length - 1) | 0x20;
	if (last !== 0x71 && last !== 0x7a && !HAS_ASCII_UPPER_RE.test(text)) {
		return text;
	}
	// A dashed unit is the author's name, as a dashed ident is, and so is a
	// dimension-shaped `@value` binding.
	const end = numberEnd(text);
	const written = text.slice(end);
	if (
		written.startsWith("--") ||
		(S._moduleValueNames !== null && S._moduleValueNames.has(text))
	) {
		return text;
	}
	const unit = asciiLowercaseName(written);
	return text.slice(0, end) + (CANONICAL_NAMES.get(unit) || unit);
};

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
	const unit = writtenUnit;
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
 * Lowercase the `and`, `or` and `not` of a `@supports` group holding a
 * condition, in place; a group holding a tested declaration keeps its value.
 * @param {string[]} parts the group's printed parts
 * @returns {void}
 */
const foldSupportsJoiners = (parts) => {
	if (parts.includes(":")) return;
	for (let i = 0; i < parts.length; i++) {
		if (/^(?:and|or|not)$/i.test(parts[i])) {
			parts[i] = asciiLowercaseName(parts[i]);
		}
	}
};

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
 * A node's text closed where the input ran out inside it; a node ending before
 * the input does closed everything it opened.
 * @param {CssPath} path the accessor positioned on the node
 * @param {string} text its text
 * @returns {string} the text, closed
 */
const closedSource = (path, text) =>
	path.end() === S._sourceEnd ? closeAtEof(text) : text;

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
	if (path.end() === S._sourceEnd && closeAtEof(source) !== source) {
		return null;
	}
	// A last child ending where the node does holds the closing token that is there.
	const count = path.childCount();
	if (count !== 0 && path.end(path.child(count - 1)) === path.end()) {
		return null;
	}
	takeOwnInserts(path, writer);
	return source;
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
 * Whether a `(...)` in a condition reads as a feature, a declaration or nested
 * conditions, whose words are keywords; an engine keeps any other as written.
 * @param {CssPath} path the block
 * @returns {boolean} whether its words may fold their case
 */
const readsAsCondition = (path) => {
	let components = 0;
	let nested = true;
	// Whether a nested condition stands last, which only `and` or `or` may follow.
	let stands = false;
	for (let i = 0; i < path.childCount(); i++) {
		const child = path.child(i);
		const type = path.type(child);
		if (type === NODE_TYPE_WHITESPACE || type === NodeType.Comment) continue;
		if (
			type === NodeType.Colon ||
			(type === NodeType.Delim && /^[<>=]$/.test(printedSource(child)))
		) {
			return true;
		}
		components++;
		if (type === NODE_TYPE_IDENT) {
			if (!/^(?:and|or|not)$/i.test(printedSource(child))) nested = false;
			stands = false;
			continue;
		}
		if (
			type === NODE_TYPE_FUNCTION
				? stands && !/^(?:and|or)$/i.test(rawName(child))
				: stands ||
					type !== NODE_TYPE_SIMPLE_BLOCK ||
					blockTokenOf(child) !== "("
		) {
			nested = false;
		}
		stands = true;
	}
	return components === 1 || nested;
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
	/** @type {boolean | undefined} */
	let condition;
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
			path.type(child) === NODE_TYPE_FUNCTION &&
			path.type() === NODE_TYPE_SIMPLE_BLOCK
		) {
			if (condition === undefined) condition = readsAsCondition(path);
			if (!condition) value = raw;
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
 * The keyword an identifier spells: its escapes read, then ASCII lowercased.
 * @param {string} text the identifier as written
 * @returns {string} the keyword it matches
 */
const keywordOf = (text) =>
	asciiLowercaseName(text.includes("\\") ? unescapeIdentifier(text) : text);

/**
 * Whether a lowercased `transition` or `transition-property` identifier is a
 * keyword rather than the name of the property to transition.
 * @param {string} lower the identifier, lowercased
 * @param {boolean} shorthand whether it stands in `transition` itself
 * @returns {boolean} true for a keyword
 */
const isTransitionKeyword = (lower, shorthand) =>
	lower === "all" ||
	lower === "none" ||
	CSS_WIDE_KEYWORDS.has(lower) ||
	(shorthand &&
		(EASING_KEYWORDS.has(lower) || TRANSITION_BEHAVIORS.has(lower)));

/**
 * Whether an animation identifier fills a keyword slot rather than the name.
 * @param {CssPath} path the current identifier
 * @returns {boolean} whether this token can safely fold
 */
const isAnimationKeyword = (path) => {
	const declaration = /** @type {Node} */ (path.parent);
	// Only the identifier's own layer, between the commas around it: a scan
	// from the first layer would make a long list quadratic.
	let start = path.index;
	while (
		start > 0 &&
		path.type(path.child(start - 1, declaration)) !== NodeType.Comma
	) {
		start--;
	}
	/** @type {Node[]} */
	const layer = [];
	const count = path.childCount(declaration);
	for (let i = start; i < count; i++) {
		const child = path.child(i, declaration);
		const type = path.type(child);
		if (type === NodeType.Comma) break;
		if (type !== NodeType.Whitespace && type !== NodeType.Comment) {
			layer.push(child);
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
		const word = keywordOf(printedSource(child));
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
			(type === NodeType.Ident && FONT_SIZE_KEYWORDS.has(keywordOf(text))) ||
			type === NodeType.Percentage ||
			(type === NodeType.Number && Number(text) === 0) ||
			(type === NodeType.Dimension &&
				LENGTH_UNIT_NAMES.has(asciiLowercaseName(text.slice(numberEnd(text)))))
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
 * Whether a value holds a closing token nothing in it opened, which no grammar
 * takes, or a `{}` block in another component, whose grammar names no keyword,
 * so no word in the value is known to be one.
 * @param {Node} node a declaration, or a function or block in its value
 * @returns {boolean} whether it does
 */
const holdsBrokenComponent = (node) => {
	const from = T._listStarts[node];
	const to = from + T._listLengths[node];
	const nested = T._types[node] !== NODE_TYPE_DECLARATION;
	for (let i = from; i < to; i++) {
		const child = T._listItems[i];
		const type = T._types[child];
		if (
			type === NodeType.RightParenthesis ||
			type === NodeType.RightSquareBracket ||
			type === NodeType.RightCurlyBracket ||
			(nested &&
				type === NODE_TYPE_SIMPLE_BLOCK &&
				blockTokenOf(child) === "{") ||
			((type === NODE_TYPE_FUNCTION || type === NODE_TYPE_SIMPLE_BLOCK) &&
				holdsBrokenComponent(child))
		) {
			return true;
		}
	}
	return false;
};

/**
 * Whether the declaration being printed holds a component that leaves its words
 * unread, asked once per declaration.
 * @returns {boolean} whether it does
 */
const inBrokenValue = () => {
	const declaration = S._valueDeclaration;
	if (declaration === null) return false;
	if (S._brokenValueFor !== declaration) {
		S._brokenValueFor = declaration;
		S._brokenValue = holdsBrokenComponent(declaration);
	}
	return S._brokenValue;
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
	if (lower === raw || inBrokenValue()) return raw;
	if (path.type(parent) === NODE_TYPE_FUNCTION) {
		// A prelude's word prints as written, as where no visitor asks for it.
		if (S._valueDeclaration === null) return raw;
		const fn = keywordOf(rawName(parent));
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
	if (CASE_INSENSITIVE_PROPERTIES.has(property)) return lower;
	// A transitioned name is a `<custom-ident>`, which an engine folds only
	// when it names a property it knows: keep every name as written.
	if (property === "transition" || property === "transition-property") {
		return isTransitionKeyword(lower, property === "transition") ? lower : raw;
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
 * Whether the declaration being printed spells no name of the author's: its
 * grammar is keywords alone, or it takes a color, which is keywords and numbers.
 * An identifier standing directly in such a value is one of those keywords.
 * Asked only for an identifier whose parent is that declaration.
 * @returns {boolean} true inside such a declaration
 */
const inKeywordOnlyValue = () => {
	const declaration = /** @type {Node} */ (S._valueDeclaration);
	// Memoized on the declaration: every identifier in one value asks the same
	// question, and answering it reads the name, folds it and looks it up twice.
	if (S._keywordOnlyFor !== declaration) {
		S._keywordOnlyFor = declaration;
		const property = standardSpelling(toLowerCaseIfNeeded(A.name(declaration)));
		S._keywordOnly =
			(getKeywordOnlyProperties().has(property) ||
				COLOR_ONLY_PROPERTIES.has(property)) &&
			!isIEFilterValue(declaration);
	}
	return S._keywordOnly;
};

// An ASCII capital or an escape: what an identifier needs before it can fold.
const UPPER_OR_ESCAPE_RE = /[A-Z\\]/;

/**
 * An identifier's text with its case folded wherever its grammar reads a
 * keyword, the same in every mode; beautify alone keeps an authored `currentColor`.
 * @param {CssPath} path the current identifier
 * @param {string} raw its source spelling
 * @param {boolean} minify whether minifying
 * @param {boolean} unescaped whether to fold what its escapes spell rather than its source
 * @returns {string | null} the text folded, or `null` where the identifier keeps its source
 */
const foldIdentText = (path, raw, minify, unescaped) => {
	if (!S._transforms.foldCase) return null;
	// Only a value's own identifier or a call's argument can fold, and most are
	// lowercase already; beautify with module bindings still has bookkeeping.
	if (S._moduleValueNames === null) {
		const parent = path.parent;
		if (
			parent === null ||
			(parent !== S._valueDeclaration &&
				path.type(parent) !== NODE_TYPE_FUNCTION) ||
			!UPPER_OR_ESCAPE_RE.test(raw)
		) {
			return null;
		}
	}
	const text = unescaped ? unescapeIdentifier(raw) : raw;
	const folded = beautifyIdent(path, text);
	if (folded !== text) return folded;
	if (
		path.parent !== S._valueDeclaration ||
		S._inCustomProperty ||
		S._inSupportsPrelude ||
		S._inSubstitutedValue ||
		!path.within(NODE_TYPE_DECLARATION)
	) {
		return null;
	}
	// A keyword-only or color property names nothing of the author's, so an
	// ident directly in its value is a keyword matched ASCII case-insensitively,
	// but a dashed ident (§4.2).
	const meaning = text.includes("\\") ? unescapeIdentifier(text) : text;
	if (
		meaning.startsWith("--") ||
		(!minify && asciiLowercaseName(meaning) === "currentcolor") ||
		S._inIcssRule ||
		(S._moduleValueNames !== null && S._moduleValueNames.has(meaning)) ||
		inBrokenValue() ||
		!inKeywordOnlyValue()
	) {
		return null;
	}
	return asciiLowercaseName(text);
};

/**
 * An identifier with its case folded as {@link foldIdentText} folds it.
 * @param {CssPath} path the current identifier
 * @param {string} raw its spelling
 * @param {boolean} minify whether minifying
 * @returns {string} its spelling, folded where that keeps its meaning
 */
const foldIdent = (path, raw, minify) => {
	const folded = foldIdentText(path, raw, minify, false);
	return folded === null ? raw : folded;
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
		// A comment printed with its comma is part of no argument.
		if (i !== parts.length && parts[i] !== ",") return;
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
			if (
				end < tail.length &&
				argument.endsWith(tail) &&
				!text.endsWith(tail)
			) {
				text += tail.slice(end);
			}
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
 * Whether a readable space parts a value child from the one right before it.
 * @param {CssPath} path the value's parent
 * @param {number} i the later child's index
 * @param {string[]=} parts aligned child spellings, comments included
 * @returns {boolean} true when it takes one
 */
const valueChildSpace = (path, i, parts) => {
	const left = path.type(path.child(i - 1));
	const right = path.type(path.child(i));
	if (!valueComponentSpace(left, right)) return false;
	if (
		!isNumericComponent(left, NodeType) ||
		!isNumericComponent(right, NodeType)
	) {
		// A custom property reads as written, and a substitution may be a sign.
		return !(
			S._inCustomProperty &&
			[i - 1, i].some((at) => {
				const child = path.child(at);
				if (path.type(child) !== NODE_TYPE_FUNCTION) return false;
				const name = path.name(child);
				return (
					name.startsWith("--") ||
					SUBSTITUTION_FUNCTIONS.has(name.toLowerCase())
				);
			})
		);
	}
	// A kept comment parts the two already, and stays as written.
	if (
		parts !== undefined &&
		(parts[i].startsWith("/*") || parts[i - 1].endsWith("*/"))
	) {
		return false;
	}
	// The numbers of a range (`U+26-30`) touch, as its grammar takes no space.
	return !(
		i > 1 &&
		path.type(path.child(i - 2)) === NODE_TYPE_IDENT &&
		asciiCaseInsensitiveMatch(printedSource(path.child(i - 2)), "u")
	);
};

/**
 * A function's or a block's children, a separator between two numbers that touch.
 * @param {CssPath} path the function or block
 * @param {string[]} parts aligned child spellings
 * @returns {string[]} the same, or a copy with the separators in it
 */
const spaceNumbers = (path, parts) => {
	if (
		!path.within(NODE_TYPE_DECLARATION) ||
		(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration))
	) {
		return parts;
	}
	/** @type {string[] | undefined} */
	let spaced;
	for (let i = 0; i < parts.length; i++) {
		if (
			i > 0 &&
			isNumericComponent(path.type(path.child(i - 1)), NodeType) &&
			isNumericComponent(path.type(path.child(i)), NodeType) &&
			valueChildSpace(path, i, parts)
		) {
			if (spaced === undefined) spaced = parts.slice(0, i);
			spaced.push(SEP);
		}
		if (spaced !== undefined) spaced.push(parts[i]);
	}
	return spaced === undefined ? parts : spaced;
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
			(valueChildSpace(path, i, parts) ||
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
			parts[index] = beautifyNumericToken(
				foldUnit(parts[index], true),
				path,
				true
			);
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

// The functions a condition or an `@import` prelude reads by name, and the
// operators written against a parenthesis.
const CONDITION_FUNCTIONS = new Set([
	"and",
	"env",
	"layer",
	"not",
	"or",
	"scroll-state",
	"style",
	"supports",
	"url",
	"var"
]);

/**
 * A function's name as every mode prints it: lowercased, or in the spelling the
 * spec gives it (`translateX`), wherever the author's own spelling carries nothing.
 * @param {string} written the name as written
 * @param {string} name the name its escapes spell
 * @returns {string} the name to print: `written` where it keeps its case or escapes, else `name` folded
 */
const foldFunctionName = (written, name) => {
	const lower = asciiLowercaseName(name);
	if (
		!S._transforms.foldCase ||
		S._inCustomProperty ||
		S._inSubstitutedValue ||
		// A tested selector is kept as written, case included.
		S._inSupportsSelector ||
		name.startsWith("--") ||
		(S._valueDeclaration !== null && isIEFilterValue(S._valueDeclaration)) ||
		written !== name ||
		// An engine keeps the text of a condition it does not know.
		(S._valueDeclaration === null &&
			(S._inMediaConditionPrelude || S._inSupportsPrelude) &&
			!CONDITION_FUNCTIONS.has(lower) &&
			!CASE_INSENSITIVE_FUNCTIONS.has(lower))
	) {
		return written;
	}
	return CANONICAL_NAMES.get(lower) || lower;
};

/**
 * The style query a function stands for, printed as written: it compares token
 * streams (CSS Conditional 5 §5), so only its name folds.
 * @param {CssPath} path the walk's accessors, at the function
 * @param {PrintContext} writer the print context
 * @param {string} written the function's name as written
 * @param {string} name the name its escapes spell
 * @param {string} shown the name to print, its case folded
 * @returns {string | null} the function, or null when it is no style query
 */
const styleQueryText = (path, writer, written, name, shown) => {
	if (
		path.within(NODE_TYPE_DECLARATION) ||
		!S._inMediaConditionPrelude ||
		!asciiCaseInsensitiveMatch(name, "style")
	) {
		return null;
	}
	const whole = writtenWhole(path, writer, ")");
	return whole === null ? null : shown + whole.slice(written.length);
};

/**
 * A function's arguments joined with only the separators they need.
 * @param {CssPath} path the walk's accessors, at the function
 * @param {PrintContext} writer the print context
 * @param {string} name the function's name, its escapes read
 * @returns {string} the minified arguments
 */
const minifiedFunctionArguments = (path, writer, name) => {
	let inner;
	if (path.childCount() === 1) {
		// Half of all functions take one argument, which `join` would hand
		// straight back - and a trim only ever parts two of them, so no
		// universal a compound implies can stand beside anything here either.
		const only = writer.get(path.child(0));
		inner = only === SEP ? "" : only;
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
					: SELECTOR_FUNCTIONS.has(lower)
						? TRIM_COMBINATORS
						: (S._inSupportsPrelude && lower === "supports") ||
							  (S._inMediaConditionPrelude && lower === "scroll-state")
							? TRIM_CONDITIONS
							: TRIM_NOTHING;
		const parts = printedChildren(path.node, writer, 0);
		if (trim === TRIM_CONDITIONS) keepKeywordComments(parts);
		// Under test in a `@supports` condition only whitespace goes.
		if (trim === TRIM_COMBINATORS && !S._inSupportsPrelude) {
			foldPseudoNames(parts);
		}
		inner = join(parts, false, trim, false);
		// A leading `+` in An+B is a sign, not a combinator: `+ n` is no
		// argument an engine reads, and `+n` would be one.
		if (NTH_PSEUDO_FUNCTIONS.has(lower)) {
			const at = parts.findIndex((part) => part.length !== 0 && part !== SEP);
			if (parts[at] === "+" && parts[at + 1] === SEP) {
				inner = `+ ${inner.slice(1)}`;
			}
		}
		// Chrome throws out `attr( name unit )` where `attr( name unit)`
		// parses, so the space before the `)` decides whether the declaration
		// runs - `join` drops a trailing one like any other.
		if (
			parts[parts.length - 1] === SEP &&
			asciiCaseInsensitiveMatch(name, "attr")
		) {
			inner += " ";
		}
	}
	return inner;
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
 * A url-token with its `url` name lowercased, in every mode: the name matches
 * ASCII case-insensitively, but a custom property or substituted value keeps it.
 * @param {string} raw the url-token, closed
 * @returns {string} the token, its name folded
 */
const foldUrlName = (raw) => {
	if (!S._transforms.foldCase || S._inSubstitutedValue || S._inCustomProperty) {
		return raw;
	}
	const open = raw.indexOf("(");
	const name = raw.slice(0, open);
	const folded = asciiLowercaseName(name);
	return folded === name ? raw : folded + raw.slice(open);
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
				(S._inMediaConditionPrelude || CASE_INSENSITIVE_PROPERTIES.has(name)) &&
					readsAsCondition(path),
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
		const boundary = !end && i > from && valueChildSpace(path, i, fragments);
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
 * Claims the comments a node written whole holds, where they stood before edits.
 * @param {CssPath} path the accessor, at the node
 * @param {PrintContext} writer the comment owner
 * @returns {void}
 */
const takeOwnInserts = (path, writer) => {
	const span = originalComponentRange(path, path.node);
	writer.takeInserts(span[0], span[1]);
};

/**
 * Queues again the comments a node claimed, where it prints as nothing after all.
 * @param {CssPath} path the accessor
 * @param {Node} node the node
 * @param {PrintContext} writer the comment owner
 * @returns {void}
 */
const releaseInserts = (path, node, writer) => {
	const span = originalComponentRange(path, node);
	// What an edit took out with its comments stays out.
	if (writer.restoreInserts(span[0])) dropRemovedComments(writer);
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
						valueChildSpace(path, event.childIndex)) ||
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
 * Remember a custom property's value that ran to the end of input still open,
 * as printed and as the source left it, since a `}` may still follow.
 * @param {string} value the printed value
 * @param {number} to where the value ends in the source
 * @returns {void}
 */
const noteOpenCustomValue = (value, to) => {
	// The grammar leaves it open where nothing follows, as the engine keeps it.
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
};

/**
 * Whether a declaration's name folds: a property matches ASCII case-insensitively,
 * but a custom property, an ICSS key and an `@font-feature-values` name do not.
 * @param {string} meaning the property name its escapes spell
 * @returns {boolean} true when it is printed lowercase
 */
const foldsPropertyName = (meaning) =>
	S._transforms.foldCase &&
	!meaning.startsWith("--") &&
	!S._inIcssRule &&
	!S._inFeatureValuesRule;

/**
 * A declaration's name as every mode prints it, its escapes as written.
 * @param {string} name the property name as written
 * @param {string} meaning the property name its escapes spell
 * @returns {string} the name, lowercased where it folds
 */
const foldPropertyName = (name, meaning) =>
	foldsPropertyName(meaning) ? asciiLowercaseName(name) : name;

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
 * Case-sensitive equality of a source range against a literal - no slice.
 * @param {string} input source
 * @param {number} start range start
 * @param {number} end range end (exclusive)
 * @param {string} lit literal to match
 * @returns {boolean} true when the range equals `lit`
 */
const rangeEquals = (input, start, end, lit) =>
	end - start === lit.length && input.startsWith(lit, start);

/**
 * A custom property name (`<dashed-ident>`): a `--`-prefixed identifier other than bare `--`.
 * @param {string} identifier identifier
 * @returns {boolean} true when identifier is dashed, otherwise false
 */
const isDashedIdentifier = (identifier) =>
	identifier.startsWith("--") && identifier.length >= 3;

// One unescaped `<ident-token>` spelling: no escapes, whitespace or punctuation.
const SIMPLE_IDENTIFIER =
	/^-?(?:[A-Za-z_]|[\u0080-\uFFFF])(?:[\w-]|[\u0080-\uFFFF])*$/;

/**
 * Whether a string is one plain identifier, as a `@value` must be to name a class, at-rule or JS export.
 * @param {string} value candidate text, already trimmed
 * @returns {boolean} true when the whole string is one unescaped identifier
 */
const isSimpleIdentifier = (value) => SIMPLE_IDENTIFIER.test(value);

// A url-token / url-string value's escaped newlines (`url("im\<newline>g.png")`).
const STRING_MULTILINE = /\\[\n\r\f]/g;
// Leading / trailing CSS whitespace inside a quoted url value.
const TRIM_WHITE_SPACES = /(^[ \t\n\r\f]*|[ \t\n\r\f]*$)/g;
// One CSS escape: `\` + up to 6 hex digits (+ optional whitespace) or any char.
const UNESCAPE = /\\([0-9a-f]{1,6}[ \t\n\r\f]?|[\s\S])/gi;

/**
 * Normalize a url value (a url-token's content or a url string's body) into
 * the form requests are resolved from: escaped newlines removed (string form),
 * edge whitespace trimmed, CSS escapes and percent-encoding decoded
 * (`data:` URIs excepted). A decoded `%21` is escaped as `\0!`, a `!` in a file name.
 * @param {string} str url string
 * @param {boolean} isString is url wrapped in quotes
 * @returns {string} normalized url
 */
const normalizeUrl = (str, isString) => {
	// Fast paths skipping the regex engine for the common URL with no escape and
	// no edge whitespace, each guard being equivalent to the regex matching
	// nothing. The regex removes an escaped newline from a string-token url.
	if (isString && str.includes("\\")) {
		str = str.replace(STRING_MULTILINE, "");
	}

	// Remove unnecessary spaces from `url("   img.png	 ")`
	if (
		str.length !== 0 &&
		(isAsciiWhitespace(str.charCodeAt(0)) ||
			isAsciiWhitespace(str.charCodeAt(str.length - 1)))
	) {
		str = str.replace(TRIM_WHITE_SPACES, "");
	}

	// Unescape
	if (str.includes("\\")) {
		str = str.replace(UNESCAPE, (match) => {
			if (match.length > 2) {
				// CSS Syntax 3 §4.3.7: a code point, not a UTF-16 unit, and U+FFFD
				// for zero, a surrogate or one past the last.
				const code = Number.parseInt(match.slice(1).trim(), 16);
				return code === 0 ||
					(code >= 0xd800 && code <= 0xdfff) ||
					code > 0x10ffff
					? "\uFFFD"
					: String.fromCodePoint(code);
			}
			return match[1];
		});
	}

	// Char-code gate so the dominant non-`data:` url skips the regex test.
	if ((str.charCodeAt(0) | 0x20) === CC_LOWER_D && /^data:/i.test(str)) {
		return str;
	}

	if (str.includes("%")) {
		// Convert `url('%2E/img.png')` -> `url('./img.png')`
		try {
			// A raw `!` separates inline loaders; an encoded one belongs to the name.
			// A URL with a scheme has no inline loaders.
			str =
				str.includes("%21") &&
				!require("../util/URLAbsoluteSpecifier").getScheme(str)
					? str
							.split("!")
							.map((part) => escapeUrlRequest(decodeURIComponent(part), ""))
							.join("!")
					: decodeURIComponent(str);
		} catch (_err) {
			// Ignore
		}
	}

	return str;
};

/**
 * The scan behind `closePreludeAtEof`.
 * @param {string} text source text
 * @returns {string} what `closePreludeAtEof` returns
 */
const scanClosePreludeAtEof = (text) => {
	const stream = new Tokenizer(text);
	/** @type {number[]} */
	const closers = [];
	/** @type {"" | ";" | "{}"} */
	let open = "";
	for (;;) {
		const type = stream.consume().type;
		if (type === TT_EOF) break;
		if (type === TT_LEFT_CURLY_BRACKET) {
			closers.push(TT_RIGHT_CURLY_BRACKET);
		} else if (type === TT_LEFT_PARENTHESIS || type === TT_FUNCTION) {
			if (closers.length === 0 && open === "") open = "{}";
			closers.push(TT_RIGHT_PARENTHESIS);
		} else if (type === TT_LEFT_SQUARE_BRACKET) {
			if (closers.length === 0 && open === "") open = "{}";
			closers.push(TT_RIGHT_SQUARE_BRACKET);
		} else if (closers.length !== 0 && type === closers[closers.length - 1]) {
			closers.pop();
			if (closers.length === 0 && type === TT_RIGHT_CURLY_BRACKET) open = "";
		} else if (closers.length === 0) {
			if (type === TT_SEMICOLON) {
				// It ends an at-rule, but starts a top-level qualified rule's prelude.
				open = open === ";" ? "" : "{}";
			} else if (open === "" && type === TT_AT_KEYWORD) {
				open = ";";
			} else if (
				open === "" &&
				type !== TT_WHITESPACE &&
				type !== TT_CDO &&
				type !== TT_CDC
			) {
				open = "{}";
			}
		}
	}
	return open;
};

/**
 * What ends a top-level rule prelude the text runs out in (§5.4.2, §5.4.3): `;`
 * for an at-rule, an empty block for a qualified rule. Text written after it
 * would otherwise be read as more of that prelude.
 * @param {string} text source text with no comment, string or block left open
 * @returns {string} the terminator to append, or "" when no prelude is open
 * @experimental exposed as `webpack.css.syntax.parser.closePreludeAtEof`; unstable API
 */
const closePreludeAtEof = (text) =>
	outsideParse(() => scanClosePreludeAtEof(text));

/**
 * Build a `SkipOptions.types` set (drop these component-value node types from
 * value / function-arg lists) from a list of `NodeType`s. Preludes are separate
 * (`SkipOptions.selectorPrelude` / `atRulePrelude`). The caller owns the safety
 * contract: only pass types nothing reads in the intended parse. Two
 * grammar-internal caveats beyond consumer needs: dropping both `Delim` and
 * `Ident` loses `!important` detection, and dropping `SimpleBlock` loses the
 * custom-property `{}`-value check (and its subtree). Precompute once per
 * configuration and reuse across parses.
 * @param {number[]} nodeTypes component-value node types to drop
 * @returns {Uint8Array} skip-types set indexed by `NodeType`
 */
const buildSkipSet = (nodeTypes) => {
	const set = new Uint8Array(32);
	for (let i = 0; i < nodeTypes.length; i++) set[nodeTypes[i]] = 1;
	return set;
};

/** @type {import("../util/SourceProcessor").VisitedTree} */
const visitedTree = {
	nodeTypes: NodeType,
	// No parent links: an edited node's holders are kept, any other's range is.
	encloses: (node) => {
		if (isOpenRule(node)) return true;
		const current = S._walkNode;
		if (S._edited) {
			const ctx = /** @type {EditContext} */ (S._editContext);
			let holder = ctx.holderOf(current);
			// A comment in text an edit put in has none.
			while (holder && holder !== node) holder = ctx.holderOf(holder);
			return holder === node;
		}
		return (
			current !== node &&
			T._starts[node] <= T._starts[current] &&
			T._ends[current] <= T._ends[node]
		);
	},
	edits: () => {
		const ctx = S._editContext;
		return ctx !== undefined && ctx.marks !== null ? ctx : undefined;
	}
};

module.exports.A = A;
module.exports.ALL_TRANSFORMS = ALL_TRANSFORMS;
module.exports.COLUMN_FIELDS = COLUMN_FIELDS;
module.exports.COMPONENT_OTHER = COMPONENT_OTHER;
module.exports.CUSTOM_PROPERTY_CLOSERS = CUSTOM_PROPERTY_CLOSERS;
module.exports.CUSTOM_PROPERTY_OPENERS = CUSTOM_PROPERTY_OPENERS;
module.exports.CUSTOM_PROPERTY_REWRITABLE_RE = CUSTOM_PROPERTY_REWRITABLE_RE;
module.exports.DARK_PROPERTY = DARK_PROPERTY;
module.exports.EMPTY_I32 = EMPTY_I32;
module.exports.EXPONENT_LIKE_UNIT_RE = EXPONENT_LIKE_UNIT_RE;
module.exports.FLAG_MEMO_PRINTED = FLAG_MEMO_PRINTED;
module.exports.FLAG_NAME_ESCAPED = FLAG_NAME_ESCAPED;
module.exports.FLAG_PROPERTY_ID_READ = FLAG_PROPERTY_ID_READ;
module.exports.FLAG_SINGLE_VALUE = FLAG_SINGLE_VALUE;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.GRID_TEMPLATE_LONGHANDS = GRID_TEMPLATE_LONGHANDS;
module.exports.HAS_ASCII_UPPER_RE = HAS_ASCII_UPPER_RE;
module.exports.HAS_CHILD_LIST = HAS_CHILD_LIST;
module.exports.IMPORTANT = IMPORTANT;
module.exports.KEYFRAMES_AT_RULE_RE = KEYFRAMES_AT_RULE_RE;
module.exports.LENGTH_UNIT_RE = LENGTH_UNIT_RE;
module.exports.LIGHT_PROPERTY = LIGHT_PROPERTY;
module.exports.LIST_ITEMS_FLOOR = LIST_ITEMS_FLOOR;
module.exports.LIST_KIND_KEYFRAME = LIST_KIND_KEYFRAME;
module.exports.LIST_KIND_NESTED = LIST_KIND_NESTED;
module.exports.LIST_KIND_SELECTOR = LIST_KIND_SELECTOR;
module.exports.LIST_NO = LIST_NO;
module.exports.LIST_UNKNOWN = LIST_UNKNOWN;
module.exports.LIST_YES = LIST_YES;
module.exports.LONE_BACKSLASH_AT_END_REGEXP = LONE_BACKSLASH_AT_END_REGEXP;
module.exports.LONE_HEX_RE = LONE_HEX_RE;
module.exports.LONE_NUMBER_RE = LONE_NUMBER_RE;
module.exports.NAMED_LAYER_BLOCK_RE = NAMED_LAYER_BLOCK_RE;
module.exports.NAMED_LAYER_OPENER_HEAD = NAMED_LAYER_OPENER_HEAD;
module.exports.NODE_TYPE_AT_RULE = NODE_TYPE_AT_RULE;
module.exports.NODE_TYPE_BAD_STRING = NODE_TYPE_BAD_STRING;
module.exports.NODE_TYPE_BAD_URL = NODE_TYPE_BAD_URL;
module.exports.NODE_TYPE_DECLARATION = NODE_TYPE_DECLARATION;
module.exports.NODE_TYPE_DIMENSION = NODE_TYPE_DIMENSION;
module.exports.NODE_TYPE_FUNCTION = NODE_TYPE_FUNCTION;
module.exports.NODE_TYPE_HASH = NODE_TYPE_HASH;
module.exports.NODE_TYPE_IDENT = NODE_TYPE_IDENT;
module.exports.NODE_TYPE_NUMBER = NODE_TYPE_NUMBER;
module.exports.NODE_TYPE_PERCENTAGE = NODE_TYPE_PERCENTAGE;
module.exports.NODE_TYPE_QUALIFIED_RULE = NODE_TYPE_QUALIFIED_RULE;
module.exports.NODE_TYPE_RAW = NODE_TYPE_RAW;
module.exports.NODE_TYPE_SIMPLE_BLOCK = NODE_TYPE_SIMPLE_BLOCK;
module.exports.NODE_TYPE_STRING = NODE_TYPE_STRING;
module.exports.NODE_TYPE_URL = NODE_TYPE_URL;
module.exports.NODE_TYPE_WHITESPACE = NODE_TYPE_WHITESPACE;
module.exports.NO_RULE_SPANS = NO_RULE_SPANS;
module.exports.NO_SKIP_TYPES = NO_SKIP_TYPES;
module.exports.NUMERIC_RE = NUMERIC_RE;
module.exports.NodeType = NodeType;
module.exports.OWN_PRELUDE = OWN_PRELUDE;
module.exports.PAIRWISE_ITEMS = PAIRWISE_ITEMS;
module.exports.PREFERS_DARK = PREFERS_DARK;
module.exports.PRINTED_IMPORTANT_RE = PRINTED_IMPORTANT_RE;
module.exports.Part = Part;
module.exports.PrintedBlock = PrintedBlock;
module.exports.S = S;
module.exports.SEP = SEP;
module.exports.SHRINK_CAPACITY = SHRINK_CAPACITY;
module.exports.STREAM_MAX_DEPTH = STREAM_MAX_DEPTH;
module.exports.STREAM_MIN_NODES = STREAM_MIN_NODES;
module.exports.STREAM_NO_LIMIT = STREAM_NO_LIMIT;
module.exports.SyntaxParser = SyntaxParser;
module.exports.SyntaxPath = SyntaxPath;
module.exports.SyntaxTree = SyntaxTree;
module.exports.T = T;
module.exports.TRIM_COMBINATORS = TRIM_COMBINATORS;
module.exports.TRIM_CONDITIONS = TRIM_CONDITIONS;
module.exports.TRIM_MATH = TRIM_MATH;
module.exports.TRIM_NOTHING = TRIM_NOTHING;
module.exports.TRIM_SEPARATORS = TRIM_SEPARATORS;
module.exports.TakenPiece = TakenPiece;
module.exports.TreeSource = TreeSource;
module.exports.UNKEYED = UNKEYED;
module.exports.VENDOR_ITEM_PREFIX_RE = VENDOR_ITEM_PREFIX_RE;
module.exports.VENDOR_PREFIX = VENDOR_PREFIX;
module.exports.WHOLE_TEXT_SPANS = WHOLE_TEXT_SPANS;
module.exports.ZERO_LENGTH_RE = ZERO_LENGTH_RE;
module.exports.ZERO_NUMBER_RE = ZERO_NUMBER_RE;
module.exports.alphaByteText = alphaByteText;
module.exports.anyUnordered = anyUnordered;
module.exports.appendBody = appendBody;
module.exports.appendChildTexts = appendChildTexts;
module.exports.appendList = appendList;
module.exports.appendSource = appendSource;
module.exports.asciiLowercaseName = asciiLowercaseName;
module.exports.atKeyword = atKeyword;
module.exports.atKeywordNameEnd = atKeywordNameEnd;
module.exports.atKeywordOf = atKeywordOf;
module.exports.atRuleDeclaredProperties = atRuleDeclaredProperties;
module.exports.atRuleName = atRuleName;
module.exports.attributeFunctionLayout = attributeFunctionLayout;
module.exports.beautifyAttributeSelector = beautifyAttributeSelector;
module.exports.beautifyKeyword = beautifyKeyword;
module.exports.beautifyLegacyDeclaration = beautifyLegacyDeclaration;
module.exports.beautifyMediaFeature = beautifyMediaFeature;
module.exports.beautifyNumericToken = beautifyNumericToken;
module.exports.blockDeclarations = blockDeclarations;
module.exports.blockProperties = blockProperties;
module.exports.blockTokenOf = blockTokenOf;
module.exports.blocksEqual = blocksEqual;
module.exports.blocksMerge = blocksMerge;
module.exports.buildSkipSet = buildSkipSet;
module.exports.canonicalProperty = canonicalProperty;
module.exports.canonicalSelectorList = canonicalSelectorList;
module.exports.canonicalizeJoined = canonicalizeJoined;
module.exports.caseOnlyContents = caseOnlyContents;
module.exports.clearRuleEntries = clearRuleEntries;
module.exports.closeAtEof = closeAtEof;
module.exports.closePreludeAtEof = closePreludeAtEof;
module.exports.closedSource = closedSource;
module.exports.closingParenthesis = closingParenthesis;
module.exports.collapseBox = collapseBox;
module.exports.colorText = colorText;
module.exports.commentSequenceLayout = commentSequenceLayout;
module.exports.commentedValueLayout = commentedValueLayout;
module.exports.componentKind = componentKind;
module.exports.composeBlockBody = composeBlockBody;
module.exports.computeOrderMatters = computeOrderMatters;
module.exports.conditionComponentLayout = conditionComponentLayout;
module.exports.containsSubstitutionFunction = containsSubstitutionFunction;
module.exports.copyContainer = copyContainer;
module.exports.coveredByLater = coveredByLater;
module.exports.customMediaStart = customMediaStart;
module.exports.customNameOf = customNameOf;
module.exports.cutSpan = cutSpan;
module.exports.declarationBlockLayout = declarationBlockLayout;
module.exports.declarationValueLayout = declarationValueLayout;
module.exports.declarationsOf = declarationsOf;
module.exports.delimitedDocument = delimitedDocument;
module.exports.dropFamilyInitials = dropFamilyInitials;
module.exports.dropImpliedUniversalSelector = dropImpliedUniversalSelector;
module.exports.dropOverriddenDeclarations = dropOverriddenDeclarations;
module.exports.dropZeroLengthUnit = dropZeroLengthUnit;
module.exports.eachPropertyName = eachPropertyName;
module.exports.editedTree = editedTree;
module.exports.emptyCustomValue = emptyCustomValue;
module.exports.enclosingRuleScope = enclosingRuleScope;
module.exports.endOf = endOf;
module.exports.endsInLoneEscape = endsInLoneEscape;
module.exports.entryListable = entryListable;
module.exports.entryPrelude = entryPrelude;
module.exports.entrySubjectTypes = entrySubjectTypes;
module.exports.escapeIdentifier = escapeIdentifier;
module.exports.escapeName = escapeName;
module.exports.evaluateCalcSum = evaluateCalcSum;
module.exports.everyOneGone = everyOneGone;
module.exports.expandBox = expandBox;
module.exports.familySlotOf = familySlotOf;
module.exports.familySlots = familySlots;
module.exports.featureValueLayout = featureValueLayout;
module.exports.foldFunctionName = foldFunctionName;
module.exports.foldIdent = foldIdent;
module.exports.foldIdentText = foldIdentText;
module.exports.foldPreludeCase = foldPreludeCase;
module.exports.foldPropertyName = foldPropertyName;
module.exports.foldPseudoNames = foldPseudoNames;
module.exports.foldSupportsJoiners = foldSupportsJoiners;
module.exports.foldUnit = foldUnit;
module.exports.foldUrlName = foldUrlName;
module.exports.foldsAtKeyword = foldsAtKeyword;
module.exports.foldsPropertyName = foldsPropertyName;
module.exports.forgetLayersWritten = forgetLayersWritten;
module.exports.formerOffset = formerOffset;
module.exports.functionArgumentsLayout = functionArgumentsLayout;
module.exports.getCompressionPlugin = getCompressionPlugin;
module.exports.getCustomMediaPlugin = getCustomMediaPlugin;
module.exports.getCustomSelectorPlugin = getCustomSelectorPlugin;
module.exports.getDocumentTools = getDocumentTools;
module.exports.getRenamePlugin = getRenamePlugin;
module.exports.grammar = grammar;
module.exports.grammarOnComment = grammarOnComment;
module.exports.growListItems = growListItems;
module.exports.growNodeColumns = growNodeColumns;
module.exports.growSpanList = growSpanList;
module.exports.hasSpelling = hasSpelling;
module.exports.hasSubstitutionInSpan = hasSubstitutionInSpan;
module.exports.heldSubstitutions = heldSubstitutions;
module.exports.holdBySignature = holdBySignature;
module.exports.holdsInvalidSelector = holdsInvalidSelector;
module.exports.identStartsWithDashes = identStartsWithDashes;
module.exports.importMediaStart = importMediaStart;
module.exports.importantIn = importantIn;
module.exports.inBrokenValue = inBrokenValue;
module.exports.inFontFamily = inFontFamily;
module.exports.inIntegerProperty = inIntegerProperty;
module.exports.inScopePrelude = inScopePrelude;
module.exports.initialKeywordRead = initialKeywordRead;
module.exports.isAnPlusB = isAnPlusB;
module.exports.isAnonymousLayerPrelude = isAnonymousLayerPrelude;
module.exports.isAttributeSelector = isAttributeSelector;
module.exports.isClosedString = isClosedString;
module.exports.isCombinator = isCombinator;
module.exports.isCompositionValue = isCompositionValue;
module.exports.isDashedIdentifier = isDashedIdentifier;
module.exports.isFirstComponent = isFirstComponent;
module.exports.isIEFilterValue = isIEFilterValue;
module.exports.isIdentCodePoint = isIdentCodePoint;
module.exports.isImportant = isImportant;
module.exports.isJoinablePrelude = isJoinablePrelude;
module.exports.isKeyframeRule = isKeyframeRule;
module.exports.isLoneFamilyName = isLoneFamilyName;
module.exports.isNamedLayerAtRule = isNamedLayerAtRule;
module.exports.isOpaqueValue = isOpaqueValue;
module.exports.isSimpleIdentifier = isSimpleIdentifier;
module.exports.isUnterminatedUrl = isUnterminatedUrl;
module.exports.join = join;
module.exports.joinMinifiedPrelude = joinMinifiedPrelude;
module.exports.joinRuleEntries = joinRuleEntries;
module.exports.joinSlots = joinSlots;
module.exports.joinValueParts = joinValueParts;
module.exports.joinedAtRuleSpans = joinedAtRuleSpans;
module.exports.junctionText = junctionText;
module.exports.keepKeywordComments = keepKeywordComments;
module.exports.keepNodes = keepNodes;
module.exports.keyDeferredSpan = keyDeferredSpan;
module.exports.keywordUnread = keywordUnread;
module.exports.laterWriteWins = laterWriteWins;
module.exports.lendSelectorsTo = lendSelectorsTo;
module.exports.lowercaseConditionParts = lowercaseConditionParts;
module.exports.makeAdded = makeAdded;
module.exports.makeColorPart = makeColorPart;
module.exports.makeContainer = makeContainer;
module.exports.makeGroup = makeGroup;
module.exports.makeKeptNodes = makeKeptNodes;
module.exports.makeLeaf = makeLeaf;
module.exports.makePseudo = makePseudo;
module.exports.makeToken = makeToken;
module.exports.materializeList = materializeList;
module.exports.mathValueDocument = mathValueDocument;
module.exports.mayBeMergeableName = mayBeMergeableName;
module.exports.memoizeBlockBody = memoizeBlockBody;
module.exports.memoizedBlockBody = memoizedBlockBody;
module.exports.memoizedComposition = memoizedComposition;
module.exports.minifiedFunctionArguments = minifiedFunctionArguments;
module.exports.minifyColorFunction = minifyColorFunction;
module.exports.minifyNth = minifyNth;
module.exports.minifyPolarColorFunction = minifyPolarColorFunction;
module.exports.mixesBareNumberWithLength = mixesBareNumberWithLength;
module.exports.nameEndOf = nameEndOf;
module.exports.nameHoldsEscape = nameHoldsEscape;
module.exports.nameShapeSlot = nameShapeSlot;
module.exports.namedLayerOpener = namedLayerOpener;
module.exports.namesAtRule = namesAtRule;
module.exports.namesColorCall = namesColorCall;
module.exports.namesPositionalAtRule = namesPositionalAtRule;
module.exports.nearByteHalf = nearByteHalf;
module.exports.neededPrefixes = neededPrefixes;
module.exports.neededVendorCopies = neededVendorCopies;
module.exports.needsGoneEnginePseudo = needsGoneEnginePseudo;
module.exports.neverReadValue = neverReadValue;
module.exports.neverReads = neverReads;
module.exports.nextCapacity = nextCapacity;
module.exports.nodeTypeOf = nodeTypeOf;
module.exports.normalizeNumber = normalizeNumber;
module.exports.normalizeUrl = normalizeUrl;
module.exports.noteLayerBlock = noteLayerBlock;
module.exports.noteOpenCustomValue = noteOpenCustomValue;
module.exports.numberEnd = numberEnd;
module.exports.opaqueEntry = opaqueEntry;
module.exports.openRun = openRun;
module.exports.openerKey = openerKey;
module.exports.opensNestedLayer = opensNestedLayer;
module.exports.orderJoinedBody = orderJoinedBody;
module.exports.orderMatters = orderMatters;
module.exports.orderRuleList = orderRuleList;
module.exports.originalComponentRange = originalComponentRange;
module.exports.outsideParse = outsideParse;
module.exports.ownRuleSpans = ownRuleSpans;
module.exports.parseSteps = parseSteps;
module.exports.parted = parted;
module.exports.pickTransforms = pickTransforms;
module.exports.plainBlockBody = plainBlockBody;
module.exports.prefixRemovable = prefixRemovable;
module.exports.prefixScope = prefixScope;
module.exports.prefixedDeclaration = prefixedDeclaration;
module.exports.prefixedPropertyName = prefixedPropertyName;
module.exports.prefixedPropertyRemovable = prefixedPropertyRemovable;
module.exports.prefixedValueKeyword = prefixedValueKeyword;
module.exports.preludeFunctionNumericParts = preludeFunctionNumericParts;
module.exports.printedAtKeywordEnd = printedAtKeywordEnd;
module.exports.printedChildren = printedChildren;
module.exports.printedProperty = printedProperty;
module.exports.printedSource = printedSource;
module.exports.printedValue = printedValue;
module.exports.printedValueEnd = printedValueEnd;
module.exports.pseudosReadable = pseudosReadable;
module.exports.queryKeyword = queryKeyword;
module.exports.quotedTextEnd = quotedTextEnd;
module.exports.rangeAsciiCaseInsensitiveMatch = rangeAsciiCaseInsensitiveMatch;
module.exports.rangeEquals = rangeEquals;
module.exports.rangesEqual = rangesEqual;
module.exports.rawName = rawName;
module.exports.rawValue = rawValue;
module.exports.readAtRuleSpans = readAtRuleSpans;
module.exports.readContext = readContext;
module.exports.readEscapes = readEscapes;
module.exports.readParsedTree = readParsedTree;
module.exports.readableCondition = readableCondition;
module.exports.readsAll = readsAll;
module.exports.readsAllStated = readsAllStated;
module.exports.readsAsCondition = readsAsCondition;
module.exports.readsColor = readsColor;
module.exports.readsColorCall = readsColorCall;
module.exports.reconcileRun = reconcileRun;
module.exports.refuseDuringRun = refuseDuringRun;
module.exports.rekeyShrunkSpan = rekeyShrunkSpan;
module.exports.rekeySpan = rekeySpan;
module.exports.releaseColumns = releaseColumns;
module.exports.releaseInserts = releaseInserts;
module.exports.renameFunction = renameFunction;
module.exports.replaceChildren = replaceChildren;
module.exports.resumeSkippedVisitors = resumeSkippedVisitors;
module.exports.returnLent = returnLent;
module.exports.rewriteSpan = rewriteSpan;
module.exports.rootScope = rootScope;
module.exports.round = round;
module.exports.roundSignificant = roundSignificant;
module.exports.ruleEntryOf = ruleEntryOf;
module.exports.rulePrelude = rulePrelude;
module.exports.rulesOf = rulesOf;
module.exports.sameVocabulary = sameVocabulary;
module.exports.separatorAfter = separatorAfter;
module.exports.setBody = setBody;
module.exports.setBodySpelling = setBodySpelling;
module.exports.setNameSpelling = setNameSpelling;
module.exports.setRuleEntry = setRuleEntry;
module.exports.setSpelling = setSpelling;
module.exports.setValueSpelling = setValueSpelling;
module.exports.setVerbatimLeafPrinter = setVerbatimLeafPrinter;
module.exports.settleJoinedSeams = settleJoinedSeams;
module.exports.settledBody = settledBody;
module.exports.setupParse = setupParse;
module.exports.shadowPriorsOf = shadowPriorsOf;
module.exports.shortestColor = shortestColor;
module.exports.shorthandSlotsReadable = shorthandSlotsReadable;
module.exports.skipEscape = skipEscape;
module.exports.slotsUnreadable = slotsUnreadable;
module.exports.spaceForOldTokenizer = spaceForOldTokenizer;
module.exports.spaceFunctionUrl = spaceFunctionUrl;
module.exports.spaceNumbers = spaceNumbers;
module.exports.spaced = spaced;
module.exports.spanEntry = spanEntry;
module.exports.spendCustomExpansion = spendCustomExpansion;
module.exports.spendExpansion = spendExpansion;
module.exports.splitPrintedComponents = splitPrintedComponents;
module.exports.splitSelectorList = splitSelectorList;
module.exports.splitTopLevelArguments = splitTopLevelArguments;
module.exports.splitTopLevelSpaces = splitTopLevelSpaces;
module.exports.standardSpelling = standardSpelling;
module.exports.startOf = startOf;
module.exports.startsName = startsName;
module.exports.streamActivate = streamActivate;
module.exports.streamCommentGap = streamCommentGap;
module.exports.streamConsumeBlock = streamConsumeBlock;
module.exports.streamEnterRule = streamEnterRule;
module.exports.streamFinishBlock = streamFinishBlock;
module.exports.streamOnNode = streamOnNode;
module.exports.streamPublishFrame = streamPublishFrame;
module.exports.styleQueryText = styleQueryText;
module.exports.substitutionCallAt = substitutionCallAt;
module.exports.swapColumn = swapColumn;
module.exports.swapVisitorPath = swapVisitorPath;
module.exports.takeBodySpelling = takeBodySpelling;
module.exports.takeInserts = takeInserts;
module.exports.takeNameSpelling = takeNameSpelling;
module.exports.takeOwnInserts = takeOwnInserts;
module.exports.takeSpelling = takeSpelling;
module.exports.takeTree = takeTree;
module.exports.takeUnusedRule = takeUnusedRule;
module.exports.takeValueSpelling = takeValueSpelling;
module.exports.targetSupports = targetSupports;
module.exports.terminate = terminate;
module.exports.terminateIdentifier = terminateIdentifier;
module.exports.textLength = textLength;
module.exports.toLowerCaseIfNeeded = toLowerCaseIfNeeded;
module.exports.transformsFrom = transformsFrom;
module.exports.trimCssWhiteSpace = trimCssWhiteSpace;
module.exports.turnIntoGroup = turnIntoGroup;
module.exports.turnIntoToken = turnIntoToken;
module.exports.unescapeStringValue = unescapeStringValue;
module.exports.urlValue = urlValue;
module.exports.valueClasses = valueClasses;
module.exports.valueComponents = valueComponents;
module.exports.valueItemDocuments = valueItemDocuments;
module.exports.valueItems = valueItems;
module.exports.valueOf = valueOf;
module.exports.valueParts = valueParts;
module.exports.valueReadByTarget = valueReadByTarget;
module.exports.valueSupportedFrom = valueSupportedFrom;
module.exports.vendorCopyDead = vendorCopyDead;
module.exports.vendorCopyDrops = vendorCopyDrops;
module.exports.visitedTree = visitedTree;
module.exports.walkRule = walkRule;
module.exports.warnOnce = warnOnce;
module.exports.wideGamutColor = wideGamutColor;
module.exports.withPrintVisitors = withPrintVisitors;
module.exports.wouldFuseTokens = wouldFuseTokens;
module.exports.writtenWhole = writtenWhole;
