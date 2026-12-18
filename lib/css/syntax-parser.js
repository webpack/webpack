/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const LocConverter = require("../util/LocConverter");
const { haltVisitorsAgain, resumeVisitors } = require("../util/haltVisitors");
const { escapeUrlRequest } = require("../util/identifier");
const {
	ABSOLUTE_UNIT_SCALE,
	CSS_WIDE_KEYWORDS,
	DROPPABLE_WHEN_EMPTY_AT_RULES,
	NEVER,
	SUPPORTED_FROM,
	SUPPORT_BROWSERS,
	UNSTATED_BROWSER_PREFIXES
} = require("./data");
const {
	A,
	ALL_TRANSFORMS,
	COLUMN_FIELDS,
	DARK_PROPERTY,
	EMPTY_I32,
	Field,
	Flag,
	HAS_CHILD_LIST,
	KEYFRAMES_AT_RULE_RE,
	LIGHT_PROPERTY,
	LIST_ITEMS_FLOOR,
	LIST_KIND_KEYFRAME,
	LIST_KIND_NESTED,
	LIST_KIND_SELECTOR,
	LIST_YES,
	NAMED_LAYER_BLOCK_RE,
	NAMED_LAYER_OPENER_HEAD,
	NESTED_CUSTOM_MEDIA_REFERENCE_RE,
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
	SHRINK_CAPACITY,
	STREAM_MAX_DEPTH,
	STREAM_MIN_NODES,
	SyntaxParser,
	SyntaxTree,
	T,
	TakenPiece,
	UNKEYED,
	VENDOR_PREFIX,
	WHOLE_TEXT_SPANS,
	asciiLowercaseName,
	atKeyword,
	atKeywordNameEnd,
	atKeywordOf,
	atRuleDeclaredProperties,
	atRuleName,
	blockDeclarations,
	blockProperties,
	blockTokenOf,
	blocksEqual,
	canonicalSelectorList,
	canonicalizeJoined,
	clearRuleEntries,
	closeAtEof,
	composeBlockBody,
	containsSubstitutionFunction,
	cutSpan,
	eachPropertyName,
	editedTree,
	enclosingRuleScope,
	endOf,
	endsInLoneEscape,
	entryListable,
	entryPrelude,
	entrySubjectTypes,
	escapeIdentifier,
	escapeName,
	forgetLayersWritten,
	formerOffset,
	grammarOnComment,
	growListItems,
	growNodeColumns,
	growSpanList,
	hasSubstitutionInSpan,
	holdBySignature,
	identStartsWithDashes,
	isAnonymousLayerPrelude,
	isIdentCodePoint,
	isJoinablePrelude,
	isNamedLayerAtRule,
	joinRuleEntries,
	joinedAtRuleSpans,
	keyDeferredSpan,
	lendSelectorsTo,
	makeContainer,
	makeLeaf,
	namedLayerOpener,
	namesAtRule,
	namesPositionalAtRule,
	nextCapacity,
	nodeTypeOf,
	noteLayerBlock,
	openerKey,
	opensNestedLayer,
	orderRuleList,
	outsideParse,
	ownRuleSpans,
	prefixScope,
	printedValueEnd,
	rangeAsciiCaseInsensitiveMatch,
	rangesEqual,
	readAtRuleSpans,
	readParsedTree,
	readableCondition,
	readsAll,
	readsAllStated,
	reconcileRun,
	refuseDuringRun,
	rekeyShrunkSpan,
	rekeySpan,
	releaseColumns,
	resumeSkippedVisitors,
	returnLent,
	rewriteSpan,
	rootScope,
	ruleEntryOf,
	rulePrelude,
	rulesOf,
	sameVocabulary,
	setBody,
	settleJoinedSeams,
	setupParse,
	shadowPriorsOf,
	skipEscape,
	splitSelectorList,
	startOf,
	streamCommentGap,
	streamEnterRule,
	streamFinishBlock,
	swapColumn,
	swapVisitorPath,
	takeTree,
	targetSupports,
	terminateIdentifier,
	toLowerCaseIfNeeded,
	transformsFrom,
	trimCssWhiteSpace,
	unescapeStringValue,
	valueOf,
	valueReadByTarget,
	valueSupportedFrom,
	walkRule
} = require("./syntax-core");
const {
	commentGaps,
	hasEmptyLine,
	isFormattingIgnored,
	registerFormattingIgnore
} = require("./syntax-layout");
const {
	ALLOWS_COLOR_FUNCTION,
	ALLOWS_COLOR_MIX,
	ALLOWS_CUSTOM_MEDIA,
	ALLOWS_DIR_SELECTOR,
	ALLOWS_DISPLAY_TWO_VALUES,
	ALLOWS_DOUBLE_POSITION,
	ALLOWS_HEX_ALPHA,
	ALLOWS_HWB_COLORS,
	ALLOWS_INSET_SHORTHAND,
	ALLOWS_IS_SELECTOR,
	ALLOWS_LAB_COLORS,
	ALLOWS_LANG_ARGUMENT_LIST,
	ALLOWS_LIGHT_DARK,
	ALLOWS_NESTING,
	ALLOWS_NOT_SELECTOR_LIST,
	ALLOWS_OKLAB_COLORS,
	ALLOWS_OVERFLOW_TWO_VALUES,
	ALLOWS_PLACE_SHORTHAND,
	ALLOWS_RANGE_SPELLING,
	ALLOWS_SYSTEM_UI,
	ALLOWS_TEXT_DECORATION_COLOR_STYLE,
	ALLOWS_TEXT_DECORATION_THICKNESS,
	ALLOWS_WHERE_SELECTOR
} = require("./syntax-targets");
const {
	CC_APOSTROPHE,
	CC_ASTERISK,
	CC_AT_SIGN,
	CC_COLON,
	CC_EXCLAMATION,
	CC_LEFT_CURLY,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE,
	CC_LINE_FEED,
	CC_LOWER_D,
	CC_NUMBER_SIGN,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE,
	CC_SEMICOLON,
	CC_SOLIDUS,
	TT_AT_KEYWORD,
	TT_BAD_STRING_TOKEN,
	TT_BAD_URL_TOKEN,
	TT_CDC,
	TT_CDO,
	TT_COLON,
	TT_COMMA,
	TT_COMMENT,
	TT_DELIM,
	TT_DIMENSION,
	TT_EOF,
	TT_FUNCTION,
	TT_HASH,
	TT_IDENTIFIER,
	TT_LEFT_CURLY_BRACKET,
	TT_LEFT_PARENTHESIS,
	TT_LEFT_SQUARE_BRACKET,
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
	gobbleHex,
	isAsciiWhitespace,
	isDigit,
	isHexDigit,
	isIdentStartCodePoint,
	isLetter,
	isNewline,
	readToken,
	reportParseError,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { LIST_NO, LIST_UNKNOWN, SyntaxPath, TreeSource, dropOverriddenDeclarations, join, mergeDistantRules, parted } from "./syntax-core.js" */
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
/** @import { ParseErrorSeverity } from "../html/syntax-parser.js" */
/** @import { DeferredEmbeddedSource as GenericDeferredEmbeddedSource } from "../util/dataURL.js" */
/** @import { VisitorFn as GenericVisitorFn, VisitorBucket as GenericVisitorBucket, VisitorMap as GenericVisitorMap, CompiledVisitorMap as GenericCompiledVisitorMap, CompiledVisitorBucket as GenericCompiledVisitorBucket, PrintContext as GenericPrintContext, TypedNodePath, EditContext, KeptTree } from "../util/SourceProcessor.js" */
/** @import { CssUrlToken, MutableToken } from "./syntax-tokenizer.js" */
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
 */
/**
 * A CSS Syntax §5.4 top-level consumer that streams each top-level node it
 * produces to `onNode` (in source order) rather than collecting it. Every entry
 * in `TOP_LEVEL_CONSUMERS` shares this shape, so the walk's `grammar` drives any
 * `as` mode through one call - a future mode is just another map entry.
 * @typedef {(ts: Tokenizer, onNode: (node: Rule | Declaration) => void) => void} TopLevelConsumer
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
 * @property {("stylesheet" | "block-contents")=} as which top-level production to consume the source as (see `TOP_LEVEL_CONSUMERS`): `"stylesheet"` (default) or `"block-contents"` (a block's contents, e.g. an HTML `style` attribute)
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
/** @typedef {{ taken: TakenPiece, span: RuleSpan, entry: RuleEntry, prelude: number, grown: boolean }} PriorTopLevel the top-level rule last written out, the piece it stands in, how far into it its block starts, and whether a later rule's selectors joined its list */
/**
 * The earlier rules under one selector {@link shadowEarlierRule} reads a later
 * one against, found by the names they declare: `order` is when each was noted,
 * `byName` the latest of them declaring each name, and `dirty` those written
 * again since, whose names are read once more.
 * @typedef {{ order: Map<RuleSpan, number>, byName: Map<string, RuleSpan[]>, dirty: RuleSpan[] }} ShadowPriors
 */
/**
 * What the CSS printer may be told, on top of the `mode` every language has -
 * the printing slice of `CssProcessOptions`, named once so nothing outside CSS
 * has to enumerate it.
 * @typedef {Pick<CssProcessOptions, "environment" | "declareCharset" | "charset" | "convertLengthUnits" | "convertApproximateColors" | "dropOverriddenDeclarations" | "mergeDistantRules" | "rewriteCustomProperties" | "renderEmbeddedSource" | "deferEmbeddedSource" | "embeddedAnswers" | "closeAtEnd" | "warning" | "transforms" | "unusedSymbols" | "pseudoClasses">} CssPrintOptions
 */
/** @typedef {GenericPrintContext<CssPath, Node, CssPrintOptions>} PrintContext */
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
/**
 * One `@custom-media` or `@custom-selector` rule a source writes: the name it
 * states and the names it is read through, keyed by the rule's own name so the
 * two never meet, and the rule as a statement.
 * @typedef {object} CustomAtRule
 * @property {string} name the name it states, or "" where it states none
 * @property {string[]} references the names it reads
 * @property {string} text the rule, ending in `;`
 */

// The opening bracket types (7..9) and their closers (10..12) are laid out so a
// closer is always `opener + 3`, which `consumeASimpleBlock` uses directly. The
// block char is a dense array indexed by the offset from `TT_LEFT_PARENTHESIS`.
/** @type {SimpleBlockToken[]} */
const BLOCK_TOKEN_CHAR = ["(", "[", "{"];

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
		const ut = /** @type {CssUrlToken} */ (t);
		return makeUrl(t.start, t.end, ut.contentStart, ut.contentEnd);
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
		/** @type {Rule | undefined} */
		let childRule;
		// <at-keyword-token>
		// Consume an at-rule from input, with nested set to true. If a rule was returned, append it to rules.
		if (tt === TT_AT_KEYWORD) {
			if (d >= 0 && !published && sink === undefined) {
				published = true;
				streamPublishFrame(d, streamRule, markNode, markFlat, childBase);
			}
			S._childTop = childTop;
			childRule = consumeAnAtRule(ts, nested);
		}
		// Anything else: mark, then consume a nested declaration, appending it to
		// decls and discarding the mark. Failing that, restore the mark and consume
		// a nested qualified rule stopping at <semicolon-token>, into rules.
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
			S._childTop = childTop;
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
		if (!sink && published && S._frameActive[d] === 1) sink = streamOnNode;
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

// CSS-typed views over the generic visitor machinery (`util/SourceProcessor`),
// re-exported so consumers keep importing them from this module.

/**
 * `as` value -> the §5.4 consumer that streams its top-level nodes. Keyed by the
 * public `CssParserOptions.as` enum.
 * @type {Record<string, TopLevelConsumer>}
 */
const TOP_LEVEL_CONSUMERS = {
	stylesheet: /** @type {TopLevelConsumer} */ (consumeAStylesheetsContents),
	"block-contents": consumeADeclarationList
};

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
 * Forgets a top-level node's edits once it is printed: the next one reuses
 * its ids, but for a declaration list's, which is printed whole at the end.
 * @returns {void}
 */
const resetEdits = () => {
	if (S._editSheet === 0) return;
	/** @type {EditContext} */ (S._editContext).reset();
	S._edited = false;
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
// `_nodeCount` never reaches this, so a non-streaming block's per-child growth
// check is one compare that can never fire - no second code path to maintain.
const STREAM_NO_LIMIT = 0x7fffffff;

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
		opener = `${rulePrelude(A, writer, minify)}{`;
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
				joinsPriorEntry(writer, prior, entry, false)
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
					noteSpans(writer, grown, inner, chain);
					joinGatheredSeam(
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
							: takeDeduped(writer, at, body, inner, own, chain)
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
				const taken = takeDeduped(writer, piece, text, spans, own, chain);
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
	if (S._keptRun) return;
	if (T._nodeCount > T._nodePeak) T._nodePeak = T._nodeCount;
	if (T._listItemTop > T._listItemPeak) T._listItemPeak = T._listItemTop;
	T._nodeCount = S._frameMark[d];
	T._listItemTop = S._frameFlatMark[d];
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
		walkRule(node, S._frameRule[d], index, S._stream.writer);
		if (S._stream.writer !== undefined) {
			streamEmitChild(d, node);
			S._stream.writer.dropStore();
		}
	}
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
 * Whether a beautifying writer keeps a rule as written, so its block is not streamed.
 * @param {Rule} rule the rule whose block follows
 * @returns {CompiledAs<boolean, false>} whether formatting is ignored at the rule; compiled code streams no writer
 */
const streamIgnoresFormatting = (rule) => {
	const writer = S._stream.writer;
	return (
		writer !== undefined &&
		writer.options.mode === "beautify" &&
		isFormattingIgnored(writer, S._originalInput, formerOffset(startOf(rule)))
	);
};

/**
 * Consume a rule's block, streaming its children once the block grows past
 * `STREAM_MIN_NODES`. A block that stays small is handed back materialized for
 * the ordinary walk, so it costs a collect and nothing else.
 * @param {MutablyBorrowed<Tokenizer>} ts token stream
 * @param {Rule} rule the rule whose block follows
 */
const streamConsumeBlock = (ts, rule) => {
	const d = S._depth;
	const ignored = streamIgnoresFormatting(rule);
	const blockStart = ts.next().start;
	ts.advance();
	// Set before the descent: a streamed rule's `enter` runs inside it.
	setBlock(rule, blockStart);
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
			consumeABlocksContentsInto(ts);
		} finally {
			S._streamBlocks = streamBlocks;
		}
		const body = S._bcBody;
		const c = ts.next();
		ts.discard();
		setBody(rule, body);
		setEnd(rule, c.type === TT_RIGHT_CURLY_BRACKET ? c.end : c.start);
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
	consumeABlocksContentsInto(ts, undefined, d, rule);
	S._depth = d;
	const streamed = S._bcStreamed;
	const body = S._bcBody;
	const close = ts.next();
	const end = close.type === TT_RIGHT_CURLY_BRACKET ? close.end : close.start;
	if (close.type !== TT_EOF) ts.advance();
	setEnd(rule, end);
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

/**
 * Take a top-level node, and with it every rule an identical later one has yet
 * to make dead. A rule already taken whose key comes round again is read for
 * nothing, so the piece holding it is written again without it - pieces are
 * joined only when the sheet ends, so one taken long ago is still reachable.
 * @param {PrintContext} writer the print context
 * @param {number} piece the piece the node was taken as
 * @param {string} text the node's printed text
 * @param {RuleSpan[]} spans where its rules land in it
 * @param {BlockSpans | undefined} own what the node recorded while printing
 * @param {string} chain what encloses it, when it is not a top-level node
 * @returns {TakenPiece} the piece, for a fold that grows it
 */
const takeDeduped = (writer, piece, text, spans, own, chain) => {
	// A block the cuts empty is one written empty here, which the printer drops -
	// but only where the block itself carries no meaning.
	const empties =
		own !== undefined &&
		own !== WHOLE_TEXT_SPANS &&
		S._transforms.removeDeadRules &&
		(own.qualified ||
			(own.prelude.charCodeAt(0) === CC_AT_SIGN &&
				DROPPABLE_WHEN_EMPTY_AT_RULES.has(atRuleName(own.prelude))))
			? own.bodyAt
			: -1;
	const taken = new TakenPiece(piece, text, empties);
	noteSpans(writer, taken, spans, chain);
	return taken;
};

/**
 * Note the rules a piece carries, taking back the piece each identical earlier
 * one went out as. Called again for the same piece as a fold grows it.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece they landed in
 * @param {RuleSpan[]} spans where they land in it
 * @param {string} chain what encloses them, "" at the top level
 * @returns {void}
 */
const noteSpans = (writer, taken, spans, chain) => {
	keyDeferredSpan();
	// Every span joins the piece before any cutting: a cut here moves what
	// `taken.spans` holds, and one not yet pushed would keep its old offset.
	for (const span of spans) {
		if (chain.length !== 0) span.scope = enclosingRuleScope(span.scope, chain);
		span.taken = taken;
	}
	// A copy its own size: a first push would give the list room for 17, and
	// the piece holds it until the sheet ends.
	if (taken.spans.length === 0) {
		taken.spans = [...spans];
	} else {
		for (const span of spans) taken.spans.push(span);
	}
	for (const span of spans) {
		if (span.key === UNKEYED) continue;
		const rules = span.scope.rules;
		const before = rules.get(span.key);
		if (before !== undefined) {
			cutSpan(writer, /** @type {TakenPiece} */ (before.taken), before);
		}
		rules.set(span.key, span);
	}
	// After every copy is taken back, so an earlier rule a cut here left flat is
	// read as flat. A distant merge moves a block up past others, out of this order.
	if (!S._transforms.removeDeadRules || S._mergingDistantRules) return;
	// TODO add an option to make this opt-in: over the CSS corpus it costs ~10% of
	// minify CPU for 248 of 2,456,527 gzip bytes.
	for (const span of spans) {
		if (span.key !== UNKEYED && span.len !== 0) {
			shadowEarlierRule(writer, taken, span);
		}
	}
};

// `revert`, `revert-layer`, `revert-rule`: the cascade rolled back past a rule.
const ROLLBACK_RE = /^revert(?:-[a-z]+)?$/i;

/**
 * The names a printed flat rule's declarations write, as `cascadeName` reads
 * them.
 * @param {string} rule the rule's printed text
 * @param {number} open where its `{` sits
 * @returns {Set<string>} the names
 */
const declaredNames = (rule, open) => {
	/** @type {Mutable<Set<string>>} */
	const names = new Set();
	for (const declaration of splitPrintedDeclarations(
		rule.slice(open + 1, -1)
	)) {
		if (declaration.indexOf(":") > 0) names.add(cascadeName(declaration));
	}
	return names;
};

/**
 * The declarations of a printed block body, split on the `;` between them; a
 * nested block is a piece of its own.
 * @param {string} body the text between a rule's braces
 * @returns {string[]} each declaration, without its `;`
 */
const splitPrintedDeclarations = (body) => {
	/** @type {Mutable<string[]>} */
	const out = [];
	let depth = 0;
	let quote = 0;
	let start = 0;
	for (let i = 0; i < body.length; i++) {
		const code = body.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			i++;
		} else if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (
			code === CC_LEFT_PARENTHESIS ||
			code === CC_LEFT_SQUARE ||
			code === CC_LEFT_CURLY
		) {
			depth++;
		} else if (
			code === CC_RIGHT_PARENTHESIS ||
			code === CC_RIGHT_SQUARE ||
			code === CC_RIGHT_CURLY
		) {
			depth--;
			// A nested block ends a piece of its own, which no `;` follows.
			if (code === CC_RIGHT_CURLY && depth === 0) {
				out.push(body.slice(start, i + 1));
				start = i + 1;
			}
		} else if (code === CC_SEMICOLON && depth === 0) {
			out.push(body.slice(start, i));
			start = i + 1;
		}
	}
	if (start < body.length) out.push(body.slice(start));
	return out;
};

/**
 * The name a printed declaration is cascaded under: a custom property's as
 * written, any other lowercased.
 * @param {string} declaration a printed declaration
 * @returns {string} its name
 */
const cascadeName = (declaration) => {
	const name = declaration.slice(0, declaration.indexOf(":"));
	return name.startsWith("--") ? name : toLowerCaseIfNeeded(name);
};

/**
 * Whether one of a later rule's values for a property is read wherever an
 * earlier one is: the same value, or one spelled from its vocabulary.
 * @param {Set<string>} values the later values
 * @param {string} earlier the earlier value
 * @param {string} property the property both declarations write
 * @returns {boolean} true when no engine falls back to the earlier one
 */
const readWherever = (values, earlier, property) => {
	if (values.has(earlier)) return true;
	for (const value of values) {
		if (sameVocabulary(value, earlier, property)) return true;
	}
	return false;
};

// How many earlier rules declaring one name a later one is read against: past
// that, the oldest is no longer taken out, which only leaves it in the output.
const SHADOW_PRIORS_PER_NAME = 256;

/**
 * The names a noted rule declares now, read again only once its text changed.
 * @param {RuleSpan} prior the rule
 * @param {number} open where its `{` sits
 * @returns {Set<string>} the names
 */
const priorDeclaredNames = (prior, open) => {
	const before = /** @type {TakenPiece} */ (prior.taken).text.slice(
		prior.at,
		prior.at + prior.len
	);
	let declared = S._shadowDeclared.get(prior);
	if (declared === undefined || declared.text !== before) {
		declared = { text: before, names: declaredNames(before, open) };
		S._shadowDeclared.set(prior, declared);
	}
	return declared.names;
};

/**
 * File a rule under each name it declares, past the rules filed before it.
 * @param {ShadowPriors} priors the rules under its selector
 * @param {RuleSpan} prior the rule
 * @param {number} open where its `{` sits
 * @returns {void}
 */
const fileShadowPrior = (priors, prior, open) => {
	if (prior.len === 0) return;
	if (!priors.order.has(prior)) {
		priors.order.set(prior, priors.order.size);
		shadowPriorsOf.set(prior, priors);
	}
	for (const name of priorDeclaredNames(prior, open)) {
		let list = priors.byName.get(name);
		if (list === undefined) {
			list = [];
			priors.byName.set(name, list);
		}
		if (list.includes(prior)) continue;
		list.push(prior);
		if (list.length > SHADOW_PRIORS_PER_NAME) list.shift();
	}
};

/**
 * Take out of the latest earlier rule with the same selector, in the same
 * scope, each declaration this one writes again: the later of two equally
 * specific declarations wins wherever both match, whatever stands between.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the rule landed in
 * @param {RuleSpan} span the rule, within that piece
 * @returns {void}
 */
const shadowEarlierRule = (writer, taken, span) => {
	const whole = taken.text;
	const at = span.at;
	const brace = whole.indexOf("{", at);
	// Only a qualified rule: an at-rule is no one cascade. One a later cut
	// leaves flat is read as one, so every rule is noted, flat or not.
	if (
		brace <= at ||
		brace >= at + span.len ||
		whole.charCodeAt(at) === CC_AT_SIGN ||
		span.scope.noShadow
	) {
		return;
	}
	const open = brace - at;
	const selector = whole.slice(at, brace);
	const selectors = span.scope.selectors;
	const noted = selectors.get(selector);
	// A lone prior is held bare: almost every selector is written once.
	if (noted === undefined) {
		selectors.set(selector, span);
		return;
	}
	/** @type {ShadowPriors} */
	let priors;
	if ("byName" in noted) {
		priors = noted;
	} else {
		priors = { order: new Map(), byName: new Map(), dirty: [] };
		fileShadowPrior(priors, noted, open);
		selectors.set(selector, priors);
	}
	// A rule written again since it was filed may declare more names now.
	if (priors.dirty.length !== 0) {
		for (const prior of priors.dirty) fileShadowPrior(priors, prior, open);
		priors.dirty.length = 0;
	}
	const text = whole.slice(at, at + span.len);
	// Per name, the later values and whether one every target reads is among
	// them, and whether one of those is `!important`.
	/** @type {Map<string, { values: Set<string>, read: boolean, important: boolean }>} */
	const later = new Map();
	// Its own declarations: a rule nested in it matches other elements.
	for (const declaration of splitPrintedDeclarations(
		text.slice(open + 1, -1)
	)) {
		if (declaration.includes("{")) continue;
		const colon = declaration.indexOf(":");
		if (colon <= 0) return;
		const name = cascadeName(declaration);
		const end = printedValueEnd(declaration, colon);
		const value = declaration.slice(colon + 1, end);
		// A rollback reads back past this rule, to the earlier one among others.
		if (ROLLBACK_RE.test(value)) return;
		let entry = later.get(name);
		if (entry === undefined) {
			entry = { values: new Set(), read: false, important: false };
			later.set(name, entry);
		}
		entry.values.add(value);
		// A custom property's value is any token stream, so it always parses.
		if (name.startsWith("--") || valueReadByTarget(name, value)) {
			entry.read = true;
			if (end !== declaration.length) entry.important = true;
		}
	}
	// Only the rules declaring a name this one writes, in the order they were
	// noted: a rule writing none of them keeps all it has.
	/** @type {Set<RuleSpan>} */
	const found = new Set();
	for (const name of later.keys()) {
		const list = priors.byName.get(name);
		if (list === undefined) continue;
		let kept = 0;
		for (const prior of list) {
			if (prior.len === 0 || !priorDeclaredNames(prior, open).has(name)) {
				continue;
			}
			found.add(prior);
			list[kept++] = prior;
		}
		list.length = kept;
	}
	const order = priors.order;
	const candidates = [...found].sort(
		(a, b) =>
			/** @type {number} */ (order.get(a)) -
			/** @type {number} */ (order.get(b))
	);
	for (const prior of candidates) {
		if (prior.len === 0) continue;
		const priorTaken = /** @type {TakenPiece} */ (prior.taken);
		const before = priorTaken.text.slice(prior.at, prior.at + prior.len);
		/* istanbul ignore if -- @preserve: a join grows a list only before its rule
		   is noted unless distant merges are on, which skip this; kept as the guard */
		if (
			!before.startsWith(selector) ||
			before.charCodeAt(open) !== CC_LEFT_CURLY
		) {
			continue;
		}
		// A rule still holding a nested one is left whole: only a flat one is
		// written again declaration by declaration.
		if (
			before.includes("{", open + 1) ||
			before.indexOf("}") !== before.length - 1
		) {
			continue;
		}
		/** @type {string[]} */
		const kept = [];
		let dropped = false;
		for (const declaration of splitPrintedDeclarations(
			before.slice(open + 1, -1)
		)) {
			const colon = declaration.indexOf(":");
			const entry = colon > 0 ? later.get(cascadeName(declaration)) : undefined;
			const end = entry === undefined ? 0 : printedValueEnd(declaration, colon);
			// The same value, or one of its vocabulary, fails or parses alike in both.
			if (
				entry !== undefined &&
				(entry.read ||
					readWherever(
						entry.values,
						declaration.slice(colon + 1, end),
						cascadeName(declaration)
					)) &&
				(end === declaration.length || entry.important)
			) {
				dropped = true;
			} else {
				kept.push(declaration);
			}
		}
		if (!dropped) continue;
		if (kept.length === 0) {
			cutSpan(writer, priorTaken, prior);
			continue;
		}
		rewriteSpan(writer, priorTaken, prior, `${selector}{${kept.join(";")}}`);
		rekeyShrunkSpan(writer, priorTaken, prior);
	}
	fileShadowPrior(priors, span, open);
};

// The group rules two of which, side by side with one condition, are one block.
const JOINABLE_GROUP_RULE_RE = /^@(?:media|supports|container|layer)[\s(]/i;

/**
 * Join the group rule a gathered layer block opens with into the same group
 * rule its layer ended on: the gather is what makes the two neighbors, and the
 * later one's body goes in front of the earlier one's `}`.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the gather grew
 * @param {number} at where the gathered body starts in it
 * @param {RuleEntry} first the gathered block's first child, an at-rule
 * @returns {void}
 */
const joinGatheredAtRuleSeam = (writer, taken, at, first) => {
	const opener = first.text.slice(0, first.prelude + 1);
	if (
		!JOINABLE_GROUP_RULE_RE.test(opener) ||
		isAnonymousLayerPrelude(opener.slice(0, -1)) ||
		first.text.length <= opener.length + 1
	) {
		return;
	}
	/** @type {RuleSpan | undefined} */
	let before;
	/** @type {RuleSpan | undefined} */
	let after;
	for (const span of taken.spans) {
		if (span.len === 0) continue;
		if (span.at + span.len === at) before = span;
		else if (span.at === at && span.len === first.text.length) after = span;
	}
	if (before === undefined || after === undefined) return;
	// Its body closes on a block, so the later body needs no `;` in front of it.
	if (
		before.len <= opener.length + 1 ||
		!taken.text.startsWith(opener, before.at) ||
		taken.charCodeAt(before.at + before.len - 2) !== CC_RIGHT_CURLY
	) {
		return;
	}
	growSpanList(
		writer,
		taken,
		before,
		before.len - 1,
		first.text.slice(opener.length, -1)
	);
	cutSpan(writer, taken, after);
};

/**
 * Offer the pair a gathered layer block left side by side the join two siblings
 * are offered. The gather is what makes them neighbors, so nothing else ever
 * reads them as adjacent, and the same sheet minified twice would join them
 * only on the second pass.
 * @param {PrintContext} writer the print context
 * @param {TakenPiece} taken the piece the gather grew
 * @param {number} at where the gathered body starts in it
 * @param {RuleEntry} entry the gathered block's entry
 * @param {PriorTopLevel | null=} last the rule a streamed block wrote last, out in a piece of its own
 * @returns {void}
 */
const joinGatheredSeam = (writer, taken, at, entry, last) => {
	// A layer block always goes out with the entry it printed, children and all.
	const first = /** @type {RuleEntry[]} */ (entry.children)[0];
	if (first !== undefined && first.atRule && first.prelude > 0) {
		joinGatheredAtRuleSeam(writer, taken, at, first);
		return;
	}
	// Only a plain qualified rule lends its selectors, and only the whole of one:
	// a block a nested rule split is described by spans of its own.
	if (first === undefined || first.atRule || first.prelude <= 0) return;
	if (!entryListable(first)) return;
	const block = first.text.slice(first.prelude);
	/** @type {RuleSpan | undefined} */
	let before;
	/** @type {RuleSpan | undefined} */
	let after;
	// A rule nested in the one at the seam closes inside it, so only the seam's
	// own pair meets these two offsets.
	for (const span of taken.spans) {
		if (span.len === 0) continue;
		if (span.at + span.len === at) before = span;
		else if (span.at === at && span.len === first.text.length) after = span;
	}
	if (after === undefined) return;
	if (before === undefined) {
		if (last && joinsLastStreamed(writer, last, first)) {
			cutSpan(writer, taken, after);
		}
		return;
	}
	const prelude = before.len - block.length;
	if (prelude <= 0 || !taken.text.startsWith(block, before.at + prelude)) {
		return;
	}
	if (
		!isJoinablePrelude(
			taken.text.slice(before.at, before.at + prelude),
			first.listKind === LIST_KIND_KEYFRAME,
			first.listKind === LIST_KIND_NESTED
		)
	) {
		return;
	}
	// Only the selectors the list lacks, matched whole: a list already carrying
	// each one says all the rule beside it does, which then just goes.
	const carried = splitSelectorList(
		taken.text.slice(before.at, before.at + prelude)
	);
	const missing = splitSelectorList(entryPrelude(first))
		.filter((one) => !carried.includes(one))
		.join(",");
	if (missing.length !== 0) {
		growSpanList(writer, taken, before, prelude, `,${missing}`);
		rekeySpan(taken, before);
	}
	cutSpan(writer, taken, after);
	if (missing.length === 0) return;
	// Nothing else settles this list: the gathered block goes out as it stands.
	orderRuleList(writer, {
		taken,
		span: before,
		entry: first,
		prelude: prelude + 1 + missing.length,
		grown: true
	});
};

/**
 * Offer the first rule a gathered block brings to the rule a streamed block of
 * its layer ended on, which went out in a piece of its own before the `}` the
 * gather folds in front of: the two stand side by side once it has.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} last the rule the streamed block ended on
 * @param {RuleEntry} first the gathered block's first rule
 * @returns {boolean} true when it took the rule, which then prints nothing
 */
const joinsLastStreamed = (writer, last, first) => {
	// A rule a cut took out since stands next to nothing.
	if (last.span.len === 0 || !joinsPriorEntry(writer, last, first, false)) {
		return last.span.len !== 0 && restatesPrior(last, first);
	}
	if (last.grown) orderRuleList(writer, last);
	return true;
};

/**
 * Whether a rule only restates the one before it: the same block, and every
 * selector already in that one's list, matched whole.
 * @param {PriorTopLevel} prior the rule before it
 * @param {RuleEntry} entry the rule
 * @returns {boolean} true when the rule says nothing the one before it does not
 */
const restatesPrior = (prior, entry) => {
	const { span, taken } = prior;
	if (
		entry.prelude <= 0 ||
		entry.atRule ||
		!rangesEqual(
			taken.text,
			span.at + prior.prelude,
			span.at + span.len,
			entry.text,
			entry.prelude,
			entry.text.length
		)
	) {
		return false;
	}
	// A list holding a selector no engine reads drops whole, restating nothing.
	if (!entryListable(entry) || !entryListable(prior.entry)) return false;
	const carried = splitSelectorList(
		taken.text.slice(span.at, span.at + prior.prelude)
	);
	return splitSelectorList(entryPrelude(entry)).every((one) =>
		carried.includes(one)
	);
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
			gatherDistantAtRule(writer, node, offset, line, column, text, entry)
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
		return takeDeduped(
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
		joinsLastStreamed(writer, last, child[0])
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
	if (prior !== null && held.owned && joinsPrior(writer, prior, held)) {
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
		noteDistantRule(next, held.entry);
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
 * Write the held rule's selectors into the rule before it, where the two print
 * the same block and stand side by side with nothing between.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} prior the rule written out before it
 * @param {HeldTopLevel} held the rule being released
 * @returns {boolean} true when they were taken, and the held rule prints nothing
 */
const joinsPrior = (writer, prior, held) =>
	joinsPriorEntry(writer, prior, held.entry, held.parted);

/**
 * Write one rule's selectors into the rule before it, where the two print the
 * same block and stand side by side with nothing between.
 * @param {PrintContext} writer the print context
 * @param {PriorTopLevel} prior the rule written out before it
 * @param {RuleEntry} entry the rule being released
 * @param {boolean} parted whether a kept comment stands between the two
 * @returns {boolean} true when they were taken, and the later rule prints nothing
 */
const joinsPriorEntry = (writer, prior, entry, parted) => {
	if (!S._transforms.mergeRules) return false;
	if (entry.prelude === -1 || entry.atRule) return false;
	// A kept comment between the two was written above the later rule, which is
	// read where it still stands rather than here, the flush having cleared it.
	if (parted) return false;
	// Read where the rule now stands, never where it was taken: a cut inside its
	// block, or a list this already grew, leaves the entry it went out as stale.
	// Nothing taken since it went out can have cut it whole.
	const span = prior.span;
	const taken = prior.taken;
	if (
		!taken.rangeEquals(
			span.at + prior.prelude,
			span.at + span.len,
			entry.text,
			entry.prelude,
			entry.text.length
		)
	) {
		return false;
	}
	// After the blocks compare, which almost none do: the shape test is a regex.
	if (!entryListable(entry) || !entryListable(prior.entry)) return false;
	// The same rule twice is one rule: nothing stands between them, so the later
	// copy only restates what the earlier already says.
	if (
		prior.prelude === entry.prelude &&
		taken.rangeEquals(
			span.at,
			span.at + prior.prelude,
			entry.text,
			0,
			entry.prelude
		)
	) {
		return true;
	}
	if (
		!lendSelectorsTo(
			writer,
			prior.taken,
			span,
			prior.prelude,
			entryPrelude(entry)
		)
	) {
		return false;
	}
	prior.prelude += 1 + entry.prelude;
	prior.grown = true;
	return true;
};

/**
 * Hold a top-level at-rule stating a condition, or fold one into an earlier
 * sibling stating the same. Its block's rules move to where that one's end, so
 * only what stands between the two can read differently for them.
 * @param {PrintContext} writer the print context
 * @param {Node} node the at-rule
 * @param {number | undefined} offset its source offset
 * @param {number | undefined} line its 0-based source line
 * @param {number | undefined} column its 0-based source column
 * @param {string} text the at-rule as printed
 * @param {RuleEntry} entry the rule it goes out as
 * @returns {boolean} true when it was folded or held, so nothing else takes it
 */
const gatherDistantAtRule = (
	writer,
	node,
	offset,
	line,
	column,
	text,
	entry
) => {
	const prelude = text.slice(0, entry.prelude);
	// A layer is not a condition stated twice: a named one sits where its name
	// was first written, and an anonymous one opens a layer of its own. The join
	// refuses both, so this only keeps the piece from being held for one.
	if (atRuleName(prelude) === "layer") return false;
	const seen = S._distantAtRules.get(prelude);
	if (seen === undefined) {
		// `noteDistantRule` numbers this node next, so that is where it stands.
		S._distantAtRules.set(prelude, {
			at: writer.takeRetractable(node, offset, line, column, text),
			entry,
			seq: S._distantSeq + 1
		});
		return true;
	}
	const declared = atRuleDeclaredProperties(entry);
	if (declared === null) return false;
	// Anything the walk could not see into declares everything, which is how an
	// at-rule between two of these ends the gather.
	if (shadowedSince(declared, seen.seq, entrySubjectTypes(entry))) {
		return false;
	}
	const joined = joinRuleEntries(seen.entry, entry, false);
	if (joined === null) return false;
	// The rule it folded into goes out as it stands, so its seam settles now.
	const merged = settleJoinedSeams(joined);
	writer.rewriteRetractable(seen.at, merged.text);
	seen.entry = merged;
	S._distantAtRuleFolded = true;
	return true;
};

/**
 * Whether a top-level rule after the one numbered `seq` declared `name` for an
 * element the subjects can be - any element, where they are null.
 * @param {string} name a property name, `all`, or `*` for any property
 * @param {number} seq where the candidate's block was held
 * @param {Set<string> | null} subjects the candidate's subject types
 * @returns {boolean} true when such a declaration came since
 */
const declaredSince = (name, seq, subjects) => {
	const at = S._distantDeclaredAt.get(name);
	if (at !== undefined && at > seq) return true;
	if (subjects === null) {
		const typed = S._distantTypedDeclaredAt.get(name);
		return typed !== undefined && typed > seq;
	}
	for (const type of subjects) {
		const typed = S._distantTypeDeclaredAt.get(`${type} ${name}`);
		if (typed !== undefined && typed > seq) return true;
	}
	return false;
};

/**
 * Whether a block declaring `properties` would read differently moved back to
 * where the one numbered `seq` was held: `all` there is shadowed by anything.
 * @param {Iterable<string>} properties the moved block's properties
 * @param {number} seq where the earlier block was held
 * @param {Set<string> | null} subjects the moved selectors' subject types
 * @returns {boolean} true when a rule since declares what it does
 */
const shadowedSince = (properties, seq, subjects) => {
	const since = (/** @type {string} */ name) =>
		declaredSince(name, seq, subjects);
	if (since("all")) return true;
	for (const property of properties) {
		if (property === "all" ? since("*") : eachPropertyName(property, since)) {
			return true;
		}
	}
	return false;
};

/**
 * Note a top-level node the walk has just passed: what it declares, so a later
 * candidate knows whether anything since can shadow its block, and the node
 * itself when a later rule printing the same block could join its selectors.
 * Anything but a plain qualified rule is taken as declaring everything - an
 * at-rule holds rules this cannot see into.
 * @param {PriorTopLevel | null} rule the whole rule it went out as, when it did
 * @param {RuleEntry} entry the rule it went out as
 * @returns {void}
 */
const noteDistantRule = (rule, entry) => {
	S._distantSeq++;
	const plain = entry.prelude !== -1 && !entry.atRule && entry.plain;
	// A condition only narrows which elements read the block it holds, so an
	// at-rule this can read shadows what its own rules declare and no more.
	const written = plain
		? blockProperties(entry.text.slice(entry.prelude + 1, -1))
		: entry.prelude !== -1 && entry.atRule && readableCondition(entry)
			? atRuleDeclaredProperties(entry)
			: null;
	if (written === null || hasEscapedName(written)) {
		S._distantDeclaredAt.set("all", S._distantSeq);
		return;
	}
	const seq = S._distantSeq;
	const subjects = entrySubjectTypes(entry);
	const note = (/** @type {string} */ name) => {
		if (subjects === null) {
			S._distantDeclaredAt.set(name, seq);
			return;
		}
		S._distantTypedDeclaredAt.set(name, seq);
		for (const type of subjects) {
			S._distantTypeDeclaredAt.set(`${type} ${name}`, seq);
		}
	};
	if (written.size !== 0) note("*");
	for (const property of written) {
		eachPropertyName(property, note);
	}
	if (!plain) return;
	if (rule !== null) {
		S._distantSelectors.set(entryPrelude(entry), { rule, seq: S._distantSeq });
	}
	const block = entry.text.slice(entry.prelude);
	// One selector an engine cannot parse invalidates the list it stands in, so a
	// rule that cannot lend its selectors cannot borrow one either.
	if (rule === null || !entryListable(entry) || S._distantRules.has(block)) {
		return;
	}
	S._distantRules.set(block, { rule, seq: S._distantSeq });
};

/**
 * Note what a rule a distant join moved declares, at the place it moved to:
 * a later join moving past that place passes it, one moving to it does not.
 * @param {RuleEntry} entry the moved rule
 * @param {number} seq where the rule it joined was held
 * @returns {void}
 */
const noteMovedDeclarations = (entry, seq) => {
	const written = blockProperties(entry.text.slice(entry.prelude + 1, -1));
	const subjects = entrySubjectTypes(entry);
	/**
	 * @param {Map<string, number>} map a declared-at index
	 * @param {string} key the name it is keyed by
	 */
	const raise = (map, key) => {
		const at = map.get(key);
		if (at === undefined || at < seq) map.set(key, seq);
	};
	/**
	 * @param {string} name a property name it declares
	 */
	const note = (name) => {
		if (subjects === null) {
			raise(S._distantDeclaredAt, name);
			return;
		}
		raise(S._distantTypedDeclaredAt, name);
		for (const type of subjects) {
			raise(S._distantTypeDeclaredAt, `${type} ${name}`);
		}
	};
	if (written.size !== 0) note("*");
	for (const property of written) eachPropertyName(property, note);
};

/**
 * Whether a property set holds a name written with an escape, which the
 * distant merges compare as written and so cannot tell what it declares.
 * @param {Iterable<string>} properties the properties
 * @returns {boolean} true when one holds a `\\`
 */
const hasEscapedName = (properties) => {
	for (const property of properties) {
		if (property.includes("\\")) return true;
	}
	return false;
};

/**
 * Give an earlier rule printing the same block this one's selectors, where the
 * cascade cannot tell: nothing between the two declares what the block does.
 * @param {PrintContext} writer the print context
 * @param {RuleEntry} entry the rule offering its selectors
 * @returns {boolean} true when it was taken, and this rule prints nothing
 */
const mergeIntoDistantRule = (writer, entry) => {
	if (entry.prelude === -1 || entry.atRule || !entryListable(entry)) {
		return false;
	}
	const block = entry.text.slice(entry.prelude);
	const found = S._distantRules.get(block);
	if (found === undefined) return false;
	// A rule a later copy already took back carries nothing to join.
	const { taken, span } = found.rule;
	if (span.len === 0) {
		S._distantRules.delete(block);
		return false;
	}
	// A block repeated at a distance already compresses on its own, so a merge
	// earns wire bytes only where the copy it drops is worth twice the selector.
	if (block.length <= 2 * entry.prelude) return false;
	if (
		shadowedSince(
			blockProperties(block.slice(1, -1)),
			found.seq,
			entrySubjectTypes(entry)
		)
	) {
		return false;
	}
	// Where the block starts in the rule as it now stands - a list this already
	// grew is longer than the one that was taken.
	const preludeNow = span.len - block.length;
	if (!lendSelectorsTo(writer, taken, span, preludeNow, entryPrelude(entry))) {
		return false;
	}
	// The look-back join reads the list's length off this record, which would
	// otherwise still name the list as it was taken.
	found.rule.prelude = span.len - block.length;
	return true;
};

/**
 * Write a rule's declarations into the last earlier rule under the same
 * selector list, where the cascade cannot tell: nothing between the two
 * declares what this one does. `.a{color:red}@media print{.a{top:0}}.a{left:0}`
 * is `.a{color:red;left:0}@media print{.a{top:0}}`.
 * @param {PrintContext} writer the print context
 * @param {RuleEntry} entry the later rule
 * @returns {boolean} true when it was taken, and this rule prints nothing
 */
const joinIntoDistantSelector = (writer, entry) => {
	if (entry.prelude === -1 || entry.atRule || !entry.plain) return false;
	const prelude = entryPrelude(entry);
	const found = S._distantSelectors.get(prelude);
	if (found === undefined || found.rule === S._priorTopLevel) return false;
	/** @type {{ taken: Mutable<TakenPiece>, span: Mutable<RuleSpan> }} */
	const { taken, span } = found.rule;
	const before = taken.text.slice(span.at, span.at + span.len);
	// A list a merge grew since, or a block a cut emptied, is no longer that rule.
	if (
		span.len === 0 ||
		!before.startsWith(prelude) ||
		before.charCodeAt(prelude.length) !== CC_LEFT_CURLY
	) {
		S._distantSelectors.delete(prelude);
		return false;
	}
	const earlier = blockDeclarations(before.slice(prelude.length + 1, -1));
	if (earlier === null || earlier.length === 0) return false;
	const properties = blockProperties(entry.text.slice(entry.prelude + 1, -1));
	if (
		hasEscapedName(properties) ||
		shadowedSince(properties, found.seq, entrySubjectTypes(entry))
	) {
		return false;
	}
	const merged = joinRuleEntries(
		plainRuleEntry(prelude, earlier),
		entry,
		false
	);
	if (merged === null) return false;
	rewriteSpan(writer, taken, span, merged.text);
	rekeySpan(taken, span);
	// What it declares now stands where the earlier rule does.
	noteMovedDeclarations(entry, found.seq);
	// The rule now prints another block, so it is keyed by that one.
	const oldBlock = before.slice(prelude.length);
	const keyed = S._distantRules.get(oldBlock);
	if (keyed !== undefined && keyed.rule === found.rule) {
		S._distantRules.delete(oldBlock);
		const newBlock = merged.text.slice(merged.prelude);
		if (!S._distantRules.has(newBlock)) S._distantRules.set(newBlock, keyed);
	}
	return true;
};

/**
 * Order the selector list of every distant rule a merge grew. The merges
 * append to keep a run of them linear, so the list is ordered once, here,
 * where the sheet leaves no further selector to append.
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const orderDistantLists = (writer) => {
	for (const found of S._distantRules.values()) {
		// Read off the record: a neighbor folded in since may have changed the
		// block it was keyed by, never the list.
		const { span, taken, prelude } = found.rule;
		if (span.len === 0) continue;
		const at = span.at;
		const list = taken.text.slice(at, at + prelude);
		const canonical = canonicalSelectorList(list);
		// A merge refuses a selector the list carries, so nothing is deduplicated
		// away here and the rule keeps the length it was written at.
		if (canonical === list) continue;
		taken.text = `${taken.text.slice(0, at)}${canonical}${taken.text.slice(
			at + prelude
		)}`;
		writer.rewriteRetractable(taken.piece, taken.text);
		span.key = taken.text.slice(at, at + span.len);
	}
};

/**
 * Where the rules of two joined top-level rules stand in the rule they became.
 * The join writes a text of its own, so each side's rules are rebased into it -
 * or, for a shape whose geometry is not read here, given up for the whole rule,
 * which is then all a later copy can take back.
 * @param {RuleEntry} before the earlier rule, as it stood
 * @param {BlockSpans | undefined} beforeOwn what the earlier rule recorded
 * @param {RuleEntry} entry the later rule, as it stood
 * @param {BlockSpans | undefined} own what the later rule recorded
 * @param {RuleEntry} merged the one rule they joined into
 * @returns {BlockSpans | undefined} what the joined rule records
 */
const joinedSpans = (before, beforeOwn, entry, own, merged) => {
	// The later rule only restated the earlier: nothing was written, so nothing
	// the earlier recorded has moved.
	if (merged === before) return beforeOwn;
	// A run of at-rule joins is read where it ends (`emitHeld`), once: read per
	// join, the block it grows would be read again by each.
	if (merged.atRule) return undefined;
	if (beforeOwn === undefined || beforeOwn === WHOLE_TEXT_SPANS) {
		return WHOLE_TEXT_SPANS;
	}
	// Only the block join, which appends the later body whole behind an earlier one
	// holding no rules: a list join lends to a block of declarations, which holds none.
	if (
		merged.prelude !== before.prelude ||
		own === undefined ||
		own === WHOLE_TEXT_SPANS ||
		beforeOwn.spans.length !== 0
	) {
		return WHOLE_TEXT_SPANS;
	}
	const prelude = entryPrelude(merged);
	const length = entry.text.length - entry.prelude - 2;
	const at = merged.text.length - 1 - length - (merged.prelude + 1);
	const shift = at + own.bodyAt - (entry.prelude + 1);
	/** @type {RuleSpan[]} */
	const spans = Array.from(own.spans, (span) => ({
		scope: span.scope,
		key: span.key,
		at: span.at + shift,
		len: span.len,
		taken: null
	}));
	return {
		bodyAt: merged.prelude + 1,
		prelude,
		keyPrelude: openerKey(`${prelude}{`),
		qualified: true,
		spans,
		parts: null,
		query: null,
		anchors: null
	};
};

/**
 * Hand a finished top-level node to the writer, holding a qualified rule back
 * one node so an adjacent one printing the same block can join its selectors.
 * @param {Node} node the top-level node
 * @param {PrintContext} writer the print context
 * @param {number} offset the node's source offset
 * @param {number} end the node's original source end
 * @param {number=} line 0-based source line of the node's start, when mapping
 * @param {number=} column 0-based source column of the node's start, when mapping
 * @returns {void}
 */
const takeTopLevel = (node, writer, offset, end, line, column) => {
	const held = S._heldTopLevel;
	// The node's own text first - taking the held one clears the store it sits in.
	const own =
		writer.options.mode === "beautify"
			? require("../util/printDoc").printDoc(
					writer.getDocument(node),
					writer.options
				)
			: writer.get(node);
	// Read where the node stands rather than where it is emitted: the writer holds
	// a rule back one node, by when the prologue has closed behind it. A rule in
	// front of a `@namespace` is never offered, as taking it back moves one up.
	const drained = drainTopLevelSpans(node);
	const spans = S._namespacePrologueOpen ? undefined : drained;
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
		if (S._mergingDistantRules) noteDistantRule(null, entry);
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
	const runs = entry.prelude === -1 ? hoistedRunsOf(node) : null;
	if (runs !== null) {
		for (let i = 0; i < runs.length; i++) {
			// The first stands where the node does, so it is keyed as `spans` is; the
			// rest follow a rule of the node's own, which closes the prologue.
			takeTopLevelEntry(
				node,
				writer,
				offset,
				end,
				line,
				column,
				runs[i],
				i === 0 && S._namespacePrologueOpen ? undefined : WHOLE_TEXT_SPANS
			);
		}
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
		if (S._mergingDistantRules) noteDistantRule(null, entry);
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
			held.own = joinedSpans(before, held.own, entry, spans, merged);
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
		(mergeIntoDistantRule(writer, entry) ||
			joinIntoDistantSelector(writer, entry))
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
 * whether taking a rule out could still move a `@namespace` up.
 * @param {Rule | Declaration} node the finished top-level node
 * @returns {void}
 */
const closeNamespacePrologue = (node) => {
	if (S._namespacePrologueOpen && T._types[node] === NodeType.QualifiedRule) {
		S._namespacePrologueOpen = false;
	}
};

/**
 * Hands a finished top-level node to the writer at where `at` stands.
 * @param {Rule | Declaration} node the node
 * @param {number} at where the top-level node the walk was in, which edits put `node` beside, starts in the source
 * @param {number} end where that top-level node ended before edits
 * @param {PrintContext} writer the print context
 * @returns {void}
 */
const takeTopLevelAt = (node, at, end, writer) => {
	// Only the start is wanted, and only for a map: `loc` would walk to the end
	// as well and box both, per top-level node, for a line nobody reads.
	if (writer.mapWanted) {
		const start = S._locConverter.get(at);
		takeTopLevel(node, writer, at, end, start.line - 1, start.column);
	} else {
		takeTopLevel(node, writer, at, end);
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
				walkRule(rule, null, index, writer);
			}
		);
	}
	return [...S._sheetRules];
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
		closeNamespacePrologue(node);
		if (!S._keptRun) recycleTopLevel(node);
		if (S._walkStopped && writer === undefined) throw WALK_STOPPED;
		return;
	}
	// A declaration list is composed as a whole, so its nodes are kept - their
	// printed text stays reachable through the writer, which recycling would lose.
	if (S._blockContentsNodes !== null) S._blockContentsNodes.push(node);
	// Reset by `grammar` where a visitor throws.
	S._topLevelNode = node;
	const end = S._beautifyLineBreak === "" ? -1 : formerOffset(endOf(node));
	walkRule(node, null, 0, writer);
	const rules = S._editSheet === 0 ? null : walkEditedRules(writer);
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
			takeTopLevelAt(node, startOf(node), end, writer);
		} else {
			for (const rule of rules) takeTopLevelAt(rule, start, end, writer);
		}
	}
	closeNamespacePrologue(node);
	// The held rule keeps its own entry, so the rest are done with.
	clearRuleEntries();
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
 * @param {MutablyBorrowed<SyntaxTree>} tree the kept tree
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
			if (childTop === S._childStack.length) growChildStack();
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
		if (childTop === S._childStack.length) growChildStack();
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
 * Hand a kept tree's top-level nodes to `sink` as a parse would, each after
 * the comments that come before its end.
 * @param {TreeSource} source the kept tree's source
 * @param {((input: string, start: number, end: number) => number) | undefined} onComment the comment sink
 * @param {(node: Rule | Declaration) => void} sink the top-level sink
 * @returns {void}
 */
const replayKept = (source, onComment, sink) => {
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
			if (onComment !== undefined) {
				onComment(input, comments[at], comments[at + 1]);
			}
		}
		const bi = T._bodyIdx[node];
		if (streams && bi !== 0) {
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
		if (onComment !== undefined) {
			onComment(input, comments[at], comments[at + 1]);
		}
	}
};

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
	const token = createToken();
	for (
		let at = input.indexOf(":");
		at !== -1;
		at = input.indexOf(":", at + 1)
	) {
		let next = readToken(input, at + 1, token);
		while (
			next !== undefined &&
			(next.type === TT_WHITESPACE || next.type === TT_COMMENT)
		) {
			next = readToken(input, next.end, token);
		}
		if (
			next !== undefined &&
			next.type === TT_FUNCTION &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(input.slice(next.start, next.end - 1)),
				"import"
			)
		) {
			return true;
		}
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
	runGrammar(input, moduleValueVisitors(names), undefined, {});
	return names;
};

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
 * @returns {SyntaxTree | undefined} the kept tree, where `tree: true` asked for one
 */
