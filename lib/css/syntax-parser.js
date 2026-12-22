/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const LocConverter = require("../util/LocConverter");

const { LEGACY_PSEUDO_ELEMENTS, PREFIXED_SELECTORS } = require("./data");
const {
	A,
	DARK_PROPERTY,
	Field,
	Flag,
	KEYFRAMES_AT_RULE_RE,
	LIGHT_PROPERTY,
	NODE_TYPE_DECLARATION,
	NODE_TYPE_FUNCTION,
	NODE_TYPE_IDENT,
	NODE_TYPE_QUALIFIED_RULE,
	NODE_TYPE_SIMPLE_BLOCK,
	NODE_TYPE_WHITESPACE,
	NO_SKIP_TYPES,
	NodeType,
	Part,
	S,
	STREAM_MIN_NODES,
	STREAM_NO_LIMIT,
	SyntaxParser,
	T,
	VENDOR_PREFIX,
	asciiLowercaseName,
	blockTokenOf,
	buildSkipSet,
	closeAtEof,
	closePreludeAtEof,
	containsSubstitutionFunction,
	editedTree,
	endOf,
	endsInLoneEscape,
	escapeIdentifier,
	escapeName,
	grammar,
	growListItems,
	growNodeColumns,
	hasSubstitutionInSpan,
	identStartsWithDashes,
	isDashedIdentifier,
	isIdentCodePoint,
	isSimpleIdentifier,
	makeContainer,
	makeLeaf,
	nextCapacity,
	nodeTypeOf,
	normalizeUrl,
	parseSteps,
	pickTransforms,
	rangeAsciiCaseInsensitiveMatch,
	rangeEquals,
	readParsedTree,
	refuseDuringRun,
	returnLent,
	rulesOf,
	setBody,
	setupParse,
	skipEscape,
	streamActivate,
	streamConsumeBlock,
	streamOnNode,
	streamPublishFrame,
	takeTree,
	terminateIdentifier,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace,
	valueOf
} = require("./syntax-core");
const {
	CC_0,
	CC_ASTERISK,
	CC_COLON,
	CC_COMMA,
	CC_EQUALS_SIGN,
	CC_EXCLAMATION,
	CC_FULL_STOP,
	CC_GREATER_THAN_SIGN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LOWER_A,
	CC_LOWER_Z,
	CC_LOW_LINE,
	CC_NUMBER_SIGN,
	CC_PERCENTAGE,
	CC_PLUS_SIGN,
	CC_QUOTATION_MARK,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SOLIDUS,
	CC_SPACE,
	CC_TILDE,
	TT_AT_KEYWORD,
	TT_BAD_STRING_TOKEN,
	TT_BAD_URL_TOKEN,
	TT_CDC,
	TT_CDO,
	TT_COLON,
	TT_COMMA,
	TT_DELIM,
	TT_DIMENSION,
	TT_EOF,
	TT_FUNCTION,
	TT_HASH,
	TT_IDENTIFIER,
	TT_LEFT_CURLY_BRACKET,
	TT_LEFT_PARENTHESIS,
	TT_NUMBER,
	TT_PERCENTAGE,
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
	consumeExtraNewline,
	createToken,
	isAsciiIdentCodePoint,
	isAsciiWhitespace,
	isDigit,
	isHexDigit,
	isIdentStartCodePoint,
	isLetter,
	readToken,
	reportParseError,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { SyntaxPath, SyntaxTree, dropOverriddenDeclarations, join } from "./syntax-core.js" */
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
/** @import { ParseErrorSeverity } from "../html/syntax-parser.js" */
/** @import { DeferredEmbeddedSource as GenericDeferredEmbeddedSource } from "../util/dataURL.js" */
/** @import { VisitorFn as GenericVisitorFn, VisitorBucket as GenericVisitorBucket, VisitorMap as GenericVisitorMap, CompiledVisitorMap as GenericCompiledVisitorMap, CompiledVisitorBucket as GenericCompiledVisitorBucket, PrintContext as GenericPrintContext, TypedNodePath } from "../util/SourceProcessor.js" */
/** @import { MutableToken } from "./syntax-tokenizer.js" */
/**
 * A node reference into the struct-of-arrays AST: an integer id indexing the
 * parallel columns, read through the exported accessor `A`. Refs are only valid
 * until the next parse, which reuses the columns, so consume a tree before then.
 * @typedef {number} CssNodeRef
 */
/** @typedef {CssNodeRef} Node */
/** @typedef {CssNodeRef} Token ref to a preserved token (CSS Syntax §5.4.8) */
/** @typedef {CssNodeRef} FunctionNode ref to a function (CSS Syntax §5.4.10) */
/** @typedef {"[" | "(" | "{"} SimpleBlockToken */
/** @typedef {CssNodeRef} SimpleBlock ref to a simple block (CSS Syntax §5.4.9) */
/** @typedef {CssNodeRef} ComponentValue ref to a component value (CSS Syntax §5.4.8) */
/** @typedef {CssNodeRef} Rule ref to an at-rule or a qualified rule */
/** @typedef {CssNodeRef} Declaration ref to a declaration (CSS Syntax §5.4.6) */
/** @typedef {CssNodeRef} AtRule ref to an at-rule (CSS Syntax §5.4.2) */
/** @typedef {CssNodeRef} QualifiedRule ref to a qualified rule (CSS Syntax §5.4.3) */
/** @typedef {CssNodeRef} Stylesheet ref to a stylesheet (CSS Syntax §5.3.4) */
/**
 * @typedef {object} CssParseOptions
 * @property {((input: string, start: number, end: number) => number)=} comment optional comment-token callback (string input only); the public `parse*` entry points use it to build the `Tokenizer` so the outer parser's comment tracker still sees magic comments inside the consumed range
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError optional callback for each parse error of the tokenizer (CSS Syntax Level 3 §4) and parser (§5), with the same signature as the HTML tokenizer's; `severity` is `"error"` when EOF cuts a token or rule short and `"warning"` otherwise
 */
/**
 * @typedef {object} CssTokenCallbacks
 * @property {((input: string, token: MutableToken) => void)=} token each token but a comment, as `readToken` fills it; the object is reused, so read it before returning
 * @property {((input: string, start: number, end: number, dataStart: number, dataEnd: number) => void)=} comment each comment, with its text's range (to the end where it is not closed)
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError each parse error the tokenizer (CSS Syntax Level 3 §4) finds, as `CssParseOptions` has it
 */
/**
 * @typedef {GenericVisitorFn<CssPath>} VisitorFn
 * @typedef {GenericVisitorBucket<CssPath>} VisitorBucket
 * @typedef {GenericVisitorMap<CssPath>} VisitorMap
 * @typedef {GenericCompiledVisitorMap<CssPath>} CompiledVisitorMap
 * @typedef {(path: CssPath, writer: PrintContext) => void} PrintVisitor a plugin's visitor, run as a node prints
 * @typedef {{ enter: PrintVisitor[], exit: PrintVisitor[] }} PrintVisitorBucket
 * @typedef {PrintVisitorBucket[]} PrintVisitorMap a sparse array indexed by node type
 * @typedef {{ body: string, items: Node[], texts: string[] }} BlockBody a block's body, with its items and their printed texts
 */
/**
 * What the minifying printer may rewrite. Every entry is on unless it is
 * `false`, so a document one transform breaks can still be minified by the rest.
 * @typedef {object} CssTransformOptions
 * @property {boolean=} colorFallbacks write a color the target cannot read as an extra declaration before it, in a spelling it does read
 * @property {boolean=} lowerUnsupported write a spelling the target cannot read as one it can - the same value, said another way
 * @property {boolean=} foldCase write a name that matches ASCII case-insensitively - an at-rule, property, pseudo, function, unit or keyword - in lowercase
 * @property {boolean=} rewriteEscapes write an escaped identifier the shortest way that names it, wherever it stands
 * @property {(boolean | "all" | "some" | string | RegExp | ((comment: string) => boolean))=} comments which comments survive: `"some"` (the minify default) the ones that carry something, `true` / `"all"` (the beautify default) every one, `false` none, or the ones a pattern matches / a predicate accepts, over the comment's own text
 * @property {boolean=} customMedia write the query a `@custom-media` names wherever a condition asks for it, and drop the rule that named it
 * @property {boolean=} customSelectors write the selector list a `@custom-selector` names as `:is(...)` wherever a selector asks for it, and drop the rule that named it
 * @property {boolean=} rebaseZIndex write the positive `z-index` levels the stylesheet uses as `1`, `2`, ... in the order they stack; off by default, since a level set elsewhere stacks against the old ones
 * @property {boolean=} renameKeyframes give each `@keyframes` the stylesheet defines a shorter name, and write that name wherever an `animation` value names it; off by default, since a name read elsewhere is no longer defined
 * @property {boolean=} mergeLonghands write a family of longhands as the one shorthand that sets them
 * @property {boolean=} mergeRules join rules that print the same block, at-rules that share a prelude, and a named `@layer` block a later sibling opens again
 * @property {boolean=} normalizeQuotes normalize a string's, `url()`'s, font family's and attribute value's quoting
 * @property {boolean=} reduceFunctions compute a call into the shorter call naming the same value (`calc()` and the math functions, transforms, gradients, easing functions, filters)
 * @property {boolean=} removeDeadRules drop a rule or declaration nothing can read: an empty rule, and one an identical later one supersedes
 * @property {boolean=} reorderDeclarations print a style rule's declarations in one order by family, so blocks setting the same things read alike; only declarations whose order nothing can see move
 * @property {boolean=} rewriteDirSelector write a `:dir()` the target cannot read as the `[dir]` attribute selector, which reads the attribute rather than the directionality an element may inherit
 * @property {boolean=} shortenColors write each color in the shortest spelling of the same value
 * @property {boolean=} shortenMediaQueries write a media feature in its range spelling and collapse an `and` of two into the interval
 * @property {boolean=} shortenNumbers write each number in its shortest equal spelling
 * @property {boolean=} shortenSelectors rewrite a selector into a shorter equal one
 * @property {boolean=} shortenValues write a value the shortest way its property's own grammar allows
 */
/**
 * @typedef {object} CssProcessOptions
 * @property {number=} printWidth preferred beautify line width (default 80)
 * @property {number=} tabWidth spaces per beautify indentation level (default 2)
 * @property {LocConverter=} locConverter shared loc converter (default a fresh one over the input)
 * @property {CssParseOptions["parseError"]=} parseError optional callback for each parse error, as the `parseA*` entry points report it; its offsets are into the preprocessed input `locConverter` reads
 * @property {boolean=} recurseBlocks walk into block bodies' nested rules (default true); ignored while printing, as `skip` is, since a block is printed from the children it would leave unread
 * @property {("stylesheet" | "block-contents")=} as which top-level production to consume the source as: `"stylesheet"` (default) or `"block-contents"` (a block's contents, e.g. an HTML `style` attribute)
 * @property {boolean=} tree parse once and hand back the whole tree, which `process` then walks or prints in place of a source; parsed as the print these options name would parse it, so print it with the same `mode` and `declareCharset`. The caller releases it
 * @property {SkipOptions=} skip what the grammar may leave un-materialized to go faster - safe only for parts nothing reads in the active parse; default skip nothing. Ignored while printing (`mode`), which needs every node
 * @property {string=} source name of the input in the emitted source map (`sources[0]` / `file`); only read while printing
 * @property {string=} content the input's contents for the map's `sourcesContent`; only read while printing
 * @property {CssEnvironment=} environment what the target can read (the CSS entries of `output.environment`), so a spelling it would not understand is never reached for; only read while printing, and an absent entry means the modern spelling is available
 * @property {boolean=} declareCharset open the stylesheet with `@charset "UTF-8"` exactly when its output holds a non-ASCII character, so it is read as UTF-8 wherever it is served, and write a string's hex escape of a character past U+FFFF as the character, which costs fewer bytes once compressed; for a stylesheet that is a file of its own, as `@charset` is read only as one's opening bytes. Off by default, and only read while printing
 * @property {("auto" | "always" | false)=} charset `"always"` when it is read in UTF-16 unless told, so `@charset "UTF-8"` is written whatever it holds; `false` when the stylesheet is read as UTF-8 wherever it is served, so no `@charset` is written for it and a string's hex escape of a character past U+FFFF is written as the character, as `declareCharset` writes it. `"auto"` by default, and only read while printing
 * @property {boolean=} convertLengthUnits rewrite a length into a shorter unit it is exactly equal in (`16px` -> `1pc`); off by default because it earns nothing once the asset is compressed, and only read while printing. A time is always rewritten
 * @property {boolean=} convertApproximateColors write a polar or Lab color as the nearest hex even where that hex only approximates it: a channel too near a `.5` boundary for two engines to round it alike, and a color outside the sRGB gamut, which hex can only clip. Off by default, and only read while printing; a space engines read through transfers of their own (`a98-rgb`, `prophoto-rgb`) is left alone either way
 * @property {boolean=} mergeDistantRules give a rule the selectors of a later one printing the same block, a rule the declarations of a later one under the same selectors, and an at-rule the block of a later one stating the same condition, past the rules between them; off by default, since it reorders the cascade and is sound only where nothing between declares what the block being moved does for an element it can match - a condition between counting for what its own rules declare
 * @property {boolean=} dropOverriddenDeclarations drop a declaration a later one in the same block overrides even where no target is selected, wherever Chromium, Gecko and WebKit each read the later value; off by default, and only read while printing. With a `browserslist` selection the drop is already made wherever every browser it names is known to read the later value, so this widens the case where no target is selected - a selection naming a browser the tables do not cover still answers for the whole of it
 * @property {boolean=} rewriteCustomProperties shorten a custom property's value the way any other value is shortened (`--x:#ffffff` -> `#fff`); off by default because `getPropertyValue()` hands that text back, and only read while printing. What it may rewrite is what any other value's tokens may be, a color in a substitution's fallback included - that being the property's value rather than the function's own argument
 * @property {number=} initialIndent spaces before generated beautify lines when embedded (default 0)
 * @property {EmbeddedSourceRenderer=} renderEmbeddedSource renders source this stylesheet embeds: the payload of a `url()` `data:` URL whose media type names a language webpack knows (SVG, CSS, HTML, JSON, JavaScript). Absent, a data URL is emitted exactly as written
 * @property {{ [name: string]: string }=} pseudoClasses each pseudo-class to write as a class instead (`{ "focus-visible": "focus-visible" }`), so a script can apply it where the engine does not. Only read while printing
 * @property {string[]=} unusedSymbols names a whole-project analysis found unused, which the print takes out: a bare name is a class, an id and an `@keyframes` name, and a `--`-prefixed one is a custom property. Only read while printing
 * @property {CssTransformOptions=} transforms which of the meaning-preserving rewrites the minifying print makes; each is on unless it is `false`
 * @property {DeferredEmbeddedSource[]=} deferEmbeddedSource collects what `renderEmbeddedSource` would be offered instead of offering it, for a caller whose renderer is asynchronous: the print leaves a marker for each and `finish` puts the answers in their place, so one parse serves both. Takes precedence over `renderEmbeddedSource`
 * @property {((message: string) => void)=} warning called with what the print left undone where writing it out would have grown the output past a bound on the input's size: rules nested past that are left nested, prefixed copies past it are not written, and `@custom-media` and `@custom-selector` names past it are left as written. Only read while printing
 * @property {boolean=} closeAtEnd close a custom property's value the input ran out in, which is otherwise left open as the engine keeps it, for output that text is appended to (as a minimizer's banner is). Only read while printing
 * @property {((offer: Omit<DeferredEmbeddedSource, "build">) => string | undefined)=} embeddedAnswers what a print before this one was answered for each offer, which `processAsync` passes where an answer overturned a choice made without it: whether `@charset` is written is decided with them
 */
/**
 * The environment the stylesheet is built for. Every CSS ability the printer
 * reaches for is read off this selection, so nothing states one separately.
 * @typedef {object} CssEnvironment
 * @property {string[]=} browsers the browserslist selection (`["chrome 100", "safari 15"]`), so vendor prefixes and every spelling a target has to be able to read are decided for exactly these browsers; absent leaves prefixes untouched and assumes every ability
 * @property {boolean=} vendorPrefixes whether prefixes are written at all; false leaves them alone while the selection still decides which spellings a target reads
 */
/**
 * `CssProcessOptions.skip`: two independent axes, so each reads unambiguously.
 * @typedef {object} SkipOptions
 * @property {Uint8Array=} types component-value node types to drop from declaration value / function-arg lists (indexed by `NodeType`, 1 = skip; build with `buildSkipSet`)
 * @property {boolean=} selectorPrelude drop qualified-rule (selector) preludes - the rule and its block are still produced (default false)
 * @property {boolean=} atRulePrelude drop at-rule preludes - the at-rule and its block are still produced (default false)
 */
/** @typedef {GenericCompiledVisitorBucket<CssPath>} CompiledVisitorBucket */
/**
 * What the CSS printer may be told, on top of the `mode` every language has -
 * the printing slice of `CssProcessOptions`, named once so nothing outside CSS
 * has to enumerate it.
 * @typedef {Pick<CssProcessOptions, "environment" | "declareCharset" | "charset" | "convertLengthUnits" | "convertApproximateColors" | "dropOverriddenDeclarations" | "mergeDistantRules" | "rewriteCustomProperties" | "renderEmbeddedSource" | "deferEmbeddedSource" | "embeddedAnswers" | "closeAtEnd" | "warning" | "transforms" | "unusedSymbols" | "pseudoClasses">} CssPrintOptions
 */
/** @typedef {GenericPrintContext<CssPath, Node, CssPrintOptions>} PrintContext */
/**
 * One alternative of a `@custom-media` query, read as what it can be written as:
 * `true` / `false`, a bare condition, a media type with the conditions after it
 * (`negated` where a `not` turns the whole query), or none of these.
 * @typedef {object} CustomMediaAlternative
 * @property {"true" | "false" | "condition" | "typed" | "negated" | "other"} kind what it is
 * @property {string[]} prefix `only` where written before the media type
 * @property {string} type the media type
 * @property {string[]} tokens the condition's tokens
 * @property {string[]} written every token, as written
 */
/**
 * The CSS path, the single argument every visitor receives. `A` is the same
 * object, for reads outside a walk with the node passed in.
 * @typedef {SyntaxPath} CssPath
 */
/** @typedef {1 | 2 | 3 | 4} CssListField a list `Field` */
/** @typedef {1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22} CssComponentValueType a component value's `NodeType` */
/**
 * CSS's parts by node type, which type each visitor's path; every CSS `Field`
 * is a list.
 * @typedef {{
 * types: CssNodeType,
 * field: CssListField,
 * flag: typeof Flag.important | typeof Flag.integer | typeof Flag.id,
 * part: 1 | 2 | 3,
 * text: 1 | 2 | 3,
 * fields: { 1: never, 2: 2, 3: never, 4: never, 5: never, 6: never, 7: never, 8: never, 9: never, 10: never, 11: never, 12: never, 13: never, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: 2, 23: 2, 24: 1 | 3 | 4, 25: 1 | 3 | 4, 26: 4, 27: never, 28: never },
 * flags: { 1: never, 2: never, 3: never, 4: typeof Flag.id, 5: never, 6: never, 7: never, 8: never, 9: never, 10: typeof Flag.integer, 11: typeof Flag.integer, 12: typeof Flag.integer, 13: never, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: never, 23: typeof Flag.important, 24: never, 25: never, 26: never, 27: never, 28: never },
 * parts: { 1: never, 2: typeof Part.name, 3: typeof Part.name, 4: typeof Part.name, 5: typeof Part.value, 6: typeof Part.value, 7: typeof Part.value, 8: never, 9: never, 10: typeof Part.value, 11: typeof Part.value, 12: typeof Part.name | typeof Part.value, 13: never, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: never, 23: typeof Part.name | typeof Part.value, 24: typeof Part.name | typeof Part.block, 25: typeof Part.block, 26: never, 27: never, 28: never },
 * texts: { 1: never, 2: typeof Part.name, 3: typeof Part.name, 4: typeof Part.name, 5: typeof Part.value, 6: typeof Part.value, 7: typeof Part.value, 8: never, 9: never, 10: typeof Part.value, 11: typeof Part.value, 12: typeof Part.name | typeof Part.value, 13: never, 14: never, 15: never, 16: never, 17: never, 18: never, 19: never, 20: never, 21: never, 22: never, 23: typeof Part.name | typeof Part.value, 24: typeof Part.name | typeof Part.block, 25: typeof Part.block, 26: never, 27: never, 28: never },
 * items: { [field: number]: number, 1: CssComponentValueType, 2: CssComponentValueType, 3: 23, 4: 24 | 25 },
 * }} CssParts
 */
/**
 * The path a visitor of node type `T` receives, with the run's state `S`.
 * @template [T=number]
 * @template [S=undefined]
 * @typedef {TypedNodePath<CssPath, Node, CssParts, T, S>} CssNodePath
 */
/**
 * A visitor map whose each visitor's path is typed by its node type and run state.
 * @template [S=undefined]
 * @typedef {{
 * 1?: GenericVisitorBucket<CssNodePath<1, S>>,
 * 2?: GenericVisitorBucket<CssNodePath<2, S>>,
 * 3?: GenericVisitorBucket<CssNodePath<3, S>>,
 * 4?: GenericVisitorBucket<CssNodePath<4, S>>,
 * 5?: GenericVisitorBucket<CssNodePath<5, S>>,
 * 6?: GenericVisitorBucket<CssNodePath<6, S>>,
 * 7?: GenericVisitorBucket<CssNodePath<7, S>>,
 * 8?: GenericVisitorBucket<CssNodePath<8, S>>,
 * 9?: GenericVisitorBucket<CssNodePath<9, S>>,
 * 10?: GenericVisitorBucket<CssNodePath<10, S>>,
 * 11?: GenericVisitorBucket<CssNodePath<11, S>>,
 * 12?: GenericVisitorBucket<CssNodePath<12, S>>,
 * 13?: GenericVisitorBucket<CssNodePath<13, S>>,
 * 14?: GenericVisitorBucket<CssNodePath<14, S>>,
 * 15?: GenericVisitorBucket<CssNodePath<15, S>>,
 * 16?: GenericVisitorBucket<CssNodePath<16, S>>,
 * 17?: GenericVisitorBucket<CssNodePath<17, S>>,
 * 18?: GenericVisitorBucket<CssNodePath<18, S>>,
 * 19?: GenericVisitorBucket<CssNodePath<19, S>>,
 * 20?: GenericVisitorBucket<CssNodePath<20, S>>,
 * 21?: GenericVisitorBucket<CssNodePath<21, S>>,
 * 22?: GenericVisitorBucket<CssNodePath<22, S>>,
 * 23?: GenericVisitorBucket<CssNodePath<23, S>>,
 * 24?: GenericVisitorBucket<CssNodePath<24, S>>,
 * 25?: GenericVisitorBucket<CssNodePath<25, S>>,
 * 26?: GenericVisitorBucket<CssNodePath<26, S>>,
 * 27?: GenericVisitorBucket<CssNodePath<27, S>>,
 * 28?: GenericVisitorBucket<CssNodePath<28, S>>,
 * }} CssVisitorMap
 */
/** @typedef {(typeof NodeType)[keyof typeof NodeType]} CssNodeType a `NodeType` member */

// The opening bracket types (7..9) and their closers (10..12) are laid out so a
// closer is always `opener + 3`, which `consumeASimpleBlock` uses directly. The
// block char is a dense array indexed by the offset from `TT_LEFT_PARENTHESIS`.
/** @type {SimpleBlockToken[]} */
const BLOCK_TOKEN_CHAR = ["(", "[", "{"];
const NODE_TYPE_URL = NodeType.Url;
const NODE_TYPE_DELIM = NodeType.Delim;
const NODE_TYPE_COLON = NodeType.Colon;

// Spec "Assert: ..." preconditions are comments only (callers satisfy them); a future `strict` option could reinstate them as throws.

// Lexer-token-type to AST-node-type map. One `makeLeaf` call site, rather than
// a ~20-case switch allocating in each arm, keeps V8 monomorphic - the switch
// form showed up as generic stubs in profiles. URL carries extra state.
const ttToNodeType = new Uint8Array(27);
ttToNodeType[TT_WHITESPACE] = NodeType.Whitespace;
ttToNodeType[TT_IDENTIFIER] = NodeType.Ident;
ttToNodeType[TT_STRING] = NodeType.String;
ttToNodeType[TT_DELIM] = NodeType.Delim;
ttToNodeType[TT_NUMBER] = NodeType.Number;
ttToNodeType[TT_PERCENTAGE] = NodeType.Percentage;
ttToNodeType[TT_DIMENSION] = NodeType.Dimension;
ttToNodeType[TT_HASH] = NodeType.Hash;
ttToNodeType[TT_AT_KEYWORD] = NodeType.AtKeyword;
ttToNodeType[TT_BAD_STRING_TOKEN] = NodeType.BadString;
ttToNodeType[TT_BAD_URL_TOKEN] = NodeType.BadUrl;
ttToNodeType[TT_COLON] = NodeType.Colon;
ttToNodeType[TT_COMMA] = NodeType.Comma;
ttToNodeType[TT_SEMICOLON] = NodeType.Semicolon;
ttToNodeType[TT_RIGHT_PARENTHESIS] = NodeType.RightParenthesis;
ttToNodeType[TT_RIGHT_SQUARE_BRACKET] = NodeType.RightSquareBracket;
ttToNodeType[TT_RIGHT_CURLY_BRACKET] = NodeType.RightCurlyBracket;
ttToNodeType[TT_CDO] = NodeType.CDO;
ttToNodeType[TT_CDC] = NodeType.CDC;

// Scratch content-list pool: a container's value or prelude is built in a plain
// array, then sealed into the flat value buffer by `setValue`, which returns it
// to the pool. A list that is never sealed simply falls out of the pool.
/** @type {Mutable<Node[][]>} */
const listPool = [];

/**
 * Let go of the spare node lists once a run ends.
 * @returns {void}
 */
const clearListPool = () => {
	listPool.length = 0;
};
/**
 * Whether a streamed block past its threshold keeps collecting declarations:
 * the longhand merge needs every one at once, until a child rule gives it up.
 * @param {number} ruleCount the child rules the block holds so far
 * @returns {boolean} whether to raise the threshold rather than publish the frame
 */
const streamKeepsDeclarations = (ruleCount) =>
	S._stream.writer !== undefined && ruleCount === 0;

/**
 * A scratch content list: one the pool holds, or a new one.
 * @returns {Node[]} an empty list the caller owns until `setValue` seals it
 */
const takeList = () =>
	listPool.length > 0
		? /** @type {Node[]} */ (listPool.pop())
		: /** @type {Node[]} */ ([]);
// Module-level constants (not per-parse closures), so each consume-algorithm
// call site keeps one function identity and stays monomorphic.
/** @type {(start: number, end: number, contentStart: number, contentEnd: number) => Node} */
const makeUrl = (start, end, cs, ce) => {
	const r = makeLeaf(NodeType.Url, start, end);
	T._aux0[r] = cs;
	T._aux1[r] = ce;
	return r;
};
/** @type {(start: number) => Node} */
const makeStylesheet = (start) =>
	makeContainer(NodeType.Stylesheet, start, start);
// Workaround node (see `NodeType.Raw`) from a non-whitespace token's start,
// trimmed of the trailing whitespace the block's own separators already cover -
// but for one after a lone `\` or ending a bad string: either swallows the rest.
/** @type {(start: number, end: number) => Node} */
const makeRaw = (start, end) => {
	let to = end;
	while (isAsciiWhitespace(S._input.charCodeAt(to - 1))) to--;
	if (to < end) {
		if (endsInLoneEscape(S._input.slice(start, to))) {
			to++;
		} else {
			const newline = badStringNewline(start, end);
			if (newline !== -1) to = newline + 1;
		}
	}
	const raw = makeLeaf(NodeType.Raw, start, to);
	// Raw nodes stand in rule lists, whose kept-tree replay reads this slot.
	T._bodyIdx[raw] = 0;
	return raw;
};
// name / nameStart are derived from start + nameEnd; only nameEnd is stored.
/** @type {(r: Node, nameStart: number, nameEnd: number) => void} */
const setName = (r, ns, ne) => {
	T._aux0[r] = ne;
};
/** @type {(r: Node, v: number) => void} */
const setEnd = (r, v) => {
	T._ends[r] = v;
};
// `blockEnd` is not stored: for a block rule the parser sets `end` to the
// block end right after this (so `A.blockEnd` reads `end`); a `-1` blockStart
// marks the no-block forms, where `blockEnd` derives to `-1`.
/** @type {(r: Node, blockStart: number) => void} */
const setBlock = (r, bs) => {
	T._aux1[r] = bs;
};
/** @type {(r: Node) => void} */
const setImportant = (r) => {
	T._flags[r] |= Flag.important;
};
/**
 * A simple block's token, derived from its opening character on read.
 * @param {Node} r the block
 * @param {SimpleBlockToken} ch its token
 * @returns {void}
 */
const setToken = (r, ch) => {};
/**
 * Seals a container's finished list into the flat value buffer.
 * @param {Node} r the container
 * @param {Mutable<Node[]>} list its items, moved in and handed back to the pool
 * @returns {void}
 */
const setValue = (r, list) => {
	// Seal the finished list: copy its refs into the flat buffer and hand the
	// scratch array back to the pool. The caller never touches `list` again.
	const len = list.length;
	// Empty seal (common in non-modules skip mode, where value/prelude leaves are
	// dropped): `makeContainer` already left `_listLengths` at 0, so skip the flat
	// writes entirely and just recycle the scratch array.
	if (len !== 0) {
		const i = r;
		const start = T._listItemTop;
		if (start + len > T._listItems.length) growListItems(start + len);
		/** @type {MutablyBorrowed<Int32Array<ArrayBuffer>>} */
		const items = T._listItems;
		// Copied by popping, last first, which empties it on the way: `length = 0`
		// drops the array's backing store, so every pooled list reallocates one
		// on its next push.
		for (let k = start + len - 1; k >= start; k--) {
			items[k] = /** @type {Node} */ (list.pop());
		}
		T._listItemTop = start + len;
		T._listStarts[i] = start;
		T._listLengths[i] = len;
	}
	listPool.push(list);
};

/**
 * Seal the children a block left on `_childStack` from `base` up into a body
 * record (see `_bodyIdx`), as `setValue` seals a value, and take them off the
 * stack. A block holding rules splits them from its declarations.
 * @param {number} base where the block's children start on the stack
 * @param {number} top where they end
 * @param {number} ruleCount how many of them are rules
 * @returns {void}
 */
const sealBody = (base, top, ruleCount) => {
	const count = top - base;
	const start = T._listItemTop;
	S._childTop = base;
	if (start + 2 + count > T._listItems.length) {
		growListItems(start + 2 + count);
	}
	/** @type {MutablyBorrowed<Int32Array<ArrayBuffer>>} */
	const items = T._listItems;
	const stack = S._childStack;
	items[start] = ruleCount;
	items[start + 1] = count - ruleCount;
	if (ruleCount === 0) {
		for (let k = 0; k < count; k++) items[start + 2 + k] = stack[base + k];
	} else {
		let decl = start + 2;
		let rule = decl + count - ruleCount;
		for (let k = base; k < top; k++) {
			const id = stack[k];
			if (T._types[id] === NODE_TYPE_DECLARATION) items[decl++] = id;
			else items[rule++] = id;
		}
	}
	T._listItemTop = start + 2 + count;
	S._bcBody = start;
};

/**
 * Grow `_childStack` to hold at least one more declaration.
 * @returns {void}
 */
const growChildStack = () => {
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const next = new Int32Array(nextCapacity(S._childStack.length || 256));
	next.set(S._childStack);
	S._childStack = next;
};
/** @type {(r: Node) => number} */
const nodeStartOf = (r) => T._starts[r];
/** @type {(r: Node) => string} */
const nodeValueOf = (r) => valueOf(r);
/** @type {(r: Node) => SimpleBlockToken} */
const nodeTokenOf = (r) =>
	/** @type {SimpleBlockToken} */ (S._input[T._starts[r]]);
// A container's value, a rule's prelude, and a stylesheet's rules all seal into
// the one content-list writer, so `setPrelude` / `setRules` are named views of
// `setValue` that keep the consume algorithms reading in spec terms.
const setPrelude = setValue;
const setRules = setValue;

/**
 * Materialize a single non-block, non-function lexer token as its leaf AST node - the spec's "consume a token" result (§5.4.8 "anything else"), preserving stray closers / CDO / CDC.
 * @param {Borrowed<MutableToken>} t token from the lexer
 * @returns {Node} the leaf token node
 */
const tokenToNode = (t) => {
	const tt = t.type;
	// URL is the only leaf with own state (its content range); all others are a
	// plain leaf whose node type comes from the map.
	if (tt === TT_URL) {
		return makeUrl(t.start, t.end, t.contentStart, t.contentEnd);
	}
	return makeLeaf(ttToNodeType[tt], t.start, t.end);
};

/**
 * Preprocess the input stream, CSS Syntax 3
 * [§3.3](https://drafts.csswg.org/css-syntax/#input-preprocessing): a NUL
 * stands for the replacement character, which - unlike a NUL - is an ident code
 * point, so `a\0b` is the one identifier `a\uFFFDb` rather than three tokens.
 * @param {string} input source text
 * @returns {string} the text the tokenizer reads
 */
const preprocessInputStream = (input) =>
	// WHY: §3.3 names surrogates alongside NUL, and they are left as written.
	// A lone one is an ident code point here, so it tokenizes to the same stream
	// the replacement character does - measured over every context one can sit
	// in - and encoding the asset as UTF-8 writes it out as that character. The
	// range test that would find one costs 3% of the walk, for no difference.
	!input.includes("\0") ? input : input.replace(/\0/g, "\uFFFD");

/**
 * Normalize a `parse*` entry point's first argument into a `Tokenizer`
 * (CSS Syntax §9 "normalize into a token stream"). An existing `Tokenizer`
 * is returned as-is (consumed from its current position - it already carries
 * the shared `LocConverter` and comment hook), so `pos` / `onComment` are
 * ignored. A raw source string is tokenized from `pos` with a fresh
 * `LocConverter`; pass a `Tokenizer` instead to share one converter across
 * sub-parses.
 * @overload
 * @param {string} input source string
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {((input: string, start: number, end: number) => number)=} onComment comment callback (string input only)
 * @returns {Tokenizer} the stream to consume from
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {((input: string, start: number, end: number) => number)=} onComment comment callback (string input only)
 * @returns {Tokenizer} the stream to consume from
 */
/**
 * @overload
 * @param {string | Tokenizer} input source string or an existing stream
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {((input: string, start: number, end: number) => number)=} onComment comment callback (string input only)
 * @returns {Tokenizer} the stream to consume from
 */
/**
 * @param {string | Tokenizer} input source string or an existing stream
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {((input: string, start: number, end: number) => number)=} onComment comment callback (string input only)
 * @returns {Tokenizer} the stream to consume from
 */
const normalizeIntoTokenStream = (input, pos, onComment) =>
	typeof input === "string" ? tokenizerOf(input, pos, onComment) : input;

/**
 * A fresh `Tokenizer` over a source string, from `pos`.
 * @param {string} input source string
 * @param {number=} pos start byte offset (default `0`)
 * @param {((input: string, start: number, end: number) => number)=} onComment comment callback
 * @returns {Tokenizer} the stream to consume from
 */
const tokenizerOf = (input, pos, onComment) => {
	// The replacement is one code unit for one, so every offset a caller already
	// holds - a `LocConverter` among them - still names what it named.
	const text = preprocessInputStream(input);
	// Not `S`: a comment hook may start another parse of a string, which would
	// reset the stream this one reads.
	return new Tokenizer(
		text,
		pos || 0,
		new LocConverter(text, "css"),
		onComment
	);
};

// === Parser entry points (CSS Syntax Level 3 §5.3) ===

// Each `parseA*` wraps a `consumeA*` algorithm from §5.4, taking raw source and
// a start position in place of the spec's "normalize into a token stream". The
// split mirrors tabatkins/parse-css, `consume*` driving the tokenizer.

/**
 * Read a stylesheet's tokens from `pos` to its end, as `readToken` does, and
 * hand each one, comment and tokenizer parse error to its callback.
 * @experimental exposed as `webpack.css.syntax.parser.tokenize`; unstable API
 * @param {string} input source text
 * @param {number=} pos where to start reading
 * @param {CssTokenCallbacks=} callbacks what to call for each token, comment and parse error
 * @returns {number} where reading stopped
 */
const tokenize = (input, pos = 0, callbacks = {}) => {
	const { token, comment, parseError } = callbacks;
	// A call from inside a parse, as a visitor makes one, reports to its own
	// callback and leaves the running parse's errors as they were.
	const outerParseError = S._parseError;
	const outerSeen = S._parseErrorsSeen;
	S._parseError = parseError;
	S._parseErrorsSeen = new Set();
	try {
		const t = createToken();
		while (readToken(input, pos, t) !== undefined) {
			const { start, end } = t;
			if (t.type !== TokenType.Comment) {
				if (token !== undefined) token(input, t);
			} else if (comment !== undefined) {
				const closed =
					end - start >= 4 &&
					input.charCodeAt(end - 2) === CC_ASTERISK &&
					input.charCodeAt(end - 1) === CC_SOLIDUS;
				comment(input, start, end, start + 2, closed ? end - 2 : end);
			}
			pos = end;
		}
	} finally {
		S._parseError = outerParseError;
		S._parseErrorsSeen = outerSeen;
	}
	return pos;
};

/**
 * Parse a stylesheet, CSS Syntax Level 3
 * [§5.3.4](https://drafts.csswg.org/css-syntax/#parse-stylesheet).
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Stylesheet} the parsed stylesheet
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Stylesheet} the parsed stylesheet
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Stylesheet} the parsed stylesheet
 */
const parseAStylesheet = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseAStylesheet");
	// 1. If input is a byte stream for a stylesheet, decode bytes from input, and set input to the result.
	// 2. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 3. Create a new stylesheet, with its location set to location (or null, if location was not passed).
		const start = ts.next().start;
		const stylesheet = makeStylesheet(start);
		// 4. Consume a stylesheet's contents from input, and set the stylesheet's rules to the result.
		setRules(stylesheet, consumeAStylesheetsContents(ts));
		setEnd(stylesheet, ts.next().start);
		// 5. Return the stylesheet.
		return stylesheet;
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a stylesheet's contents, CSS Syntax Level 3
 * [§5.3.5](https://drafts.csswg.org/css-syntax/#parse-stylesheets-contents) -
 * the top-level rule list via `consumeAStylesheetsContents` (§5.4.1): top-level
 * declarations are parse errors (never produced) and top-level CDO (`<!--`) /
 * CDC (`-->`) tokens are discarded.
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule[]} top-level rules
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule[]} top-level rules
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule[]} top-level rules
 */
