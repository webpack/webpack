/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

// cspell:ignore malignmark

const {
	CSS_TYPE,
	HTML_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");

const {
	JSON_TYPE,
	SVG_TYPE,
	buildDataURI,
	readEmbeddedDataURI
} = require("../util/dataURL");
const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const {
	BOOLEAN_ATTRIBUTES,
	EVENT_HANDLER_ATTRIBUTES,
	HTML_ATTRIBUTES,
	HTML_ELEMENTS,
	JAVASCRIPT_SCRIPT_TYPES,
	JSON_SCRIPT_TYPES,
	LEADING_NEWLINE_ELEMENTS,
	LITERAL_TEXT_PARENTS,
	MATHML_TEXT_INTEGRATION,
	SRCSET_ATTRIBUTES,
	TOKEN_LIST_ATTRIBUTES,
	TRANSPARENT_IMPLIED_ELEMENTS,
	URL_ATTRIBUTES,
	VOID
} = require("./data");
const {
	ATTRIBUTE_VALUE_NORMALIZED_BY_DTD,
	BLOCK_CONTENTS,
	CLASSIC_SCRIPT,
	EVENT_HANDLER,
	FLAG_FOSTER_REGION,
	FOREIGN_ELEMENT,
	Field,
	Flag,
	JSON_SUBTYPE_REGEXP,
	MINIFY_DEFER_SRCDOC,
	MINIFY_REMOVE_EMPTY_ATTRIBUTES,
	MINIFY_REMOVE_UNUSED_SVG_NAMESPACES,
	MODULE_SCRIPT,
	NS_MASK,
	Namespace,
	NodeType,
	Part,
	S,
	SHELL_END_HEAD,
	XML_ABOVE_BREAKS_OUT,
	XML_NOT_INLINE,
	answersEmpty,
	asciiLowercase,
	attributeCountOf,
	attributeList,
	attributeOpening,
	attributeQuote,
	beautifyEmbeddedAttributes,
	canOmitEndTag,
	canOmitStartTag,
	canUnquoteAttributeValue,
	closesEarly,
	collapseWhitespaceRuns,
	contentOpensOutside,
	dataOf,
	decodeEntities,
	deferEmbedded,
	documentDeclaresUtf8,
	elementCloseTag,
	embeddedIndent,
	endTagFor,
	endTagOutsideSpan,
	endTagReadsAsText,
	escapeAttribute,
	escapeXmlAttribute,
	escapeXmlText,
	firstChild,
	formNeedsPointerReset,
	formatConditionalBody,
	fosterRunMoves,
	fosterSourceRegion,
	hasSourceTag,
	headLeftBefore,
	impliedCloseTag,
	impliedTableGroupStartNeeded,
	isAllAsciiWhitespace,
	isBooleanAttribute,
	isCssStyleElement,
	isEventHandlerAttribute,
	isFormatIgnored,
	isSvgColor,
	isSvgRoot,
	isXmlChar,
	isXmlWellFormedText,
	keepTemplateOpenersEscaped,
	minifyOpenTag,
	minifyStyleAttribute,
	minimalAttributeValue,
	namespaceOf,
	nextSibling,
	openTagSource,
	opensImpliedShell,
	parentOf,
	parseSrcset,
	printSteps,
	printedStartTag,
	printsNothing,
	quoteDecodedValue,
	renderEmbeddedOrNull,
	rendersNow,
	scriptType,
	sheetDecides,
	sourceCdataBody,
	sourceIgnoredElement,
	spellsSelfClosing,
	startsCharacterReference,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	synthesizeOpenTag,
	tagNameOf,
	takeRenderedSheet,
	templateOpenerCount,
	tokenErrorIn,
	trimSvgValue,
	whitespaceInertUnder,
	writeAttribute,
	xmlAttributeValue,
	xmlBreaksOut,
	xmlCharacterData,
	xmlElementIsStyled,
	xmlForeignFlags,
	xmlOpenTag,
	xmlPredefinedEntity,
	xmlStartTagParts
} = require("./syntax-core");
const {
	CC_AMPERSAND,
	CC_APOSTROPHE,
	CC_EQUALS,
	CC_GREATER_THAN,
	CC_LESS_THAN,
	CC_NUMBER_SIGN,
	CC_QUOTATION_MARK,
	CC_SOLIDUS,
	CC_SPACE,
	STATE_DATA,
	getContentModeForTag,
	isAsciiAlphanumeric,
	isAsciiWhitespace
} = require("./syntax-tokenizer");

/** @import { Doc, LayoutOptions } from "../util/printDoc.js" */
/** @import { PrintedStartTag } from "./syntax-core.js" */
/** @typedef {{ text: string, document: Doc }} Layout */

/**
 * Whether an HTML parser reading the document inline, as `innerHTML` does an
 * SVG, keeps the element foreign: only there do `<![CDATA[` and `/>` read as XML
 * does. A breakout name, an XHTML element or one inside an integration point is
 * HTML, but only in a document rooted at `<svg>` or `<math>`, as no other is read inline.
 * @param {HtmlElement} node the element
 * @returns {boolean} true where an inline read keeps it foreign
 */
const xmlReadsAsForeign = (node) => {
	const parent = T._parents[node];
	const nested = parent !== 0 && T._types[parent] === NodeType.Element;
	// The parent's flags are kept for its other children, so they are read first.
	const flags = xmlForeignFlags(nested ? parent : node);
	if ((flags & XML_NOT_INLINE) !== 0) return true;
	if (nested && (flags & XML_ABOVE_BREAKS_OUT) !== 0) return false;
	return !xmlBreaksOut(node, false);
};

// The node columns `S` writes; one object for the module's life, as `S` is.
const T = S._tree;

const NS_HTML = Namespace.HTML;
const NS_MATHML = Namespace.MathML;

/** @import { HtmlNodeRef, HtmlElement, HtmlDocument, HtmlDocumentFragment, HtmlNode, HtmlAstSkip, HtmlPath, EmbeddedSourceRenderer as SyntaxParserEmbeddedSourceRenderer, HtmlParseOptions } from "./syntax-parser.js" */
/** @typedef {SyntaxParserEmbeddedSourceRenderer} EmbeddedSourceRenderer */
/** @import { DeferredEmbeddedSource as DataURLDeferredEmbeddedSource } from "../util/dataURL.js" */
// These aliases are part of this module's type exports
/** @typedef {DataURLDeferredEmbeddedSource} DeferredEmbeddedSource */
/** @import { VisitorFn as GenericVisitorFn, VisitorBucket as GenericVisitorBucket, VisitorMap as GenericVisitorMap, CompiledVisitorMap as GenericCompiledVisitorMap, PrintContext as GenericPrintContext } from "../util/SourceProcessor.js" */

/** @typedef {HtmlNode | HtmlDocument | HtmlDocumentFragment} HtmlVisitableNode */

// HTML-typed views over the generic visitor machinery (`util/SourceProcessor`).
/**
 * @typedef {GenericVisitorFn<HtmlPath>} VisitorFn
 * @typedef {GenericVisitorBucket<HtmlPath>} VisitorBucket
 * @typedef {GenericVisitorMap<HtmlPath>} VisitorMap
 * @typedef {GenericCompiledVisitorMap<HtmlPath>} CompiledVisitorMap
 */

/**
 * What the minifying printer may rewrite. Every entry is on unless it is
 * `false`, so a document one transform breaks can still be minified by the rest.
 * @typedef {object} HtmlTransformOptions
 * @property {(boolean | "all")=} collapseBooleanAttributes write a boolean attribute as the bare name its presence already means; `true` only the spellings the spec canonicalizes, `"all"` any value
 * @property {(boolean | "all" | "some" | string | RegExp | ((comment: string) => boolean))=} comments which comments survive: `"some"` (the default) the ones that carry something, `true` / `"all"` every one, `false` none, or the ones a pattern matches / a predicate accepts, over the comment's own text. A comment a parser or a server reads is kept whatever this says
 * @property {boolean=} normalizeAttributeQuotes drop or re-pick an attribute value's quotes
 * @property {boolean=} normalizeEnumeratedAttributes fold an enumerated value to the keyword it names
 * @property {boolean=} normalizeListAttributes normalize a space-, comma- or descriptor-separated list value (`class`, `rel`, `srcset`, `sizes`, the viewport `content`)
 * @property {boolean=} normalizeNumericAttributes write an integer attribute the one way its rules read it
 * @property {boolean=} normalizeUrlAttributes drop the whitespace around a URL value (`href`, `src`, `action`, ...), which resolving the URL skips over
 * @property {boolean=} removeOptionalTags leave out an optional tag other than the `<html>` / `<head>` / `<body>` shell, which is `removeImpliedTags`
 */

/**
 * @typedef {object} HtmlProcessOptions
 * @property {number=} printWidth preferred beautify line width (default 80)
 * @property {number=} tabWidth spaces per beautify indentation level (default 2)
 * @property {string=} fragmentContext context element tag name for fragment parsing (see `parseHtml`); the HTML analog of the CSS parser's `as` parse-mode option
 * @property {boolean=} xml parse as XML instead of applying the HTML tree-construction rules
 * @property {boolean=} tree parse once and hand back the whole tree, which `process` then walks or prints in place of a source; parsed as a print parses (scripting on), and a print consumes it. The caller releases it
 * @property {boolean=} removeSvgMetadata omit SVG metadata elements and their contents when minifying XML (default false)
 * @property {boolean=} removeSvgEditorData omit known editor elements and attributes within SVG when minifying XML (default false)
 * @property {boolean=} removeUnusedSvgNamespaces omit unused prefixed namespace declarations within SVG when minifying XML (default false)
 * @property {boolean=} shortenSvgColors offer opaque SVG presentation colors to the inline CSS renderer when minifying XML (default false)
 * @property {boolean=} shortenSvgNumbers shorten SVG geometry and transform decimals, separators and redundant transform arguments without rounding, changing units or rewriting exponent notation when minifying XML (default false)
 * @property {boolean=} shortenSvgPathData compact SVG path numbers, repeated commands and separators without rounding or changing segments when minifying XML (default false)
 * @property {boolean=} srcdoc parse as an `<iframe srcdoc>` document, which is never in quirks mode (see `parseHtml`)
 * @property {boolean=} scripting parse a `noscript` as raw text, as a browser with scripting on does (see `parseHtml`); a print always does
 * @property {HtmlParseOptions["parseError"]=} parseError optional callback for each parse error of the source, as `parseHtml` reports it
 * @property {("\"" | "'")=} xmlQuote the quote an XML minifying print gives an attribute whose value costs the same in either (default `"`); `'` for a document bound for a `"`-quoted string, such as a CSS `url("data:...")`
 * @property {HtmlAstSkip=} skip node kinds to omit from the AST for speed/memory (see `HtmlAstSkip`)
 * @property {HtmlTransformOptions=} transforms which of the meaning-preserving rewrites the minifying print makes; each is on unless it is `false`
 * @property {(boolean | "conservative" | "smart" | "all")=} collapseWhitespace collapse each run of HTML whitespace in text to a single space, except where an ancestor renders it verbatim; `"smart"` also drops what sits against a block edge and `"all"` drops every edge. In XML, remove only whitespace-only text in known SVG containers, under `xml:space` too since that lays out text alone, preserving text and foreign content (default false)
 * @property {boolean=} removeEmptyAttributes drop an attribute whose empty value leaves it in the state its absence gives (default false)
 * @property {boolean=} removeEmptyElements drop an element with no children and no attributes where its bare form renders nothing and nothing reads it; in XML, only SVG g/defs containers with no non-namespace attributes or DTD constraints (default false)
 * @property {boolean=} mergeStyles print a run of adjacent `<style>` elements as one sheet, which removes elements (default false)
 * @property {boolean=} mergeScripts print a run of adjacent bare `<script>` elements whose bodies this print writes itself as one, which removes elements, hoists a later body's declarations into the ones before it, and lets a failing body end the whole run (default false)
 * @property {boolean=} minifyConditionalComments when minifying HTML with the compression plugin, offer the markup inside a conditional comment a browser reads as a comment to `renderEmbeddedSource`, with `as: "conditional-comment"`; an answer that adds, drops or moves a tag is not used
 * @property {boolean=} sortAttributes print an HTML or XML element's attributes commonest name first, ties by name (default false)
 * @property {boolean=} sortTokenLists print every token list the DOM reads as a set (`class`, `rel`, `part`, ...) in token order (default false)
 * @property {boolean=} reuseSvgPaths when minifying XML, reuse unidentified duplicate leaf paths through existing IDs, preserving target element types (default false)
 * @property {boolean=} mergeSvgPaths when minifying XML, merge disjoint crisp axis-aligned paths with explicit opaque paint and disabled dashes and markers (default false)
 * @property {boolean=} cleanupSvgStructure when minifying XML, remove safe wrappers and redundant presentation values without IDs or document dependencies (default false)
 * @property {boolean=} sortSvgDefinitions when minifying XML, sort adjacent resources inside defs by type and ID (default false)
 * @property {boolean=} convertSvgShapes when minifying XML, convert leaf SVG lines, polylines and polygons to shorter paths, or equal-radius ellipses to circles, without rounding (default false)
 * @property {boolean=} sortSvgSymbols when minifying XML, sort adjacent SVG symbol definitions by ID, preserving IDs and references unless document dependencies can observe order (default false)
 * @property {boolean=} removeSvgScripts when minifying XML, remove `script` elements, event handler and `srcdoc` attributes, `javascript:` and `vbscript:` URLs and links to HTML or SVG `data:` documents (default false)
 * @property {boolean=} inlineSvgStyles when minifying XML, move simple SVG stylesheet rules into the style attributes of the elements they match and drop the stylesheets and their classes (default false)
 * @property {string[]=} removeSvgAttributes when minifying XML, remove attributes matching these `element:attribute:value` patterns of case-insensitive regular expressions, each matched whole (default none)
 * @property {{ id?: string[], class?: string[] }=} removeSvgElements when minifying XML, remove elements with these IDs or classes and their content (default none)
 * @property {boolean=} removeSvgTitles when minifying XML, remove SVG `title` elements, which name the image for assistive technology and tooltips (default false)
 * @property {boolean=} removeSvgDescriptions when minifying XML, remove SVG `desc` elements, which describe the image for assistive technology (default false)
 * @property {boolean=} removeSvgRasterImages when minifying XML, remove SVG `image` elements referencing JPEG, PNG or GIF images (default false)
 * @property {boolean=} removeSvgXlink when minifying XML, spell `xlink:href` as the SVG 2 `href` where an element has no `href`, a link's `xlink:show` as `target`, and drop `xlink:type="simple"` (default false)
 * @property {boolean=} removeSvgDimensions when minifying XML, remove the root `svg` element's `width` and `height`, moving plain ones into a missing `viewBox` (default false)
 * @property {boolean=} removeSvgViewBox when minifying XML, remove a root `svg` element's `viewBox` that restates its plain `width` and `height` (default false)
 * @property {boolean=} removeXmlDoctype when minifying XML, remove a DOCTYPE without an internal subset where no entity reference needs one (default false)
 * @property {boolean=} cleanupSvgIds when minifying XML, remove IDs nothing in the document references and shorten the rest, unless document dependencies can read them (default false)
 * @property {boolean=} removeHiddenSvgElements when minifying XML, remove ID-free SVG content hidden by `display="none"`, zero opacity or size, a `visibility` nothing inside sets back, or geometry that draws nothing (default false)
 * @property {boolean=} mergeDisjointSvgPaths when minifying XML, merge adjacent paths of any shape with the same attributes whose bounds, stroke included, do not overlap; lossy, since anti-aliasing can blend a pixel both reach differently once merged (default false)
 * @property {boolean=} applySvgTransforms with `shortenSvgPathData`, bake each SVG path's `transform` into its points at `svgPrecision` decimals (3 when unset), scaling a stroke it scales; lossy (default false)
 * @property {(boolean | "loose")=} convertSvgCurvesToArcs with `shortenSvgPathData`, write SVG path cubic curves within `svgPrecision` decimals (3 when unset) of one circle as arcs of it, or with `"loose"` as svgo fits them, at quarter points and unrounded; lossy (default false)
 * @property {(boolean | "unsafe")=} removeUnknownSvgAttributes when minifying XML, remove unprefixed attributes no SVG, ARIA or animation specification defines from SVG elements, keeping `data-`, `aria-`, `role` and event handlers, `role` too with `"unsafe"`; off where scripts or stylesheets depend on the document (default false)
 * @property {(boolean | "unsafe")=} removeDeprecatedSvgAttributes when minifying XML, write `xml:lang` as `lang` in place of a `lang` it overrides, or with `"unsafe"` drop it (default false)
 * @property {boolean=} collapseSvgAttributeWhitespace when minifying XML, trim every attribute value and collapse each run of whitespace in it to one space, `xmlns` included (default false)
 * @property {number=} svgAnglePrecision with `convertSvgTransforms`, round the angle each transform turns by to this many decimal places, 0 to 15, before recomposing it (default unset)
 * @property {string[]=} inlineSvgStylePseudoClasses with `inlineSvgStyles`, pseudo-classes, with or without their colon, to inline as if they always held (default none)
 * @property {boolean=} removeUnknownSvgElements when minifying XML, remove SVG-namespace elements no SVG specification defines, with their content, outside `switch`; off where scripts or stylesheets depend on the document (default false)
 * @property {boolean=} removeOffCanvasSvgPaths when minifying XML, remove unnamed paths whose bounds, stroke included, lie wholly outside the root `viewBox`, outside transforms, filters, markers and styles; lossy, since a viewport of another aspect ratio shows past the `viewBox` (default false)
 * @property {boolean=} convertSvgTransforms with `shortenSvgNumbers`, recompose each SVG transform list as the shortest list whose matrix matches it within `svgPrecision` decimals (3 when unset), so a matrix can become a rotation about a point; lossy (default false)
 * @property {number=} svgPrecision when minifying XML, round the SVG numbers and path data the shortening switches shorten to this many decimal places, a whole number from 0 to 15 (default: exact)
 * @property {(boolean | "smart" | "all")=} removeRedundantAttributes drop an attribute whose value is the element's own default; `true` is `"smart"`, and `"all"` also drops the spec defaults a selector can match, and with them a value naming no keyword where that says the same (default false)
 * @property {(boolean | "smart" | "all")=} removeImpliedTags how much of the `<html>` / `<head>` / `<body>` shell §13.1.2.4 lets the parser imply may be left out: `"smart"` leaves out only the `<html>` start tag, `true` (or `"all"`) all six, `false` none (default `"smart"`)
 * @property {boolean=} deferSrcdoc whether an `<iframe srcdoc>` is among what `deferEmbeddedSource` collects (default true); false for a caller that minifies them itself, which keeps the attribute on the normal path and its shorter delimiter
 * @property {((offer: Omit<DeferredEmbeddedSource, "build">) => string | undefined)=} embeddedAnswers what a print before this one was answered for each offer, which `processAsync` passes where an answer overturned a choice made without it: a body it answers is written from it rather than deferred
 * @property {DeferredEmbeddedSource[]=} deferEmbeddedSource collects what `renderEmbeddedSource` would be offered instead of offering it, for a caller whose renderer is asynchronous: the print leaves a marker for each and `finish` puts the answers in their place, so one parse serves both. Takes precedence over `renderEmbeddedSource`
 * @property {EmbeddedSourceRenderer=} renderEmbeddedSource renders each nested body this document embeds - an inline `<style>` (with `as: "embedded-stylesheet"` saying it is read in this document's encoding rather than as a file of its own, so it declares no `@charset`; a `data:` URL's stylesheet is a file of its own, offered with no `as`), every `style=""` (as the block's contents it is, SVG's and MathML's included), a `<script>` holding JSON or JavaScript (with `as` naming which production of it the body is - `"module"` for a `<script type=module>`, `"script"` for a classic one), every event handler attribute, with `as: "event-handler"` saying it is a function body rather than a script - the production a `return` at its top level is in, which a renderer whose engine takes only whole scripts wraps before it reads - an `<svg>` subtree, with `as: "foreign-element"` saying it is an element of this document rather than a standalone `.svg`, and the document an `<iframe srcdoc>` holds (decoded, and written back escaped). The hook receives the containing mode and layout settings in both print modes. `builtinEmbeddedRenderer` handles CSS and JSON in both modes and JavaScript in beautify mode or when configured with `javascript`; returning anything but text leaves a body as written
 */

/**
 * What the HTML printer may be told, on top of the `mode` every language has:
 * `optimization.minimize.html`, and the renderer every nested body goes through.
 * `optimization.minimize.css` reaches inline CSS through `builtinEmbeddedRenderer`,
 * which `htmlMinify` passes (see `lib/config/defaults.js`).
 * @typedef {{ transforms?: HtmlTransformOptions, collapseWhitespace?: boolean | "conservative" | "smart" | "all", mergeStyles?: boolean, mergeScripts?: boolean, minifyConditionalComments?: boolean, removeEmptyAttributes?: boolean, removeEmptyElements?: boolean, removeSvgMetadata?: boolean, removeSvgEditorData?: boolean, removeUnusedSvgNamespaces?: boolean, shortenSvgNumbers?: boolean, shortenSvgColors?: boolean, shortenSvgPathData?: boolean, removeRedundantAttributes?: boolean | "smart" | "all", sortAttributes?: boolean, sortTokenLists?: boolean, sortSvgSymbols?: boolean, cleanupSvgStructure?: boolean, removeSvgScripts?: boolean, removeSvgTitles?: boolean, removeSvgAttributes?: string[], inlineSvgStyles?: boolean, removeSvgElements?: { id?: string[], class?: string[] }, removeSvgDescriptions?: boolean, removeSvgRasterImages?: boolean, removeSvgXlink?: boolean, removeSvgDimensions?: boolean, removeSvgViewBox?: boolean, removeXmlDoctype?: boolean, cleanupSvgIds?: boolean, removeHiddenSvgElements?: boolean, svgPrecision?: number, convertSvgTransforms?: boolean, applySvgTransforms?: boolean, convertSvgCurvesToArcs?: boolean | "loose", removeOffCanvasSvgPaths?: boolean, removeUnknownSvgElements?: boolean, removeUnknownSvgAttributes?: boolean | "unsafe", removeDeprecatedSvgAttributes?: boolean | "unsafe", collapseSvgAttributeWhitespace?: boolean, svgAnglePrecision?: number, inlineSvgStylePseudoClasses?: string[], mergeDisjointSvgPaths?: boolean, mergeSvgPaths?: boolean, reuseSvgPaths?: boolean, sortSvgDefinitions?: boolean, convertSvgShapes?: boolean, removeImpliedTags?: boolean | "smart" | "all", renderEmbeddedSource?: EmbeddedSourceRenderer, deferEmbeddedSource?: DeferredEmbeddedSource[], embeddedAnswers?: (offer: Omit<DeferredEmbeddedSource, "build">) => string | undefined, deferSrcdoc?: boolean, xmlQuote?: "\"" | "'" }} HtmlPrintOptions
 */

/** @typedef {GenericPrintContext<HtmlPath, HtmlNodeRef, HtmlPrintOptions>} PrintContext */

// Whether the text ends inside an unterminated character reference, so the next
// sibling's first characters could complete it (`a &am` + `p;`).
/**
 * @param {string} s source text
 * @returns {boolean} true when a character reference is still open at the end
 */
const hasOpenReference = (s) => {
	const last = s.lastIndexOf("&");
	if (last === -1) return false;
	// Read in place: slicing the tail off to match it against a pattern allocates
	// a string per text node, and every one of them is thrown away here.
	for (let i = last + 1; i < s.length; i++) {
		const c = s.charCodeAt(i);
		if (!isAsciiAlphanumeric(c) && c !== CC_NUMBER_SIGN) return false;
	}
	return true;
};

// Every NUL, which a text node holds as U+FFFD wherever it keeps one at all.
const NUL_REGEXP = /\0/g;

// `&#x;`, which Chrome reads as U+FFFD in some contexts: the escaper keeps it
// escaped, so text spelling it is never passed through as written.
const EMPTY_HEX_REFERENCE_REGEXP = /&#[xX];/;

/**
 * Whether the tag printed after this text would fuse with its tail: a `<` runs
 * into the next tag's name, and a `</` meets that tag's `<` as a bogus comment,
 * which consumes to the next `>` and takes the text with it.
 * @param {string} s source text
 * @returns {boolean} true when the text cannot be emitted as written
 */
const tailFusesWithNextTag = (s) => {
	const tail = s.charCodeAt(s.length - 1);
	return tail === 60 || (tail === 47 && s.charCodeAt(s.length - 2) === 60);
};

/**
 * Source text with only its tail respelled where the next tag would fuse with
 * it: a trailing `<` or `</`, or a character reference left open at the end.
 * @param {string} raw source text
 * @returns {string} the text, safe to print before any sibling
 */
const withSafeTail = (raw) => {
	if (tailFusesWithNextTag(raw)) {
		const at = raw.lastIndexOf("<");
		return `${raw.slice(0, at)}&lt;${raw.slice(at + 1)}`;
	}
	if (!hasOpenReference(raw)) return raw;
	const at = raw.lastIndexOf("&");
	return (
		raw.slice(0, at) +
		escapeTextContent(decodeEntities(raw.slice(at), false), true)
	);
};

/**
 * Whether the `<` at `at` would leave §13.2.5.6's data state rather than stand
 * as a character. A trailing one is read against the text printed next, and
 * counts where that is unknown.
 * @param {string} s decoded text
 * @param {number} at index of the `<`
 * @param {string=} following the text printed after `s`, if known
 * @returns {boolean} true when the `<` has to be written as a reference
 */
const opensMarkup = (s, at, following) => {
	let next = s.charCodeAt(at + 1);
	if (at + 1 === s.length) {
		if (following === undefined) return true;
		next = following.charCodeAt(0);
	}
	return (
		next === 0x21 ||
		next === 0x2f ||
		next === 0x3f ||
		(next >= 0x41 && next <= 0x5a) ||
		(next >= 0x61 && next <= 0x7a)
	);
};

// A template engine's `<%` (EJS, ERB, lodash) and `{{`, `{%` and `${`
// (Mustache, Jinja): `<?` and `<!` already open markup, so text escapes those.
// Each delimiter's first character, so overlapping ones are counted too.
const TEXT_TEMPLATE_OPENER_REGEXP = /<(?=%)|\{(?=[{%])|\$(?=\{)/g;

/**
 * How many template delimiters a text spells.
 * @param {string} text the text
 * @returns {number} the count
 */
const textTemplateOpenerCount = (text) => {
	if (!text.includes("<%") && !text.includes("{")) return 0;
	const found = text.match(TEXT_TEMPLATE_OPENER_REGEXP);
	return found === null ? 0 : found.length;
};

/**
 * Escape the `{` of each `{{` and `{%`, and the `$` of each `${`.
 * @param {string} text the text
 * @returns {string} the text with no such delimiter left bare
 */
const escapeBraceOpeners = (text) =>
	text.replace(/\{(?=[{%])|\$(?=\{)/g, (c) => (c === "{" ? "&#123;" : "&#36;"));

/**
 * Escape a text node's decoded data for re-serialization: `&` and `<`, which
 * start a character reference and a tag, plus `>` outside minification, where
 * the §13.3 serialization is followed to the letter. A CR is written as a
 * reference either way - §13.2.3.5 rewrites a literal one to LF before the
 * tokenizer reads it. Unlike the exported `escapeText` (which also numerically
 * encodes newlines and U+00A0 for single-line `data:` URIs), this keeps
 * newlines and U+00A0 literal - byte-lean and the same DOM.
 * @param {string} s decoded text
 * @param {boolean} minify whether the shorter (still equivalent) form is wanted
 * @param {boolean=} templates whether a template delimiter stays a reference, as one the source escaped does
 * @param {string=} following the text printed after `s` up to the next tag or the end, which decides what its end leaves open; unknown where left out
 * @param {boolean=} foreign whether HTML foreign character data may leave ordinary `>` literal
 * @returns {string} text-content-safe string
 */
const escapeTextContent = (
	s,
	minify,
	templates,
	following,
	foreign = false
) => {
	const escaped =
		!minify && foreign
			? escapeXmlText(s, false)
			: escapeTextMarkup(s, minify, templates, following);
	// After the rest, whose escape of `&` would otherwise take these references.
	return templates && s.includes("{") ? escapeBraceOpeners(escaped) : escaped;
};

/**
 * `escapeTextContent` but for the `{{`, `{%` and `${` delimiters.
 * @param {string} s decoded text
 * @param {boolean} minify whether the shorter (still equivalent) form is wanted
 * @param {boolean=} templates whether a `<%` stays a reference
 * @param {string=} following the text printed after `s` up to the next tag or the end
 * @returns {string} text-content-safe string
 */
const escapeTextMarkup = (s, minify, templates, following) => {
	// A bare `>` is only ever a character in text, so §13.3's escape of it buys
	// nothing but bytes. A `<` only opens markup before what §13.2.5.6 leaves the
	// data state for, and an `&` only sometimes starts a character reference.
	if (minify) {
		if (!s.includes("&") && !s.includes("<") && !s.includes("\r")) return s;
		// Read on into what prints next, which is how a second print reads it.
		const joined = following === undefined ? s : s + following;
		let out = "";
		let last = 0;
		for (let i = 0; i < s.length; i++) {
			const c = s.charCodeAt(i);
			if (
				c === 0x3c &&
				(opensMarkup(s, i, following) ||
					(templates && s.charCodeAt(i + 1) === 0x25))
			) {
				out += `${s.slice(last, i)}&lt;`;
				last = i + 1;
			} else if (
				c === 0x26 &&
				startsCharacterReference(joined, i, following !== undefined)
			) {
				out += `${s.slice(last, i)}&amp;`;
				last = i + 1;
			} else if (c === 0x0d) {
				// §13.2.3.5 rewrites a literal CR to LF before the tokenizer sees it,
				// so one a character reference put in the text has to stay one.
				out += `${s.slice(last, i)}&#13;`;
				last = i + 1;
			}
		}
		return last === 0 ? s : out + s.slice(last);
	}
	if (
		!s.includes("&") &&
		!s.includes("<") &&
		!s.includes(">") &&
		!s.includes("\r")
	) {
		return s;
	}
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/\r/g, "&#13;");
};

// XML 1.0 §2.8 XMLDecl with only version 1.0, UTF-8 and standalone "no", what a
// parser assumes without one (§2.9); "yes" stays, as external declarations read it.
const XML_DEFAULT_DECLARATION =
	/^<\?xml[\t\n\r ]+version[\t\n\r ]*=[\t\n\r ]*(["'])1\.0\1(?:[\t\n\r ]+encoding[\t\n\r ]*=[\t\n\r ]*(["'])[Uu][Tt][Ff]-8\2)?(?:[\t\n\r ]+standalone[\t\n\r ]*=[\t\n\r ]*(["'])no\3)?[\t\n\r ]*\?>$/;

/**
 * @param {string} source a literal-text body as written
 * @returns {boolean} whether a CDATA section is still open at its end
 */
const endsInOpenCdata = (source) =>
	source.lastIndexOf("<![CDATA[") > source.lastIndexOf("]]>");

/**
 * @param {string} name a qualified element name
 * @returns {string} its local part, ASCII lowercased as an HTML parser reads it
 */
const xmlLocalName = (name) =>
	asciiLowercase(name.slice(name.indexOf(":") + 1));

/**
 * Whether an element is an SVG or XHTML `<style>` holding CSS, whose body a
 * caller's renderer is offered as the stylesheet it is.
 * @param {HtmlPath} path the accessor
 * @param {number} element the element
 * @returns {boolean} true when its body is a stylesheet to render
 */
const isXmlStyleElement = (path, element) => {
	if (
		S._renderEmbeddedSource === undefined &&
		S._deferEmbeddedSource === undefined &&
		S._embeddedAnswers === undefined
	) {
		return false;
	}
	const name = tagNameOf(element);
	if (name !== "style" && !name.endsWith(":style")) return false;
	// As in HTML, the attribute is optional and only `text/css` keeps it CSS.
	const attribute = path.fieldNamed(Field.attributes, "type", element);
	if (attribute !== 0) {
		const type = asciiLowercase(stripAsciiWhitespace(path.value(attribute)));
		if (type !== "" && type !== "text/css") return false;
	}
	return xmlElementIsStyled(element);
};

/**
 * Whether a text node is the whole body of an SVG or XHTML `<style>`.
 * @param {HtmlPath} path the accessor positioned on the text node
 * @returns {boolean} true when the text is a stylesheet to render
 */
const isPrintedXmlStylesheet = (path) => {
	// XML character data is only ever inside the root element.
	const parent = parentOf(path.node);
	// A comment or an element beside it splits the sheet, which is left alone.
	return (
		firstChild(parent) === path.node &&
		nextSibling(path.node) === 0 &&
		isXmlStyleElement(path, parent)
	);
};

/**
 * @param {string} data a stylesheet's text
 * @param {boolean | undefined} removeUnusedNamespaces whether a namespace the sheet stops naming may go, so a changed answer decides the print
 * @param {boolean} cdata whether a CDATA section may hold it
 * @returns {string} the caller's rendering of it, written as XML character data
 */
const xmlRenderedStylesheet = (data, removeUnusedNamespaces, cdata) =>
	S._deferEmbeddedSource === undefined
		? xmlCharacterData(takeRenderedSheet(data), cdata)
		: deferEmbedded(
				data,
				CSS_TYPE,
				(rendered) =>
					xmlCharacterData(
						typeof rendered === "string" ? rendered : data,
						cdata
					),
				EMBEDDED_STYLESHEET,
				removeUnusedNamespaces
					? (rendered) => typeof rendered === "string" && rendered !== data
					: undefined
			);

/**
 * Which JavaScript production a text node is, as the whole body of an SVG or XHTML
 * `<script>` that loads no file instead, for a caller's renderer to be offered.
 * @param {HtmlPath} path the accessor positioned on the text node
 * @returns {string | null} `"module"` or `"script"`, or null when it is no script to render
 */
const xmlScriptProduction = (path) => {
	if (
		S._renderEmbeddedSource === undefined &&
		S._deferEmbeddedSource === undefined &&
		S._embeddedAnswers === undefined
	) {
		return null;
	}
	const parent = parentOf(path.node);
	const name = tagNameOf(parent);
	if (
		(name !== "script" && !name.endsWith(":script")) ||
		firstChild(parent) !== path.node ||
		nextSibling(path.node) !== 0 ||
		!xmlElementIsStyled(parent)
	) {
		return null;
	}
	let type = "";
	for (const attribute of attributeList(parent)) {
		// A script with a file of its own runs that and ignores its text.
		if (attribute.name === "href" || attribute.name.endsWith(":href")) {
			return null;
		}
		if (attribute.name === "type") {
			type = asciiLowercase(stripAsciiWhitespace(attribute.value));
		}
	}
	if (!JAVASCRIPT_SCRIPT_TYPES.has(type)) return null;
	return type === MODULE_SCRIPT ? MODULE_SCRIPT : CLASSIC_SCRIPT;
};

/**
 * @param {string} data a script's text
 * @param {string} as its production, `"module"` or `"script"`
 * @param {boolean} cdata whether a CDATA section may hold it
 * @returns {string | null} the caller's rendering of it as XML character data, or null where it declined
 */
const xmlRenderedScript = (data, as, cdata) => {
	if (S._deferEmbeddedSource !== undefined) {
		return deferEmbedded(
			data,
			JAVASCRIPT_TYPE,
			(rendered) =>
				xmlCharacterData(typeof rendered === "string" ? rendered : data, cdata),
			as
		);
	}
	const rendered = renderEmbeddedOrNull(data, JAVASCRIPT_TYPE, as);
	return rendered === null ? null : xmlCharacterData(rendered, cdata);
};

/**
 * Whether `raw` is what `escapeXmlText` spells `data` as, read without
 * building it.
 * @param {string} raw the text as written
 * @param {string} data decoded text
 * @returns {boolean} true when it is
 */
const isEscapedXmlText = (raw, data) => {
	let at = 0;
	for (let i = 0; i < data.length; i++) {
		const c = data.charCodeAt(i);
		if (c === CC_AMPERSAND) {
			if (!raw.startsWith("&amp;", at)) return false;
			at += 5;
		} else if (c === CC_LESS_THAN || c === CC_GREATER_THAN) {
			if (!raw.startsWith(c === CC_LESS_THAN ? "&lt;" : "&gt;", at)) {
				return false;
			}
			at += 4;
		} else if (c === 0x0d /* CR */ || raw.charCodeAt(at) !== c) {
			return false;
		} else {
			at++;
		}
	}
	return at === raw.length;
};

/**
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node a text node
 * @param {string} data its data
 * @returns {string} its source, which is the data itself, unsliced, where the two are equal
 */
const textSource = (path, node, data) =>
	S._formerSpans === null &&
	S._staleTags === null &&
	T._ends[node] - T._starts[node] === data.length &&
	S._input.startsWith(data, T._starts[node])
		? data
		: path.source(node);

/**
 * Print a node of a document parsed as XML. Nothing HTML's serialization does
 * applies: no tag is implied or omitted, every value stays quoted, and text is
 * written as character data, as the source did or in the shorter spelling.
 * @param {HtmlPath} path the accessor positioned on the node to print
 * @param {PrintContext} writer the print context
 * @param {boolean} minify whether minifying
 * @returns {string} the node's text
 */
const printXml = (path, writer, minify) => {
	switch (path.type()) {
		case NodeType.Element: {
			let inner = "";
			for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
				inner += writer.get(c);
			}
			// §3.1 makes `<a></a>` and `<a/>` the same element, so the shorter wins
			// when minifying where an inline HTML read agrees (a void name reads as
			// one element only self-closed), else the source's.
			const empty =
				inner === "" &&
				(path.flag(Flag.selfClosing) ||
					(minify &&
						(xmlReadsAsForeign(path.node) ||
							VOID.has(xmlLocalName(tagNameOf(path.node))))));
			const tag = xmlOpenTag(path, minify, empty, writer.options);
			return empty ? tag : tag + inner + endTagFor(tagNameOf(path.node));
		}
		case NodeType.Text: {
			const node = path.node;
			const data = dataOf(node);
			const raw = textSource(path, node, data);
			const stylesheet = minify && isPrintedXmlStylesheet(path);
			if (stylesheet && data.trim() !== "") {
				return xmlRenderedStylesheet(
					data,
					writer.options.removeUnusedSvgNamespaces,
					xmlReadsAsForeign(parentOf(node))
				);
			}
			const script = minify ? xmlScriptProduction(path) : null;
			if (script !== null && data.trim() !== "") {
				const rendered = xmlRenderedScript(
					data,
					script,
					xmlReadsAsForeign(parentOf(node))
				);
				if (rendered !== null) return rendered;
			}
			// A CDATA section the input ran out in would hold the end tags after it.
			// A blank stylesheet is kept as written, as the renderer is never asked.
			if (!minify || stylesheet) {
				return raw === "" || (raw.includes("<![CDATA[") && !raw.endsWith("]]>"))
					? escapeXmlText(data)
					: raw;
			}
			// The source as the escaping below would spell it, no longer than the CDATA
			// section that could stand for it.
			if (
				raw.length > data.length &&
				raw.length <= data.length + 12 &&
				isEscapedXmlText(raw, data)
			) {
				return raw;
			}
			let escaped = escapeXmlText(data);
			if (
				escaped.length > data.length + 12 &&
				!data.includes("]]>") &&
				!data.includes("\r") &&
				xmlReadsAsForeign(parentOf(node))
			) {
				escaped = `<![CDATA[${data}]]>`;
			}
			// The source's own spelling when shorter: a declared entity reference, or
			// a `>` it left bare. A `<` is a CDATA section, a bare `&` no reference.
			// Text a pass joined has no source, so its spelling is the escaped one.
			return raw !== "" &&
				raw.length < escaped.length &&
				isXmlWellFormedText(raw)
				? raw
				: escaped;
		}
		case NodeType.Comment: {
			const source = path.source();
			// Closed if the input ran out in it, or it would hold the end tags after it.
			// A declaration outside the DTD reads as one up to the next `>`.
			// The `-->` that closes `<!--` never overlaps it, so `<!-->` is still open.
			if (source.startsWith("<!--")) {
				return source.length >= 7 && source.endsWith("-->")
					? source
					: `${source}-->`;
			}
			return source.endsWith(">") ? source : `${source}>`;
		}
		// A DOCTYPE's internal subset declares what the references read, and an
		// instruction is addressed to a consumer: both print as written. XML has
		// no fragment or template, so nothing else reaches the printer.
		default: {
			const source = path.source();
			if (
				!minify ||
				T._types[path.node] !== NodeType.ProcessingInstruction ||
				!XML_DEFAULT_DECLARATION.test(source)
			) {
				return source;
			}
			// An XML declaration stating only the defaults tells a parser nothing.
			// What prints before it decides, so a second print drops it alike.
			const parent = parentOf(path.node);
			if (T._types[parent] !== NodeType.Document) return source;
			// Only a declaration like this one, which drops too, may print first.
			for (let c = firstChild(parent); c !== path.node; c = nextSibling(c)) {
				if (
					T._types[c] !== NodeType.ProcessingInstruction ||
					!XML_DEFAULT_DECLARATION.test(
						S._input.slice(T._starts[c], T._ends[c])
					)
				) {
					return source;
				}
			}
			return "";
		}
	}
};

/**
 * `renderEmbeddedOrNull` with the body left exactly as written where the
 * renderer declines it, deferred to the caller's where one collects.
 * @param {string} source the nested body
 * @param {string} type its language, e.g. `"css"` / `"javascript"` / `"svg"`
 * @param {string=} as which production of that language it is, for one with more than one
 * @param {((rendered: string | undefined) => boolean)=} decides whether a deferred answer overturns a choice this print made without it
 * @param {number=} initialIndent initial indentation of generated embedded code
 * @param {number=} closingIndent indentation before the enclosing end tag
 * @returns {string} the rendered body, or the original
 */
const renderEmbedded = (
	source,
	type,
	as,
	decides,
	initialIndent,
	closingIndent
) => {
	// A raw text body an answer would close early is kept as written.
	const rawText = !S._escapeEmbedded && type !== SVG_TYPE;
	const beautify =
		!S._xmlMode &&
		S._writer !== undefined &&
		S._writer.options.mode === "beautify";
	/**
	 * @param {string | null | undefined} rendered renderer answer
	 * @returns {string} accepted answer with its enclosing body boundaries
	 */
	const answer = (rendered) => {
		if (
			typeof rendered !== "string" ||
			(rawText && rendered !== source && closesEarly(rendered, source, type))
		) {
			return source;
		}
		return beautify && closingIndent !== undefined && rendered !== source
			? `\n${rendered}${rendered.endsWith("\n") ? "" : "\n"}${" ".repeat(closingIndent)}`
			: rendered;
	};
	if (
		S._deferEmbeddedSource !== undefined &&
		(!beautify || S._embeddedAnswers === undefined)
	) {
		const escape = S._escapeEmbedded;
		const openers = S._escapeEmbeddedOpeners;
		return deferEmbedded(
			source,
			type,
			(rendered) => {
				const text = answer(rendered);
				return escape
					? escapeTextContent(
							text,
							!beautify,
							textTemplateOpenerCount(text) > openers,
							undefined,
							true
						)
					: text;
			},
			as,
			beautify ? () => true : decides,
			initialIndent
		);
	}
	return answer(renderEmbeddedOrNull(source, type, as, initialIndent));
};

printSteps.renderEmbedded = renderEmbedded;

/**
 * One attribute, written with the delimiter `quoteDecodedValue` picks for its
 * value.
 * @param {string} name the attribute name
 * @param {string} value the value to write
 * @param {string} source the delimiter the source spelled it with, if any
 * @returns {string} the attribute, delimiter and all
 */
const writeQuotedAttribute = (name, value, source) =>
	` ${name}=${quoteDecodedValue(value, source)}`;

/**
 * Write a `style` list the CSS minifier changed, at its shortest spelling. It is
 * written even where the source spells shorter, since a lowered list says more.
 * @param {string} attributeName the attribute's name
 * @param {string} list the minified declaration list
 * @param {string} delimiter the delimiter the source spelled it with, if any
 * @returns {{ text: string, unquotedTail: boolean }} what to emit
 */
const writeStyleList = (attributeName, list, delimiter) => {
	// Read when written, as `writeAttribute` reads it.
	const value = S._transforms.normalizeAttributeQuotes
		? minimalAttributeValue(list)
		: quoteDecodedValue(list, delimiter);
	const opened = value.charCodeAt(0);
	return {
		text: attributeOpening(attributeName) + value,
		unquotedTail: opened !== CC_QUOTATION_MARK && opened !== CC_APOSTROPHE
	};
};

/**
 * The `data:` URL a URL attribute holds, read for the renderer, or null where
 * the attribute is no URL on this element or the URL offers nothing.
 * @param {string} tagName lowercased element name
 * @param {string} name lowercased attribute name
 * @param {string} value the attribute's decoded value
 * @returns {ReturnType<typeof readEmbeddedDataURI>} the payload and its language, or null
 */
const attributeDataUrl = (tagName, name, value) => {
	const elements = URL_ATTRIBUTES.get(name);
	if (elements === undefined || (elements !== null && !elements.has(tagName))) {
		return null;
	}
	const url = stripAsciiWhitespace(value);
	// The URL parser drops every tab and newline, so a payload holding one is
	// not the text the browser reads.
	if ((url.charCodeAt(0) | 0x20) !== 0x64 || /[\t\n\r]/.test(url)) return null;
	return readEmbeddedDataURI(url);
};

/**
 * Whether the tag rebuilt so far ends in an attribute name with no value, which
 * a next name opening with `=` would give one.
 * @param {string} out the tag rebuilt so far
 * @param {boolean} unquotedTail whether what it ends with is an unquoted value
 * @param {number} nameLength the length of `<` and the tag name
 * @returns {boolean} true when it ends in a bare attribute name
 */
const endsInBareName = (out, unquotedTail, nameLength) => {
	if (unquotedTail || out.length <= nameLength) return false;
	const last = out.charCodeAt(out.length - 1);
	return (
		last !== CC_QUOTATION_MARK && last !== CC_APOSTROPHE && last !== CC_SOLIDUS
	);
};

/**
 * Whether the source's own bytes still separate an attribute from the one this
 * print just wrote. A quoted value ends at its quote, an unquoted one only at
 * whitespace, and a bare name at whitespace or `/`.
 * @param {string} out the tag rebuilt so far
 * @param {boolean} unquotedTail whether what it ends with is an unquoted value
 * @param {string} separator the source bytes standing between the two
 * @returns {boolean} true where nothing further is needed
 */
const separates = (out, unquotedTail, separator) => {
	const last = out.charCodeAt(out.length - 1);
	if (last === CC_QUOTATION_MARK || last === CC_APOSTROPHE) return true;
	if (separator === "") return false;
	const cc = separator.charCodeAt(0);
	return isAsciiWhitespace(cc) || (!unquotedTail && cc === CC_SOLIDUS);
};

/**
 * Remove the one space every attribute's text below opens with, `at` naming it,
 * so the source's own separator stands in its place.
 * @param {string} out the tag rebuilt so far
 * @param {number} at where the space sits, or -1 before the first attribute
 * @returns {string} the text without it
 */
const dropOpenedSpace = (out, at) =>
	at === -1 ? out : out.slice(0, at) + out.slice(at + 1);

/**
 * Drop a `/` written as a separator that nothing followed, `at` naming it: the
 * attribute it stood before was dropped, so it now separates nothing.
 * @param {string} out the tag rebuilt so far
 * @param {number} at where the `/` sits, or -1 where none is pending
 * @returns {string} the text without it
 */
const dropDanglingSolidus = (out, at) =>
	at !== -1 && at === out.length - 1 ? out.slice(0, at) : out;

/**
 * An attribute's rewrite, unless it spells more template delimiters than the
 * source value: one the source kept escaped stays escaped.
 * @param {{ text: string, unquotedTail: boolean } | null} written the rewrite
 * @param {string} rawValue the value as the source spelled it
 * @returns {{ text: string, unquotedTail: boolean } | null} the rewrite, or null to keep the source
 */
const keepTemplateOpeners = (written, rawValue) =>
	written !== null &&
	templateOpenerCount(written.text) > templateOpenerCount(rawValue)
		? null
		: written;

/**
 * A `style` attribute written with its declaration list minified.
 * @param {string} minified the declaration list to write
 * @param {boolean} bare whether an empty list is written as the bare name
 * @param {string} attributeName the attribute's name
 * @param {string} rawValue the value as the source wrote it
 * @param {string | null} decoded the value its references decode to, null without any
 * @param {boolean} quoted whether the source quoted the value
 * @param {string} delimiter the source's quote, "" when unquoted
 * @returns {{ text: string, unquotedTail: boolean } | null} what to emit, the bare name for an empty list as a next pass reads it
 */
const writeStyle = (
	minified,
	bare,
	attributeName,
	rawValue,
	decoded,
	quoted,
	delimiter
) =>
	minified === "" && bare
		? { text: ` ${attributeName}`, unquotedTail: false }
		: minified !== (decoded !== null ? decoded : rawValue)
			? writeStyleList(attributeName, minified, delimiter)
			: writeAttribute(
					attributeName,
					rawValue,
					rawValue,
					decoded,
					quoted,
					delimiter
				);

/**
 * Note a `<script charset=utf-8>` dropped while the answer is still out, and
 * whether this rewrite prints it all the same.
 * @returns {boolean} true when it prints
 */
const holdsCharset = () => {
	S._charsetUndecided = true;
	return S._keepUndecidedCharset;
};

// WHY: `rewriteOpenTag` makes none of its callbacks itself. A closure there
// moves what it captures into a context V8 allocates for every tag and every
// attribute, whether or not a renderer is ever offered one.

/** @typedef {{ text: string, unquotedTail: boolean }} WrittenAttribute */

/**
 * @param {string} attributeName the attribute's name
 * @param {string} rawValue the value as the source wrote it
 * @param {string} document the document it decodes to
 * @returns {(rendered: string, delimiter: string) => string | null} writes the document the renderer answered as the attribute - the bare name for an empty one, as a next pass reads it - or null where it spells a template delimiter the source kept escaped
 */
const srcdocWriter = (attributeName, rawValue, document) => {
	const literalOpeners = templateOpenerCount(rawValue);
	// With one the source escaped, which bare one is which cannot be told.
	const escapedOpeners = templateOpenerCount(document) > literalOpeners;
	// Read now: an answer arriving after the print finds the options reset.
	const bare = S._transforms.normalizeAttributeQuotes;
	return (rendered, delimiter) => {
		const text =
			rendered === "" && bare
				? ` ${attributeName}`
				: writeQuotedAttribute(attributeName, rendered, delimiter);
		const written = templateOpenerCount(text);
		return written > literalOpeners || (escapedOpeners && written > 0)
			? null
			: text;
	};
};

/**
 * @param {(rendered: string, delimiter: string) => string | null} writeDocument writes an answer
 * @param {string} document the document offered
 * @param {string} delimiter the source's quote, "" when unquoted
 * @param {string} asWritten the attribute as the source wrote it
 * @returns {(rendered: string | undefined) => string} what a deferred answer prints as
 */
const srcdocAnswer =
	(writeDocument, document, delimiter, asWritten) => (rendered) =>
		(typeof rendered === "string" &&
			rendered !== document &&
			writeDocument(rendered, delimiter)) ||
		asWritten;

/**
 * Writes an event handler's answer only where it spells shorter than the source
 * does: a minifier ends a statement it was handed without one, so a handler as
 * short as `onclick="x"` comes back a byte longer.
 * @param {string} attributeName the attribute's name
 * @param {string} rawValue the value as the source wrote it
 * @param {string} delimiter the source's quote, "" when unquoted
 * @param {string} asWritten what prints where the answer does not
 * @param {boolean} holdQuoted whether the source's quoting stands
 * @returns {(rendered: string | null | undefined) => WrittenAttribute | null} what to emit for an answer, or null where nothing it answered is written
 */
const handlerWriter =
	(attributeName, rawValue, delimiter, asWritten, holdQuoted) => (rendered) => {
		if (typeof rendered !== "string") return null;
		// The answer is source text, so it is escaped for the delimiter it
		// lands in - an `&` in it opens a reference where it is not.
		const answered = holdQuoted
			? {
					text: writeQuotedAttribute(attributeName, rendered, delimiter),
					unquotedTail: false
				}
			: writeAttribute(
					attributeName,
					escapeAttribute(rendered, CC_QUOTATION_MARK, true),
					rawValue,
					rendered,
					delimiter !== "",
					delimiter
				);
		return answered !== null && answered.text.length < asWritten.length
			? keepTemplateOpeners(answered, rawValue)
			: null;
	};

/**
 * @param {NonNullable<ReturnType<typeof attributeDataUrl>>} dataUrl the payload offered
 * @param {string} attributeName the attribute's name
 * @param {string} rawValue the value as the source wrote it
 * @param {string} delimiter the source's quote, "" when unquoted
 * @param {string} asWritten what prints where the answer does not
 * @returns {(rendered: string | null | undefined) => WrittenAttribute | null} what to emit for an answer, or null where nothing it answered is written
 */
const dataUrlWriter =
	(dataUrl, attributeName, rawValue, delimiter, asWritten) => (rendered) => {
		if (typeof rendered !== "string" || rendered === dataUrl.payload) {
			return null;
		}
		const url = buildDataURI(dataUrl.parsed, rendered);
		const answered = writeAttribute(
			attributeName,
			escapeAttribute(url, CC_QUOTATION_MARK, true),
			rawValue,
			url,
			delimiter !== "",
			delimiter
		);
		return answered !== null && answered.text.length < asWritten.length
			? keepTemplateOpeners(answered, rawValue)
			: null;
	};

/**
 * @param {(rendered: string | null | undefined) => WrittenAttribute | null} write writes an answer
 * @param {string} asWritten what prints where the answer does not
 * @returns {(rendered: string | null | undefined) => string} what a deferred answer prints as
 */
const answerOr = (write, asWritten) => (rendered) => {
	const answered = write(rendered);
	return answered === null ? asWritten : answered.text;
};

/**
 * @param {string} attributeName the attribute's name
 * @param {string} rawValue the value as the source wrote it
 * @param {string | null} decoded the value its references decode to, null without any
 * @param {string} delimiter the source's quote, "" when unquoted
 * @param {string} standing what stands until an answer arrives
 * @param {string} asWritten the attribute as the source wrote it
 * @param {boolean | undefined} heldTail whether the answer has to end unquoted, undefined where the tag's ending does not read it
 * @returns {(rendered: string | null | undefined) => string} what a deferred declaration list prints as
 */
const styleAnswer = (
	attributeName,
	rawValue,
	decoded,
	delimiter,
	standing,
	asWritten,
	heldTail
) => {
	// Read now: an answer arriving after the print finds the options reset.
	const bare = S._transforms.normalizeAttributeQuotes;
	return (rendered) => {
		if (typeof rendered !== "string") return standing;
		const answered = keepTemplateOpeners(
			writeStyle(
				rendered,
				bare,
				attributeName,
				rawValue,
				decoded,
				delimiter !== "",
				delimiter
			),
			rawValue
		);
		// Declining ends the value quoted: this is the branch the
		// source spelled with a delimiter.
		const tail = answered !== null && answered.unquotedTail;
		if (heldTail !== undefined && tail !== heldTail) return standing;
		return answered !== null ? answered.text : asWritten;
	};
};

/**
 * Offers the CSS, JavaScript or `data:` payload an attribute of a rebuilt tag
 * holds to the renderer, as `rewriteOpenTag` does for a tag the source wrote.
 * @param {string} elementName lowercased element name
 * @param {number} attribute the attribute's id
 * @param {string} rawValue its value, references and all
 * @param {string} decoded the value its references decode to
 * @param {string} standing the attribute as written without an answer
 * @param {boolean} beforeEquals whether the next name opens with `=`, which a bare name would take as its value
 * @returns {string} the attribute as it prints, or a deferred answer's marker
 */
const offerRebuiltAttribute = (
	elementName,
	attribute,
	rawValue,
	decoded,
	standing,
	beforeEquals
) => {
	const tree = S;
	const deferring = tree._deferEmbeddedSource !== undefined;
	if (!deferring && tree._renderEmbeddedSource === undefined) return standing;
	const name = T._attrNames[attribute];
	if (name === "style") {
		const answer = styleAnswer(
			name,
			rawValue,
			decoded,
			'"',
			standing,
			standing,
			undefined
		);
		/** @type {typeof answer} */
		const write = (rendered) => {
			const text = answer(rendered);
			return beforeEquals && text === ` ${name}` ? `${text}=""` : text;
		};
		return deferring && tree._embeddedAnswers === undefined
			? deferEmbedded(decoded, CSS_TYPE, write, BLOCK_CONTENTS, answersEmpty)
			: write(minifyStyleAttribute(decoded, attribute));
	}
	if (isEventHandlerAttribute(elementName, name)) {
		if (stripAsciiWhitespace(decoded) === "") return standing;
		const write = answerOr(
			handlerWriter(name, rawValue, '"', standing, false),
			standing
		);
		return deferring
			? deferEmbedded(decoded, JAVASCRIPT_TYPE, write, EVENT_HANDLER)
			: write(renderEmbeddedOrNull(decoded, JAVASCRIPT_TYPE, EVENT_HANDLER));
	}
	const dataUrl = attributeDataUrl(elementName, name, decoded);
	if (dataUrl === null) return standing;
	const { payload, type, parsed } = dataUrl;
	const write = answerOr(
		dataUrlWriter(dataUrl, name, rawValue, '"', standing),
		standing
	);
	return deferring
		? deferEmbedded(
				payload,
				type,
				write,
				undefined,
				undefined,
				undefined,
				parsed.fragment
			)
		: write(
				renderEmbeddedOrNull(
					payload,
					type,
					undefined,
					undefined,
					parsed.fragment
				)
			);
};

printSteps.offerRebuiltAttribute = offerRebuiltAttribute;

/**
 * @param {DeferredEmbeddedSource[]} offers every offer of the print
 * @param {boolean} blank whether the list offered is only whitespace
 * @returns {(rendered: string | undefined) => boolean} whether an empty answer overturns what printed
 */
const emptyOverturns = (offers, blank) => (rendered) =>
	rendered === "" && (offers.length !== 1 || blank);

// By attribute name, what `plainAttributeOpening` answered.
/** @type {Map<string, string>} */
const plainOpenings = new Map();

/**
 * @param {string} name a lowercased attribute name
 * @returns {string} its `attributeOpening`, or `""` for a name `rewriteOpenTag` may write some other way: one holding a renderer's language, boolean on some element, an encoding or a template delimiter
 */
const plainAttributeOpening = (name) => {
	let opening = plainOpenings.get(name);
	if (opening === undefined) {
		opening =
			name === "style" ||
			name === "srcdoc" ||
			name === "charset" ||
			EVENT_HANDLER_ATTRIBUTES.has(name) ||
			BOOLEAN_ATTRIBUTES.has(name) ||
			templateOpenerCount(name) !== 0
				? ""
				: attributeOpening(name);
		// V8 copies a slice under 13 characters, so a short one pins no source.
		if (name.length < 13 && plainOpenings.size < 512) {
			plainOpenings.set(name, opening);
		}
	}
	return opening;
};

// The run of a value no quote is needed around, short of a `&`, and of a `[` or
// `{`, which every template placeholder holds.
const BARE_VALUE_RUN_REGEXP = /[^\t\n\f\r "&'<=>[`{]*/y;

const VALUE_HOLDS_REFERENCE = 0;
const VALUE_READS_BARE = 1;
const VALUE_NEEDS_QUOTES = 2;

/**
 * How a plain attribute's value may be written, read in place: a slice of each
 * would be made to be looked at alone.
 * @param {string} open the opening tag's source text
 * @param {number} from where the value starts in it, past its quote
 * @param {number} to where it ends
 * @returns {number} `VALUE_HOLDS_REFERENCE` where it holds an `&`, else `VALUE_READS_BARE` or `VALUE_NEEDS_QUOTES`
 */
const plainValueSpelling = (open, from, to) => {
	BARE_VALUE_RUN_REGEXP.lastIndex = from;
	BARE_VALUE_RUN_REGEXP.test(open);
	const stop = BARE_VALUE_RUN_REGEXP.lastIndex;
	if (stop >= to) return VALUE_READS_BARE;
	// Within the value alone: a tag may hold a long one after many short ones.
	if (open.slice(stop, to).includes("&")) return VALUE_HOLDS_REFERENCE;
	const c = open.charCodeAt(stop);
	return (c === 0x5b /* [ */ || c === 0x7b) /* { */ &&
		canUnquoteAttributeValue(open.slice(from, to))
		? VALUE_READS_BARE
		: VALUE_NEEDS_QUOTES;
};

/**
 * `minifyOpenTag`'s rewrite, printing a `<script charset=utf-8>` the answer
 * is still out on as `_keepUndecidedCharset` says.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {string} open the opening tag's source text
 * @returns {string} the minified opening tag
 */
const rewriteOpenTag = (path, open) => {
	const tree = S;
	const columns = T;
	const node = path.node;
	const tagStart = columns._starts[node];
	const tagEnd = columns._tagEnds[node];
	// An edit's attributes stand in a run of their own.
	const run = tree._attrRuns === null ? undefined : tree._attrRuns.get(node);
	const count = run === undefined ? columns._attrCounts[node] : run.length;
	const attrStart = columns._attrStarts[node];
	// HTML parsing ASCII-lowercases names, so folding one changes nothing. Foreign
	// content keeps its source bytes: SVG admits element names no adjustment table
	// would case-correct on the way back in.
	const html = (columns._flags[node] & NS_MASK) === NS_HTML;
	// A tag another language wrote: what sits between the attributes the spec's
	// duplicate drop kept is carried over from the source rather than collapsed.
	const verbatim =
		count !== 0 &&
		tree._foreignSyntaxAttrRuns.size !== 0 &&
		tree._foreignSyntaxAttrRuns.has(attrStart);
	const nameEnd = columns._nameEnds[node] - tagStart;
	// A bare `<name>` - half of all tags - is what the rest would rebuild byte
	// for byte; decided before the name is sliced, so it allocates nothing.
	const storedName = columns._strings[node];
	// The source spelling the stored name exactly folds nothing.
	const asStored =
		html && storedName.length === nameEnd - 1 && open.startsWith(storedName, 1);
	if (count === 0 && open.length === nameEnd + 1) {
		let folds = false;
		if (html && !asStored) {
			for (let i = 1; i < nameEnd; i++) {
				const c = open.charCodeAt(i);
				if (c >= 0x41 && c <= 0x5a) {
					folds = true;
					break;
				}
			}
		}
		if (!folds) return open;
	}
	const elementName = asStored
		? storedName
		: html
			? asciiLowercase(open.slice(1, nameEnd))
			: open.slice(1, nameEnd);
	// Up to where the rewrite is `open` as written, -1 once it parts from it:
	// `out` is made only then, so a tag that never parts builds nothing.
	let kept = asStored && !verbatim && run === undefined ? nameEnd : -1;
	let out = kept === -1 ? `<${elementName}` : "";
	let unquotedTail = false;
	// Where the space an attribute's own text opens with sits, so a source
	// separator written in front of it replaces rather than doubles it.
	let openedSpaceAt = -1;
	let solidusAt = -1;
	// Where the last deferred value's marker ends: its answer may end unquoted,
	// which a `/` written as the next separator would fuse into.
	let deferredEnd = -1;
	// Only a foreign element's surviving `/>` reads it, so only there is a
	// deferred answer held to the shape the built-in was written in.
	const tailIsRead = !html && open.charCodeAt(open.length - 2) === 47;
	let consumedEnd = columns._nameEnds[node];
	for (let k = 0; k < count; k++) {
		const attribute = run === undefined ? attrStart + k : run[k];
		const nameStart = columns._attrNameStarts[attribute];
		const nameEnd = columns._attrNameEnds[attribute];
		if (nameStart < tagStart || nameEnd > tagEnd) return open;
		const valueStart = columns._attrValueStarts[attribute];
		const rawEnd = columns._attrValueEnds[attribute];
		// `attributeValueStart` points past the opening quote, `attributeValueEnd`
		// at the closing one, so a quoted value's span is one wider on each side.
		const quote = open.charCodeAt(valueStart - 1 - tagStart);
		const quoted = quote === 34 || quote === 39;
		// Under a name nothing below treats apart, a value holding no reference and
		// no rewrite only loses its quotes. One opening with a space or a `d` may be
		// a `data:` URL.
		const first = open.charCodeAt(valueStart - tagStart);
		const opening =
			html &&
			!verbatim &&
			run === undefined &&
			rawEnd > valueStart &&
			columns._attrValues[attribute] === null &&
			first > CC_SPACE &&
			(first | 0x20) !== 0x64
				? plainAttributeOpening(columns._attrNames[attribute])
				: "";
		const spelling =
			opening === ""
				? VALUE_HOLDS_REFERENCE
				: plainValueSpelling(open, valueStart - tagStart, rawEnd - tagStart);
		if (kept !== -1) {
			if (
				spelling !== VALUE_HOLDS_REFERENCE &&
				valueStart - tagStart === kept + opening.length + (quoted ? 1 : 0) &&
				(!quoted ||
					spelling === VALUE_NEEDS_QUOTES ||
					!tree._transforms.normalizeAttributeQuotes) &&
				open.startsWith(opening, kept)
			) {
				unquotedTail = !quoted;
				consumedEnd = quoted ? rawEnd + 1 : rawEnd;
				kept = consumedEnd - tagStart;
				continue;
			}
			out = open.slice(0, kept);
			kept = -1;
		}
		out = dropOpenedSpace(out, openedSpaceAt);
		out = dropDanglingSolidus(out, solidusAt);
		openedSpaceAt = -1;
		solidusAt = -1;
		tree._escapeTemplateOpeners = false;
		const afterDeferred = out.length === deferredEnd;
		// A name opening with `=` would be read as the value of a bare name before
		// it, so that one gets its empty value spelled out. A deferred answer may
		// end in either a bare name or an unquoted value, and ` /` ends both.
		if (open.charCodeAt(nameStart - tagStart) === CC_EQUALS) {
			if (afterDeferred) {
				out += " /";
				openedSpaceAt = out.length;
			} else if (endsInBareName(out, unquotedTail, elementName.length + 1)) {
				out += '=""';
			}
		}
		if (verbatim) {
			let separator = open.slice(consumedEnd - tagStart, nameStart - tagStart);
			// A space of its own where the source's bytes no longer separate: what
			// this print dropped is what held the value off the template.
			if (!separates(out, unquotedTail, separator)) {
				separator = ` ${separator}`;
			}
			out += separator;
			openedSpaceAt = out.length;
		} else if (
			!unquotedTail &&
			!afterDeferred &&
			nameStart - consumedEnd === 1 &&
			open.charCodeAt(consumedEnd - tagStart) === CC_SOLIDUS
		) {
			// A `/` the tokenizer read as the separator and another language as part
			// of a word, `{{/if}}` among them: it separates either way, at one byte.
			out += "/";
			solidusAt = out.length - 1;
			openedSpaceAt = out.length;
		}
		// Template identifiers are parsed as attribute names too, but their case
		// belongs to the template language. Keep their source spelling like SVG's.
		const attributeName =
			html && !verbatim
				? columns._attrNames[attribute]
				: open.slice(nameStart - tagStart, nameEnd - tagStart);
		if (valueStart === -1) {
			out += ` ${attributeName}`;
			// A name ending in a quote reads as a quoted value's end to the checks
			// below, so it gets its empty value spelled out.
			const last = attributeName.charCodeAt(attributeName.length - 1);
			if (!verbatim && (last === CC_QUOTATION_MARK || last === CC_APOSTROPHE)) {
				out += '=""';
			}
			unquotedTail = false;
			consumedEnd = nameEnd;
			continue;
		}
		const sourceDelimiter = quoted ? open[valueStart - tagStart - 1] : "";
		const valueEnd = rawEnd + (quoted ? 1 : 0);
		if (spelling !== VALUE_HOLDS_REFERENCE) {
			unquotedTail =
				!quoted ||
				(spelling === VALUE_READS_BARE &&
					tree._transforms.normalizeAttributeQuotes);
			out +=
				opening +
				(unquotedTail
					? open.slice(valueStart - tagStart, rawEnd - tagStart)
					: open.slice(valueStart - 1 - tagStart, valueEnd - tagStart));
			consumedEnd = valueEnd;
			continue;
		}
		const rawValue = open.slice(valueStart - tagStart, rawEnd - tagStart);
		// A `<script charset=utf-8>` the compression plugin marked restates the
		// encoding the print's first 1024 bytes declare, or waits on them.
		if (
			!verbatim &&
			tree._utf8Charsets !== null &&
			tree._utf8Charsets.has(attribute) &&
			documentDeclaresUtf8() !== false &&
			!(tree._declaresUtf8 === undefined && holdsCharset())
		) {
			consumedEnd = valueEnd;
			continue;
		}
		// A whole document, so it is offered decoded and written back escaped -
		// the one attribute whose reference-carrying value is still rewritten.
		if (
			html &&
			!verbatim &&
			(tree._renderEmbeddedSource !== undefined ||
				(tree._deferEmbeddedSource !== undefined &&
					(tree._minifyOptions & MINIFY_DEFER_SRCDOC) !== 0)) &&
			attributeName === "srcdoc" &&
			elementName === "iframe" &&
			rawValue !== ""
		) {
			const document = decodeEntities(rawValue, true);
			const writeDocument = srcdocWriter(attributeName, rawValue, document);
			// The whole attribute is deferred, not the document inside it: what
			// escaping it needs is decided by what it holds, which is the answer.
			if (
				tree._deferEmbeddedSource !== undefined &&
				(tree._minifyOptions & MINIFY_DEFER_SRCDOC) !== 0
			) {
				// Declining leaves the attribute as written, delimiter and all: a bare
				// value has none, and quoting one would only lengthen it.
				const delimiter = sourceDelimiter;
				const asWritten = ` ${attributeName}=${delimiter}${rawValue}${delimiter}`;

				// A marker opens with no space for the opened-space drop to take, so
				// the `/` goes and the answer's own space separates.
				out = dropDanglingSolidus(out, solidusAt);
				solidusAt = -1;
				openedSpaceAt = -1;
				out += deferEmbedded(
					document,
					HTML_TYPE,
					srcdocAnswer(writeDocument, document, delimiter, asWritten),
					"srcdoc"
				);
				unquotedTail = false;
				deferredEnd = out.length;
				consumedEnd = valueEnd;
				continue;
			}

			// The synchronous renderer: `_renderEmbedded` defers where a collector
			// is set, and this attribute is the one kept off that path.
			const rendered = renderEmbeddedOrNull(document, HTML_TYPE, "srcdoc");
			const written =
				rendered !== null && rendered !== document
					? writeDocument(
							rendered,
							quoted ? open[valueStart - tagStart - 1] : ""
						)
					: null;
			if (written !== null) {
				out += written;
				unquotedTail = false;
				consumedEnd = valueEnd;
				continue;
			}
		}
		// The value the compression plugin rewrote, in the source's spelling.
		const treeValue = columns._attrValues[attribute];
		// Where nothing below can change the value: foreign content rewrites only
		// `style`, and a bare value is otherwise its own shortest.
		if (
			quoted ||
			html ||
			attributeName === "style" ||
			treeValue !== null ||
			rawValue.includes("&")
		) {
			const hasReference = rawValue.includes("&");
			// Rewritten from the source text where it carries no reference; one that
			// does is rewritten from what it decodes to, below.
			let value = rawValue;
			if (!hasReference) {
				if (attributeName === "style") {
					// SVG and MathML `style` is a CSS declaration list, same as HTML's.
					value = minifyStyleAttribute(rawValue, attribute);
				} else if (treeValue !== null) {
					value = treeValue;
				}
			}
			// WHY: an empty value is the bare name - the after-attribute-name state
			// reads `x` in `<p x>` and `<p x="">` as one attribute with one empty
			// value, in foreign content too - and a boolean spelled by its own name
			// is the same presence, which the spec does canonicalize. Writing either
			// as the bare name is just the `=""` going, a quoting decision, so it
			// answers to the switch naming the rest of them. The decode is guarded on
			// the reference to stay off the hot path, and tried before unquoting so
			// every reference it writes stays bare.
			const decoded = hasReference ? decodeEntities(rawValue, true) : null;
			const spellable = decoded;
			// A delimiter the source kept a reference stays one; one it wrote stays.
			const literalOpeners =
				decoded === null ? 0 : templateOpenerCount(rawValue);
			tree._escapeTemplateOpeners =
				decoded !== null && templateOpenerCount(decoded) > literalOpeners;
			// Both kinds in one value: only the source spelling keeps each as it is.
			if (tree._escapeTemplateOpeners && literalOpeners !== 0) {
				out += ` ${attributeName}=${open.slice(
					(quoted ? valueStart - 1 : valueStart) - tagStart,
					valueEnd - tagStart
				)}`;
				unquotedTail = !quoted;
				consumedEnd = valueEnd;
				continue;
			}
			// The name the presence is spelled with is what it decodes to, so
			// `checked="&#x63;..."` is the same presence as `checked="checked"`.
			const presence = spellable !== null ? spellable : rawValue;
			// The grammars read what the value decodes to, so a referenced one is
			// rewritten from that and spelled back. `style` has its own path below.
			const rewritten =
				spellable !== null && treeValue !== null && attributeName !== "style"
					? decodeEntities(treeValue, true)
					: spellable;
			// What the attribute ends up saying, whichever spelling it arrived in:
			// the bare name answers to that, not to the side the value was written.
			const settled = rewritten !== null ? rewritten : value;
			// A bare name ending in a quote would read as a quoted value's end, which
			// `separates` takes to part it from the next attribute.
			const lastOfName = attributeName.charCodeAt(attributeName.length - 1);
			if (
				tree._transforms.normalizeAttributeQuotes &&
				lastOfName !== CC_QUOTATION_MARK &&
				lastOfName !== CC_APOSTROPHE &&
				(settled === "" ||
					(html &&
						tree._transforms.collapseBooleanAttributes &&
						(tree._transforms.collapseBooleanAttributes === "all" ||
							(presence.length === attributeName.length &&
								asciiLowercase(presence) === attributeName)) &&
						isBooleanAttribute(elementName, attributeName)))
			) {
				out += ` ${attributeName}`;
				unquotedTail = false;
				consumedEnd = valueEnd;
				continue;
			}
			const isStyle = attributeName === "style";
			// A `style=""` carrying a character reference is a declaration list like
			// any other once decoded - `&quot;` is a quote to CSS, not an entity - so
			// it is minified from the decoded text and spelled back from there.
			const declarations =
				isStyle && spellable !== null
					? minifyStyleAttribute(spellable, attribute)
					: null;
			// Read now: an answer arriving after the print finds the options reset.
			const bare = tree._transforms.normalizeAttributeQuotes;
			const written = keepTemplateOpeners(
				isStyle
					? writeStyle(
							declarations !== null ? declarations : value,
							bare,
							attributeName,
							rawValue,
							spellable,
							quoted,
							sourceDelimiter
						)
					: writeAttribute(
							attributeName,
							value,
							rawValue,
							rewritten,
							quoted,
							sourceDelimiter
						),
				rawValue
			);
			// The JavaScript an event handler holds, offered decoded - `&amp;&amp;`
			// is an operator to JavaScript rather than an entity. No built-in.
			const handler =
				!isStyle &&
				!verbatim &&
				(tree._renderEmbeddedSource !== undefined ||
					tree._deferEmbeddedSource !== undefined) &&
				isEventHandlerAttribute(elementName, attributeName)
					? hasReference
						? spellable
						: rawValue
					: null;

			if (handler !== null && stripAsciiWhitespace(handler) !== "") {
				const delimiter = sourceDelimiter;
				// A foreign `/>` reads back whether this value ends unquoted, which a
				// deferred answer is not there to decide: the source's quoting stands.
				const holdQuoted =
					tailIsRead && tree._deferEmbeddedSource !== undefined;
				// Declining leaves the attribute as an untapped run writes it, which is
				// the source spelling wherever nothing shorter was found.
				const asWritten =
					written === null || holdQuoted
						? ` ${attributeName}=${delimiter}${rawValue}${delimiter}`
						: written.text;
				const declinedTail =
					!holdQuoted && written !== null && written.unquotedTail;
				const writeHandler = handlerWriter(
					attributeName,
					rawValue,
					delimiter,
					asWritten,
					holdQuoted
				);

				if (tree._deferEmbeddedSource !== undefined) {
					// A marker opens with no space for the opened-space drop to take, so
					// the `/` goes and the answer's own space separates.
					out = dropDanglingSolidus(out, solidusAt);
					solidusAt = -1;
					openedSpaceAt = -1;
					out += deferEmbedded(
						handler,
						JAVASCRIPT_TYPE,
						answerOr(writeHandler, asWritten),
						EVENT_HANDLER
					);
					unquotedTail = declinedTail;
					deferredEnd = out.length;
				} else {
					const answered = writeHandler(
						renderEmbeddedOrNull(handler, JAVASCRIPT_TYPE, EVENT_HANDLER)
					);

					out += answered === null ? asWritten : answered.text;
					unquotedTail =
						answered === null ? declinedTail : answered.unquotedTail;
				}
				consumedEnd = valueEnd;
				continue;
			}

			// A URL attribute's `data:` payload, offered decoded as its media type's
			// language and written back only where the rebuilt URL spells shorter.
			const dataUrl =
				html &&
				!isStyle &&
				!verbatim &&
				(tree._renderEmbeddedSource !== undefined ||
					tree._deferEmbeddedSource !== undefined)
					? attributeDataUrl(
							elementName,
							attributeName,
							hasReference ? /** @type {string} */ (spellable) : rawValue
						)
					: null;

			if (dataUrl !== null) {
				// HTML only, so no foreign `/>` reads back how this value ends.
				const asWritten =
					written === null
						? ` ${attributeName}=${sourceDelimiter}${rawValue}${sourceDelimiter}`
						: written.text;
				const declinedTail = written !== null && written.unquotedTail;
				const writeDataUrl = dataUrlWriter(
					dataUrl,
					attributeName,
					rawValue,
					sourceDelimiter,
					asWritten
				);

				if (tree._deferEmbeddedSource !== undefined) {
					// A marker opens with no space for the opened-space drop to take, so
					// the `/` goes and the answer's own space separates.
					out = dropDanglingSolidus(out, solidusAt);
					solidusAt = -1;
					openedSpaceAt = -1;
					out += deferEmbedded(
						dataUrl.payload,
						dataUrl.type,
						answerOr(writeDataUrl, asWritten),
						undefined,
						undefined,
						undefined,
						dataUrl.parsed.fragment
					);
					unquotedTail = declinedTail;
					deferredEnd = out.length;
				} else {
					const answered = writeDataUrl(
						renderEmbeddedOrNull(
							dataUrl.payload,
							dataUrl.type,
							undefined,
							undefined,
							dataUrl.parsed.fragment
						)
					);

					out += answered === null ? asWritten : answered.text;
					unquotedTail =
						answered === null ? declinedTail : answered.unquotedTail;
				}
				consumedEnd = valueEnd;
				continue;
			}

			// Offered whatever the built-in made of it: a list already at its
			// shortest is one `writeAttribute` declines, not one to ask nobody about.
			if (
				isStyle &&
				!verbatim &&
				tree._deferEmbeddedSource !== undefined &&
				tree._embeddedAnswers === undefined
			) {
				// Declining leaves the attribute as written, delimiter and all - an
				// answer nothing beats is the renderer keeping what it was given.
				const delimiter = sourceDelimiter;
				const asWritten = ` ${attributeName}=${delimiter}${rawValue}${delimiter}`;
				// What stands until an answer arrives, and the tag ending it commits
				// to: the built-in's text where it beat the source, else the source.
				const standing = written !== null ? written.text : asWritten;
				const standingTail = written !== null && written.unquotedTail;

				// A final bare `style` can replace its marker in place if
				// removal, separators and encoding do not depend on it.
				const offers = tree._deferEmbeddedSource;
				const canWriteEmpty =
					offers.length === 0 &&
					html &&
					bare &&
					k + 1 === count &&
					solidusAt === -1 &&
					(tree._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) === 0 &&
					tree._removeRedundantAttributes === "none";
				// A marker opens with no space for the opened-space drop to take, so
				// the `/` goes and the answer's own space separates.
				out = dropDanglingSolidus(out, solidusAt);
				solidusAt = -1;
				openedSpaceAt = -1;
				// The list is deferred, not the shape around it: the tag ending is
				// read back before an answer arrives, so one changing it is declined.
				out += deferEmbedded(
					// Decoded when the source spelled it with references, since that
					// is the list itself rather than one attribute's spelling.
					spellable !== null ? spellable : rawValue,
					CSS_TYPE,
					styleAnswer(
						attributeName,
						rawValue,
						spellable,
						delimiter,
						standing,
						asWritten,
						tailIsRead ? standingTail : undefined
					),
					BLOCK_CONTENTS,
					// A second pass can also change how another offer is quoted.
					// It leaves whitespace-only lists alone, as minifyStyleAttribute does.
					canWriteEmpty
						? emptyOverturns(
								offers,
								(spellable !== null ? spellable : rawValue).trim() === ""
							)
						: answersEmpty
				);
				unquotedTail = standingTail;
				deferredEnd = out.length;
				consumedEnd = valueEnd;
				continue;
			}
			if (written !== null) {
				out += written.text;
				unquotedTail = written.unquotedTail;
				consumedEnd = valueEnd;
				continue;
			}
			// Quoting may be frozen, but a rewrite changed what the value says, so
			// the source's own spelling of it cannot stand.
			if (rewritten !== null && rewritten !== spellable) {
				out += writeQuotedAttribute(attributeName, rewritten, sourceDelimiter);
				unquotedTail = false;
				consumedEnd = valueEnd;
				continue;
			}
		}
		// A quoted value carries its quotes over; an unquoted one starts at the
		// value itself. An empty one written `name=` would take what a sort moves
		// after it as its value.
		out += `${attributeOpening(attributeName)}${
			!quoted && rawValue === "" && !verbatim
				? '""'
				: open.slice(
						(quoted ? valueStart - 1 : valueStart) - tagStart,
						valueEnd - tagStart
					)
		}`;
		unquotedTail = !quoted;
		consumedEnd = valueEnd;
	}
	tree._escapeTemplateOpeners = false;
	if (kept !== -1) {
		if (kept === open.length - 1) return open;
		out = open.slice(0, kept);
	}
	out = dropOpenedSpace(out, openedSpaceAt);
	out = dropDanglingSolidus(out, solidusAt);
	if (verbatim) {
		const tail = open.slice(consumedEnd - tagStart, -1);
		// The same fusing rule as between two attributes, over whatever the source
		// wrote before the `>`.
		return tail === "" || separates(out, unquotedTail, tail)
			? `${out}${tail}>`
			: `${out} ${tail}>`;
	}
	// WHY: a source `/>` self-closes a foreign element and survives there, but
	// only where the `/` is the flag: in `<a href=x/>` it ends an unquoted value,
	// and after one of those it needs a space or it fuses into the value. An HTML
	// element's parser ignores it, so there it goes.
	if (tagEnd - 2 >= consumedEnd && spellsSelfClosing(path.node)) {
		return `${out}${unquotedTail ? " /" : "/"}>`;
	}
	return `${out}>`;
};

printSteps.rewriteOpenTag = rewriteOpenTag;

// A value a minifying print writes as the source has it, up to its closing quote.
const XML_PLAIN_DOUBLE_QUOTED_REGEXP = /[^&<"\t\n\r]*/y;
const XML_PLAIN_SINGLE_QUOTED_REGEXP = /[^&<'\t\n\r]*/y;

/**
 * Whether a source range is known to hold no line feed, tab, `&` or `<`. Asked
 * about in source order, so a print searches the source for each only once.
 * @param {number} start offset of the range
 * @param {number} end offset past it
 * @returns {boolean} true when it holds none, false when it may
 */
const xmlRangeIsPlain = (start, end) => {
	const next = S._xmlNextSpecial;
	const from = S._xmlSpecialsFrom;
	if (from === -1) next.fill(-1);
	// What `sortAttributes` moved back is not searched again from there.
	else if (start < from) return false;
	S._xmlSpecialsFrom = start;
	const input = S._input;
	for (let i = 0; i < next.length; i++) {
		if (next[i] < start) {
			const index = input.indexOf("\n\t&<"[i], start);
			next[i] = index === -1 ? input.length : index;
		}
		if (next[i] < end) return false;
	}
	return true;
};

/**
 * Whether a minifying print writes an XML attribute exactly as its source spells
 * it: `name="value"` in the preferred quote, with nothing to escape or resolve.
 * @param {number} i the attribute id
 * @returns {boolean} true when its source text can be copied
 */
const xmlAttributeIsPlain = (i) => {
	const input = S._input;
	const name = T._attrNames[i];
	const nameStart = T._attrNameStarts[i];
	const valueStart = T._attrValueStarts[i];
	const valueEnd = T._attrValueEnds[i];
	const quote = S._xmlQuote === '"' ? CC_QUOTATION_MARK : CC_APOSTROPHE;
	if (
		T._attrValues[i] !== null ||
		valueStart !== nameStart + name.length + 2 ||
		input.charCodeAt(valueStart - 1) !== quote ||
		input.charCodeAt(valueStart - 2) !== CC_EQUALS ||
		input.charCodeAt(valueEnd) !== quote ||
		!input.startsWith(name, nameStart)
	) {
		return false;
	}
	if (!S.inputHasCr && xmlRangeIsPlain(valueStart, valueEnd)) return true;
	const plain =
		quote === CC_QUOTATION_MARK
			? XML_PLAIN_DOUBLE_QUOTED_REGEXP
			: XML_PLAIN_SINGLE_QUOTED_REGEXP;
	let at = valueStart;
	for (;;) {
		plain.lastIndex = at;
		plain.test(input);
		at = plain.lastIndex;
		// `&amp;` and `&lt;` decode to what is escaped back as the same reference.
		if (S._xmlEntities !== null || input.charCodeAt(at) !== CC_AMPERSAND) break;
		if (input.startsWith("amp;", at + 1)) at += 5;
		else if (input.startsWith("lt;", at + 1)) at += 4;
		else break;
	}
	return at === valueEnd;
};

/**
 * An XML element's start tag as a minifying print writes it: one space between
 * attributes and each value in its shortest well-formed spelling.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} empty whether it closes itself
 * @returns {string} the start tag
 */
const minifyXmlOpenTag = (path, empty) => {
	const node = path.node;
	const input = S._input;
	const tagName = tagNameOf(node);
	// What prints as the source spells it gathers in `[from, to)`, copied at once.
	let out = "";
	let from = T._starts[node];
	let to = from + 1 + tagName.length;
	if (
		input.charCodeAt(from) !== 0x3c /* < */ ||
		!input.startsWith(tagName, from + 1)
	) {
		out = `<${tagName}`;
		from = to = 0;
	}
	const run = S._attrRuns === null ? undefined : S._attrRuns.get(node);
	const start = T._attrStarts[node];
	const count = run === undefined ? T._attrCounts[node] : run.length;
	const rendering =
		S._renderEmbeddedSource !== undefined ||
		S._deferEmbeddedSource !== undefined;
	// A DTD declaration can constrain the spelling, not only the geometry.
	const declared =
		S._xmlAttributeDeclarations === null
			? undefined
			: S._xmlAttributeDeclarations.get(tagNameOf(node));
	for (let k = 0; k < count; k++) {
		const i = run === undefined ? start + k : run[k];
		// A default the DTD supplies is the DTD's to keep supplying.
		if (T._attrNameStarts[i] === -1) continue;
		const name = T._attrNames[i];
		if (
			(!rendering || (name !== "style" && !name.startsWith("on"))) &&
			(S._xmlColorAttributes === null || !S._xmlColorAttributes.has(i)) &&
			xmlAttributeIsPlain(i)
		) {
			const nameStart = T._attrNameStarts[i];
			if (nameStart - 1 !== to || input.charCodeAt(to) !== CC_SPACE) {
				out += `${input.slice(from, to)} `;
				from = nameStart;
			}
			to = T._attrValueEnds[i] + 1;
			continue;
		}
		if (from !== to) {
			out += input.slice(from, to);
			from = to = 0;
		}
		const decoded = xmlAttributeValue(i);
		if (
			rendering &&
			name === "style" &&
			decoded.trim() !== "" &&
			xmlElementIsStyled(node)
		) {
			const declarations =
				S._xmlAttributeDeclarations === null
					? undefined
					: S._xmlAttributeDeclarations.get(tagNameOf(node));
			if (declarations === undefined || !declarations.has("style")) {
				const styled = xmlStyleAttribute(
					decoded,
					(S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) !== 0 &&
						xmlElementIsStyled(node, true),
					S._xmlRenderedStyles === null
						? undefined
						: S._xmlRenderedStyles.get(i)
				);
				if (styled !== null) {
					out += styled;
					continue;
				}
			}
		}
		// Handlers every element takes, and SVG's animation events.
		if (
			rendering &&
			name.startsWith("on") &&
			(EVENT_HANDLER_ATTRIBUTES.get(name) === null ||
				/^on(?:begin|end|repeat)$/.test(name)) &&
			decoded.trim() !== "" &&
			xmlElementIsStyled(node) &&
			(declared === undefined || !declared.has(name))
		) {
			const handler = xmlEventHandlerAttribute(name, decoded);
			if (handler !== null) {
				out += handler;
				continue;
			}
		}
		const hasDouble = decoded.includes('"');
		const hasSingle = decoded.includes("'");
		let quote = S._xmlQuote;
		if (hasDouble || hasSingle) {
			const doubles = decoded.split('"').length;
			const singles = decoded.split("'").length;
			quote = doubles === singles ? S._xmlQuote : doubles > singles ? "'" : '"';
		}
		const value = escapeXmlAttribute(decoded, quote);
		let writtenValue = `${quote}${value}${quote}`;
		const valueStart = T._attrValueStarts[i];
		const normalized =
			(T._attrFlags[i] & ATTRIBUTE_VALUE_NORMALIZED_BY_DTD) !== 0;
		if (
			(T._attrValues[i] === null || normalized) &&
			valueStart > 0 &&
			(normalized ||
				T._attrValueEnds[i] - valueStart < value.length ||
				S._xmlEntities !== null)
		) {
			const raw = S._input.slice(valueStart, T._attrValueEnds[i]);
			const written = S._input.charAt(valueStart - 1);
			let keepRaw = T._attrValues[i] === null && raw.length < value.length;
			/** @type {string | undefined} */
			let preservedValue;
			// WHY: browsers can normalize DTD types and entity whitespace differently.
			if (
				!keepRaw &&
				decoded === xmlAttributeValue(i) &&
				(normalized || (S._xmlEntities !== null && raw.includes("&"))) &&
				xmlDocumentKeepsDoctype(node)
			) {
				const preserved = xmlAttributePreservingWhitespace(raw, written);
				if (
					preserved !== undefined &&
					(normalized || preserved.changesWhitespace)
				) {
					keepRaw = true;
					preservedValue = preserved.value;
				}
			}
			if (
				keepRaw &&
				(written === '"' || written === "'") &&
				isXmlWellFormedText(raw)
			) {
				writtenValue = `${written}${preservedValue || raw}${written}`;
			}
		}
		const attribute = ` ${name}=${writtenValue}`;
		out +=
			S._xmlColorAttributes !== null && S._xmlColorAttributes.has(i)
				? xmlColorAttribute(name, decoded, attribute)
				: attribute;
	}
	const closer = empty ? "/>" : ">";
	if (from === to) return out + closer;
	// The source's own closer, when nothing stands before it, is copied too.
	if (input.startsWith(closer, to)) {
		return out + input.slice(from, to + closer.length);
	}
	return out + input.slice(from, to) + closer;
};

/**
 * @param {string} raw attribute value as written
 * @param {string} quote the delimiter used by the printer
 * @returns {{ value: string, changesWhitespace: boolean } | undefined} a stable spelling, or undefined for invalid references or characters
 */
const xmlAttributePreservingWhitespace = (raw, quote) => {
	let changesWhitespace = false;
	let out = "";
	let last = 0;
	for (let at = 0; at < raw.length; at++) {
		const code = raw.codePointAt(at);
		if (code === undefined || !isXmlChar(code)) return undefined;
		if (code > 0xffff) {
			at++;
		} else if (code === CC_AMPERSAND) {
			const end = raw.indexOf(";", at + 1);
			if (end === -1) return undefined;
			/** @type {string | undefined} */
			let decoded;
			if (raw.charCodeAt(at + 1) === CC_NUMBER_SIGN) {
				const hex = raw.charAt(at + 2) === "x";
				const start = at + (hex ? 3 : 2);
				if (start === end) return undefined;
				const value = Number.parseInt(raw.slice(start, end), hex ? 16 : 10);
				if (!isXmlChar(value)) return undefined;
				decoded = String.fromCodePoint(value);
			} else {
				decoded = xmlPredefinedEntity(raw, at + 1, end);
			}
			if (decoded === undefined) {
				const replacement =
					S._xmlEntities === null
						? undefined
						: S._xmlEntities.get(raw.slice(at + 1, end));
				if (replacement === undefined) return undefined;
				if (/[\t\n\r ]/.test(replacement) || replacement.includes("&")) {
					changesWhitespace = true;
				}
				out += raw.slice(last, at) + raw.slice(at, end + 1);
				last = end + 1;
				at = end;
				continue;
			}
			out += raw.slice(last, at) + escapeXmlAttribute(decoded, quote);
			last = end + 1;
			at = end;
		}
	}
	return { value: last === 0 ? raw : out + raw.slice(last), changesWhitespace };
};

/**
 * Offer one SVG color declaration to the same CSS renderer as inline styles.
 * @param {string} name presentation attribute name
 * @param {string} value decoded source color
 * @param {string} original the already quoted XML attribute
 * @returns {string} the shorter attribute or a deferred marker
 */
const xmlColorAttribute = (name, value, original) => {
	const quote = S._xmlQuote;
	/**
	 * @param {string | undefined} rendered the rendered declaration
	 * @returns {string} the shorter XML attribute
	 */
	const build = (rendered) => {
		if (typeof rendered !== "string" || !rendered.startsWith(`${name}:`)) {
			return original;
		}
		let color = trimSvgValue(rendered.slice(name.length + 1));
		if (!isSvgColor(color)) return original;
		// Hex digits ignore case, and one case compresses better.
		if (color.charCodeAt(0) === 35) color = color.toLowerCase();
		const attribute = ` ${name}=${quote}${escapeXmlAttribute(
			color,
			quote
		)}${quote}`;
		return attribute.length <= original.length ? attribute : original;
	};
	const source = `${name}:${value}`;
	return S._deferEmbeddedSource !== undefined
		? deferEmbedded(source, CSS_TYPE, build, BLOCK_CONTENTS)
		: build(
				renderEmbeddedOrNull(source, CSS_TYPE, BLOCK_CONTENTS) || undefined
			);
};

/**
 * Offer a `style` attribute of an SVG or XHTML element to the caller's renderer,
 * as the declaration list it is.
 * @param {string} value the decoded value
 * @param {boolean} dropEmpty whether an empty result omits the attribute
 * @param {string=} prepared an already rendered value
 * @returns {string | null} the attribute, its marker, or null when nothing renders it
 */
const xmlStyleAttribute = (value, dropEmpty, prepared) => {
	/**
	 * @param {string} css what to write
	 * @returns {string} it quoted
	 */
	const quote = (css) => {
		const delimiter = css.includes('"') && !css.includes("'") ? "'" : '"';
		return dropEmpty && stripAsciiWhitespace(css) === ""
			? ""
			: ` style=${delimiter}${escapeXmlAttribute(css, delimiter)}${delimiter}`;
	};
	if (prepared !== undefined) return quote(prepared);
	if (S._deferEmbeddedSource !== undefined) {
		return deferEmbedded(
			value,
			CSS_TYPE,
			(rendered) => quote(typeof rendered === "string" ? rendered : value),
			BLOCK_CONTENTS,
			(S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) !== 0
				? (rendered) => typeof rendered === "string" && rendered !== value
				: dropEmpty
					? (rendered) =>
							typeof rendered === "string" &&
							stripAsciiWhitespace(rendered) === ""
					: undefined
		);
	}
	const rendered = renderEmbeddedOrNull(value, CSS_TYPE, BLOCK_CONTENTS);
	return rendered === null ? null : quote(rendered);
};

/**
 * Offer an event handler attribute of an SVG or XHTML element to the caller's
 * renderer, as the function body it is, written back only where shorter.
 * @param {string} name the attribute's name
 * @param {string} value the decoded value
 * @returns {string | null} the attribute, its marker, or null when nothing renders it shorter
 */
const xmlEventHandlerAttribute = (name, value) => {
	const written = quotedXmlAttribute(name, value);
	/**
	 * @param {string | null | undefined} rendered what the renderer answered
	 * @returns {string | null} the answer as the attribute, where shorter
	 */
	const answer = (rendered) => {
		if (typeof rendered !== "string") return null;
		const attribute = quotedXmlAttribute(name, rendered);
		return attribute.length < written.length ? attribute : null;
	};
	if (S._deferEmbeddedSource !== undefined) {
		return deferEmbedded(
			value,
			JAVASCRIPT_TYPE,
			(rendered) => answer(rendered) || written,
			EVENT_HANDLER
		);
	}
	return answer(renderEmbeddedOrNull(value, JAVASCRIPT_TYPE, EVENT_HANDLER));
};

/**
 * A spelling the DTD normalizes or expands means the same only beside that DTD,
 * which a visitor may have removed.
 * @param {HtmlNodeRef} node a node of the printed tree
 * @returns {boolean} whether its document still holds a doctype
 */
const xmlDocumentKeepsDoctype = (node) => {
	let root = node;
	while (parentOf(root) !== 0) root = parentOf(root);
	for (let child = firstChild(root); child !== 0; child = nextSibling(child)) {
		if (
			T._types[child] === NodeType.Doctype &&
			(S._xmlRemovedNodes === null || !S._xmlRemovedNodes.has(child))
		) {
			return true;
		}
	}
	return false;
};

/**
 * An attribute in its shortest quoting, the quote picked by the value it holds.
 * @param {string} name the attribute's name
 * @param {string} decoded its decoded value
 * @returns {string} the attribute with its leading space
 */
const quotedXmlAttribute = (name, decoded) => {
	let quote = S._xmlQuote;
	if (decoded.includes('"') || decoded.includes("'")) {
		const doubles = decoded.split('"').length;
		const singles = decoded.split("'").length;
		quote = doubles === singles ? S._xmlQuote : doubles > singles ? "'" : '"';
	}
	return ` ${name}=${quote}${escapeXmlAttribute(decoded, quote)}${quote}`;
};

printSteps.minifyXmlOpenTag = minifyXmlOpenTag;

/**
 * The whitespace-only text children of a node before its first other text.
 * @param {number} parent the node
 * @returns {Set<number>} the children, found in one pass per node
 */
const leadingWhitespaceOf = (parent) => {
	// On the tree, so it is dropped with the tree's other per-parse state.
	const cached = S._leadingWhitespace;
	if (cached !== undefined && cached.parent === parent) return cached.nodes;
	/** @type {Set<number>} */
	const nodes = new Set();
	for (let c = firstChild(parent); c !== 0; c = nextSibling(c)) {
		if (T._types[c] !== NodeType.Text) continue;
		if (!isAllAsciiWhitespace(dataOf(c))) break;
		nodes.add(c);
	}
	S._leadingWhitespace = { parent, nodes };
	return nodes;
};

/**
 * An element's open tag as the printer would emit it; the source tag it was
 * read from is left in `_elementOpenSource`.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} minify whether minifying
 * @returns {string} the printed open tag
 */
const elementOpenTag = (path, minify) => {
	const source = openTagSource(path);
	return minify
		? source !== ""
			? minifyOpenTag(path, source)
			: source
		: beautifyEmbeddedAttributes(
				path,
				source === "" ? synthesizeOpenTag(path) : source
			);
};

/**
 * Whether this element is one the settled runs concern - the parent a run was
 * fostered into, or the table it goes back inside. Every other element composes
 * its children the way it always did.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when it has to read the run
 */
const fosterTouches = (node) =>
	(S._fosterVerbatim !== null && S._fosterVerbatim.has(node)) ||
	/** @type {Set<HtmlNodeRef>} */ (S._fosterHolders).has(node) ||
	/** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (S._fosteredRuns).has(node);

/**
 * The body a literal-text element (`script` / `style` / ...) prints, minified
 * where the mode and the element's type allow it.
 * @param {HtmlPath} path the path the walk is at
 * @param {number} parent the literal-text element holding this text node
 * @param {string} data the text node's data
 * @param {boolean} minify whether the print is minifying
 * @returns {string} the body to print
 */
const literalTextBody = (path, parent, data, minify) => {
	const literalName = tagNameOf(parent);
	if (!minify) {
		if (
			S._xmlMode ||
			S._writer === undefined ||
			S._writer.options.mode !== "beautify" ||
			(S._renderEmbeddedSource === undefined &&
				S._deferEmbeddedSource === undefined &&
				S._embeddedAnswers === undefined) ||
			stripAsciiWhitespace(data) === ""
		) {
			return data;
		}
		const initialIndent = embeddedIndent(parent);
		const closingIndent = embeddedIndent(parent, 0);
		if (literalName === "style") {
			return isCssStyleElement(path, parent)
				? renderEmbedded(
						data,
						CSS_TYPE,
						EMBEDDED_STYLESHEET,
						undefined,
						initialIndent,
						closingIndent
					)
				: data;
		}
		if (literalName === "script") {
			const type = scriptType(path, parent);
			if (JSON_SCRIPT_TYPES.has(type) || JSON_SUBTYPE_REGEXP.test(type)) {
				return renderEmbedded(
					data,
					JSON_TYPE,
					undefined,
					undefined,
					initialIndent,
					closingIndent
				);
			}
			if (JAVASCRIPT_SCRIPT_TYPES.has(type)) {
				return renderEmbedded(
					data,
					JAVASCRIPT_TYPE,
					type === MODULE_SCRIPT ? MODULE_SCRIPT : CLASSIC_SCRIPT,
					undefined,
					initialIndent,
					closingIndent
				);
			}
		}
		return data;
	}
	if (literalName === "style") {
		if (!isCssStyleElement(path, parent) || data.trim() === "") return data;
		// Through the emptiness check's memo, which may have rendered it already.
		return rendersNow()
			? takeRenderedSheet(data)
			: renderEmbedded(data, CSS_TYPE, EMBEDDED_STYLESHEET, sheetDecides());
	}
	if (literalName === "script") {
		const type = scriptType(path, parent);
		if (JSON_SCRIPT_TYPES.has(type) || JSON_SUBTYPE_REGEXP.test(type)) {
			return data.trim() === "" ? data : renderEmbedded(data, JSON_TYPE);
		}
		const body = data;
		// The renderer decides whether to minify an executable script.
		if (JAVASCRIPT_SCRIPT_TYPES.has(type) && body.trim() !== "") {
			return renderEmbedded(
				body,
				JAVASCRIPT_TYPE,
				type === MODULE_SCRIPT ? MODULE_SCRIPT : CLASSIC_SCRIPT
			);
		}
		return body;
	}
	return data;
};

/**
 * Collect a parent's child documents alongside the text the serializer needs.
 * Even a string document can differ from the text a parent printer edits.
 * @param {HtmlNodeRef} node the parent
 * @param {PrintContext} writer the print context
 * @param {Doc[] | undefined} documents the children's layouts in beautify mode
 * @returns {string} the serialized children
 */
const printChildren = (node, writer, documents) => {
	let text = "";
	for (let child = firstChild(node); child !== 0; child = nextSibling(child)) {
		const value = writer.get(child);
		text += value;
		if (documents !== undefined) {
			documents.push(
				writer._printer === printer && T._types[child] === NodeType.Text
					? value
					: writer.getDocument(child)
			);
		}
	}
	return text;
};

/**
 * Whether a fostered run opens on a text that follows another once the nodes
 * between them print nothing: read back, the two are one text outside the table.
 * @param {HtmlPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {HtmlNodeRef} table the table the run came out of
 * @returns {boolean} true when the run's first text prints where the tree holds it
 */
const fosteredTextJoins = (path, writer, table) => {
	const run = /** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (
		S._fosteredRuns
	).get(table);
	if (run === undefined || path.type(run[0]) !== NodeType.Text) return false;
	let joins = false;
	for (let c = firstChild(parentOf(run[0])); c !== run[0]; c = nextSibling(c)) {
		if (writer.get(c) !== "") joins = path.type(c) === NodeType.Text;
	}
	return joins;
};

/**
 * An element's children's text when this document foster parented something: a
 * run that moves prints inside the table it was written in rather than where the
 * tree holds it, interleaved with the table's own children in source order -
 * which is the order they were written in, so the parser fosters them right back
 * out to where they are now.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {PrintContext} writer the print context
 * @param {Doc[]=} pieces collects the children's layouts in a beautifying print
 * @returns {string} the children's text
 */
const composeAroundFoster = (path, writer, pieces) => {
	const node = path.node;
	if (
		(T._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
		/** @type {Set<HtmlNodeRef>} */ (S._fosterVerbatim).has(node)
	) {
		const region = fosterSourceRegion(path, node);
		if (pieces !== undefined) pieces.push(region);
		return region;
	}
	const fostered = /** @type {Map<HtmlNodeRef, HtmlNodeRef>} */ (
		S._fosteredNodes
	);
	const run = fosterRunMoves(path, node)
		? /** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (S._fosteredRuns).get(node)
		: undefined;
	/** @type {HtmlNodeRef[]} */
	const order =
		run === undefined
			? []
			: run.slice(fosteredTextJoins(path, writer, node) ? 1 : 0);
	const moved = order.length !== 0;
	for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
		const from = fostered.get(c);
		if (from !== undefined && fosterRunMoves(path, from)) {
			const [head] = /** @type {HtmlNodeRef[]} */ (
				/** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (S._fosteredRuns).get(
					from
				)
			);
			if (head !== c || !fosteredTextJoins(path, writer, from)) continue;
		}
		order.push(c);
	}
	if (moved) order.sort((a, b) => path.start(a) - path.start(b));
	let inner = "";
	for (let i = 0; i < order.length; i++) {
		const text = writer.get(order[i]);
		const layout = S._htmlLayout;
		if (
			layout !== null &&
			moved &&
			i > 0 &&
			layout.fostered !== undefined &&
			text.startsWith("<") &&
			!text.startsWith("</")
		) {
			const previous = layout.fostered.get(order[i - 1]);
			if (previous !== undefined) {
				const table = layout.stack[S._printDepth];
				if (table.adjacent === undefined) table.adjacent = [];
				table.adjacent.push(previous);
			}
		}
		inner += text;
		if (pieces !== undefined) {
			pieces.push(writer.getDocument(order[i]));
		}
	}
	return inner;
};

/**
 * A comment or processing instruction as written, closed where the input ran
 * out inside it (§13.2.5): left open, the end tags printed after it are read as
 * part of it. A `<!--` one reads a `>` as data unless `--` or `--!` precedes it,
 * so it is rebuilt from its data; the rest end at their first `>` and get one.
 * @param {HtmlPath} path the accessor positioned on the node
 * @returns {string} the node's source, closed
 */
const closedCommentSource = (path) => {
	if (S._rewrittenComments !== null && S._rewrittenComments.has(path.node)) {
		return `<!--${dataOf(path.node)}-->`;
	}
	const source = path.source();
	if (path.end() !== S._input.length) return source;
	if (source.startsWith("<!--")) {
		return source.endsWith("-->") || source.endsWith("--!>")
			? source
			: `<!--${dataOf(path.node)}-->`;
	}
	return source.endsWith(">") ? source : `${source}>`;
};

/**
 * Format only complete conditional payloads that parse without recovery.
 * Split document/table fragments keep their authored spelling.
 * @param {HtmlPath} path comment node
 * @param {PrintContext} writer print settings
 * @returns {string} the comment
 */
const formatConditionalComment = (path, writer) => {
	const source = closedCommentSource(path);
	const match =
		/^(<!--\[if[\t\n\r\f ][^\]]*\]>)([\s\S]*)(<!\[endif\]-->)$/i.exec(source);
	if (match === null) return source;

	const laidOut = formatConditionalBody(match[2], writer);
	return laidOut === undefined ? source : match[1] + laidOut + match[3];
};

/**
 * Whether an element's printed children start with a line feed, read from the
 * first child that prints anything, as reading the joined text copies the subtree.
 * Only a text child can start so: an element or a comment prints from its `<`.
 * @param {PrintContext} writer the print context (children's printed text)
 * @param {HtmlElement} element the element whose children were printed
 * @returns {boolean} true when the first printed child starts with a line feed
 */
const childrenStartWithNewline = (writer, element) => {
	for (let c = firstChild(element); c !== 0; c = nextSibling(c)) {
		const text = writer.get(c);
		if (text !== "") {
			return (
				T._types[c] === NodeType.Text &&
				(text.charCodeAt(0) === 10 ||
					(writer.options.mode === "beautify" &&
						text.charCodeAt(0) === 38 &&
						decodeEntities(text, false).charCodeAt(0) === 10))
			);
		}
	}
	return false;
};

/**
 * Whether a text's end could read on into what prints next: a `<`, or a `&`
 * with nothing but letters, digits and `#` after it.
 * @param {string} text decoded text
 * @returns {boolean} true when the escaper needs the following text
 */
const endsOpen = (text) =>
	text.charCodeAt(text.length - 1) === 0x3c || hasOpenReference(text);

// No reference reads past this: the longest entity name is 32 characters with
// its `;`, and the character after a match decides it.
const REFERENCE_SPAN = 33;
// What ends a run of letters, digits and `#` a reference can continue in.
const ENDS_REFERENCE_RUN_REGEXP = /[^\dA-Za-z#]/;

/**
 * The texts printed right after a text node, past the nodes the print drops, up
 * to the next element, end tag or the end, which open with `<` or end the input.
 * Read only as far as a reference could continue, so a long run stays linear.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the text node
 * @returns {string} the following texts' data, joined
 */
const followingText = (path, node) => {
	let text = "";
	for (let next = nextSibling(node); next !== 0; next = nextSibling(next)) {
		if (printsNothing(path, next)) continue;
		if (T._types[next] !== NodeType.Text) break;
		const data = dataOf(next);
		text += data;
		if (ENDS_REFERENCE_RUN_REGEXP.test(data) || text.length > REFERENCE_SPAN) {
			break;
		}
	}
	return text;
};

/**
 * A text's last `{` or `$` as a reference where the next text printed, past the
 * nodes the print drops, would complete a `{{`, `{%` or `${` with it.
 * @param {string} text the text as printed
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the text node
 * @returns {string} the text, opening no delimiter with what follows
 */
const withInertOpenerTail = (text, path, node) => {
	const tail = text.charCodeAt(text.length - 1);
	if (tail !== 0x7b && tail !== 0x24) return text;
	const next = followingText(path, node).charCodeAt(0);
	if (next !== 0x7b && !(tail === 0x7b && next === 0x25)) return text;
	return text.slice(0, -1) + (tail === 0x7b ? "&#123;" : "&#36;");
};

/**
 * An element's text from its printed parts, with its layout recorded beside it
 * in a beautifying HTML print.
 * @param {HtmlPath} path positioned on the element
 * @param {PrintContext} writer the print context
 * @param {string} before an end tag printed ahead of the element, or `""`
 * @param {string} tag its printed start tag, or `""`
 * @param {string} inner its printed children
 * @param {Doc[] | undefined} pieces the children's layouts, when laying out
 * @param {string} close its printed end tag, or `""`
 * @returns {string} the element's text
 */
const printElement = (path, writer, before, tag, inner, pieces, close) => {
	const text = before + tag + inner + close;
	const layout = S._htmlLayout;
	if (layout === null || pieces === undefined) return text;
	const node = path.node;
	const context = layout.stack[S._printDepth];
	if (close !== "") layout.ignoring = false;
	if (tag === "" || context.verbatim) {
		if (text !== "") {
			writer.printedDocument(node, text, [before, tag, pieces, close]);
		}
		if (close !== "") layout.previous = undefined;
		return text;
	}

	layout.previous = undefined;
	const { group, indent } = getDocumentTools();
	const { level, html, preserve } = context;
	const name = tagNameOf(node);
	const parts =
		html &&
		tag === `<${name}>` &&
		HTML_ELEMENTS.has(name) &&
		(layout.gaps === undefined || layout.gaps.html !== node)
			? undefined
			: printedStartTag(node, tag, name);
	const lower = parts === undefined ? name : asciiLowercase(parts.name);
	// Not read off the tag, whose `/>` may end an unquoted value: `<a b=/>`.
	const selfClosing = parts !== undefined && parts.tail.endsWith("/>");
	const canWrap = level * Math.max(1, layout.size) <= layout.limit;
	// Reading a character from the concatenated text can copy the entire
	// subtree. An unedited child with an authored tag starts with its opener.
	const first = firstChild(node);
	const hug =
		canWrap &&
		inner !== "" &&
		!selfClosing &&
		((writer._printer === printer &&
			!S._edited &&
			S._fosteredRuns === null &&
			T._types[first] === NodeType.Element &&
			hasSourceTag(first) &&
			tagNameOf(first) !== "form") ||
			(!startsWithAsciiWhitespace(inner) && !inner.startsWith("</")));
	let tagGroup = hug && !preserve ? tagGroupAt(layout, level) : undefined;
	/** @type {Doc} */
	let opener = tag;
	if (!preserve) {
		if (parts === undefined) {
			if (VOID.has(name)) {
				opener = `<${name} />`;
			} else if (tagGroup !== undefined) {
				opener = [`<${name}`, tagGroup.open, ">"];
			}
		} else {
			const start = createStartTag(tag, parts, lower, html, canWrap, tagGroup);
			opener = start.document;
			tagGroup = start.tagGroup;
		}
	}
	if ((html && VOID.has(lower)) || (!html && selfClosing)) {
		writer.printedDocument(node, text, opener);
		return text;
	}
	const canIndent = level * layout.size <= layout.limit;
	const gaps = layout.gaps;
	const shell =
		gaps !== undefined &&
		(node === gaps.html || node === gaps.head || node === gaps.body);
	const children = pieces.length === 1 && !shell ? pieces[0] : pieces;
	const body = canIndent ? indent(children) : children;
	// An adjacent opening tag moves the previous sibling's final bracket
	// with this group. The rest of each child document is already complete.
	if (tagGroup !== undefined && context.adjacent !== undefined) {
		for (const child of context.adjacent) child[1] = tagGroup.close;
	}
	const canBreak =
		canIndent && !context.preserveChildren && close !== "" && !layout.plaintext;
	const adjacent =
		canBreak && (layout.stack[context.parent].level > 0 || context.fostered);
	const split = canBreak && (tagGroup !== undefined || adjacent);
	const end =
		!preserve && html && HTML_ELEMENTS.has(lower) && close !== ""
			? `</${lower}>`
			: close;
	/** @type {Doc[]} */
	const contents = [opener, body, split ? end.slice(0, -1) : end];
	const element = tagGroup === undefined ? contents : group(contents, tagGroup);
	/** @type {Doc[]} */
	const document = split
		? [element, tagGroup === undefined ? "" : tagGroup.close, ">"]
		: [element];
	if (adjacent) {
		if (context.fostered) {
			if (layout.fostered === undefined) layout.fostered = new Map();
			layout.fostered.set(node, document);
		} else {
			layout.previous = document;
		}
	}
	if (shell) {
		const frame = {
			tagGroup,
			documents: pieces,
			parts: contents,
			document,
			adjacent
		};
		if (node === gaps.html) {
			layout.html = frame;
			layout.htmlTag = tag;
			layout.htmlParts = parts;
			layout.ignored = preserve;
		} else if (node === gaps.head) {
			layout.head = frame;
		} else if (node === gaps.body) {
			layout.body = frame;
		}
	}
	writer.printedDocument(
		node,
		text,
		before === "" ? document : [before, document]
	);
	return text;
};

/**
 * @param {HtmlPath} path the accessor positioned on a text node
 * @param {boolean} minify whether the print minifies
 * @returns {string} the text as it prints
 */
const printText = (path, minify) => {
	const node = path.node;
	let data = dataOf(node);
	// Literal-text elements (`script` / `style` / ...) keep their body raw;
	// every other text node is escaped (the WHATWG text split).
	const parent = parentOf(node);
	// MathML defines no `script` or `style`: one there holds plain text.
	if (
		parent !== 0 &&
		LITERAL_TEXT_PARENTS.has(tagNameOf(parent)) &&
		namespaceOf(parent) !== NS_MATHML
	) {
		const foreign = namespaceOf(parent) !== NS_HTML;
		const outer = S._escapeEmbedded;
		const outerOpeners = S._escapeEmbeddedOpeners;
		const openers = foreign ? textTemplateOpenerCount(path.source()) : 0;
		// Leading whitespace a comment split off is no CSS or JavaScript, so a
		// minified body drops it; after other text it may part two tokens.
		if (
			foreign &&
			minify &&
			isAllAsciiWhitespace(data) &&
			leadingWhitespaceOf(parent).has(node)
		) {
			return "";
		}
		// A delimiter the source escaped stays escaped, even one a render keeps
		// while dropping others: decided before rendering, so -1 escapes all.
		const escapedInSource = foreign && textTemplateOpenerCount(data) > openers;
		// A body mixing both is kept as written: a render could not tell them apart.
		if (escapedInSource && openers > 0) {
			const source = path.source();
			return endsInOpenCdata(source) ? `${source}]]>` : withSafeTail(source);
		}
		S._escapeEmbedded = foreign;
		S._escapeEmbeddedOpeners = escapedInSource ? -1 : openers;
		const body = literalTextBody(path, parent, data, minify);
		S._escapeEmbedded = outer;
		S._escapeEmbeddedOpeners = outerOpeners;
		// WHY: those same names in a foreign subtree hold character data
		// rather than raw text, so the body is still the CSS or JavaScript
		// to minify but is written back escaped - printed raw there, a `<`
		// in it opens a tag the source never wrote, and `</style>` ends the
		// element early.
		// A deferred body is a placeholder here, which escaping leaves
		// alone - its own answer is escaped as it lands.
		if (!foreign) return body;
		const moreOpeners =
			escapedInSource || textTemplateOpenerCount(body) > openers;
		// Unchanged, its source spelling reads as this text.
		if (body === data && !minify) {
			// A CDATA section left open would read the closing tags as text.
			const source = path.source();
			return endsInOpenCdata(source) ? `${source}]]>` : withSafeTail(source);
		}
		return escapeTextContent(body, minify, moreOpeners, undefined, true);
	}
	// Whitespace directly under `<head>` or `<html>` is outside any block
	// formatting context, so nothing ever renders it - the same inert-node
	// reasoning that drops comments. `<body>`'s whitespace does render.
	if (
		minify &&
		parent !== 0 &&
		whitespaceInertUnder(parent) &&
		isAllAsciiWhitespace(data) &&
		!headLeftBefore(path, node, parent, tagNameOf(parent))
	) {
		return "";
	}
	const source = textSource(path, node, data);
	// Most text is its source and holds no reference: with an end that opens
	// nothing either, none of the questions below has another answer.
	if (source === data && !data.includes("&")) {
		const tail = data.charCodeAt(data.length - 1);
		if (tail !== 0x3c && tail !== 0x2f && tail !== 0x7b && tail !== 0x24) {
			return data;
		}
	}
	// A space the compression plugin owes the next text, after a text it
	// keeps as written.
	const joint =
		minify &&
		data.length === source.length + 1 &&
		data.charCodeAt(source.length) === 32 &&
		data.startsWith(source)
			? " "
			: "";
	if (joint !== "") data = source;
	// The line feed the parser drops after `<pre>`, `<listing>` or
	// `<textarea>` stays in the text's range; the element prints it back.
	const raw =
		source.length === data.length + 1 &&
		source.charCodeAt(0) === 10 &&
		source.endsWith(data)
			? data
			: source;
	// Reuse an entity's authored spelling only when this range still reads
	// as the whole node; fostered text and edits can have different data.
	if (!minify && raw.includes("&") && !EMPTY_HEX_REFERENCE_REGEXP.test(raw)) {
		let preserved = raw.replace(/\r\n?/g, "\n");
		const decoded = decodeEntities(preserved, false);
		if (
			decoded.charCodeAt(0) === 10 &&
			decoded.slice(1) === data &&
			parent !== 0 &&
			namespaceOf(parent) === NS_HTML &&
			LEADING_NEWLINE_ELEMENTS.has(tagNameOf(parent)) &&
			firstChild(parent) === node
		) {
			// The parser discarded one leading newline. Keep later entities
			// without printing that newline as an extra text character.
			const { map } = decodeEntities(preserved, false, true);
			preserved = preserved.slice(map === undefined ? 1 : map[1]);
		} else if (decoded !== data) {
			preserved = "";
		}
		if (preserved !== "") {
			return withInertOpenerTail(withSafeTail(preserved), path, node);
		}
	}
	// WHY: off-spec workaround. §13.3 escapes `<` and `>` in text, which
	// would rewrite `<%= x %>` to `&lt;%= x %&gt;` in HTML webpack only passes
	// through, so text that decoded to itself is emitted as its source bytes.
	// Equal to the data is the test, a NUL read as U+FFFD aside: equal lengths
	// are not, as text fostered out of a table merges into the node before it
	// without its range, and a lone CR is preprocessed to LF. The tail is
	// checked separately as the one place concatenation can change
	// tokenization - a `<`, or a `&` still open on a reference, fuses with the
	// next sibling once a comment between them is dropped.
	if (
		(raw === data ||
			(raw.length === data.length &&
				raw.replace(NUL_REGEXP, "\uFFFD") === data)) &&
		!tailFusesWithNextTag(raw) &&
		(!raw.includes("&") ||
			(!hasOpenReference(raw) && !EMPTY_HEX_REFERENCE_REGEXP.test(raw)))
	) {
		return withInertOpenerTail(raw, path, node) + joint;
	}
	// A `<%` the source kept a reference stays one, for a template engine
	// would run it; one the source wrote stays as written, so a text holding
	// both is printed from its source when that can stand on its own.
	const literalOpeners = textTemplateOpenerCount(raw);
	const templates = textTemplateOpenerCount(data) > literalOpeners;
	// Only where the source is all of it: fostered text joins a node without
	// its range, and a lone CR or a NUL reads as something else.
	if (
		templates &&
		literalOpeners !== 0 &&
		decodeEntities(raw, false) === data
	) {
		return withInertOpenerTail(withSafeTail(raw), path, node) + joint;
	}
	const following = endsOpen(data) ? followingText(path, node) : undefined;
	// A text that no longer reads as its source may hold less than it, so
	// the delimiters the source escaped are found by position, not count.
	return (
		withInertOpenerTail(
			minify && templates && decodeEntities(raw, false) !== data
				? keepTemplateOpenersEscaped(
						escapeTextContent(data, minify, false, following),
						raw,
						false
					)
				: escapeTextContent(data, minify, templates, following),
			path,
			node
		) + joint
	);
};

/**
 * @param {HtmlPath} path the accessor positioned on a doctype
 * @param {boolean} minify whether the print minifies
 * @returns {string} the doctype as it prints
 */
const printDoctype = (path, minify) => {
	// A leaf with no children, so its source is already tight. Parsing
	// ASCII-lowercases the keyword and the name; the identifiers behind them
	// are case-sensitive strings and stay as written.
	const source = path.source();
	const head = /^<!doctype[\t\n\f\r ]+([^\t\n\f\r >]+)/i.exec(source);
	let printed =
		head === null
			? source
			: `<!doctype ${asciiLowercase(head[1])}${source.slice(head[0].length)}`;
	if (!minify && head !== null) {
		const identifiers =
			/^[\t\n\f\r ]+(PUBLIC|SYSTEM)[\t\n\f\r ]+("[^"]*"|'[^']*')(?:[\t\n\f\r ]+("[^"]*"|'[^']*'))?[\t\n\f\r ]*>$/i.exec(
				source.slice(head[0].length)
			);
		if (identifiers !== null) {
			printed = `<!DOCTYPE ${asciiLowercase(head[1])} ${identifiers[1].toUpperCase()} ${identifiers[2]}${identifiers[3] === undefined ? "" : ` ${identifiers[3]}`}>`;
		}
	}
	// Before any document element starts, this authored whitespace is
	// ignored by HTML tree construction rather than becoming a text node.
	let trailing = "";
	if (!minify && !S._edited) {
		trailing = S._input.slice(path.end());
		if (!isAllAsciiWhitespace(trailing)) trailing = "";
	}
	return printed + trailing;
};

/**
 * The default HTML node printer - passed to the `SourceProcessor` and fired per
 * node once its children are printed (a developer could supply their own). It
 * takes the same `path` a visitor gets plus the print context as its `writer`,
 * and knows nothing of the walk: it switches on `path.type()`, serializes the node
 * - opening tags normalized without changing their attribute values, end tags
 * generated, text escaped or kept in its original entity spelling - pulling
 * its children's already-printed text from `writer.get`, and **returns** it. This
 * is the WHATWG serialization, so the output re-parses to the same DOM (text-node
 * offsets can overrun end tags, so source slices can't be used for text). The
 * minify transforms are dropping inert comments and collapsing the whitespace
 * between an opening tag's attributes; DOM-absent whitespace (between the
 * doctype and `<html>`, etc.) naturally falls away.
 * @param {HtmlPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @returns {string} the node's serialized text
 * @experimental exposed as `webpack.html.syntax.printer`; unstable API
 */
const printer = (path, writer) => {
	const minify = writer.options.mode === "minify";
	if (S._xmlMode) return printXml(path, writer, minify);
	switch (path.type()) {
		case NodeType.Element: {
			const ignored = minify ? undefined : sourceIgnoredElement(path);
			if (ignored !== undefined) return ignored;
			// Minifying rewrites the tag (attribute spacing / quoting) but never its
			// `/>`-ness, which the end-tag decision below reads off the source.
			const tag = elementOpenTag(path, minify);
			const open = S._elementOpenSource;
			// The whole subtree goes to the renderer, its nested bodies already
			// rendered - children print before their parent.
			const svgRoot =
				minify &&
				(S._renderEmbeddedSource !== undefined ||
					S._deferEmbeddedSource !== undefined) &&
				isSvgRoot(path);
			// Void elements have no children and no end tag; a tag-less one
			// (`<image>` -> img, `</br>` -> br) is rebuilt, not dropped. Only an HTML
			// void carries the flag here, so it is never an `<svg>`.
			if (path.flag(Flag.selfClosing)) {
				const text = open !== "" || !minify ? tag : synthesizeOpenTag(path);
				return S._htmlLayout === null
					? text
					: printElement(path, writer, "", text, "", [], "");
			}
			// `<template>` holds its children in a content fragment, not the child
			// chain; every other element reconstructs from its children in order.
			const tc = path.field(0, Field.content);
			let inner = "";
			/** @type {Doc[] | undefined} */
			let pieces = S._htmlLayout === null ? undefined : [];
			const authored = minify ? undefined : sourceCdataBody(path);
			if (authored !== undefined) {
				inner = authored;
				if (pieces !== undefined) pieces.push(authored);
			} else if (tc !== 0) {
				inner = writer.get(tc);
				if (pieces !== undefined) {
					pieces.push(writer.getDocument(tc));
				}
			} else {
				const fostered = S._fosteredRuns !== null && fosterTouches(path.node);
				const first = firstChild(path.node);
				if (fostered) {
					inner = composeAroundFoster(path, writer, pieces);
				} else if (
					pieces !== undefined &&
					first !== 0 &&
					nextSibling(first) === 0
				) {
					inner = writer.get(first);
					pieces = [
						writer._printer === printer && T._types[first] === NodeType.Text
							? inner
							: writer.getDocument(first)
					];
				} else {
					inner = printChildren(path.node, writer, pieces);
				}
				// Round-trip the parser's leading-newline strip (`<pre>` / `<textarea>`
				// / `<listing>`) so a value that starts with one survives re-parsing.
				if (
					namespaceOf(path.node) === NS_HTML &&
					LEADING_NEWLINE_ELEMENTS.has(tagNameOf(path.node))
				) {
					let originalNewline = "";
					if (!minify && !S._edited) {
						const start = path.endOf(Part.startTag);
						const code = start === -1 ? -1 : S._input.charCodeAt(start);
						if (code === 10) {
							originalNewline = "\n";
						} else if (code === 13) {
							originalNewline =
								S._input.charCodeAt(start + 1) === 10 ? "\r\n" : "\r";
						}
					}
					if (
						originalNewline !== "" ||
						(fostered
							? inner.charCodeAt(0) === 10
							: childrenStartWithNewline(writer, path.node))
					) {
						inner = `${originalNewline || "\n"}${inner}`;
						if (pieces !== undefined) pieces.unshift(originalNewline || "\n");
					}
				}
			}
			const name = tagNameOf(path.node);
			// Without its start tag the next pass reads the element as implied, so
			// its end tag follows the implied rules. Whitespace that still prints
			// first would leave with the tag.
			if (
				minify &&
				canOmitStartTag(path, name, path.node, open) &&
				!(opensImpliedShell(name) && startsWithAsciiWhitespace(inner))
			) {
				return inner + impliedCloseTag(path, name, path.node);
			}
			if (open === "") {
				// A parser-implied structural element stays transparent - the parser
				// re-implies it - but only when attribute-less (repeated `<html>` /
				// `<body>` tags merge attributes onto the implied element).
				if (
					attributeCountOf(path.node) === 0 &&
					TRANSPARENT_IMPLIED_ELEMENTS.has(name)
				) {
					// Leading whitespace only survives re-parsing once `<body>` has
					// started: before that the insertion modes drop it. Materializing
					// the tag is the cheapest way to keep the text node intact.
					const shellStarts =
						opensImpliedShell(name) &&
						(startsWithAsciiWhitespace(inner) ||
							contentOpensOutside(path, path.node));
					// §4.13 lets the start tag go only when the group before it kept
					// its end tag, or that one would take these columns over.
					const groupStarts = impliedTableGroupStartNeeded(
						path,
						name,
						path.node
					);
					// A start tag printed is one the next pass reads as written.
					if (shellStarts || groupStarts) {
						const close =
							((T._flags[path.node] & FLAG_FOSTER_REGION) !== 0 &&
								!endTagOutsideSpan(path)) ||
							endTagReadsAsText(path.node) ||
							(minify && canOmitEndTag(path, name, path.node))
								? ""
								: endTagFor(name);
						return printElement(
							path,
							writer,
							"",
							`<${name}>`,
							inner,
							pieces,
							close
						);
					}
					// The parser re-implies the start tag, but not the end tag the
					// source carried: without it whatever follows moves inside.
					return printElement(
						path,
						writer,
						"",
						"",
						inner,
						pieces,
						impliedCloseTag(path, name, path.node)
					);
				}
				// Anything else tag-less (adoption-agency clone, reconstructed
				// formatting element) must materialize or its formatting is lost.
				return printElement(
					path,
					writer,
					"",
					minify ? synthesizeOpenTag(path) : tag,
					inner,
					pieces,
					endTagReadsAsText(path.node) ||
						(minify && canOmitEndTag(path, name, path.node))
						? ""
						: endTagFor(name)
				);
			}
			const composed = printElement(
				path,
				writer,
				name === "form" && formNeedsPointerReset(path) ? "</form>" : "",
				tag,
				inner,
				pieces,
				// Its content came out of the source unchanged, so an end tag the
				// source never wrote would leave the parser somewhere else.
				(T._flags[path.node] & FLAG_FOSTER_REGION) !== 0 &&
					!endTagOutsideSpan(path)
					? ""
					: elementCloseTag(path, name, open, inner === "", minify)
			);
			return svgRoot
				? renderEmbedded(composed, SVG_TYPE, FOREIGN_ELEMENT)
				: composed;
		}
		case NodeType.Text:
			return printText(path, minify);
		case NodeType.Doctype:
			return printDoctype(path, minify);
		case NodeType.Comment: {
			if (minify) return closedCommentSource(path);
			return formatConditionalComment(path, writer);
		}
		case NodeType.ProcessingInstruction: {
			// A leaf whose source is already tight, and unlike a comment it carries
			// instructions for a consumer, so minification never drops it.
			return closedCommentSource(path);
		}
		default: {
			// Document / DocumentFragment: concatenate children in order.
			/** @type {Doc[] | undefined} */
			const pieces = S._htmlLayout === null ? undefined : [];
			const out =
				S._fosteredRuns !== null && fosterTouches(path.node)
					? composeAroundFoster(path, writer, pieces)
					: printChildren(path.node, writer, pieces);
			if (pieces !== undefined) {
				if (S._htmlLayout !== null && S._printDepth === 0) {
					S._htmlLayout.root = pieces;
				}
				writer.printedDocument(path.node, out, pieces);
			}
			return out;
		}
	}
};

/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * Only a beautifying print lays out, so a minifying one never loads `printDoc`.
 * @returns {typeof import("../util/printDoc")} the layout document builders
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

const WHITESPACE_REGEXP = /[\t\n\r\f ]/;
const LINE_TERMINATOR_REGEXP = /[\r\n\u2028\u2029]/;
const CANONICAL_OPEN_TAG_REGEXP =
	/^<[A-Za-z_][A-Za-z0-9_:.-]*(?: [A-Za-z_:][A-Za-z0-9_:.-]*=(?:"[^"\r\n\u2028\u2029]*"|'[^'\r\n\u2028\u2029]*'))+\/?>$/;
const TEMPLATE_REGEXP = /\{[{%]|\$\{|\[\[|#\{/;
const QUOTE_REFERENCE_REGEXP = /&(?:quot|apos);/g;

/**
 * @param {string} raw authored value
 * @returns {string} named quote references decoded; numeric references retained
 */
const namedQuotes = (raw) =>
	raw.replace(QUOTE_REFERENCE_REGEXP, (reference) =>
		decodeEntities(reference, true)
	);

/**
 * @param {string} raw authored value
 * @param {string} quote chosen delimiter
 * @returns {string} value with quote references normalized and other references retained
 */
const quoteContents = (raw, quote) =>
	namedQuotes(raw).replace(
		quote === '"' ? /"/g : /'/g,
		quote === '"' ? "&quot;" : "&#39;"
	);

/**
 * @param {string} raw authored value
 * @param {string=} quote fixed delimiter for an embedded language
 * @returns {Layout} quoted value
 */
const quotedValue = (
	raw,
	quote = String.fromCharCode(attributeQuote(namedQuotes(raw), '"'))
) => {
	const text = `${quote}${quoteContents(raw, quote)}${quote}`;
	return { text, document: text };
};

/**
 * @param {string[]} flat flat entries
 * @param {string[]} broken entries with alignment
 * @param {string} separator flat separator
 * @param {string} terminator broken entry terminator
 * @returns {Layout} an attribute value with breaks inside its quotes
 */
const listValue = (flat, broken, separator, terminator) => {
	const { group, ifBreak, indent, join, line, softline } = getDocumentTools();
	const raw = flat.join(separator);
	const quote = String.fromCharCode(attributeQuote(namedQuotes(raw), '"'));
	const entries = flat.map((entry, index) =>
		ifBreak(
			`${quoteContents(broken[index], quote)}${index + 1 < flat.length || terminator === ";" ? terminator : ""}`,
			quoteContents(entry, quote)
		)
	);
	return {
		text: `${quote}${quoteContents(raw, quote)}${quote}`,
		document: [
			quote,
			group([
				indent([softline, join(ifBreak(line, separator), entries)]),
				softline
			]),
			quote
		]
	};
};

/**
 * @param {string} raw permission-policy value
 * @returns {Layout} normalized directives or the original uncertain value
 */
const permissionValue = (raw) => {
	const value = decodeEntities(raw, true);
	/** @type {string[]} */
	const directives = [];
	for (const directive of value.split(";")) {
		const trimmed = stripAsciiWhitespace(directive);
		if (trimmed === "") continue;
		const tokens = trimmed.split(/[\t\n\r\f ]+/);
		if (
			tokens.some(
				(token) => token.includes("'") && !/^'[^'\t\n\r\f ]*'$/.test(token)
			)
		) {
			return quotedValue(raw);
		}
		directives.push(escapeAttribute(tokens.join(" "), 34, false));
	}
	return directives.length === 0
		? quotedValue("")
		: listValue(directives, directives, "; ", ";");
};

/**
 * @param {string} raw srcset value
 * @returns {Layout} parsed candidates or the original uncertain value
 */
const sourceSetValue = (raw) => {
	/** @type {ReturnType<typeof parseSrcset>} */
	let parsed;
	try {
		parsed = parseSrcset(raw);
	} catch (_error) {
		return quotedValue(raw);
	}
	/** @type {{ url: string, descriptor: string, decimal: number }[]} */
	const candidates = [];
	let urlWidth = 0;
	let decimalWidth = 0;
	for (let i = 0; i < parsed.length; i++) {
		const url = parsed[i][0];
		let descriptor = raw.slice(
			parsed[i][2],
			i + 1 < parsed.length ? parsed[i + 1][1] : raw.length
		);
		const comma = descriptor.indexOf(",");
		if (comma !== -1) descriptor = descriptor.slice(0, comma);
		descriptor = stripAsciiWhitespace(descriptor);
		if (
			descriptor !== "" &&
			!/^(?:\d+w|(?:\d+(?:\.\d+)?|\.\d+)x)$/.test(descriptor)
		) {
			return quotedValue(raw);
		}
		const dot = descriptor.indexOf(".");
		const decimal = dot === -1 ? Math.max(0, descriptor.length - 1) : dot;
		urlWidth = Math.max(urlWidth, url.length);
		decimalWidth = Math.max(decimalWidth, decimal);
		candidates.push({ url, descriptor, decimal });
	}
	const flat = candidates.map(({ url, descriptor }) =>
		descriptor === "" ? url : `${url} ${descriptor}`
	);
	const broken = candidates.map(({ url, descriptor, decimal }) =>
		descriptor === ""
			? url
			: `${url}${" ".repeat(urlWidth - url.length + 1 + decimalWidth - decimal)}${descriptor}`
	);
	return listValue(flat, broken, ", ", ",");
};

/**
 * @param {string} element HTML element name
 * @param {string} name attribute name
 * @param {string} raw raw value
 * @param {string=} quote fixed delimiter for an embedded language
 * @returns {Layout} its value layout
 */
const attributeValue = (element, name, raw, quote) => {
	if (TEMPLATE_REGEXP.test(raw)) return quotedValue(raw);
	const on = TOKEN_LIST_ATTRIBUTES.get(name);
	if (
		on !== undefined &&
		(on === null || on.has(element)) &&
		stripAsciiWhitespace(raw) !== ""
	) {
		return quotedValue(collapseWhitespaceRuns(stripAsciiWhitespace(raw)));
	}
	const scope = HTML_ATTRIBUTES.get(name);
	if (
		SRCSET_ATTRIBUTES.has(name) &&
		scope !== undefined &&
		(scope === null || scope.has(element))
	) {
		return sourceSetValue(raw);
	}
	if (element === "iframe" && name === "allow") return permissionValue(raw);
	return quotedValue(raw, quote);
};

/** @typedef {{ id: symbol, open: Doc, close: Doc }} TagGroup */

/**
 * A broken element moves its brackets without inserting spaces in its text.
 * @returns {TagGroup} the breaks shared by elements at one depth
 */
const createTagGroup = () => {
	const { ifBreak, indent, softline } = getDocumentTools();
	const id = Symbol("html-tag");
	return {
		id,
		open: ifBreak(indent(softline), "", { groupId: id }),
		close: ifBreak(softline, "", { groupId: id })
	};
};

/**
 * A start tag's layout from its parsed attribute spans.
 * @param {string} source the serialized start tag
 * @param {PrintedStartTag} tag its parts
 * @param {string} lower the lowercased tag name
 * @param {boolean} html whether it belongs to the HTML namespace
 * @param {boolean} canWrap whether indentation leaves room for line breaks
 * @param {TagGroup=} tagGroup a depth-local opening tag group
 * @returns {{ document: Doc, tagGroup?: TagGroup }} tag document
 */
const createStartTag = (source, tag, lower, html, canWrap, tagGroup) => {
	if (!tag.valid || !/^[A-Za-z][A-Za-z0-9_:.-]*$/.test(tag.name)) {
		return { document: source };
	}
	const { group, hardline, ifBreak, indent, join, line, softline } =
		getDocumentTools();
	const known = html && HTML_ELEMENTS.has(lower);
	const opener = `<${known ? lower : tag.name}`;
	const closer = html && VOID.has(lower) ? "/>" : tag.tail.trim();
	if (closer === "") return { document: source };
	const separator = closer === "/>" ? " " : "";
	if (tag.names.length === 0 && tagGroup === undefined) {
		return { document: opener + separator + closer };
	}
	/** @type {Doc[]} */
	const attributes = [];
	let multiline = false;
	for (let k = 0; k < tag.names.length; k++) {
		const sourceName = tag.names[k];
		if (!/^[A-Za-z_:][A-Za-z0-9_:.-]*$/.test(sourceName)) {
			return { document: source };
		}
		const name = asciiLowercase(sourceName);
		const scope = HTML_ATTRIBUTES.get(name);
		const printedName =
			known &&
			(scope === null ||
				(scope !== undefined && scope.has(lower)) ||
				name.startsWith("data-") ||
				name.startsWith("aria-"))
				? name
				: sourceName;
		const raw = tag.values[k];
		if (raw === null) {
			attributes.push(printedName);
			continue;
		}
		const delimiter =
			name === "style" || isEventHandlerAttribute(lower, name)
				? '"'
				: undefined;
		const value = html
			? attributeValue(lower, name, raw, delimiter)
			: quotedValue(raw, delimiter);
		if (!canWrap) {
			attributes.push(`${printedName}=${value.text}`);
			continue;
		}
		attributes.push([`${printedName}=`, value.document]);
		if (
			typeof value.document === "string" &&
			LINE_TERMINATOR_REGEXP.test(value.text)
		) {
			multiline = true;
		}
	}
	if (!canWrap) {
		return {
			document: `${opener} ${attributes.join(" ")}${separator}${closer}`
		};
	}
	const head =
		attributes.length === 0
			? opener
			: [opener, indent([multiline ? hardline : line, join(line, attributes)])];
	return {
		tagGroup,
		document:
			tagGroup === undefined
				? group([head, ifBreak(softline, separator), closer])
				: [typeof head === "string" ? head : group(head), tagGroup.open, closer]
	};
};

/** @typedef {{ tagGroup?: TagGroup, documents: Doc[], parts: Doc[], document: Doc[], adjacent: boolean }} ShellElement */
/** @typedef {{ level: number, parent: number, owner: number, fostered: boolean, namespace: string, html: boolean, mathText: boolean, preserve: boolean, preserveChildren: boolean, verbatim: boolean, raw: boolean, adjacent?: Doc[][] }} LayoutContext */
/**
 * @typedef {object} HtmlLayout
 * @property {Map<HtmlNodeRef, Doc[]>=} fostered closing brackets of elements that print inside a table
 * @property {boolean} plaintext whether the remainder is plain text
 * @property {Doc[]=} root the document before any printer replacement
 * @property {Doc[]=} previous the preceding element's completed document
 * @property {boolean=} ignored whether the html element is ignored
 * @property {boolean} ignoring whether a formatting directive precedes the next element
 * @property {number} size indentation width
 * @property {number} limit deepest indentation at which a break can fit
 * @property {TagGroup[]} groups shared conditional breaks at each nesting level
 * @property {LayoutContext[]} stack inherited formatting options by walk depth
 * @property {ReturnType<typeof shellGaps>} gaps authored document whitespace
 * @property {ShellElement=} html document element
 * @property {ShellElement=} head head element
 * @property {ShellElement=} body body element
 * @property {string=} htmlTag serialized document opener
 * @property {PrintedStartTag=} htmlParts attributes of the document opener
 */

/**
 * @param {LayoutOptions} options layout settings
 * @returns {HtmlLayout} the per-print settings
 */
const createLayout = (options) => {
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	return {
		size,
		limit: Number.isFinite(width) ? Math.max(0, width - size) : 80,
		groups: [],
		stack: [],
		ignoring: false,
		plaintext: false,
		gaps: S._bodyEndTag >= 0 && S._htmlEndTag !== -1 ? shellGaps() : undefined
	};
};

/**
 * @param {HtmlLayout} layout this print
 * @param {number} level visible element depth
 * @returns {TagGroup} shared breaks for siblings
 */
const tagGroupAt = (layout, level) =>
	layout.groups[level] || (layout.groups[level] = createTagGroup());

/**
 * Inherit formatting settings on entry. Documents are built by the node
 * printer on exit, when both the start tag and its children are final.
 * @param {HtmlLayout} layout this print
 * @param {HtmlPath} path the entering node
 * @param {number} depth walk depth
 */
const enterLayout = (layout, path, depth) => {
	const node = path.node;
	const type = T._types[node];
	const element = type === NodeType.Element;
	const parent = layout.stack[depth - 1];
	const name = element ? asciiLowercase(tagNameOf(node)) : "";
	const transparent =
		type === NodeType.Document ||
		type === NodeType.DocumentFragment ||
		(element &&
			TRANSPARENT_IMPLIED_ELEMENTS.has(name) &&
			!hasSourceTag(node) &&
			attributeCountOf(node) === 0 &&
			!impliedTableGroupStartNeeded(path, name, node) &&
			!(
				opensImpliedShell(name) &&
				(contentOpensOutside(path, node) ||
					(T._types[firstChild(node)] === NodeType.Text &&
						startsWithAsciiWhitespace(dataOf(firstChild(node)))))
			));
	const owner = parent === undefined ? 0 : parent.owner;
	if (!transparent && layout.previous !== undefined) {
		if (
			(type !== NodeType.Text &&
				(type !== NodeType.Comment || !path.source().startsWith("</"))) ||
			(type === NodeType.Text &&
				dataOf(node).startsWith("<") &&
				dataOf(node).length > 1 &&
				!dataOf(node).startsWith("</") &&
				path.source().startsWith("<") &&
				// Text a table fostered in pieces prints from its data, `<` escaped.
				decodeEntities(path.source()) === dataOf(node) &&
				// So does one whose own tail could open a tag, as `<<` does.
				!EMPTY_HEX_REFERENCE_REGEXP.test(path.source()) &&
				(path.source().includes("&") || !tailFusesWithNextTag(path.source())))
		) {
			const enclosing = layout.stack[owner];
			if (enclosing.adjacent === undefined) enclosing.adjacent = [];
			enclosing.adjacent.push(layout.previous);
		}
		layout.previous = undefined;
	}
	if (!element && !transparent) {
		if (type === NodeType.Comment) {
			layout.ignoring = isFormatIgnored(dataOf(node));
		} else if (
			layout.ignoring &&
			(type !== NodeType.Text || !isAllAsciiWhitespace(dataOf(node)))
		) {
			layout.ignoring = false;
		}
		return;
	}
	let namespace = parent === undefined ? "html" : parent.namespace;
	if (
		parent !== undefined &&
		parent.mathText &&
		(name === "mglyph" || name === "malignmark")
	) {
		namespace = "math";
	}
	if (namespace === "html" && (name === "svg" || name === "math")) {
		namespace = name;
	}
	const html = namespace === "html";
	const mathText = namespace === "math" && MATHML_TEXT_INTEGRATION.has(name);
	if (
		mathText ||
		(namespace === "svg" &&
			(name === "foreignobject" || name === "desc" || name === "title"))
	) {
		namespace = "html";
	}
	const preserve =
		(parent !== undefined && parent.preserveChildren) ||
		(!transparent && layout.ignoring);
	if (!transparent) layout.ignoring = false;
	const verbatim = layout.plaintext || (parent !== undefined && parent.raw);
	if (!verbatim && name === "plaintext") layout.plaintext = true;
	const fostered = S._fosteredNodes !== null && S._fosteredNodes.has(node);
	const preserveChildren =
		preserve || (namespace === "html" && LEADING_NEWLINE_ELEMENTS.has(name));
	layout.stack[depth] = {
		level:
			(parent === undefined ? 0 : parent.level) +
			(transparent ? 0 : fostered ? 2 : 1),
		fostered,
		parent: owner,
		owner: transparent ? owner : depth,
		namespace,
		html,
		mathText,
		preserve,
		preserveChildren,
		verbatim,
		raw:
			verbatim || (element && getContentModeForTag(name, true) !== STATE_DATA),
		adjacent: undefined
	};
};

// A start tag's `<` and name, at the head of a text.
const TAG_NAME_HEAD_REGEXP = /^<([A-Za-z][^\t\n\f\r />]*)/;
/**
 * Where the first character at or after `at` that is not ASCII whitespace is.
 * @param {number} at the offset to start from
 * @returns {number} its offset, the input's length for none
 */
const skipAsciiWhitespace = (at) => {
	while (at < S._input.length && isAsciiWhitespace(S._input.charCodeAt(at))) {
		at++;
	}
	return at;
};

/**
 * Put the authored whitespace back between the comments and doctype a document
 * opens with, which the initial insertion modes drop, and before what follows
 * them, when the print wrote the same ones and starts with the same thing.
 * @param {PrintContext} writer the printed nodes
 * @param {Doc[]} documents the document's direct children
 * @returns {void}
 */
const keepPreambleGaps = (writer, documents) => {
	const input = S._input;
	/** @type {Doc[]} */
	const prefix = [];
	let count = 0;
	let doctype = false;
	let last = 0;
	let child = firstChild(S._doc);
	for (; child !== 0; child = nextSibling(child)) {
		const type = T._types[child];
		const comment =
			type === NodeType.Comment || type === NodeType.ProcessingInstruction;
		if (!comment && type !== NodeType.Doctype) break;
		const start = T._starts[child];
		const end = T._ends[child];
		if (!isAllAsciiWhitespace(input.slice(last, start))) return;
		if (comment) {
			const source = input.slice(start, end);
			if (
				source.startsWith("<![CDATA[") ||
				!source.endsWith(">") ||
				(source.startsWith("<!--") &&
					!source.endsWith("-->") &&
					!source.endsWith("--!>"))
			) {
				return;
			}
		} else if (tokenErrorIn(last, end)) {
			return;
		}
		doctype = type === NodeType.Doctype;
		if (!doctype && writer.get(child) !== input.slice(start, end)) return;
		if (count !== 0) prefix.push(input.slice(last, start));
		prefix.push(documents[count++]);
		last = end;
	}
	if (count === 0) return;
	const boundaryAt = skipAsciiWhitespace(last);
	let boundary = "eof";
	if (boundaryAt < input.length) {
		const name = TAG_NAME_HEAD_REGEXP.exec(
			input.slice(boundaryAt, boundaryAt + 64)
		);
		if (input.startsWith("</", boundaryAt)) return;
		boundary = name === null ? "text" : asciiLowercase(name[1]);
		// Text keeps its gap only where no markup follows it.
		if (name === null && input.includes("<", boundaryAt)) return;
	}
	if (tokenErrorIn(last, boundaryAt)) return;
	// Only restore gaps if the same preamble still precedes the same markup.
	let printed = "eof";
	if (child !== 0 && writer._printer === printer && hasSourceTag(child)) {
		printed = asciiLowercase(tagNameOf(child));
	} else if (child !== 0) {
		let at = 0;
		const text = writer.get(child);
		while (isAsciiWhitespace(text.charCodeAt(at))) at++;
		if (at < text.length) {
			if (text.startsWith("</", at)) return;
			const match = TAG_NAME_HEAD_REGEXP.exec(text.slice(at, at + 64));
			printed = match === null ? "text" : asciiLowercase(match[1]);
		}
	}
	if (printed !== boundary) return;
	// A doctype at the end already carries its trailing whitespace.
	if (!doctype || boundaryAt !== input.length) {
		prefix.push(input.slice(last, boundaryAt));
	}
	documents.splice(0, count, prefix);
};

/**
 * @returns {{ html: HtmlNodeRef, head: HtmlNodeRef, body: HtmlNodeRef, leading: string, inside: string, between: string, trailing: string } | undefined} the source gaps of an explicit document shell eligible for whitespace restoration
 */
const shellGaps = () => {
	const input = S._input;
	let html = firstChild(S._doc);
	while (html !== 0 && T._types[html] !== NodeType.Element) {
		html = nextSibling(html);
	}
	if (
		html === 0 ||
		S._tokenErrors.length !== 0 ||
		S._bodyEndTag < 0 ||
		S._htmlEndTag === -1 ||
		!hasSourceTag(html) ||
		input.includes("<![CDATA[")
	) {
		return;
	}
	let head = 0;
	let body = 0;
	for (let c = firstChild(html); c !== 0; c = nextSibling(c)) {
		if (T._types[c] !== NodeType.Element) continue;
		if (tagNameOf(c) === "head") head = c;
		else if (tagNameOf(c) === "body") body = c;
	}
	if (body === 0 || !hasSourceTag(body)) return;
	const headWritten = head !== 0 && hasSourceTag(head);
	if (headWritten !== ((S._sourceShellEnds & SHELL_END_HEAD) !== 0)) {
		return;
	}
	for (const node of [html, headWritten ? head : 0, body]) {
		if (node !== 0 && input.charCodeAt(T._tagEnds[node] - 2) === 47) {
			return;
		}
	}
	if (/<!doctype/i.test(input.slice(T._starts[html]))) return;
	const first = headWritten ? head : body;
	const closeBodyEnd = input.indexOf(">", S._bodyEndTag) + 1;
	const leading = input.slice(T._tagEnds[html], T._starts[first]);
	const between = input.slice(closeBodyEnd, S._htmlEndTag);
	const trailing = input.slice(input.indexOf(">", S._htmlEndTag) + 1);
	if (
		!isAllAsciiWhitespace(leading) ||
		!isAllAsciiWhitespace(between) ||
		!isAllAsciiWhitespace(trailing)
	) {
		return;
	}
	let start = S._bodyEndTag;
	while (
		start > T._tagEnds[body] &&
		isAsciiWhitespace(input.charCodeAt(start - 1))
	) {
		start--;
	}
	const inside = input.slice(start, S._bodyEndTag);
	return {
		html,
		head: headWritten ? head : 0,
		body,
		leading,
		inside,
		between,
		trailing
	};
};

/**
 * @param {Doc[]} documents a parent's children
 * @param {number} start the first child in the gap
 * @param {number} end past the last child
 * @returns {string | undefined} their whitespace if the whole gap is plain text
 */
const whitespaceBetween = (documents, start, end) => {
	let text = "";
	for (let i = start; i < end; i++) {
		const item = documents[i];
		if (typeof item !== "string" || !isAllAsciiWhitespace(item)) return;
		text += item;
	}
	return text;
};

/**
 * @param {HtmlLayout} layout this print
 * @param {Doc[]} root the direct child documents
 * @returns {void}
 */
const restoreShell = (layout, root) => {
	const {
		gaps,
		html: htmlFrame,
		body: bodyFrame,
		head: headFrame,
		htmlParts,
		htmlTag,
		size,
		limit: indentationLimit
	} = layout;
	if (
		gaps === undefined ||
		htmlFrame === undefined ||
		bodyFrame === undefined ||
		htmlTag === undefined ||
		htmlParts === undefined
	) {
		return;
	}
	const first = gaps.head === 0 ? bodyFrame : headFrame;
	if (first === undefined) return;
	const outer = root.indexOf(htmlFrame.document);
	const children = htmlFrame.documents;
	const firstIndex = children.indexOf(first.document);
	const bodyIndex = children.indexOf(bodyFrame.document);
	if (outer === -1 || firstIndex === -1 || bodyIndex < firstIndex) return;
	const leading = whitespaceBetween(children, 0, firstIndex);
	const between = whitespaceBetween(children, bodyIndex + 1, children.length);
	const trailing = whitespaceBetween(root, outer + 1, root.length);
	if (
		leading === undefined ||
		between === undefined ||
		trailing === undefined
	) {
		return;
	}
	const body = bodyFrame.documents;
	let end = body.length;
	let inside = "";
	let cut = "";
	while (end > 0) {
		const item = body[end - 1];
		if (typeof item !== "string") break;
		let at = item.length;
		while (at > 0 && isAsciiWhitespace(item.charCodeAt(at - 1))) at--;
		if (at === item.length) break;
		end--;
		inside = item.slice(at) + inside;
		if (at !== 0) {
			cut = item.slice(0, at);
			break;
		}
	}
	if (
		(gaps.inside + gaps.between + gaps.trailing).replace(/\r\n?/g, "\n") !==
		(inside + between + trailing).replace(/\r\n?/g, "\n")
	) {
		return;
	}

	if (inside !== gaps.inside) {
		body.length = end;
		if (cut !== "") body.push(cut);
		if (gaps.inside !== "") body.push(gaps.inside);
	}
	children.length = bodyIndex + 1;
	if (gaps.between !== "") children.push(gaps.between);
	root.length = outer + 1;
	if (gaps.trailing !== "") root.push(gaps.trailing);
	if (leading === gaps.leading) return;
	children.splice(0, firstIndex, gaps.leading);
	// A space between html and its first child changes which group owns
	// both the opening bracket and the head's closing bracket.
	if (
		(leading === "") === (gaps.leading === "") ||
		layout.ignored ||
		Math.max(1, size) > indentationLimit
	) {
		return;
	}
	const { group } = getDocumentTools();
	const { document, parts } = htmlFrame;
	const start = createStartTag(
		htmlTag,
		htmlParts,
		asciiLowercase(htmlParts.name),
		true,
		true,
		gaps.leading === "" ? tagGroupAt(layout, 1) : undefined
	);
	parts[0] = start.document;
	parts.length = 2;
	document.length = 1;
	const { tagGroup } = start;
	document[0] = tagGroup === undefined ? parts : group(parts, tagGroup);
	if (tagGroup === undefined) {
		parts.push("</html>");
	} else {
		parts.push("</html");
		document.push(tagGroup.close, ">");
	}
	if (headFrame !== undefined && headFrame.adjacent) {
		const owner = tagGroup === undefined ? headFrame.tagGroup : tagGroup;
		headFrame.document[1] = owner === undefined ? "" : owner.close;
	}
};

/**
 * @param {PrintContext} writer the print context
 * @param {HtmlNodeRef} root the document or fragment
 * @param {HtmlLayout} layout this print
 * @param {boolean} preservePreamble restore whitespace before the document element
 * @param {boolean} preserveShell restore whitespace moved into the body
 * @returns {string} the formatted document
 */
const printDocument = (
	writer,
	root,
	layout,
	preservePreamble,
	preserveShell
) => {
	const document = writer.getDocument(root);
	const children = layout.root;
	if (children !== undefined && document === children) {
		if (preserveShell) restoreShell(layout, children);
		if (preservePreamble) keepPreambleGaps(writer, children);
	}
	const { printDoc } = getDocumentTools();
	return printDoc(
		S._input.charCodeAt(0) === 0xfeff ? ["\uFEFF", document] : document,
		writer.options
	);
};

/**
 * Wrap XML attribute boundaries without rewriting their values.
 * @param {string} source serialized start tag
 * @param {HtmlNodeRef} node the element, whose parts are read only for a tag that wraps
 * @param {LayoutOptions=} options layout settings
 * @returns {string} formatted start tag
 */
const formatStartTag = (source, node, options = {}) => {
	if (!WHITESPACE_REGEXP.test(source)) return source;
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	if (source.length <= width && CANONICAL_OPEN_TAG_REGEXP.test(source)) {
		return source;
	}
	const tag = xmlStartTagParts(node);
	if (tag === undefined || tag.attributes.length === 0) return source;
	const { opener, attributes, closer } = tag;
	const separator = closer === "/>" && tag.unquoted ? " " : "";
	const flat = `${opener} ${attributes.join(" ")}${separator}${closer}`;
	if (flat.length <= width && !LINE_TERMINATOR_REGEXP.test(flat)) return flat;
	const { fill, group, ifBreak, indent, join, line, printDoc, softline } =
		getDocumentTools();
	const id = Symbol("attributes");
	return printDoc(
		[
			group([opener, indent([line, fill(join(line, attributes))])], { id }),
			ifBreak(softline, separator, { groupId: id }),
			closer
		],
		options
	);
};

printSteps.createLayout = createLayout;
printSteps.enterLayout = enterLayout;
printSteps.printDocument = printDocument;
printSteps.formatStartTag = formatStartTag;

module.exports.printer = printer;