const runGrammar = (given, visitors, writer, options) => {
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
	if (
		writer !== undefined &&
		!S._collectingCustomAtRules &&
		writer.options.mode === "minify" &&
		writer.options.transforms !== undefined &&
		(writer.options.transforms.customMedia === true ||
			writer.options.transforms.customSelectors === true) &&
		namesAtRule(input, CUSTOM_AT_RULE_NAMES)
	) {
		readCustomAtRulesAhead(input, writer);
	}
	const moduleValues =
		writer !== undefined &&
		writer.options.mode === "beautify" &&
		(writer.options.transforms === undefined ||
			writer.options.transforms.foldCase !== false) &&
		namesModuleValue(input)
			? moduleValueNamesAhead(input)
			: null;
	const text =
		keptSource === null ? preprocessInputStream(input) : keptSource.input;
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
	S._namespacePrologueOpen = S._printing && namesNamespaceAtRule(text);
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
		renaming && S._transforms.renameKeyframes ? keyframeRenames(text) : null;
	S._zIndexRenames =
		renaming && S._transforms.rebaseZIndex ? zIndexRenames(text) : null;
	// Only a minifying print that may join rules records where each one stands,
	// which is the one that can put the two a cut leaves side by side together.
	S._topLevelRules =
		writer !== undefined &&
		writer.options.mode === "minify" &&
		S._transforms.mergeRules
			? []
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
		S._prefixingOn = false;
	} else {
		useBrowsers(browsers);
		// The selection answers two questions, and `vendorPrefixes` turns off only
		// the first: which prefixes to write, and which spellings a target reads.
		S._prefixingOn =
			S._prefixBrowsers !== null &&
			/** @type {CssEnvironment} */ (environment).vendorPrefixes !== false;
		S._seenPrefixRules = S._prefixingOn ? new Map() : null;
	}
	// Read once per print: the selection cannot change under a single stylesheet,
	// and each of these is asked per declaration.
	// No selection reads everything, which is what `setupParse` just set.
	if (S._prefixBrowsers !== null) {
		S._targetAllows = 0;
		if (targetSupports("colorHexAlpha")) S._targetAllows |= ALLOWS_HEX_ALPHA;
		if (targetSupports("gradientDoublePosition")) {
			S._targetAllows |= ALLOWS_DOUBLE_POSITION;
		}
		if (targetSupports("displayTwoValues")) {
			S._targetAllows |= ALLOWS_DISPLAY_TWO_VALUES;
		}
		if (targetSupports("systemUiFont")) S._targetAllows |= ALLOWS_SYSTEM_UI;
		if (targetSupports("textDecorationColorStyle")) {
			S._targetAllows |= ALLOWS_TEXT_DECORATION_COLOR_STYLE;
		}
		if (targetSupports("textDecorationThickness")) {
			S._targetAllows |= ALLOWS_TEXT_DECORATION_THICKNESS;
		}
		// WHY: an engine reading custom properties tokenizes by CSS Syntax 3, which
		// parts `.2em.4em`, `0-2px` and `)x`; IE, Presto and pre-Chromium Android
		// read none, and none of them is verifiable here, so their values keep spaces.
		S._oldTokenizer =
			S._someBrowserUnanswered || !readsAll(valueSupportedFrom("var"));
		// WHY: IE 10 and 11 read an omitted `flex` basis as `0px` where the spec
		// says `0%`, and a lone basis by the 2012 draft, so `flex` keeps its parts.
		const selected = S._prefixBrowsers;
		S._tridentTarget =
			S._someBrowserUnanswered ||
			TRIDENT_BROWSERS.some((at) => selected[at] !== undefined);
		if (targetSupports("colorFunction")) {
			S._targetAllows |= ALLOWS_COLOR_FUNCTION;
		}
		if (targetSupports("colorMix")) S._targetAllows |= ALLOWS_COLOR_MIX;
		if (targetSupports("hwbColors")) S._targetAllows |= ALLOWS_HWB_COLORS;
		if (targetSupports("labColors")) S._targetAllows |= ALLOWS_LAB_COLORS;
		if (targetSupports("lightDark")) S._targetAllows |= ALLOWS_LIGHT_DARK;
		// Both carry only a lowering, which leaves a browser nothing states no worse.
		if (readsAllStated(SUPPORTED_FROM.get("whereSelector"))) {
			S._targetAllows |= ALLOWS_WHERE_SELECTOR;
		}
		if (targetSupports("dirSelector")) S._targetAllows |= ALLOWS_DIR_SELECTOR;
		if (targetSupports("nesting")) S._targetAllows |= ALLOWS_NESTING;
		if (targetSupports("customMedia")) S._targetAllows |= ALLOWS_CUSTOM_MEDIA;
		// `&` is the parent selector list, which only `:is()` writes out - so a target
		// reading no `:is()` keeps the nesting the author wrote.
		if (readsAllStated(SUPPORTED_FROM.get("isSelector"))) {
			S._targetAllows |= ALLOWS_IS_SELECTOR;
		}
		S._loweringNesting =
			(S._targetAllows & ALLOWS_NESTING) === 0 &&
			(S._targetAllows & ALLOWS_IS_SELECTOR) !== 0 &&
			S._transforms.lowerUnsupported &&
			writer !== undefined &&
			writer.options.mode === "minify";
		if (targetSupports("langArgumentList")) {
			S._targetAllows |= ALLOWS_LANG_ARGUMENT_LIST;
		}
		if (targetSupports("notSelectorList")) {
			S._targetAllows |= ALLOWS_NOT_SELECTOR_LIST;
		}
		// The pair needs a rule of no specificity to default them, so a target that
		// reads no `:where()` is one this leaves the function alone for.
		S._loweringLightDark =
			(S._targetAllows & ALLOWS_LIGHT_DARK) === 0 &&
			(S._targetAllows & ALLOWS_WHERE_SELECTOR) !== 0 &&
			S._transforms.lowerUnsupported &&
			writer !== undefined &&
			writer.options.mode === "minify";
		// Which half of a `light-dark()` prints depends on a `color-scheme` that may
		// print long before the first call, so the source answers rather than the walk.

		// The function, not a name ending in it: `.scheme-light-dark` and
		// `my-light-dark()` both hold the text, and reading either as a call lowers
		// a sheet that has none. A function name is matched case-insensitively.
		S._sourceNamesLightDark =
			S._loweringLightDark && LIGHT_DARK_CALL_RE.test(S._input);
		S._lightDarkUsed = false;
		if (targetSupports("oklabColors")) S._targetAllows |= ALLOWS_OKLAB_COLORS;
		S._colorFallbacksNeeded =
			(S._targetAllows & ALLOWS_HWB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_LAB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_OKLAB_COLORS) === 0 ||
			(S._targetAllows & ALLOWS_COLOR_FUNCTION) === 0 ||
			(S._targetAllows & ALLOWS_COLOR_MIX) === 0;
		if (targetSupports("insetShorthand")) {
			S._targetAllows |= ALLOWS_INSET_SHORTHAND;
		}
		if (targetSupports("mediaQueryRange")) {
			S._targetAllows |= ALLOWS_RANGE_SPELLING;
		}
		if (targetSupports("placeShorthand")) {
			S._targetAllows |= ALLOWS_PLACE_SHORTHAND;
		}
		if (targetSupports("overflowTwoValues")) {
			S._targetAllows |= ALLOWS_OVERFLOW_TWO_VALUES;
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
	S._walkVisitors = visitors;
	S._commentBucket = visitors[NodeType.Comment];
	S._blockMemo =
		writer !== undefined &&
		writer.options.mode === "minify" &&
		visitors.length === 0 &&
		S._unusedSymbols === null &&
		!S._prefixingOn &&
		!S._colorFallbacksNeeded &&
		S._renderEmbeddedSource === undefined &&
		S._deferEmbeddedSource === undefined
			? new Map()
			: null;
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
	const ts = S.reset(text, bomOffset, locConverter, onComment);
	const consume = TOP_LEVEL_CONSUMERS[as] || consumeAStylesheetsContents;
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
			replayKept(keptSource, onComment, sink);
		}
		if (S._blockContentsNodes === null) {
			flushTopLevel(writer);
			// A gathered layer's text is built off this parse's state, which is gone
			// by when the output is read.
			if (S._layersGathered && writer !== undefined) writer._settleDeferred();
			if (writer !== undefined) reconcileTopLevel(writer);
			if (S._mergingDistantRules && writer !== undefined) {
				orderDistantLists(writer);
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
				emitStylesheetGap(writer, S._originalInput.length, true);
				let trailing = writer.takeInserts(0, Infinity);
				const comments = trailing.match(/\/\*[\s\S]*?(?:\*\/|$)/g);
				if (comments !== null && comments.join("") === trailing) {
					trailing = comments
						.map((comment) =>
							comment.length >= 4 && comment.endsWith("*/")
								? comment
								: closeAtEof(comment)
						)
						.join(S._beautifyLineBreak);
				}
				if (trailing !== "") {
					// An unfinished comment owns its EOF whitespace as part of its contents.
					writer.emitStreamed(
						trailing.endsWith("*/")
							? `${trailing}${S._beautifyLineBreak}`
							: trailing
					);
				}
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
			// A nesting deeper than the host's stack is an input the caller can act
			// on, so it fails as the JavaScript parser's does rather than as a crash.
			if (
				err instanceof Error &&
				(/\bstack\b.*\b(exceeded|overflow)\b/i.test(err.message) ||
					/\btoo much recursion\b/i.test(err.message))
			) {
				const { line, column } = locConverter.get(ts._pos);
				throw new SyntaxError(
					`Not enough stack space to parse input (${line}:${column})`,
					{ cause: err }
				);
			}
			throw err;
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
		listPool.length = 0;
		if (T._listItems.length > SHRINK_CAPACITY) {
			T._listItemGrowHint = T._listItemPeak;
			T._listItems = EMPTY_I32;
		}
		S._walkVisitors = /** @type {CompiledVisitorMap} */ (
			/** @type {CompiledVisitorMap | never[]} */ ([])
		);
		S._commentBucket = undefined;
		if (T._nodeCapacity > SHRINK_CAPACITY) {
			// +1: node ids are 1-based and grow fires at `id >= capacity`.
			T._nodeGrowHint = T._nodePeak + 1;
			T._nodeCapacity = 0;
			releaseColumns();
		}
		T._nodePeak = 0;
		T._listItemPeak = 0;
	}
};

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
// A call, not a name that ends in one: the character before it has to close an
// identifier, and a function name is matched without regard to case.
const LIGHT_DARK_CALL_RE = /(^|[^\w-])light-dark\(/i;

// No specificity at all, so every rule that sets `color-scheme` - `html` and
// `*` included - overrides it wherever it stands, which is what lets it be
// written last. The empty value carries no space: a second pass takes one off.
const LIGHT_DARK_DEFAULTS = `:where(:root){${LIGHT_PROPERTY}:initial;${DARK_PROPERTY}:}`;

/**
 * The rules a top-level node's text is, where it recorded them: their texts are
 * what it printed, which is the text the sheet carries for it.
 * @param {Node} node a top-level rule
 * @returns {RuleEntry[] | null} an entry per rule, or null
 */
const hoistedRunsOf = (node) => {
	const runs = S._hoistedRuns[node];
	return runs === undefined ? null : runs;
};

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
 * A plain rule built from a prelude and the declarations it holds.
 * @param {string} prelude its selector list, as printed
 * @param {PrintedDeclaration[]} declarations its declarations, in order
 * @returns {RuleEntry} the rule
 */
const plainRuleEntry = (prelude, declarations) => ({
	text: `${prelude}{${declarations.map((one) => one.text).join(";")}}`,
	prelude: prelude.length,
	atRule: false,
	plain: true,
	listable: LIST_YES,
	listKind: LIST_KIND_SELECTOR,
	children: null,
	head: "",
	unordered: false,
	list: null,
	block: null,
	declarations
});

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
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const set = new Uint8Array(32);
	for (let i = 0; i < nodeTypes.length; i++) set[nodeTypes[i]] = 1;
	return set;
};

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

const TRIDENT_BROWSERS = ["ie", "ie_mob"].map((name) =>
	SUPPORT_BROWSERS.indexOf(name)
);

const CUSTOM_AT_RULE_NAMES = new Set(["custom-media", "custom-selector"]);

// The words an `animation` value spells with, which a keyframes name standing
// beside them is never renamed to or from.
const ANIMATION_KEYWORDS = new Set([
	"alternate",
	"alternate-reverse",
	"auto",
	"backwards",
	"both",
	"default",
	"ease",
	"ease-in",
	"ease-in-out",
	"ease-out",
	"forwards",
	"infinite",
	"inherit",
	"initial",
	"linear",
	"none",
	"normal",
	"paused",
	"reverse",
	"revert",
	"revert-layer",
	"running",
	"step-end",
	"step-start",
	"unset"
]);

// The calls a value is substituted through, whose contents the print leaves be.
const SUBSTITUTION_CALLS = new Set(["attr", "env", "if", "var"]);

/**
 * Whether a function token calls a substitution: `var()` and its kin in any
 * spelling, or a custom function, whose result the print cannot see.
 * @param {string} text the function token's text, its `(` included
 * @returns {boolean} true when the call substitutes a value
 */
const substitutionCall = (text) => {
	const name = unescapeIdentifier(text.slice(0, -1));
	return (
		name.startsWith("--") || SUBSTITUTION_CALLS.has(asciiLowercaseName(name))
	);
};

/**
 * The declarations a source writes whose name `wanted` accepts, each as its
 * lowercased name and the significant tokens of its value. Read off the
 * tokens: a name opening a statement and followed by a `:`.
 * @param {string} input the source
 * @param {(name: string) => boolean} wanted whether a declaration name is read
 * @param {boolean} tested whether one a `(` opens, as a `@supports` test, is read
 * @returns {{ name: string, tokens: { type: number, text: string }[] }[]} the declarations
 */
const scanDeclarations = (input, wanted, tested) => {
	/** @type {Mutable<MutableToken>} */
	const token = createToken();
	/** @type {Mutable<{ name: string, tokens: { type: number, text: string }[] }[]>} */
	const out = [];
	let pos = 0;
	let previous = TT_LEFT_CURLY_BRACKET;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		const type = found.type;
		if (type === TT_WHITESPACE || type === TT_COMMENT) continue;
		// A `}` closes a nested rule, after which its parent's declarations go on.
		const opens =
			previous === TT_LEFT_CURLY_BRACKET ||
			previous === TT_SEMICOLON ||
			previous === TT_RIGHT_CURLY_BRACKET ||
			(tested && previous === TT_LEFT_PARENTHESIS);
		previous = type;
		if (type !== TT_IDENTIFIER || !opens) continue;
		const raw = unescapeIdentifier(input.slice(found.start, found.end));
		const name = raw.startsWith("--") ? raw : asciiLowercaseName(raw);
		if (!wanted(name)) continue;
		let next = readToken(input, pos, token);
		while (
			next !== undefined &&
			(next.type === TT_WHITESPACE || next.type === TT_COMMENT)
		) {
			pos = next.end;
			next = readToken(input, pos, token);
		}
		if (next === undefined || next.type !== TT_COLON) continue;
		pos = next.end;
		/** @type {Mutable<{ type: number, text: string }[]>} */
		const tokens = [];
		let depth = 0;
		for (;;) {
			const value = readToken(input, pos, token);
			if (value === undefined) break;
			const valueType = value.type;
			if (
				depth === 0 &&
				(valueType === TT_SEMICOLON ||
					valueType === TT_RIGHT_CURLY_BRACKET ||
					valueType === TT_RIGHT_PARENTHESIS)
			) {
				break;
			}
			pos = value.end;
			if (
				valueType === TT_FUNCTION ||
				valueType === TT_LEFT_PARENTHESIS ||
				valueType === TT_LEFT_SQUARE_BRACKET ||
				valueType === TT_LEFT_CURLY_BRACKET
			) {
				depth++;
			} else if (
				valueType === TT_RIGHT_PARENTHESIS ||
				valueType === TT_RIGHT_SQUARE_BRACKET ||
				valueType === TT_RIGHT_CURLY_BRACKET
			) {
				depth--;
			}
			if (valueType === TT_WHITESPACE || valueType === TT_COMMENT) continue;
			tokens.push({
				type: valueType,
				text: input.slice(value.start, value.end)
			});
		}
		previous = TT_SEMICOLON;
		out.push({ name, tokens });
	}
	return out;
};