const parseAStylesheetsContents = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseAStylesheetsContents");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Consume a stylesheet's contents from input, and return the result.
		return consumeAStylesheetsContents(ts);
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a block's contents, CSS Syntax Level 3
 * [§5.3.6](https://drafts.csswg.org/css-syntax/#parse-block-contents).
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only; just past the opening `{`, or 0)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {{ decls: Declaration[], rules: Rule[] }} block decls + rules
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only; just past the opening `{`, or 0)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {{ decls: Declaration[], rules: Rule[] }} block decls + rules
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only; just past the opening `{`, or 0)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {{ decls: Declaration[], rules: Rule[] }} block decls + rules
 */
const parseABlocksContents = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseABlocksContents");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Consume a block's contents from input, and return the result.
		return consumeABlocksContents(ts);
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a rule, CSS Syntax Level 3
 * [§5.3.7](https://drafts.csswg.org/css-syntax/#parse-rule) - discards leading
 * whitespace, consumes one at-rule / qualified rule, and requires only trailing
 * whitespace; `undefined` (syntax error) otherwise.
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule | undefined} the parsed rule
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule | undefined} the parsed rule
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Rule | undefined} the parsed rule
 */
const parseARule = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseARule");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Discard whitespace from input.
		while (ts.next().type === TT_WHITESPACE) ts.advance();
		// 3. An <EOF-token> is a syntax error; an <at-keyword-token> consumes an
		// at-rule and anything else a qualified rule. Nothing, or an invalid rule
		// error, is a syntax error too.
		const head = ts.next();
		if (head.type === TT_EOF) return undefined;
		const rule =
			head.type === TT_AT_KEYWORD
				? consumeAnAtRule(ts)
				: consumeAQualifiedRule(ts);
		if (!rule) return undefined;
		// 4. Discard whitespace from input.
		while (ts.next().type === TT_WHITESPACE) ts.advance();
		// 5. If the next token from input is an <EOF-token>, return rule. Otherwise, return a syntax error.
		return ts.next().type === TT_EOF ? rule : undefined;
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a declaration, CSS Syntax Level 3
 * [§5.3.8](https://drafts.csswg.org/css-syntax/#parse-declaration).
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Declaration | undefined} the parsed declaration, or undefined
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Declaration | undefined} the parsed declaration, or undefined
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {Declaration | undefined} the parsed declaration, or undefined
 */
