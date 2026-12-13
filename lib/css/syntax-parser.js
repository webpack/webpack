/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { escapeUrlRequest } = require("../util/identifier");
const {
	A,
	DARK_PROPERTY,
	Field,
	Flag,
	KEYFRAMES_AT_RULE_RE,
	LIGHT_PROPERTY,
	NodeType,
	Part,
	S,
	SyntaxParser,
	VENDOR_PREFIX,
	asciiLowercaseName,
	blockTokenOf,
	closeAtEof,
	closePreludeAtEof,
	containsSubstitutionFunction,
	escapeIdentifier,
	escapeName,
	grammar,
	hasSubstitutionInSpan,
	isIdentCodePoint,
	parseABlocksContents,
	parseACommaSeparatedListOfComponentValues,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet,
	parseAStylesheetsContents,
	pickTransforms,
	rangeAsciiCaseInsensitiveMatch,
	readParsedTree,
	rulesOf,
	skipEscape,
	takeParsedTree,
	terminateIdentifier,
	toLowerCaseIfNeeded,
	trimCssWhiteSpace
} = require("./syntax-core");
const {
	CC_ASTERISK,
	CC_LOWER_D,
	CC_SOLIDUS,
	TokenType,
	Tokenizer,
	asciiCaseInsensitiveMatch,
	consumeExtraNewline,
	createToken,
	isAsciiWhitespace,
	isDigit,
	isHexDigit,
	isIdentStartCodePoint,
	isLetter,
	readToken,
	unescapeIdentifier
} = require("./syntax-tokenizer");

/** @import { GatheredLayerText, LIST_NO, LIST_UNKNOWN, LIST_YES, SyntaxPath, T, TakenPiece, dropOverriddenDeclarations, join, mergeDistantRules, parted, settleJoinedSeams, shadowEarlierRule } from "./syntax-core.js" */
/** @import LocConverter from "../util/LocConverter.js" */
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
 * @property {(boolean | "all" | "some" | string | RegExp | ((comment: string) => boolean))=} comments which comments survive: `"some"` (the default) the ones that carry something, `true` / `"all"` every one, `false` none, or the ones a pattern matches / a predicate accepts, over the comment's own text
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
/** @typedef {{ node: Node, offset: number, line: number | undefined, column: number | undefined, entry: RuleEntry, owned: boolean, own: BlockSpans | undefined, parted: boolean }} HeldTopLevel one top-level rule held back for a join, with where it stood, what it recorded, and whether a kept comment stands above it */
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