/**
 * The short name for the `index`th renamed keyframes: `a` to `Z`, then two
 * letters and on, every one an identifier.
 * @param {number} index the position in renaming order
 * @returns {string} the name
 */
const shortName = (index) => {
	const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	let name = "";
	let rest = index;
	do {
		name = letters[rest % letters.length] + name;
		rest = Math.floor(rest / letters.length) - 1;
	} while (rest >= 0);
	return name;
};

/**
 * The shorter name each `@keyframes` this source defines is renamed to, for
 * `renameKeyframes`. A name a custom property or a substituted `animation`
 * value spells is kept, since the print cannot see where it is read.
 * @param {string} input the source
 * @returns {Map<string, string> | null} old name to new, or null for none
 */
const keyframeRenames = (input) => {
	const token = createToken();
	/** @type {string[]} */
	const defined = [];
	/** @type {Set<string>} */
	const taken = new Set(ANIMATION_KEYWORDS);
	/** @type {Set<string>} */
	const kept = new Set();
	// A name `unusedSymbols` lists is read by the unused check as written, so
	// it is never renamed nor given to another.
	if (S._unusedSymbols !== null) {
		for (const name of S._unusedSymbols) {
			taken.add(name);
			kept.add(name);
		}
	}
	let pos = 0;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		if (found.type !== TT_AT_KEYWORD) continue;
		const kind = atKeyword(input.slice(found.start + 1, found.end));
		if (kind !== "keyframes" && !/^-[a-z]+-keyframes$/.test(kind)) continue;
		let next = readToken(input, pos, token);
		while (
			next !== undefined &&
			(next.type === TT_WHITESPACE || next.type === TT_COMMENT)
		) {
			pos = next.end;
			next = readToken(input, pos, token);
		}
		if (next === undefined) break;
		const text = input.slice(next.start, next.end);
		if (next.type === TT_IDENTIFIER) {
			defined.push(unescapeIdentifier(text));
		} else if (next.type === TT_STRING) {
			// A quoted definition defines the same name, which stays as written.
			const quoted = unescapeStringValue(text.slice(1, -1));
			taken.add(quoted);
			kept.add(quoted);
		}
	}
	if (defined.length === 0) return null;
	const declarations = scanDeclarations(
		input,
		(name) =>
			name.startsWith("--") ||
			name === "animation" ||
			name === "animation-name" ||
			/^-[a-z]+-animation(?:-name)?$/.test(name),
		true
	);
	for (const { name, tokens } of declarations) {
		const custom = name.startsWith("--");
		const substituted = tokens.some(
			(one) => one.type === TT_FUNCTION && substitutionCall(one.text)
		);
		for (const one of tokens) {
			if (one.type !== TT_IDENTIFIER && one.type !== TT_STRING) continue;
			const value =
				one.type === TT_STRING
					? unescapeStringValue(one.text.slice(1, -1))
					: unescapeIdentifier(one.text);
			taken.add(value);
			if (custom || substituted || one.type === TT_STRING) kept.add(value);
		}
	}
	for (const name of defined) taken.add(name);
	/** @type {Map<string, string>} */
	const renames = new Map();
	let index = 0;
	for (const name of defined) {
		if (
			renames.has(name) ||
			kept.has(name) ||
			ANIMATION_KEYWORDS.has(asciiLowercaseName(name))
		) {
			continue;
		}
		let renamed = shortName(index++);
		while (taken.has(renamed)) renamed = shortName(index++);
		if (renamed.length >= name.length) continue;
		taken.add(renamed);
		renames.set(name, renamed);
	}
	return renames.size === 0 ? null : renames;
};