const parseADeclaration = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseADeclaration");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Discard whitespace from input.
		while (ts.next().type === TT_WHITESPACE) ts.advance();
		// 3. Consume a declaration from input. If anything was returned, return it. Otherwise, return a syntax error.
		const decl = consumeADeclaration(ts);
		return decl;
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a component value, CSS Syntax Level 3 [§5.3.9](https://drafts.csswg.org/css-syntax/#parse-component-value) - strict entry point that consumes one value and returns `undefined` if non-whitespace input trails (use `consumeAComponentValue` for "one value, ignore the rest").
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue | undefined} the parsed component value, or `undefined` on empty / trailing-garbage input
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue | undefined} the parsed component value, or `undefined` on empty / trailing-garbage input
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue | undefined} the parsed component value, or `undefined` on empty / trailing-garbage input
 */
const parseAComponentValue = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseAComponentValue");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Discard whitespace from input.
		while (ts.next().type === TT_WHITESPACE) ts.advance();
		// 3. If input is empty, return a syntax error.
		if (ts.next().type === TT_EOF) return undefined;
		// 4. Consume a component value from input and let value be the return value.
		const result = consumeAComponentValue(ts);
		// 5. Discard whitespace from input.
		while (ts.next().type === TT_WHITESPACE) ts.advance();
		// 6. If input is empty, return value. Otherwise, return a syntax error.
		return ts.next().type === TT_EOF ? result : undefined;
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a list of component values, CSS Syntax Level 3
 * [§5.3.10](https://drafts.csswg.org/css-syntax/#parse-list-of-components).
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[]} component values
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[]} component values
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[]} component values
 */