// A `z-index` the rebase can read: an integer, or a keyword naming no level.
const Z_INDEX_INTEGER_RE = /^[+-]?\d+$/;

// The words a `transition` value spells besides the property it names.
const TRANSITION_KEYWORDS = new Set([
	"allow-discrete",
	"ease",
	"ease-in",
	"ease-in-out",
	"ease-out",
	"linear",
	"none",
	"normal",
	"step-end",
	"step-start"
]);

/**
 * Whether this source may animate a `z-index`: a keyframe declaring one, or a
 * transition of `all`, of `z-index`, or of a property it does not name. A
 * level between two rebased ones then passes others the rebase moved.
 * @param {string} input the source
 * @returns {boolean} true when a `z-index` may be animated
 */
const zIndexAnimated = (input) => {
	const transitions = scanDeclarations(
		input,
		(name) =>
			name === "transition" ||
			name === "transition-property" ||
			/^-[a-z]+-transition(?:-property)?$/.test(name) ||
			name === "z-index",
		false
	);
	for (const { name, tokens } of transitions) {
		if (name === "z-index") continue;
		// A trailing `!important` names no property the transition runs on.
		const important =
			tokens.length >= 2 &&
			tokens[tokens.length - 2].type === TT_DELIM &&
			tokens[tokens.length - 2].text === "!" &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(tokens[tokens.length - 1].text),
				"important"
			);
		const end = important ? tokens.length - 2 : tokens.length;
		let named = false;
		for (let i = 0; i <= end; i++) {
			const one = i === end ? undefined : tokens[i];
			if (one === undefined || one.type === TT_COMMA) {
				if (!named) return true;
				named = false;
				continue;
			}
			if (one.type === TT_FUNCTION) return true;
			if (one.type !== TT_IDENTIFIER) continue;
			const word = asciiLowercaseName(unescapeIdentifier(one.text));
			if (word === "all" || word === "z-index" || CSS_WIDE_KEYWORDS.has(word)) {
				return true;
			}
			if (!TRANSITION_KEYWORDS.has(word)) named = true;
		}
	}
	// A keyframe's declarations follow the keyframe selector's `{`, which a
	// rule's own do too: only one inside `@keyframes` counts.
	const token = createToken();
	let pos = 0;
	let depth = 0;
	let inKeyframes = -1;
	let previous = TT_EOF;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) return false;
		pos = found.end;
		const type = found.type;
		if (type === TT_WHITESPACE || type === TT_COMMENT) continue;
		if (type === TT_AT_KEYWORD && inKeyframes === -1) {
			const kind = atKeyword(input.slice(found.start + 1, found.end));
			if (kind === "keyframes" || /^-[a-z]+-keyframes$/.test(kind)) {
				inKeyframes = depth;
			}
		} else if (type === TT_LEFT_CURLY_BRACKET) {
			depth++;
		} else if (type === TT_RIGHT_CURLY_BRACKET) {
			depth--;
			if (depth === inKeyframes) inKeyframes = -1;
		} else if (
			type === TT_COLON &&
			inKeyframes !== -1 &&
			depth > inKeyframes + 1 &&
			previous === TT_IDENTIFIER
		) {
			return true;
		}
		if (type === TT_IDENTIFIER) {
			const word = asciiLowercaseName(
				unescapeIdentifier(input.slice(found.start, found.end))
			);
			previous = word === "z-index" ? TT_IDENTIFIER : TT_EOF;
		} else {
			previous = type;
		}
	}
};

/**
 * The smaller level each positive `z-index` this source writes is rebased to,
 * for `rebaseZIndex`: `1`, `2`, ... in the order they stack. Null where one is
 * anything but an integer or a keyword, since its level is then unknown.
 * @param {string} input the source
 * @returns {Map<number, string> | null} old level to new, or null for none
 */
const zIndexRenames = (input) => {
	if (zIndexAnimated(input)) return null;
	/** @type {Set<number>} */
	const levels = new Set();
	for (const { tokens } of scanDeclarations(
		input,
		(name) => name === "z-index",
		false
	)) {
		const important =
			tokens.length === 3 &&
			tokens[1].type === TT_DELIM &&
			tokens[1].text === "!" &&
			asciiCaseInsensitiveMatch(
				unescapeIdentifier(tokens[2].text),
				"important"
			);
		if (tokens.length !== 1 && !important) return null;
		const one = tokens[0];
		if (one.type === TT_IDENTIFIER) {
			const keyword = asciiLowercaseName(one.text);
			if (keyword === "auto" || CSS_WIDE_KEYWORDS.has(keyword)) continue;
			return null;
		}
		if (one.type !== TT_NUMBER || !Z_INDEX_INTEGER_RE.test(one.text)) {
			return null;
		}
		const level = Number(one.text);
		if (level > 0) levels.add(level);
	}
	/** @type {Map<number, string>} */
	const renames = new Map();
	const sorted = [...levels].sort((a, b) => a - b);
	for (let i = 0; i < sorted.length; i++) {
		if (sorted[i] !== i + 1) renames.set(sorted[i], String(i + 1));
	}
	return renames.size === 0 ? null : renames;
};