const parseAListOfComponentValues = (input, pos = 0, options = {}) => {
	if (S._grammarDepth !== 0) refuseDuringRun("parseAListOfComponentValues");
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Consume a list of component values from input, and return the result.
		// (`null` needs `bailOnCurly`, which is not passed here.)
		return /** @type {ComponentValue[]} */ (consumeAListOfComponentValues(ts));
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

/**
 * Parse a comma-separated list of component values, CSS Syntax Level 3 [§5.3.11](https://drafts.csswg.org/css-syntax/#parse-comma-list) - consumes one `<comma-token>`-stopped group of component values per iteration until EOF.
 * @overload
 * @param {string} input source string
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[][]} comma-separated groups of component values
 */
/**
 * @overload
 * @param {Tokenizer} input an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[][]} comma-separated groups of component values
 */
/**
 * @param {string | Tokenizer} input source string or an existing token stream
 * @param {number=} pos start position (string input only)
 * @param {CssParseOptions=} options comment and parse-error callbacks (see `CssParseOptions`)
 * @returns {ComponentValue[][]} comma-separated groups of component values
 */
const parseACommaSeparatedListOfComponentValues = (
	input,
	pos = 0,
	options = {}
) => {
	if (S._grammarDepth !== 0) {
		refuseDuringRun("parseACommaSeparatedListOfComponentValues");
	}
	// 1. Normalize input, and set input to the result.
	/** @type {Mutable<Tokenizer>} */
	const ts = normalizeIntoTokenStream(input, pos, options.comment);
	setupParse(
		ts.input,
		ts.locConverter,
		options.parseError,
		typeof input === "string" ? input : ts.input
	);
	try {
		// 2. Let groups be an empty list.
		/** @type {Node[][]} */
		const groups = [];
		// 3. While input is not empty:
		while (ts.next().type !== TT_EOF) {
			// 3.1. Consume a list of component values from input, with <comma-token> as the stop token, and append the result to groups.
			groups.push(
				/** @type {Node[]} */ (consumeAListOfComponentValues(ts, TT_COMMA))
			);
			// 3.2 Discard a token from input.
			ts.discard();
		}
		// 4. Return groups.
		return groups;
	} finally {
		S._parseError = undefined;
		S._directParseDepth--;
	}
};

// === Parser algorithms (CSS Syntax Level 3 §5.4) ===

// The mutually-recursive consume algorithms the `parse*` entry points drive:
// each reads a `Tokenizer` and reuses `consumeAComponentValue` for nested
// values, mirroring tabatkins/parse-css.

/**
 * Consume a stylesheet's contents, CSS Syntax Level 3 [§5.4.1](https://drafts.csswg.org/css-syntax/#consume-stylesheet-contents) - the top-level rule list: whitespace and CDO (`<!--`) / CDC (`-->`) tokens are discarded, an at-keyword starts an at-rule, and anything else starts a qualified rule (so top-level declarations are parse errors and never produced).
 *
 * `onRule` is a webpack extension to the algorithm's output: when given, each
 * consumed rule is handed to it immediately and not collected, so the walker can
 * process one top-level rule at a time without materializing the whole
 * stylesheet (the returned list is then empty). When omitted the rules are
 * collected and returned as the spec specifies.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {((rule: Rule) => void)=} onRule optional per-rule sink (streaming); rules are not collected when given
 * @returns {Rule[]} top-level rules (empty when `onRule` is given)
 */
const consumeAStylesheetsContents = (ts, onRule) => {
	// Let rules be an initially empty list of rules.
	// From the pool, as `parseAStylesheet` seals it into the pool: a list sealed
	// that was not taken would leave the pool one longer after every parse.
	/** @type {Mutable<Rule[]>} */
	const rules = takeList();

	// Process input
	for (;;) {
		ts.skipWhitespace();
		const tt = ts.next().type;
		// <whitespace-token> / <CDO-token> / <CDC-token>
		// Discard a token from input.
		if (tt === TT_WHITESPACE || tt === TT_CDO || tt === TT_CDC) {
			ts.discard();
		}
		// <EOF-token>
		// Return rules.
		else if (tt === TT_EOF) {
			return rules;
		}
		// <at-keyword-token>
		// Consume an at-rule from input. If anything is returned, append it to rules.
		// (Every at-rule is valid here, so one is always returned.)
		else if (tt === TT_AT_KEYWORD) {
			const at = consumeAnAtRule(ts);
			if (onRule) onRule(at);
			else rules.push(at);
		}
		// anything else
		// Consume a qualified rule from input. If a rule is returned, append it to rules.
		else {
			const rule = consumeAQualifiedRule(ts);
			if (rule) {
				if (onRule) onRule(rule);
				else rules.push(rule);
			}
		}
	}
};

/**
 * Consume an at-rule, CSS Syntax Level 3 [§5.4.2](https://drafts.csswg.org/css-syntax/#consume-at-rule) - the next token must be an <at-keyword-token> (asserted); consumes the prelude up to `;` / `{` / `}` / EOF; `{` consumes the block (§5.4.4) onto `.block`, `;` / EOF is discarded, a top-level `}` (when not `nested`) is appended via `consumeAComponentValue`.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {boolean=} nested true inside a `{}` block - a top-level `}` ends the at-rule (left for the caller)
 * @returns {AtRule} the parsed at-rule
 */
const consumeAnAtRule = (ts, nested = false) => {
	// Assert (spec): the next token is an <at-keyword-token>.
	// Consume a token from input, and let rule be a new at-rule with its name set to the returned token's value, its prelude initially set to an empty list, and no declarations or child rules.
	const head = ts.consume();
	const rule = makeContainer(NodeType.AtRule, head.start, head.end);
	setName(rule, head.start, head.end);
	// Sealed (`setPrelude`) at each return - the store consumes the
	// scratch array when sealing, so it must be complete by then.
	/** @type {Mutable<number[]>} */
	const prelude = takeList();
	// declarations / childRules stay null (no block); the `;` / EOF / nested-`}`
	// forms set blockStart / blockEnd to -1 explicitly at their return below.

	// Like `consumeAQualifiedRule`: skip mode scans the prelude without
	// materializing it (url tokens / functions kept so `@import url(...)` still
	// resolves); the block boundary is found by scanning, not the prelude nodes.
	const skip = S._skipAtRulePrelude;

	// Process input
	for (;;) {
		const t = ts.next();

		// <semicolon-token>
		// <EOF-token>
		// Discard a token from input. If rule is valid in the current context, return it; otherwise return nothing.
		if (t.type === TT_SEMICOLON || t.type === TT_EOF) {
			ts.discard();
			setPrelude(rule, prelude);
			setBlock(rule, -1);
			setEnd(rule, t.start);
			return rule;
		}
		// <}-token>
		// If nested is true: if rule is valid in the current context, return it; otherwise return nothing.
		// Otherwise, consume a token and append the result to rule's prelude.
		else if (t.type === TT_RIGHT_CURLY_BRACKET) {
			if (nested) {
				setPrelude(rule, prelude);
				setBlock(rule, -1);
				setEnd(rule, t.start);
				return rule;
			}
			const node = consumeATokenAsNode(ts);
			if (!skip) prelude.push(node);
			continue;
		}
		// <{-token>
		// Consume a block from input, and assign the result to rule's declarations and child rules.
		else if (t.type === TT_LEFT_CURLY_BRACKET) {
			setPrelude(rule, prelude);
			if (S._streamBlocks) {
				streamConsumeBlock(ts, rule);
				return rule;
			}
			consumeABlock(ts);
			setBody(rule, S._blockBody);
			setBlock(rule, S._blockStart);
			setEnd(rule, S._blockEnd);
			return rule;
		}

		// anything else
		// Consume a component value from input and append the returned value to rule's prelude.
		const node = consumeAComponentValue(ts, t);
		if (
			!skip ||
			nodeTypeOf(node) === NodeType.Function ||
			nodeTypeOf(node) === NodeType.Url
		) {
			prelude.push(node);
		}
	}
};

/**
 * Consume a token (CSS Syntax §3 "consume a token"): advance past the next
 * token and return it as a leaf AST node. Used directly where the spec says
 * "consume a token from input" (e.g. the parse-error branches in §5.4.7 /
 * §5.4.2 / §5.4.3), distinct from `consumeAComponentValue` which would recurse
 * into a simple block / function.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @returns {Token} the consumed token as a leaf node
 */
const consumeATokenAsNode = (ts) => {
	const t = ts.consume();
	return tokenToNode(t);
};

/**
 * @param {string} input the source
 * @param {number} at an offset
 * @returns {number} the end of the ASCII-led name starting there, -1 for none
 */
const plainNameEnd = (input, at) => {
	let i = at;
	let cc = input.charCodeAt(i);
	if (cc === CC_HYPHEN_MINUS) cc = input.charCodeAt(++i);
	if (!isLetter(cc) && cc !== CC_LOW_LINE) return -1;
	do {
		cc = input.charCodeAt(++i);
	} while (isAsciiIdentCodePoint(cc));
	return i;
};

/**
 * @param {string} input the source
 * @param {number} start where a name starts
 * @param {number} end where it ends
 * @returns {boolean} whether it is `from` or `to`, which a keyframe rule spells its own way
 */
const isKeyframeWord = (input, start, end) =>
	rangeAsciiCaseInsensitiveMatch(input, start, end, "from") ||
	rangeAsciiCaseInsensitiveMatch(input, start, end, "to");

/**
 * @param {string} input the source
 * @param {number} at an offset
 * @returns {number} the end of a whole percentage of up to three digits starting there, -1 for none
 */
const plainPercentageEnd = (input, at) => {
	let i = at;
	while (isDigit(input.charCodeAt(i))) i++;
	const digits = i - at;
	return digits !== 0 &&
		digits < 4 &&
		input.charCodeAt(i) === CC_PERCENTAGE &&
		(digits === 1 || input.charCodeAt(at) !== CC_0)
		? i + 1
		: -1;
};

/**
 * @param {string} input the source
 * @param {number} at where an attribute selector's operator starts
 * @returns {number} where its value starts, -1 for no operator there
 */
const plainOperatorEnd = (input, at) => {
	if (input.charCodeAt(at) === CC_EQUALS_SIGN) return at + 1;
	return input.charCodeAt(at + 1) === CC_EQUALS_SIGN &&
		"$*^|~".includes(input[at])
		? at + 2
		: -1;
};

/**
 * @param {string} input the source
 * @param {number} at where an attribute selector's value starts
 * @returns {number} the end of a name or a `"` string of names and spaces, -1 for another value
 */
const plainAttributeValueEnd = (input, at) => {
	if (input.charCodeAt(at) !== CC_QUOTATION_MARK) {
		return plainNameEnd(input, at);
	}
	// A dashed name is a name too, which `plainNameEnd` does not read.
	if (input.startsWith("--", at + 1)) return -1;
	let i = at;
	let cc;
	// Past ASCII a name may start with what `plainNameEnd` does not read.
	do {
		cc = input.charCodeAt(++i);
	} while (cc === CC_SPACE || (cc < 0x80 && isAsciiIdentCodePoint(cc)));
	return cc === CC_QUOTATION_MARK ? i + 1 : -1;
};

/**
 * Read a prelude of type, class, id, attribute and lowercase pseudo names alone,
 * as most are, into `S._plainPreludes`: what its tokens would print as, joined. Its
 * tokens still take node ids, as a block streams by how many it holds.
 * @param {string} input the source
 * @param {number} start where the prelude starts
 * @param {boolean} nested whether the rule stands in a block
 * @returns {number} where its `{` stands, -1 for a prelude holding anything else
 */
const consumeAPlainPrelude = (input, start, nested) => {
	let out = "";
	let tokens = 0;
	// Where what `out` still lacks starts.
	let from = start;
	let pos = start;
	for (;;) {
		// A compound selector. An escape, `*`, `&`, a bracket or a comment ends it.
		const compound = pos;
		// Whether it is in a `:not()`, which prints as written around one compound.
		let negated = false;
		let type = plainNameEnd(input, pos);
		if (type === -1 && nested) type = plainPercentageEnd(input, pos);
		if (type !== -1) {
			if (nested && isKeyframeWord(input, pos, type)) return -1;
			pos = type;
			tokens++;
		}
		for (;;) {
			const cc = input.charCodeAt(pos);
			if (cc === CC_FULL_STOP || cc === CC_NUMBER_SIGN) {
				const name = pos + 1;
				pos = plainNameEnd(input, name);
				if (pos === -1 || (nested && isKeyframeWord(input, name, pos))) {
					return -1;
				}
				tokens += cc === CC_FULL_STOP ? 2 : 1;
			} else if (cc === CC_LEFT_SQUARE) {
				pos = plainNameEnd(input, pos + 1);
				if (pos === -1) return -1;
				tokens += 2;
				if (input.charCodeAt(pos) !== CC_RIGHT_SQUARE) {
					const value = plainOperatorEnd(input, pos);
					if (value === -1) return -1;
					tokens += value - pos + 1;
					pos = plainAttributeValueEnd(input, value);
					if (pos === -1 || input.charCodeAt(pos) !== CC_RIGHT_SQUARE) {
						return -1;
					}
					// A quoted name is written without its quotes.
					if (
						input.charCodeAt(value) === CC_QUOTATION_MARK &&
						S._transforms.normalizeQuotes &&
						plainNameEnd(input, value + 1) === pos - 1
					) {
						out += input.slice(from, value) + input.slice(value + 1, pos - 1);
						from = pos;
					}
				}
				pos++;
			} else if (cc === CC_RIGHT_PARENTHESIS && negated) {
				negated = false;
				pos++;
			} else if (cc === CC_COLON) {
				// A name in capitals folds, and a vendor spelling leads with `-`.
				const element = input.charCodeAt(pos + 1) === CC_COLON;
				const name = pos + (element ? 2 : 1);
				let next = input.charCodeAt(name);
				if (next < CC_LOWER_A || next > CC_LOWER_Z) return -1;
				const colon = pos;
				pos = name;
				do {
					next = input.charCodeAt(++pos);
				} while (
					(next >= CC_LOWER_A && next <= CC_LOWER_Z) ||
					next === CC_HYPHEN_MINUS
				);
				// A prefixable one is copied, or drops its vendor-spelled twin.
				if (
					S._prefixing !== null &&
					PREFIXED_SELECTORS.has(input.slice(name, pos))
				) {
					return -1;
				}
				tokens += element ? 3 : 2;
				if (next === CC_LEFT_PARENTHESIS) {
					if (element || negated || !rangeEquals(input, name, pos, "not")) {
						return -1;
					}
					negated = true;
					const inner = plainNameEnd(input, ++pos);
					if (inner !== -1) {
						if (nested && isKeyframeWord(input, pos, inner)) return -1;
						pos = inner;
						tokens++;
					} else if (input.charCodeAt(pos) === CC_RIGHT_PARENTHESIS) {
						return -1;
					}
				} else if (element) {
					if (negated) return -1;
					// `::before` is `:before`.
					if (
						S._transforms.shortenSelectors &&
						LEGACY_PSEUDO_ELEMENTS.has(input.slice(name, pos))
					) {
						out += input.slice(from, colon);
						from = colon + 1;
					}
				} else if (colon === start && rangeEquals(input, name, pos, "export")) {
					// An ICSS export is no selector.
					return -1;
				}
			} else {
				break;
			}
		}
		if (pos === compound || negated) return -1;
		const end = pos;
		while (isAsciiWhitespace(input.charCodeAt(pos))) pos++;
		if (pos !== end) tokens++;
		const cc = input.charCodeAt(pos);
		if (cc === CC_LEFT_CURLY) {
			S._plainPreludes.push(out + input.slice(from, end));
			T._nodeCount += tokens;
			return pos;
		}
		if (
			cc === CC_COMMA ||
			cc === CC_GREATER_THAN_SIGN ||
			cc === CC_PLUS_SIGN ||
			cc === CC_TILDE
		) {
			// Whitespace around a combinator or a comma says nothing.
			if (pos !== end) {
				out += input.slice(from, end);
				from = pos;
			}
			const after = ++pos;
			while (isAsciiWhitespace(input.charCodeAt(pos))) pos++;
			tokens++;
			if (pos !== after) {
				tokens++;
				out += input.slice(from, after);
				from = pos;
			}
		} else if (pos === end) {
			return -1;
		} else if (pos !== end + 1 || input.charCodeAt(end) !== CC_SPACE) {
			out += `${input.slice(from, end)} `;
			from = pos;
		}
	}
};

/**
 * Consume a qualified rule, CSS Syntax Level 3 [§5.4.3](https://drafts.csswg.org/css-syntax/#consume-qualified-rule) - consumes the prelude (each component value via `consumeAComponentValue`) up to its `{` block; EOF, the optional `stopToken`, or a nested top-level `}` is a parse error returning nothing (the block-less prelude is dropped), while a non-nested top-level `}` is consumed as a parse error and the prelude continues. A returned rule always has a block.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {number=} stopToken token type that ends the prelude (parse error -> nothing)
 * @param {boolean=} nested true inside a `{}` block - a top-level `}` ends the rule (left for the caller)
 * @returns {QualifiedRule | undefined} parsed qualified rule, or `undefined` on a parse error
 */
const consumeAQualifiedRule = (ts, stopToken, nested = false) => {
	const start = ts.next().start;
	// Let rule be a new qualified rule with its prelude, declarations, and child rules all initially set to empty lists.
	const rule = makeContainer(NODE_TYPE_QUALIFIED_RULE, start, start);
	// Sealed by `setPrelude` at the `{` exit, the only path returning the rule;
	// a parse-error exit abandons the scratch unsealed. Allocated on first push,
	// since skip mode usually pushes nothing and a null prelude reads as empty.
	/** @type {Mutable<Node[] | null>} */
	let prelude = null;
	// A returned qualified rule always has a block (only the `{` exit returns a
	// rule), so `setBlock` always runs - no blockStart / blockEnd default needed.

	if (S._readsPlainPreludes) {
		const brace = consumeAPlainPrelude(ts.input, start, nested);
		T._aux0[rule] = brace === -1 ? 0 : S._plainPreludes.length;
		if (brace !== -1) ts.rewind(brace);
	}

	// Skip mode leaves `prelude` empty (selector text is recovered from the
	// rule's byte range, not its nodes); `first`/`second` still track the first
	// two non-whitespace tokens the `--foo: {` disambiguation below needs.
	const skip = S._skipSelectorPrelude;
	// Non-skip: first two non-whitespace prelude nodes (computed at the `{`).
	/** @type {Node | number} */
	let first = 0;
	/** @type {Node | number} */
	let second = 0;
	// Skip mode: the same two tokens tracked by token type + start, so a dropped
	// leaf selector token needs no materialized node just for the disambiguation.
	// `0` (no token type) = unset.
	let firstTT = 0;
	let firstStart = 0;
	let firstEnd = 0;
	let secondTT = 0;

	// Process input
	for (;;) {
		// Past the two tokens the `--foo: {` disambiguation reads, a skip-mode
		// prelude drops every leaf it consumes, so step over the run of them in
		// bytes rather than lexing each one only to advance past it.
		if (skip && secondTT !== 0) ts.skipPreludeLeaves();
		const t = ts.next();
		const tt = t.type;
		// <EOF-token>
		// stop token (if passed)
		// This is a parse error. Return nothing.
		if (tt === TT_EOF || tt === stopToken) {
			if (tt === TT_EOF) {
				reportParseError(
					ts.input,
					"eof-in-qualified-rule",
					t.start,
					t.end,
					"error"
				);
			} else {
				reportParseError(
					ts.input,
					"missing-qualified-rule-block",
					t.start,
					t.end,
					"warning"
				);
			}
			return undefined;
		}
		// <}-token>
		// This is a parse error. If nested is true, return nothing. Otherwise, consume a token and append the result to rule's prelude.
		else if (tt === TT_RIGHT_CURLY_BRACKET) {
			reportParseError(
				ts.input,
				"unexpected-right-curly-bracket",
				t.start,
				t.end,
				"warning"
			);
			if (nested) return undefined;
			if (skip) {
				// Stray `}` is a non-ws token; record its type/start, drop the node.
				if (firstTT === 0) {
					firstTT = tt;
					firstStart = t.start;
				} else if (secondTT === 0) {
					secondTT = tt;
				}
				ts.advance();
			} else {
				if (prelude === null) prelude = takeList();
				prelude.push(consumeATokenAsNode(ts));
			}
			continue;
		}
		// <{-token>: a prelude opening with a `--` <ident-token> and a <colon-token>
		// returns nothing, which is what tells `--foo: { ... }` from a nested rule.
		// Anything else consumes a block as the child rules.
		else if (tt === TT_LEFT_CURLY_BRACKET) {
			// `--foo: {` disambiguation: are the first two non-ws prelude tokens an
			// ident starting with `--` followed by a colon? Skip mode reads the
			// tracked token type/start; non-skip reads the materialized prelude.
			let dashedDeclaration;
			if (skip) {
				dashedDeclaration =
					firstTT === TT_IDENTIFIER &&
					identStartsWithDashes(ts.input, firstStart, firstEnd) &&
					secondTT === TT_COLON;
			} else if (prelude === null) {
				dashedDeclaration = false;
			} else {
				// Every caller discards whitespace before the rule, so it leads with
				// the first value.
				let secondIdx = 1;
				while (
					secondIdx < prelude.length &&
					nodeTypeOf(prelude[secondIdx]) === NODE_TYPE_WHITESPACE
				) {
					secondIdx++;
				}
				first = prelude[0];
				// 0, no node, where only whitespace follows the first.
				second = secondIdx < prelude.length ? prelude[secondIdx] : 0;
				dashedDeclaration =
					nodeTypeOf(first) === NODE_TYPE_IDENT &&
					// Read off the source bytes rather than the lazy `value` slice.
					identStartsWithDashes(ts.input, nodeStartOf(first), endOf(first)) &&
					second &&
					nodeTypeOf(second) === NODE_TYPE_COLON;
			}
			// Only ever top-level: nested, `consumeABlocksContentsInto` tries a `--x:`
			// as a declaration first, which a custom property always parses as.
			if (dashedDeclaration) {
				consumeABlock(ts);
				return undefined;
			}
			if (prelude !== null) setPrelude(rule, prelude);
			if (S._streamBlocks) {
				streamConsumeBlock(ts, rule);
				return rule;
			}
			consumeABlock(ts);
			setBody(rule, S._blockBody);
			setBlock(rule, S._blockStart);
			setEnd(rule, S._blockEnd);
			return rule;
		}

		// anything else
		// Consume a component value from input and append the result to rule's prelude.
		if (skip) {
			// Track the first two non-whitespace tokens for the disambiguation above.
			if (tt !== TT_WHITESPACE) {
				if (firstTT === 0) {
					firstTT = tt;
					firstStart = t.start;
					firstEnd = t.end;
				} else if (secondTT === 0) {
					secondTT = tt;
				}
			}
			// Only functions, which may hold a url like `:unknown(url(x))`, and the
			// `(` / `[` blocks needing balance are materialized. Every other selector
			// leaf has no non-modules consumer and is dropped without a node.
			if (
				tt === TT_FUNCTION ||
				(tt >= TT_LEFT_PARENTHESIS && tt <= TT_LEFT_CURLY_BRACKET)
			) {
				const node = consumeAComponentValue(ts, t);
				const ty = nodeTypeOf(node);
				if (ty === NODE_TYPE_FUNCTION || ty === NODE_TYPE_URL) {
					if (prelude === null) prelude = takeList();
					prelude.push(node);
				}
			} else {
				ts.advance();
			}
		} else {
			// A plain token is a leaf, made here rather than through
			// `consumeAComponentValue`: most of a prelude or a value is one.
			/** @type {ComponentValue} */
			let node;
			// 0 for exactly the tokens opening a function, url or block here.
			const leafType = ttToNodeType[tt];
			if (leafType === 0) {
				node = consumeAComponentValue(ts, t);
			} else {
				ts.advance();
				node = makeLeaf(leafType, t.start, t.end);
			}
			if (prelude === null) prelude = takeList();
			prelude.push(node);
		}
	}
};

/**
 * Consume a block, CSS Syntax Level 3 [§5.4.4](https://drafts.csswg.org/css-syntax/#consume-block) - the next token must be `<{-token>`; discards it, consumes the block's contents (§5.4.5), discards the closing `}`, and returns its `decls` / `rules` pair. We also return the `[start of {, end of }]` offsets so callers can record the block's source position.
 *
 * Results go into the `_block*` slots rather than a returned object: there is one
 * block per rule, and every caller reads all four immediately, so the object was
 * pure garbage. Read them before parsing anything else.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @returns {void}
 */
const consumeABlock = (ts) => {
	// Capture the opening `{`'s start before advancing - the stream reuses one
	// token instance, so `consumeABlocksContents` below would overwrite it.
	const blockStart = ts.next().start;
	// Assert (spec): the next token is <{-token>.
	// Discard a token from input. Consume a block's contents from input and let result be the result. Discard a token from input.
	ts.advance();
	consumeABlocksContentsInto(ts);
	// Read before anything else runs: a nested block would overwrite these.
	const body = S._bcBody;
	const close = ts.next();
	const end = close.type === TT_RIGHT_CURLY_BRACKET ? close.end : close.start;
	if (close.type !== TT_EOF) ts.advance();
	S._blockBody = body;
	S._blockStart = blockStart;
	S._blockEnd = end;
};

/**
 * 2-token lookahead: is the next non-whitespace pair `<ident> <colon>`?
 * Peeks raw code points without advancing; comments still fire `onComment` later.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {Borrowed<MutableToken>} t the next token, which the caller already peeked
 * @returns {boolean} true if consume-a-declaration's step 1 + step 3 would both succeed on the current input
 */
const declarationStartLikely = (ts, t) => {
	if (t.type !== TT_IDENTIFIER) return false;
	const input = ts.input;
	const len = input.length;
	let pos = t.end;
	for (;;) {
		if (pos >= len) return false;
		const cc = input.charCodeAt(pos);
		if (isAsciiWhitespace(cc)) {
			pos++;
			continue;
		}
		// Skip a `/* ... */` comment (the tokenizer filters comments between tokens).
		if (cc === CC_SOLIDUS && input.charCodeAt(pos + 1) === CC_ASTERISK) {
			pos += 2;
			while (
				pos < len &&
				!(
					input.charCodeAt(pos) === CC_ASTERISK &&
					input.charCodeAt(pos + 1) === CC_SOLIDUS
				)
			) {
				pos++;
			}
			pos += 2;
			continue;
		}
		// `:` is always a standalone <colon-token>, so the next significant char
		// being `:` is equivalent to the next token being a <colon-token>.
		return cc === CC_COLON;
	}
};

/**
 * Consume a block's contents, CSS Syntax Level 3 [§5.4.5](https://drafts.csswg.org/css-syntax/#consume-block-contents). Per tabatkins/parse-css.js reference impl: returns separate `decls` and `rules` flat lists, both preserved on EOF / `}` (the spec text's "Return rules" single-list model drops trailing decls because there's no implicit flush before EOF / `}`).
 *
 * `onNode` is the same streaming extension `consumeAStylesheetsContents` exposes:
 * when given, each consumed declaration / rule is handed to it immediately (in
 * source order) instead of being collected, so the returned lists are empty.
 *
 * `streamDepth` / `streamRule` are the other half of block streaming (see
 * `streamConsumeBlock`): the block collects into its own arrays exactly as it
 * always has, and only once it has grown past `STREAM_MIN_NODES` does it
 * activate and switch to the sink. Keeping that check here rather than behind
 * `onNode` is what makes a small block cost the same as it does with nothing
 * streaming - no call, no type test per child - and the block's frame is written
 * only when something could still read it (see `streamPublishFrame`), so a block
 * of nothing but declarations never touches one.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {((node: Declaration | Rule) => void)=} onNode optional per-node sink (streaming); nodes are not collected when given
 * @param {number=} streamDepth this block's frame depth while the walk streams, else undefined
 * @param {Rule=} streamRule the rule this block belongs to, needed only to stream it
 * @param {boolean=} nested whether a `{` opened this - true inside a block, where a `}` closes it; false for the whole input, where one closes nothing (default true)
 * Results go into `_bcBody` rather than a returned object - one
 * block's contents per rule made that object pure garbage. `consumeABlocksContents`
 * below wraps this for the callers that do want an object.
 * @returns {void}
 */
const consumeABlocksContentsInto = (
	ts,
	onNode,
	streamDepth,
	streamRule,
	nested = true
) => {
	// This block's declarations sit on `_childStack` from here up to `childTop`,
	// which is written back to `_childTop` before a child block can push above it.
	const childBase = S._childTop;
	let childTop = childBase;
	// How many of its children are rules, which `sealBody` splits off.
	let ruleCount = 0;
	let sink = onNode;
	// -1 = nothing to stream, and then the growth check below can never fire.
	const d = streamDepth === undefined ? -1 : streamDepth;
	let limit = STREAM_NO_LIMIT;
	// Where this block began, kept in locals until something needs the frame.
	let markNode = 0;
	let markFlat = 0;
	let published = false;
	// Read and cleared here, before any child block sets it for itself: a block
	// held for the gather never reaches the threshold, so it is handed back whole.
	const held = S._holdForLayerGather;
	S._holdForLayerGather = false;
	if (d >= 0) {
		markNode = T._nodeCount;
		markFlat = T._listItemTop;
		limit = held ? STREAM_NO_LIMIT : markNode + STREAM_MIN_NODES;
		S._bcStreamed = false;
	}

	// Process input:
	for (;;) {
		ts.skipWhitespace();
		const t = ts.next();
		const tt = t.type;

		// <whitespace-token> / <semicolon-token>
		// Discard a token from input (`t` was just peeked and is non-EOF).
		if (tt === TT_WHITESPACE || tt === TT_SEMICOLON) {
			ts.advance();
			continue;
		}
		// <}-token>: return decls and rules, but only nested, where it closes the
		// block. At top level nothing opened one, so it is a parse error running to
		// the next `;` - which is how a browser reads a `style=""` holding one.
		if (tt === TT_RIGHT_CURLY_BRACKET && !nested) {
			consumeTheRemnantsOfABadDeclaration(ts);
			continue;
		}
		// <EOF-token> / <}-token>
		// Return decls and rules.
		if (tt === TT_EOF || tt === TT_RIGHT_CURLY_BRACKET) {
			// Read from the frame, not from `sink`: a descendant can activate this
			// block during a child rule that then fails to parse.
			const streamed = d >= 0 && published && S._frameActive[d] === 1;
			S._bcStreamed = streamed;
			// A streamed block's buffered declarations are walked and released.
			if (streamed) {
				S._childTop = childBase;
			} else {
				sealBody(childBase, childTop, ruleCount);
			}
			return;
		}
		// Anything but an <at-keyword-token>: mark, then consume a nested declaration
		// into decls. Failing that, restore the mark and consume a rule below.
		// 2-token peek: consume-a-declaration's steps 1 / 3 require `<ident> <colon>`; if absent it would call consume-the-remnants-of-a-bad-declaration (potentially the rest of the enclosing block) only for the restoreMark to undo it (O(N²) on flat blocks of qualified rules). Skip straight to consume-a-qualified-rule - same observable result.
		if (tt !== TT_AT_KEYWORD && declarationStartLikely(ts, t)) {
			// The spec's mark, held in a local: this frame alone restores or
			// discards it, which spares the stream's mark stack a push and a pop.
			const mark = ts._pos;
			const decl = consumeADeclaration(ts, nested);
			if (decl) {
				// A declaration opens no block, so nothing can have activated this
				// one behind our back - only its own growth has to be checked.
				if (sink) {
					sink(decl);
				} else {
					if (childTop === S._childStack.length) growChildStack();
					S._childStack[childTop++] = decl;
					if (T._nodeCount > limit) {
						if (S._stream.writer !== undefined && ruleCount === 0) {
							// The longhand merge needs every declaration at once; a child
							// rule is where that is given up rather than hold the block.
							limit = T._nodeCount + STREAM_MIN_NODES;
						} else {
							if (!published) {
								published = true;
								// Grew past the threshold on declarations alone, so the
								// frame has to be written here instead.
								streamPublishFrame(
									d,
									streamRule,
									markNode,
									markFlat,
									childBase
								);
							}
							S._childTop = childTop;
							streamActivate(d);
							sink = streamOnNode;
							limit = STREAM_NO_LIMIT;
						}
					}
				}
				continue;
			}
			ts.rewind(mark);
		}
		// A child rule opens a block, and a block is the only thing that can reach
		// back up and activate this one - so this is the last moment the frame has
		// to be readable, and a block of nothing but declarations never gets here.
		if (d >= 0 && !published && sink === undefined) {
			published = true;
			streamPublishFrame(d, streamRule, markNode, markFlat, childBase);
		}
		S._childTop = childTop;
		/** @type {Rule | undefined} */
		let childRule;
		// <at-keyword-token>
		// Consume an at-rule from input, with nested set to true. If a rule was returned, append it to rules.
		if (tt === TT_AT_KEYWORD) {
			childRule = consumeAnAtRule(ts, nested);
		}
		// Anything else
		// Consume a qualified rule from input, stopping at <semicolon-token>, into rules.
		else {
			// 2-token peek: consume-a-declaration's steps 1 / 3 require `<ident> <colon>`; if absent it would call consume-the-remnants-of-a-bad-declaration (potentially the rest of the enclosing block) only for the restoreMark to undo it (O(N²) on flat blocks of qualified rules). Skip straight to consume-a-qualified-rule - same observable result.
			if (declarationStartLikely(ts, t)) {
				// The spec's mark, held in a local: this frame alone restores or
				// discards it, which spares the stream's mark stack a push and a pop.
				const mark = ts._pos;
				const decl = consumeADeclaration(ts, nested);
				if (decl) {
					// A declaration opens no block, so nothing can have activated this
					// one behind our back - only its own growth has to be checked.
					if (sink) {
						sink(decl);
					} else {
						if (childTop === S._childStack.length) growChildStack();
						S._childStack[childTop++] = decl;
						if (T._nodeCount > limit) {
							if (streamKeepsDeclarations(ruleCount)) {
								limit = T._nodeCount + STREAM_MIN_NODES;
							} else {
								if (!published) {
									published = true;
									// Grew past the threshold on declarations alone, so the
									// frame has to be written here instead.
									streamPublishFrame(
										d,
										streamRule,
										markNode,
										markFlat,
										childBase
									);
								}
								S._childTop = childTop;
								streamActivate(d);
								sink = streamOnNode;
								limit = STREAM_NO_LIMIT;
							}
						}
					}
					continue;
				}
				ts.rewind(mark);
			}
			// A child rule opens a block, and a block is the only thing that can reach
			// back up and activate this one - so this is the last moment the frame has
			// to be readable, and a block of nothing but declarations never gets here.
			if (d >= 0 && !published && sink === undefined) {
				published = true;
				streamPublishFrame(d, streamRule, markNode, markFlat, childBase);
			}
			const rawStart = t.start;
			childRule = consumeAQualifiedRule(ts, TT_SEMICOLON, true);
			if (!childRule && S._printing) {
				// Deliberately off-spec: §5.4 drops input both productions reject, which
				// would silently delete IE hacks and template placeholders, so the source
				// is kept. Printing only, so every consumer sees the spec-exact tree.
				childRule = makeRaw(rawStart, ts.next().start);
			}
		}
		// WHY: a child rule holds a block, so a descendant of it may have activated
		// this block while being consumed - its declarations and `rules` are then already
		// walked and recycled, and everything from here belongs to the sink.
		// Checked even where the rule did not parse, since the block it opened is
		// what activated us and the next child must not reach a recycled list.
		if (!sink && published && S._frameActive[d] === 1) {
			sink = streamOnNode;
		}
		if (!childRule) continue;
		if (sink) {
			sink(childRule);
			continue;
		}
		if (childTop === S._childStack.length) growChildStack();
		S._childStack[childTop++] = childRule;
		ruleCount++;
		if (T._nodeCount > limit) {
			S._childTop = childTop;
			streamActivate(d);
			sink = streamOnNode;
			limit = STREAM_NO_LIMIT;
		}
	}
};

/**
 * Object-returning wrapper over `consumeABlocksContentsInto` for the callers that
 * are not per-rule (the `parseABlocksContents` entry point and the printer map).
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {((node: Declaration | Rule) => void)=} onNode optional per-node sink (streaming); nodes are not collected when given
 * @returns {{ decls: Declaration[], rules: Rule[] }} consumed decls + rules
 */
const consumeABlocksContents = (ts, onNode) => {
	consumeABlocksContentsInto(ts, onNode);
	/** @type {Mutable<Declaration[]>} */
	const decls = [];
	/** @type {Mutable<Rule[]>} */
	const rules = [];
	const ruleCount = T._listItems[S._bcBody];
	const declCount = T._listItems[S._bcBody + 1];
	for (let k = 0; k < declCount; k++) {
		decls.push(T._listItems[S._bcBody + 2 + k]);
	}
	for (let k = 0; k < ruleCount; k++) {
		rules.push(T._listItems[S._bcBody + 2 + declCount + k]);
	}
	return { decls, rules };
};

/**
 * The same production read as the whole input rather than as a block's inside -
 * what an HTML `style=""` holds. Nothing opened a block, so a `}` closes none.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {((node: Rule | Declaration) => void)=} onNode streaming sink
 * @returns {void}
 */
const consumeADeclarationList = (ts, onNode) => {
	consumeABlocksContentsInto(ts, onNode, undefined, undefined, false);
};

/**
 * Consume the remnants of a bad declaration, CSS Syntax Level 3 [§5.4.11](https://drafts.csswg.org/css-syntax/#consume-the-remnants-of-a-bad-declaration), with nested false - the only way it is reached: a nested declaration is tried only once `<ident> <colon>` is peeked, so steps 1 and 3 of §5.4.6 cannot fail there (and its mark would be restored anyway). Advances the stream past a malformed declaration's tail so the caller can resume cleanly.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @returns {void}
 */
const consumeTheRemnantsOfABadDeclaration = (ts) => {
	// Process input:
	for (;;) {
		const t = ts.next();
		// <eof-token> / <semicolon-token>
		// Discard a token from input, and return.
		if (t.type === TT_EOF || t.type === TT_SEMICOLON) {
			ts.discard();
			return;
		}
		// <}-token>
		// If nested is true, return. Otherwise, discard a token.
		if (t.type === TT_RIGHT_CURLY_BRACKET) {
			ts.discard();
			continue;
		}
		// anything else
		// Consume a component value from input, and do nothing.
		consumeAComponentValue(ts);
	}
};

/**
 * Consume a declaration, CSS Syntax Level 3 [§5.4.6](https://drafts.csswg.org/css-syntax/#consume-declaration).
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {boolean=} nested true inside a `{}` block - a top-level `}` ends the value
 * @returns {Declaration | undefined} parsed declaration, or `undefined` on the spec's "return nothing" branches (steps 1, 3, 8)
 */
const consumeADeclaration = (ts, nested = false) => {
	const input = ts.input;
	// Let decl be a new declaration, with an initially empty name and a value set to an empty list.
	// The stream reuses one token, so `t` is whatever was peeked last.
	let t = ts.next();
	const start = t.start;
	// nameEnd (= start) / important (unset) keep their container defaults;
	// `value` is set unconditionally at step 5 below.
	const decl = makeContainer(NODE_TYPE_DECLARATION, start, start);

	// 1. If the next token is an <ident-token>, consume a token from input and set decl's name to the returned token's value.
	// Otherwise, consume the remnants of a bad declaration from input, with nested, and return nothing.
	if (t.type !== TT_IDENTIFIER) {
		consumeTheRemnantsOfABadDeclaration(ts);
		return undefined;
	}
	const nameEnd = t.end;
	ts.advance();
	// The setters written out here and below: unoptimized code never inlines them.
	T._aux0[decl] = nameEnd;

	// 2. Discard whitespace from input.
	ts.skipWhitespace();
	t = ts.next();
	while (t.type === TT_WHITESPACE) {
		ts.advance();
		t = ts.next();
	}

	// 3. If the next token is a <colon-token>, discard a token from input.
	//    Otherwise, consume the remnants of a bad declaration from input, with nested, and return nothing.
	if (t.type === TT_COLON) {
		ts.advance();
	} else {
		consumeTheRemnantsOfABadDeclaration(ts);
		return undefined;
	}

	// 4. Discard whitespace from input.
	ts.skipWhitespace();
	while (ts.next().type === TT_WHITESPACE) ts.advance();

	// Step 8's custom-property test, computed early so the value parse can bail.
	const isCustomProperty = identStartsWithDashes(input, start, nameEnd);

	// 5. Consume a nested list of component values, stopping at <semicolon-token>,
	//    as decl's value. A nested non-custom declaration bails on a top-level `{`,
	//    which step 8 rejects and the caller re-parses as a qualified rule anyway.
	/** @type {Mutable<number[] | null>} */
	const value = consumeAListOfComponentValues(
		ts,
		TT_SEMICOLON,
		nested,
		nested && !isCustomProperty
	);
	if (value === null) return undefined;
	// `setValue` waits until step 9: steps 6-8 still trim / scan the scratch,
	// and the store consumes it when sealing.
	T._ends[decl] = ts.next().start;
	// Read once the value is parsed, which is what may grow the column.
	const types = T._types;

	// 6. If the last two non-<whitespace-token>s in decl's value are a <delim-token> with the value "!" followed by an <ident-token> with a value that is an ASCII case-insensitive match for "important", remove them from decl's value and set decl's important flag.
	{
		let last = value.length - 1;
		while (last >= 0 && types[value[last]] === NODE_TYPE_WHITESPACE) {
			last--;
		}
		let prev = last - 1;
		while (prev >= 0 && types[value[prev]] === NODE_TYPE_WHITESPACE) {
			prev--;
		}
		// `!` delim first: it's almost always absent, and `nodeValueOf` allocates
		// a slice - this order pays it only for genuine `!important` candidates.
		if (
			prev >= 0 &&
			types[value[prev]] === NODE_TYPE_DELIM &&
			input.charCodeAt(nodeStartOf(value[prev])) === CC_EXCLAMATION &&
			types[value[last]] === NODE_TYPE_IDENT &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(nodeValueOf(value[last])),
				"important"
			)
		) {
			setImportant(decl);
			// Trimmed by popping so the pooled list keeps its backing store.
			while (value.length > prev) value.pop();
		}
	}

	// 7. While the last item in decl's value is a <whitespace-token>, remove that token.
	while (
		value.length > 0 &&
		types[value[value.length - 1]] === NODE_TYPE_WHITESPACE
	) {
		value.pop();
	}

	// WHY: step 8. A `--` custom property takes any value, a top-level `{}` block
	// included. Otherwise such a block is the whole value or nothing, and anything
	// beside it returns nothing, which is what has `consumeABlocksContents` retry
	// the input as a qualified rule. The spec's further "no non-whitespace token
	// at the top level" check is dropped, because callers rely on `@value name:;`.
	if (!isCustomProperty && S._listHeldCurlyBlock) {
		let block = false;
		// A value a skip set dropped stood beside the block all the same.
		let beside = S._listDropped;
		for (let i = 0; i < value.length && !(block && beside); i++) {
			const v = value[i];
			const type = types[v];
			if (type === NODE_TYPE_SIMPLE_BLOCK && nodeTokenOf(v) === "{") {
				// A second one stands beside the first.
				if (block) beside = true;
				block = true;
			} else if (type !== NODE_TYPE_WHITESPACE) {
				beside = true;
			}
		}
		if (block && beside) return undefined;
	}

	// 9. Return decl.
	setValue(decl, value);
	return decl;
};

/**
 * Consume a list of component values, CSS Syntax Level 3 [§5.4.7](https://drafts.csswg.org/css-syntax/#consume-list-of-components) - consumes component values until EOF, the optional `stopToken`, or - when `nested` - a top-level `}` (left in the stream); a non-nested `}` is a parse error appended as a token.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {number=} stopToken token type that terminates the list (left unconsumed)
 * @param {boolean=} nested true inside a `{}` block - a top-level `}` ends the list (left unconsumed)
 * @param {boolean=} bailOnCurly abort with `null` on a top-level `{` that something non-whitespace already stands before (left unconsumed) - for callers that would reject the list anyway (consume-a-declaration step 8) and restore a mark; a `{}` block alone is the whole value there, so that one is consumed
 * @returns {ComponentValue[] | null} consumed component values, or `null` when `bailOnCurly` hit
 */
const consumeAListOfComponentValues = (
	ts,
	stopToken,
	nested = false,
	bailOnCurly = false
) => {
	/** @type {Mutable<number[]>} */
	const values = takeList();
	S._listDropped = false;
	S._listHeldCurlyBlock = false;
	// Process input
	for (;;) {
		const t = ts.next();
		const tt = t.type;

		// <eof-token>
		// stop token (if passed)
		// Return values.
		if (tt === TT_EOF || tt === stopToken) {
			return values;
		}
		// <}-token>
		// If nested is true, return values.
		// Otherwise, this is a parse error. Consume a token from input and append the result to values.
		if (tt === TT_RIGHT_CURLY_BRACKET) {
			if (nested) return values;
			reportParseError(
				ts.input,
				"unexpected-right-curly-bracket",
				t.start,
				t.end,
				"warning"
			);
			const closer = consumeATokenAsNode(ts);
			// Keep unless the type is explicitly marked skip (1); an out-of-range
			// lookup on a short `skip.types` yields `undefined`, which must not drop.
			if (!S._skipActive || S._skipTypes[nodeTypeOf(closer)] !== 1) {
				values.push(closer);
			} else {
				S._listDropped = true;
			}
			continue;
		}
		// A top-level `{` dooms the list for a bailing caller once anything stands
		// before it (a lone `{}` block is the whole value, §5.4.6 step 8); leading
		// whitespace was discarded, so any value kept or dropped does.
		if (
			bailOnCurly &&
			tt === TT_LEFT_CURLY_BRACKET &&
			(values.length !== 0 || S._listDropped)
		) {
			return null;
		}
		// Anything else: consume a component value and append it to values. A
		// skipped leaf type short-circuits first, writing no column slot and
		// building no node; a block or function never skips here.
		if (
			S._skipActive &&
			tt !== TT_FUNCTION &&
			!(tt >= TT_LEFT_PARENTHESIS && tt <= TT_LEFT_CURLY_BRACKET) &&
			S._skipTypes[ttToNodeType[tt]] === 1
		) {
			// `t` was just peeked and is a skipped value leaf (never EOF).
			if (tt !== TT_WHITESPACE) S._listDropped = true;
			ts.advance();
			continue;
		}
		// A plain token is a leaf, made here rather than through
		// `consumeAComponentValue`: most of a prelude or a value is one.
		// 0 for exactly the tokens opening a function, url or block here.
		const leafType = ttToNodeType[tt];
		if (leafType !== 0) {
			// A leaf of a skipped type was dropped above. `ts.advance()` inlined.
			ts._pos = t.end;
			ts._hasNext = false;
			// `makeLeaf` written out, the commonest node there is.
			const id = T._nodeCount + 1;
			if (id >= T._nodeCapacity) growNodeColumns(id + 1);
			T._types[id] = leafType;
			T._starts[id] = t.start;
			T._ends[id] = t.end;
			T._nodeCount = id;
			S._ordinals[id] = ++S._ordinalCount;
			values.push(id);
			continue;
		}
		if (tt === TT_LEFT_CURLY_BRACKET) S._listHeldCurlyBlock = true;
		const node = consumeAComponentValue(ts, t);
		if (!S._skipActive || S._skipTypes[nodeTypeOf(node)] !== 1) {
			values.push(node);
		} else {
			S._listDropped = true;
		}
	}
};