/**
 * The `@custom-media` and `@custom-selector` rules a source writes, each as its
 * own statement, in order. One opening a block is no such rule, and is left out.
 * @param {string} input the source
 * @returns {CustomAtRule[]} the rules
 */
const customAtRules = (input) => {
	/** @type {Mutable<MutableToken>} */
	const token = createToken();
	/** @type {Mutable<CustomAtRule[]>} */
	const out = [];
	let pos = 0;
	for (;;) {
		const found = readToken(input, pos, token);
		if (found === undefined) break;
		pos = found.end;
		if (found.type !== TT_AT_KEYWORD) continue;
		const kind = atKeyword(input.slice(found.start + 1, found.end));
		if (!CUSTOM_AT_RULE_NAMES.has(kind)) continue;
		const start = found.start;
		let end = input.length;
		let depth = 0;
		let name = "";
		/** @type {Mutable<string[]>} */
		const references = [];
		// A media name is read only as `(--name)`; `(--name: 1px)` is a feature.
		const media = kind === "custom-media";
		let previous = TT_EOF;
		let pending = "";
		for (;;) {
			const next = readToken(input, pos, token);
			if (next === undefined) break;
			const type = next.type;
			if (type === TT_WHITESPACE || type === TT_COMMENT) {
				pos = next.end;
				continue;
			}
			if (pending !== "" && type === TT_RIGHT_PARENTHESIS) {
				references.push(pending);
			}
			pending = "";
			if (type === TT_IDENTIFIER && input.startsWith("--", next.start)) {
				const named = `${kind} ${unescapeIdentifier(
					input.slice(next.start, next.end)
				)}`;
				if (name === "" && depth === 0) name = named;
				else if (!media) references.push(named);
				else if (previous === TT_LEFT_PARENTHESIS) pending = named;
			}
			previous = type;
			if (
				type === TT_LEFT_PARENTHESIS ||
				type === TT_LEFT_SQUARE_BRACKET ||
				type === TT_FUNCTION
			) {
				depth++;
			} else if (
				depth > 0 &&
				(type === TT_RIGHT_PARENTHESIS || type === TT_RIGHT_SQUARE_BRACKET)
			) {
				depth--;
			} else if (
				depth === 0 &&
				(type === TT_SEMICOLON ||
					type === TT_LEFT_CURLY_BRACKET ||
					type === TT_RIGHT_CURLY_BRACKET)
			) {
				end = type === TT_LEFT_CURLY_BRACKET ? -1 : next.start;
				break;
			}
			pos = next.end;
		}
		if (end !== -1) {
			out.push({ name, references, text: `${input.slice(start, end)};` });
		}
	}
	return out;
};

/**
 * The rules a name is stated by last, each after the ones its query reads, so a
 * single walk has every name it is read through down before it: the last rule
 * stating a name holds, and a cycle is left in the order it was written.
 * @param {CustomAtRule[]} rules the rules, in source order
 * @returns {string} the rules to walk, as one source
 */
const orderCustomAtRules = (rules) => {
	/** @type {Mutable<Map<string, CustomAtRule>>} */
	const last = new Map();
	for (const rule of rules) if (rule.name !== "") last.set(rule.name, rule);
	/** @type {Mutable<Set<CustomAtRule>>} */
	const visited = new Set();
	let out = "";
	/**
	 * @param {CustomAtRule} rule a rule to write after what it reads
	 * @returns {void}
	 */
	const visit = (rule) => {
		if (visited.has(rule)) return;
		visited.add(rule);
		for (const name of rule.references) {
			const read = last.get(name);
			if (read !== undefined) visit(read);
		}
		out += rule.text;
	};
	for (const rule of rules) {
		if (rule.name === "" || last.get(rule.name) === rule) visit(rule);
	}
	return out;
};

// A `@custom-selector` name as a stored list writes it: after one `:`, not two.
const NESTED_CUSTOM_SELECTOR_RE = /(?:^|[^:\\]):(--[^\s(),:.#[>+~*]+)/g;

/**
 * A printed prelude with each quoted string's contents taken out, so a name a
 * string spells is no name read.
 * @param {string} text the printed text
 * @returns {string} it without what its strings hold
 */
const withoutStrings = (text) => {
	let out = "";
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		if (code === CC_REVERSE_SOLIDUS) {
			out += text.slice(i, i + 2);
			i++;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			let end = i + 1;
			while (end < text.length && text.charCodeAt(end) !== code) {
				if (text.charCodeAt(end) === CC_REVERSE_SOLIDUS) end++;
				end++;
			}
			out += `${text[i]}${text[i]}`;
			i = end;
		} else {
			out += text[i];
		}
	}
	return out;
};

/**
 * Drop each name still read through another name in `names`, which is on a
 * cycle and so stands for nothing.
 * @param {Map<string, string>} names each name to what it stands for, in place
 * @param {RegExp} reference a global pattern whose first group is a name read
 * @returns {Map<string, string>} the same map
 */
const dropCyclicNames = (names, reference) => {
	/** @type {string[]} */
	const cyclic = [];
	for (const [name, stated] of names) {
		const written = withoutStrings(stated);
		reference.lastIndex = 0;
		for (
			let found = reference.exec(written);
			found;
			found = reference.exec(written)
		) {
			if (names.has(found[1])) {
				cyclic.push(name);
				break;
			}
		}
	}
	reference.lastIndex = 0;
	for (const name of cyclic) names.delete(name);
	return names;
};

/**
 * Read every `@custom-media` and `@custom-selector` rule a source writes before
 * walking it, so a name is written wherever it is asked for: the last rule
 * stating it holds, and one read through another resolves in either order.
 * @param {string} input the source
 * @param {PrintContext} writer the walk's print context
 * @returns {void}
 */
const readCustomAtRulesAhead = (input, writer) => {
	// Read as the walk reads it (§3.3), so a NUL is the ident code point U+FFFD.
	const rules = customAtRules(preprocessInputStream(input));
	if (rules.length === 0) return;
	const Context =
		/** @type {new (options: PrintContext["options"], printer: PrintContext["_printer"]) => PrintContext} */ (
			writer.constructor
		);
	S._collectingCustomAtRules = true;
	try {
		runGrammar(
			orderCustomAtRules(rules),
			[],
			new Context(writer.options, writer._printer),
			{}
		);
	} finally {
		S._collectingCustomAtRules = false;
	}
	S._customAtRulesSeed = {
		media: dropCyclicNames(
			new Map(S._customMedia),
			NESTED_CUSTOM_MEDIA_REFERENCE_RE
		),
		selectors: dropCyclicNames(
			new Map(S._customSelectors),
			NESTED_CUSTOM_SELECTOR_RE
		)
	};
};

/** @type {Set<string>} */
const NAMESPACE_AT_RULE = new Set(["namespace"]);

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
	namesAtRule(input, NAMESPACE_AT_RULE) && opensNamespaceStatement(input);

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
 * Whether a top-level statement opens on `@namespace`: one at the start, after
 * a `;` or after a block's `}`, outside every block, comment and string. A
 * stray closer is part of the prelude it stands in, so it opens no statement.
 * @param {string} input source
 * @returns {boolean} true when one does
 */
const opensNamespaceStatement = (input) => {
	// The closer each open block waits for.
	/** @type {Mutable<number[]>} */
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
		} else if (closers.length !== 0 || isAsciiWhitespace(code)) {
			// Inside a block, or space between statements.
		} else if (code === CC_SEMICOLON) {
			start = true;
		} else {
			if (start && code === CC_AT_SIGN) {
				const end = atKeywordNameEnd(input, i + 1);
				if (NAMESPACE_AT_RULE.has(atKeyword(input.slice(i + 1, end)))) {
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
	S[key] = parked[key];
	parked[key] = value;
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
 * Exchange every field of `S` with `parked`'s and of `T` with `parkedColumns`':
 * the outer tree is parked on entry to a nested run and read again once the
 * same call puts it back.
 * @param {MutablyBorrowed<SyntaxParser>} parked the spare parser to exchange with
 * @param {MutablyBorrowed<SyntaxTree>} parkedColumns the spare columns to exchange with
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
		return runGrammar(
			/** @type {string | SyntaxTree} */ (input),
			visitors,
			writer,
			options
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
 * Give the walk's edits the parse their new text goes through.
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const installEditParsing = () => {
	editedTree.parseFragment = parseCssFragment;
};

installEditParsing();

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