/**
 * Consume a component value, CSS Syntax Level 3 [§5.4.8](https://drafts.csswg.org/css-syntax/#consume-component-value) - consumes the next value (simple block, function, or single token); callers guard against EOF before calling.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {Borrowed<MutableToken>=} t the next token, if the caller already peeked it (defaults to `ts.next()`)
 * @returns {SimpleBlock | FunctionNode | ComponentValue} the consumed component value
 */
const consumeAComponentValue = (ts, t = ts.next()) => {
	// `t` is the next token, which hot callers pass in to skip a redundant
	// `ts.next()` per component value. The three contiguous opening brackets
	// consume a simple block and return it.
	const tt = t.type;
	if (tt >= TT_LEFT_PARENTHESIS && tt <= TT_LEFT_CURLY_BRACKET) {
		return /** @type {SimpleBlock} */ (consumeASimpleBlock(ts, t));
	}
	// <function-token>
	// Consume a function from input and return the result.
	if (tt === TT_FUNCTION) {
		return /** @type {FunctionNode} */ (consumeAFunction(ts, t));
	}
	// Anything else: consume a token and return it, asserted not EOF. Inlines
	// `consumeATokenAsNode`, since `t` is the peeked token - a call saved per leaf
	// component value, the bulk of the nodes on a large stylesheet.
	ts.advance();
	return tokenToNode(t);
};

/**
 * Consume a simple block, CSS Syntax Level 3 [§5.4.9](https://drafts.csswg.org/css-syntax/#consume-simple-block) - the next token must be `(`, `[`, or `{` (asserted); consumes component values via `consumeAComponentValue` until the mirror closing token (`)`, `]`, `}`) or EOF, returning the partial block on EOF.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {Borrowed<MutableToken>} open the next token, which the caller already peeked
 * @returns {SimpleBlock | undefined} the parsed simple block
 */
const consumeASimpleBlock = (ts, open) => {
	// Assert (spec): the next token of input is <{-token>, <[-token>, or <(-token>.
	// Mirror closing token (`opener + 3`) and the associated block char.
	const ending = open.type + 3;
	const token = BLOCK_TOKEN_CHAR[open.type - TT_LEFT_PARENTHESIS];

	// Let block be a new simple block with its associated token set to the next token and with its value initially set to an empty list.
	const block = makeContainer(NodeType.SimpleBlock, open.start, open.end);
	setToken(block, token);
	// Sealed (`setValue`) at the return, once complete.
	/** @type {Mutable<number[]>} */
	const val = takeList();

	// Discard a token from input.
	ts.advance();

	// Process input
	for (;;) {
		const t = ts.next();
		const tt = t.type;

		// <eof-token>
		// ending token
		// Discard a token from input. Return block.
		if (tt === TT_EOF || tt === ending) {
			if (tt !== TT_EOF) ts.advance();
			setValue(block, val);
			T._ends[block] = t.end;
			return block;
		}

		// anything else
		// Consume a component value from input and append the result to block's value.
		val.push(consumeAComponentValue(ts, t));
	}
};

/**
 * Consume a function, CSS Syntax Level 3 [§5.4.10](https://drafts.csswg.org/css-syntax/#consume-function) - consumes component values up to the matching `)` or EOF, returning the partial function on EOF.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {Borrowed<MutableToken>} tFn the next token, which the caller already peeked
 * @returns {FunctionNode | undefined} the consumed function node
 */
const consumeAFunction = (ts, tFn) => {
	// Assert (spec): the next token is a <function-token>.
	// Consume a token from input, and let function be a new function with its name equal the returned token's value, and a value set to an empty list.
	const fn = makeContainer(NODE_TYPE_FUNCTION, tFn.start, tFn.end);
	// The setters written out: unoptimized code never inlines them.
	T._aux0[fn] = tFn.end - 1;
	ts.advance();
	// Sealed (`setValue`) at the return, once complete.
	/** @type {Mutable<number[]>} */
	const val = takeList();

	// Process input
	for (;;) {
		const t = ts.next();
		const tt = t.type;

		if (tt === TT_EOF || tt === TT_RIGHT_PARENTHESIS) {
			// <eof-token>
			// <)-token>
			// Discard a token from input. Return function.
			if (tt !== TT_EOF) ts.advance();
			setValue(fn, val);
			T._ends[fn] = t.end;
			return fn;
		}

		// anything else
		// Consume a component value from input and append the result to function's value.
		// Same pre-materialization skip as `consumeAListOfComponentValues`.
		if (
			S._skipActive &&
			tt !== TT_FUNCTION &&
			!(tt >= TT_LEFT_PARENTHESIS && tt <= TT_LEFT_CURLY_BRACKET) &&
			S._skipTypes[ttToNodeType[tt]] === 1
		) {
			// `t` was just peeked and is a skipped value leaf (never EOF).
			ts.advance();
			continue;
		}
		// A plain token is a leaf, made here rather than through
		// `consumeAComponentValue`: most of a prelude or a value is one.
		// 0 for exactly the tokens opening a function, url or block here.
		const leafType = ttToNodeType[tt];
		if (leafType !== 0) {
			// A leaf of a skipped type was dropped above. `ts.advance()` inlined.
			ts._pos = t.end;
			ts._hasNext = false;
			// `makeLeaf` written out, the commonest node there is.
			const id = T._nodeCount + 1;
			if (id >= T._nodeCapacity) growNodeColumns(id + 1);
			T._types[id] = leafType;
			T._starts[id] = t.start;
			T._ends[id] = t.end;
			T._nodeCount = id;
			S._ordinals[id] = ++S._ordinalCount;
			val.push(id);
			continue;
		}
		const node = consumeAComponentValue(ts, t);
		if (!S._skipActive || S._skipTypes[nodeTypeOf(node)] !== 1) {
			val.push(node);
		}
	}
};

/**
 * Parses text into the store as nodes of a goal, the text joining the input
 * so the nodes read their source there.
 * @param {"values" | "declarations" | "rules" | "stylesheet"} goal what the text reads as
 * @param {string} text the text
 * @returns {Node[] | null} the nodes, null where it reads as something else
 */
const parseCssFragment = (goal, text) => {
	const base = S._input.length;
	// Preprocessing keeps every offset, so the source reads the nodes there too.
	S._input += preprocessInputStream(text);
	S._originalInput += text;
	const streamBlocks = S._streamBlocks;
	const skipActive = S._skipActive;
	const skipTypes = S._skipTypes;
	const skipSelector = S._skipSelectorPrelude;
	const skipAtRule = S._skipAtRulePrelude;
	const parseError = S._parseError;
	S._streamBlocks = false;
	S._skipActive = false;
	S._skipTypes = NO_SKIP_TYPES;
	S._skipSelectorPrelude = false;
	S._skipAtRulePrelude = false;
	S._parseError = undefined;
	try {
		const ts = new Tokenizer(S._input, base, S._locConverter);
		if (goal === "values") {
			return /** @type {Node[]} */ (consumeAListOfComponentValues(ts));
		}
		if (goal === "stylesheet") return consumeAStylesheetsContents(ts);
		const { decls, rules } = consumeABlocksContents(ts);
		if (goal === "declarations") return rules.length === 0 ? decls : null;
		return decls.length === 0 ? rules : null;
	} finally {
		S._streamBlocks = streamBlocks;
		S._skipActive = skipActive;
		S._skipTypes = skipTypes;
		S._skipSelectorPrelude = skipSelector;
		S._skipAtRulePrelude = skipAtRule;
		S._parseError = parseError;
	}
};

/**
 * Where the newline ending a bad string (§4.3.5) sits, which the tokenizer leaves
 * out of the token, when that string is the input's last token between two token
 * starts, whitespace aside. Reports no parse errors: the parse already did.
 * @param {number} start offset of a token's start
 * @param {number} end offset of a later token's start
 * @returns {number} the newline's offset, or -1 when the last token is no bad string
 */
const badStringNewline = (start, end) => {
	const parseError = S._parseError;
	S._parseError = undefined;
	try {
		/** @type {Mutable<MutableToken>} */
		const token = createToken();
		let newline = -1;
		for (let pos = start; pos < end; pos = token.end) {
			if (readToken(S._input, pos, token) === undefined) return -1;
			if (token.type !== TT_WHITESPACE) {
				newline = token.type === TT_BAD_STRING_TOKEN ? token.end : -1;
			}
		}
		return newline;
	} finally {
		S._parseError = parseError;
	}
};

/**
 * Take the last direct parse's tree out of `T`, so a later parse leaves it
 * alone; the caller releases it once read.
 * @returns {SyntaxTree | null} the tree, null where there is none to take
 */
const takeParsedTree = () => {
	if (S._grammarDepth !== 0 || S._directParseDepth !== 0) {
		refuseDuringRun("takeParsedTree");
	}
	returnLent();
	return takeTree();
};

/**
 * Give the walk's edits the parse their new text goes through.
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const installEditParsing = () => {
	editedTree.parseFragment = parseCssFragment;
};

installEditParsing();

// The parser's steps the run in `syntax-core.js` drives.
parseSteps.clearListPool = clearListPool;
parseSteps.setEnd = setEnd;
parseSteps.setBlock = setBlock;
parseSteps.growChildStack = growChildStack;
parseSteps.preprocessInputStream = preprocessInputStream;
parseSteps.consumeAStylesheetsContents = consumeAStylesheetsContents;
parseSteps.consumeABlocksContentsInto = consumeABlocksContentsInto;
parseSteps.consumeADeclarationList = consumeADeclarationList;

module.exports.A = A;
module.exports.DARK_PROPERTY = DARK_PROPERTY;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.KEYFRAMES_AT_RULE_RE = KEYFRAMES_AT_RULE_RE;
module.exports.LIGHT_PROPERTY = LIGHT_PROPERTY;
module.exports.NodeType = NodeType;
module.exports.Parser = SyntaxParser;
module.exports.Part = Part;
module.exports.TokenType = TokenType;
module.exports.Tokenizer = Tokenizer;
module.exports.VENDOR_PREFIX = VENDOR_PREFIX;
module.exports.asciiCaseInsensitiveMatch = asciiCaseInsensitiveMatch;
module.exports.asciiLowercaseName = asciiLowercaseName;
module.exports.blockTokenOf = blockTokenOf;
module.exports.buildSkipSet = buildSkipSet;
module.exports.closeAtEof = closeAtEof;
module.exports.closePreludeAtEof = closePreludeAtEof;
module.exports.consumeExtraNewline = consumeExtraNewline;
module.exports.containsSubstitutionFunction = containsSubstitutionFunction;
module.exports.escapeIdentifier = escapeIdentifier;
module.exports.escapeName = escapeName;
module.exports.grammar = grammar;
module.exports.hasSubstitutionInSpan = hasSubstitutionInSpan;
module.exports.isAsciiWhitespace = isAsciiWhitespace;
module.exports.isDashedIdentifier = isDashedIdentifier;
module.exports.isDigit = isDigit;
module.exports.isHexDigit = isHexDigit;
module.exports.isIdentCodePoint = isIdentCodePoint;
module.exports.isIdentStartCodePoint = isIdentStartCodePoint;
module.exports.isLetter = isLetter;
module.exports.isSimpleIdentifier = isSimpleIdentifier;
module.exports.normalizeUrl = normalizeUrl;
module.exports.parseABlocksContents = parseABlocksContents;
module.exports.parseACommaSeparatedListOfComponentValues =
	parseACommaSeparatedListOfComponentValues;
module.exports.parseAComponentValue = parseAComponentValue;
module.exports.parseADeclaration = parseADeclaration;
module.exports.parseAListOfComponentValues = parseAListOfComponentValues;
module.exports.parseARule = parseARule;
module.exports.parseAStylesheet = parseAStylesheet;
module.exports.parseAStylesheetsContents = parseAStylesheetsContents;
module.exports.pickTransforms = pickTransforms;
module.exports.rangeAsciiCaseInsensitiveMatch = rangeAsciiCaseInsensitiveMatch;
module.exports.rangeEquals = rangeEquals;
module.exports.readParsedTree = readParsedTree;
module.exports.readToken = readToken;
module.exports.rulesOf = rulesOf;
module.exports.skipEscape = skipEscape;
module.exports.takeParsedTree = takeParsedTree;
module.exports.terminateIdentifier = terminateIdentifier;
module.exports.toLowerCaseIfNeeded = toLowerCaseIfNeeded;
module.exports.tokenize = tokenize;
module.exports.trimCssWhiteSpace = trimCssWhiteSpace;
module.exports.unescapeIdentifier = unescapeIdentifier;
