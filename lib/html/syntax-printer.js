/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

// cspell:ignore malignmark

const {
	CSS_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");

const { JSON_TYPE, SVG_TYPE } = require("../util/dataURL");
const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const {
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
	VOID
} = require("./data");
const {
	CLASSIC_SCRIPT,
	EVENT_CLOSE,
	EVENT_COMMENT,
	EVENT_DOCTYPE,
	EVENT_OPEN,
	FLAG_FOSTER_REGION,
	FOREIGN_ELEMENT,
	Field,
	Flag,
	JSON_SUBTYPE_REGEXP,
	MODULE_SCRIPT,
	Namespace,
	NodeType,
	Part,
	S,
	XML_ABOVE_BREAKS_OUT,
	XML_NOT_INLINE,
	asciiLowercase,
	attributeCountOf,
	attributeList,
	attributeQuote,
	beautifyEmbeddedAttributes,
	canOmitEndTag,
	canOmitStartTag,
	collapseWhitespaceRuns,
	contentOpensOutside,
	dataOf,
	decodeEntities,
	deferEmbedded,
	elementCloseTag,
	embeddedIndent,
	endTagOutsideSpan,
	endTagReadsAsText,
	escapeAttribute,
	escapeXmlText,
	firstChild,
	formNeedsPointerReset,
	fosterRunMoves,
	fosterSourceRegion,
	headLeftBefore,
	impliedCloseTag,
	impliedTableGroupStartNeeded,
	isAllAsciiWhitespace,
	isCssStyleElement,
	isEventHandlerAttribute,
	isFormatIgnored,
	isRemovableEmptyElement,
	isSvgRoot,
	isXmlWellFormedText,
	keepTemplateOpenersEscaped,
	markupEvent,
	minifyOpenTag,
	namespaceOf,
	nextSibling,
	openEvent,
	openTagSource,
	opensImpliedShell,
	parentOf,
	parseSrcset,
	printSteps,
	printsNothing,
	renderEmbeddedOrNull,
	rendersNow,
	scriptType,
	sheetDecides,
	sourceCdataBody,
	sourceIgnoredElement,
	startsCharacterReference,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	synthesizeOpenTag,
	tagNameOf,
	takeLayout,
	takeRenderedSheet,
	whitespaceInertUnder,
	xmlBreaksOut,
	xmlCharacterData,
	xmlElementIsStyled,
	xmlForeignFlags,
	xmlOpenTag
} = require("./syntax-core");
const {
	CC_NUMBER_SIGN,
	STATE_DATA,
	getContentModeForTag,
	isAsciiAlphanumeric,
	tokenize
} = require("./syntax-tokenizer");

/** @import { Doc, LayoutOptions } from "../util/printDoc.js" */
/** @import { LayoutPiece, MarkupEvent, PrintedStartTag, XmlStartTagParts } from "./syntax-core.js" */
/** @typedef {{ text: string, document: Doc, groupId?: symbol }} Layout */

/**
 * Whether an HTML parser reading the document inline, as `innerHTML` does an
 * SVG, keeps the element foreign: only there do `<![CDATA[` and `/>` read as XML
 * does. A breakout name, an XHTML element or one inside an integration point is
 * HTML, but only in a document rooted at `<svg>` or `<math>`, as no other is read inline.
 * @param {HtmlElement} node the element
 * @returns {boolean} true where an inline read keeps it foreign
 */
const xmlReadsAsForeign = (node) => {
	if (xmlForeignFlags(node) & XML_NOT_INLINE) return true;
	if (xmlBreaksOut(node, false)) return false;
	const parent = T._parents[node];
	return (
		parent === 0 ||
		T._types[parent] !== NodeType.Element ||
		(xmlForeignFlags(parent) & XML_ABOVE_BREAKS_OUT) === 0
	);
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
 * @property {EmbeddedSourceRenderer=} renderEmbeddedSource renders each nested body this document embeds - an inline `<style>` (with `as: "embedded-stylesheet"` saying it is read in this document's encoding rather than as a file of its own, so it declares no `@charset`; a `data:` URL's stylesheet is a file of its own, offered with no `as`), every `style=""` (as the block's contents it is, SVG's and MathML's included), a `<script>` holding JSON or JavaScript (with `as` naming which production of it the body is - `"module"` for a `<script type=module>`, `"script"` for a classic one), every event handler attribute, with `as: "event-handler"` saying it is a function body rather than a script - the production a `return` at its top level is in, which a renderer whose engine takes only whole scripts wraps before it reads - an `<svg>` subtree, with `as: "foreign-element"` saying it is an element of this document rather than a standalone `.svg`, and the document an `<iframe srcdoc>` holds (decoded, and written back escaped). The hook receives the containing mode and layout settings in both print modes. `builtinEmbeddedRenderer` handles CSS and JSON in both modes and JavaScript in beautify mode; returning anything but text leaves a body as written
 */

/**
 * What the HTML printer may be told, on top of the `mode` every language has:
 * `optimization.minimize.html`, and the renderer every nested body goes through.
 * `optimization.minimize.css` reaches inline CSS through `builtinEmbeddedRenderer`,
 * which `htmlMinify` passes (see `lib/config/defaults.js`).
 * @typedef {{ transforms?: HtmlTransformOptions, collapseWhitespace?: boolean | "conservative" | "smart" | "all", mergeStyles?: boolean, mergeScripts?: boolean, removeEmptyAttributes?: boolean, removeEmptyElements?: boolean, removeSvgMetadata?: boolean, removeSvgEditorData?: boolean, removeUnusedSvgNamespaces?: boolean, shortenSvgNumbers?: boolean, shortenSvgColors?: boolean, shortenSvgPathData?: boolean, removeRedundantAttributes?: boolean | "smart" | "all", sortAttributes?: boolean, sortTokenLists?: boolean, sortSvgSymbols?: boolean, cleanupSvgStructure?: boolean, removeSvgScripts?: boolean, removeSvgTitles?: boolean, removeSvgAttributes?: string[], inlineSvgStyles?: boolean, removeSvgElements?: { id?: string[], class?: string[] }, removeSvgDescriptions?: boolean, removeSvgRasterImages?: boolean, removeSvgXlink?: boolean, removeSvgDimensions?: boolean, removeSvgViewBox?: boolean, removeXmlDoctype?: boolean, cleanupSvgIds?: boolean, removeHiddenSvgElements?: boolean, svgPrecision?: number, convertSvgTransforms?: boolean, applySvgTransforms?: boolean, convertSvgCurvesToArcs?: boolean | "loose", removeOffCanvasSvgPaths?: boolean, removeUnknownSvgElements?: boolean, removeUnknownSvgAttributes?: boolean | "unsafe", removeDeprecatedSvgAttributes?: boolean | "unsafe", collapseSvgAttributeWhitespace?: boolean, svgAnglePrecision?: number, inlineSvgStylePseudoClasses?: string[], mergeDisjointSvgPaths?: boolean, mergeSvgPaths?: boolean, reuseSvgPaths?: boolean, sortSvgDefinitions?: boolean, convertSvgShapes?: boolean, removeImpliedTags?: boolean | "smart" | "all", renderEmbeddedSource?: EmbeddedSourceRenderer, deferEmbeddedSource?: DeferredEmbeddedSource[], embeddedAnswers?: (offer: Omit<DeferredEmbeddedSource, "build">) => string | undefined, deferSrcdoc?: boolean, xmlQuote?: "\"" | "'" }} HtmlPrintOptions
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
const TEMPLATE_OPENER_REGEXP = /<(?=%)|\{(?=[{%])|\$(?=\{)/g;

/**
 * How many template delimiters a text spells.
 * @param {string} text the text
 * @returns {number} the count
 */
const templateOpenerCount = (text) => {
	if (!text.includes("<%") && !text.includes("{")) return 0;
	const found = text.match(TEMPLATE_OPENER_REGEXP);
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
			const tag = xmlOpenTag(path, minify, writer.options);
			let inner = "";
			for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
				inner += writer.get(c);
			}
			// §3.1 makes `<a></a>` and `<a/>` the same element, so the shorter wins
			// when minifying where an inline HTML read agrees (a void name reads as
			// one element only self-closed), else the source's.
			if (
				inner === "" &&
				(path.flag(Flag.selfClosing) ||
					(minify &&
						(xmlReadsAsForeign(path.node) ||
							VOID.has(xmlLocalName(tagNameOf(path.node))))))
			) {
				return `${tag.slice(0, -1)}/>`;
			}
			return `${tag}${inner}</${tagNameOf(path.node)}>`;
		}
		case NodeType.Text: {
			const node = path.node;
			const data = dataOf(node);
			const raw = path.source();
			const stylesheet = minify && isPrintedXmlStylesheet(path);
			const cdata = minify && xmlReadsAsForeign(parentOf(node));
			if (stylesheet && data.trim() !== "") {
				return xmlRenderedStylesheet(
					data,
					writer.options.removeUnusedSvgNamespaces,
					cdata
				);
			}
			const script =
				minify && data.trim() !== "" ? xmlScriptProduction(path) : null;
			if (script !== null) {
				const rendered = xmlRenderedScript(data, script, cdata);
				if (rendered !== null) return rendered;
			}
			// A CDATA section the input ran out in would hold the end tags after it.
			// A blank stylesheet is kept as written, as the renderer is never asked.
			if (!minify || stylesheet) {
				return raw === "" || (raw.includes("<![CDATA[") && !raw.endsWith("]]>"))
					? escapeXmlText(data)
					: raw;
			}
			let escaped = escapeXmlText(data);
			if (
				cdata &&
				escaped.length > data.length + 12 &&
				!data.includes("]]>") &&
				!data.includes("\r")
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

// What ends a `<style>` or `<script>` body early, or the `<noscript>` it sits
// in for a reader with scripting on: the name, then whitespace, `/` or `>`.
const NOSCRIPT_CLOSE_REGEXP = /<\/noscript(?=[\t\n\f\r />])/gi;

/**
 * Whether an answer for a `<style>` or `<script>` body would end the element
 * before its own end tag, read by the tokenizer in the state the body puts it
 * in, or spells a `</noscript>` the body did not.
 * @param {string} rendered the renderer's answer
 * @param {string} source the body as written
 * @param {string} type its language
 * @returns {boolean} true when the answer has to be declined
 */
const closesEarly = (rendered, source, type) => {
	const added = rendered.match(NOSCRIPT_CLOSE_REGEXP);
	if (added !== null) {
		const kept = source.match(NOSCRIPT_CLOSE_REGEXP);
		if (kept === null || added.length > kept.length) return true;
	}
	// `<!--` matters too: a `<script>` after it keeps the body open past `</script>`.
	if (!rendered.includes("</") && !rendered.includes("<!--")) return false;
	const name = type === CSS_TYPE ? "style" : "script";
	const element = `<${name}>${rendered}</${name}>`;
	let firstClose = -1;
	tokenize(element, 0, {
		closeTag: (_input, start, end) => {
			if (firstClose === -1) firstClose = start;
			return end;
		}
	});
	return firstClose !== element.length - name.length - 3;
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
			(rawText && closesEarly(rendered, source, type))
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
							templateOpenerCount(text) > openers,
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
		// Minify mode keeps JavaScript behind the caller's renderer;
		// the built-in answers JavaScript only in beautify mode.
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
 * An element's children's text when this document foster parented something: a
 * run that moves prints inside the table it was written in rather than where the
 * tree holds it, interleaved with the table's own children in source order -
 * which is the order they were written in, so the parser fosters them right back
 * out to where they are now.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {PrintContext} writer the print context
 * @param {LayoutPiece[]=} pieces collects the children's layouts in a beautifying print
 * @returns {string} the children's text
 */
const composeAroundFoster = (path, writer, pieces) => {
	const node = path.node;
	const fostered = /** @type {Map<HtmlNodeRef, HtmlNodeRef>} */ (
		S._fosteredNodes
	);
	const run = fosterRunMoves(path, node)
		? /** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (S._fosteredRuns).get(node)
		: undefined;
	/** @type {HtmlNodeRef[]} */
	const order = run === undefined ? [] : [...run];
	const moved = order.length !== 0;
	for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
		const from = fostered.get(c);
		if (from !== undefined && fosterRunMoves(path, from)) continue;
		order.push(c);
	}
	if (moved) order.sort((a, b) => path.start(a) - path.start(b));
	if (
		(T._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
		/** @type {Set<HtmlNodeRef>} */ (S._fosterVerbatim).has(node)
	) {
		const region = fosterSourceRegion(path, node);
		if (pieces !== undefined) pieces.push(region);
		return region;
	}
	let inner = "";
	for (let i = 0; i < order.length; i++) {
		const text = writer.get(order[i]);
		inner += text;
		if (pieces !== undefined) {
			pieces.push(/** @type {LayoutPiece} */ (takeLayout(order[i], text)));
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

	const { SourceProcessor } = require("./syntax");

	let valid = true;
	// One run reads the payload and lays it out; one that needed recovery is kept.
	const laidOut = new SourceProcessor()
		.use({
			[NodeType.Element]: (element) => {
				if (
					element.rangeOf(Part.startTag) !== null &&
					!element.flag(Flag.selfClosing) &&
					element.rangeOf(Part.endTag) === null
				) {
					valid = false;
				}
			}
		})
		.process(match[2], {
			mode: "beautify",
			fragmentContext: "body",
			printWidth: writer.options.printWidth,
			tabWidth: writer.options.tabWidth,
			parseError: () => {
				valid = false;
			}
		}).code;
	if (!valid) return source;

	return match[1] + laidOut + match[3];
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
 * @param {string} before an end tag printed ahead of the element, or `""`
 * @param {string} tag its printed start tag, or `""`
 * @param {string} inner its printed children
 * @param {LayoutPiece[] | undefined} pieces the children's layouts, when laying out
 * @param {string} close its printed end tag, or `""`
 * @returns {string} the element's text
 */
const laidOutElement = (path, before, tag, inner, pieces, close) => {
	if (pieces !== undefined) {
		const node = path.node;
		const name = tagNameOf(node);
		S._printedLayout = [
			before === "" ? "" : markupEvent(EVENT_CLOSE, before, 0),
			tag === "" ? "" : openEvent(node, tag, name),
			pieces,
			close === "" ? "" : markupEvent(EVENT_CLOSE, close, node)
		];
	}
	return before + tag + inner + close;
};

/**
 * The node printer's text for one node, its layout left in `_printedLayout`.
 * @param {HtmlPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context (children's printed text)
 * @returns {string} the node's serialized text
 */
const printText = (path, writer) => {
	const minify = writer.options.mode === "minify";
	if (S._xmlMode) return printXml(path, writer, minify);
	switch (path.type()) {
		case NodeType.Element: {
			const ignored = minify ? undefined : sourceIgnoredElement(path);
			if (ignored !== undefined) return ignored;
			// Carrying nothing at all.
			if (minify && isRemovableEmptyElement(path, path.node)) {
				return "";
			}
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
				if (S._nodeLayouts !== null) {
					S._printedLayout = openEvent(path.node, text, tagNameOf(path.node));
				}
				return text;
			}
			// `<template>` holds its children in a content fragment, not the child
			// chain; every other element reconstructs from its children in order.
			const tc = path.field(0, Field.content);
			let inner = "";
			/** @type {LayoutPiece[] | undefined} */
			const pieces = S._nodeLayouts === null ? undefined : [];
			const authored = minify ? undefined : sourceCdataBody(path);
			if (authored !== undefined) {
				inner = authored;
				if (pieces !== undefined) pieces.push(authored);
			} else if (tc !== 0) {
				inner = writer.get(tc);
				if (pieces !== undefined) {
					pieces.push(/** @type {LayoutPiece} */ (takeLayout(tc, inner)));
				}
			} else {
				const fostered = S._fosteredRuns !== null && fosterTouches(path.node);
				if (fostered) {
					inner = composeAroundFoster(path, writer, pieces);
				} else {
					for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
						const text = writer.get(c);
						inner += text;
						if (pieces !== undefined) {
							pieces.push(/** @type {LayoutPiece} */ (takeLayout(c, text)));
						}
					}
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
							endTagReadsAsText(path.node) ||
							(minify && canOmitEndTag(path, name, path.node))
								? ""
								: `</${name}>`;
						return laidOutElement(path, "", `<${name}>`, inner, pieces, close);
					}
					// The parser re-implies the start tag, but not the end tag the
					// source carried: without it whatever follows moves inside.
					return laidOutElement(
						path,
						"",
						"",
						inner,
						pieces,
						impliedCloseTag(path, name, path.node)
					);
				}
				// Anything else tag-less (adoption-agency clone, reconstructed
				// formatting element) must materialize or its formatting is lost.
				return laidOutElement(
					path,
					"",
					minify ? synthesizeOpenTag(path) : tag,
					inner,
					pieces,
					endTagReadsAsText(path.node) ||
						(minify && canOmitEndTag(path, name, path.node))
						? ""
						: `</${name}>`
				);
			}
			const composed = laidOutElement(
				path,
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
		case NodeType.Text: {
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
				const openers = foreign ? templateOpenerCount(path.source()) : 0;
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
				const escapedInSource = foreign && templateOpenerCount(data) > openers;
				// A body mixing both is kept as written: a render could not tell them apart.
				if (escapedInSource && openers > 0) {
					const source = path.source();
					return endsInOpenCdata(source)
						? `${source}]]>`
						: withSafeTail(source);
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
					escapedInSource || templateOpenerCount(body) > openers;
				// Unchanged, its source spelling reads as this text.
				if (body === data && !minify) {
					// A CDATA section left open would read the closing tags as text.
					const source = path.source();
					return endsInOpenCdata(source)
						? `${source}]]>`
						: withSafeTail(source);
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
			const source = path.source();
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
			if (
				!minify &&
				raw.includes("&") &&
				!EMPTY_HEX_REFERENCE_REGEXP.test(raw)
			) {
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
				!hasOpenReference(raw) &&
				!EMPTY_HEX_REFERENCE_REGEXP.test(raw)
			) {
				return withInertOpenerTail(raw, path, node) + joint;
			}
			// A `<%` the source kept a reference stays one, for a template engine
			// would run it; one the source wrote stays as written, so a text holding
			// both is printed from its source when that can stand on its own.
			const literalOpeners = templateOpenerCount(raw);
			const templates = templateOpenerCount(data) > literalOpeners;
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
		}
		case NodeType.Doctype: {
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
			if (S._nodeLayouts !== null) {
				S._printedLayout = [
					markupEvent(EVENT_DOCTYPE, printed, path.node),
					trailing
				];
			}
			return printed + trailing;
		}
		case NodeType.Comment: {
			if (minify) return closedCommentSource(path);
			const text = formatConditionalComment(path, writer);
			if (S._nodeLayouts !== null) {
				S._printedLayout = markupEvent(EVENT_COMMENT, text, path.node);
			}
			return text;
		}
		case NodeType.ProcessingInstruction: {
			// A leaf whose source is already tight, and unlike a comment it carries
			// instructions for a consumer, so minification never drops it.
			const text = closedCommentSource(path);
			if (S._nodeLayouts !== null) {
				S._printedLayout = markupEvent(EVENT_COMMENT, text, path.node);
			}
			return text;
		}
		default: {
			// Document / DocumentFragment: concatenate children in order.
			/** @type {LayoutPiece[] | undefined} */
			const pieces = S._nodeLayouts === null ? undefined : [];
			if (pieces !== undefined) S._printedLayout = pieces;
			if (S._fosteredRuns !== null && fosterTouches(path.node)) {
				return composeAroundFoster(path, writer, pieces);
			}
			let out = "";
			for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
				const text = writer.get(c);
				out += text;
				if (pieces !== undefined) {
					pieces.push(/** @type {LayoutPiece} */ (takeLayout(c, text)));
				}
			}
			return out;
		}
	}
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
	const layouts = S._nodeLayouts;
	if (layouts === null) return printText(path, writer);
	S._printedLayout = undefined;
	const text = printText(path, writer);
	const layout = S._printedLayout;
	S._printedLayout = undefined;
	if (layout === undefined) layouts.delete(path.node);
	else layouts.set(path.node, { text, layout });
	return text;
};

/** @type {typeof import("../util/printDoc") | undefined} */
let loadedPrintDoc;
/**
 * Only a beautifying print lays out, so a minifying one never loads `printDoc`.
 * @returns {typeof import("../util/printDoc")} the layout document builders
 */
const printDocBuilders = () =>
	loadedPrintDoc || (loadedPrintDoc = require("../util/printDoc"));

const WHITESPACE_REGEXP = /[\t\n\r\f ]/;
const LINE_TERMINATOR_REGEXP = /[\r\n\u2028\u2029]/;
const CANONICAL_OPEN_TAG_REGEXP =
	/^<[A-Za-z_][A-Za-z0-9_:.-]*(?: [A-Za-z_:][A-Za-z0-9_:.-]*=(?:"[^"]*"|'[^']*'))+\/?>$/;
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
	const { group, ifBreak, indent, join, line, softline } = printDocBuilders();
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

/**
 * A start tag's layout from the parts its open event read off the tree.
 * @param {MarkupEvent} event the open tag's event
 * @param {boolean} html whether it belongs to the HTML namespace
 * @param {boolean=} hug whether brackets stay attached to adjacent text
 * @param {symbol=} groupId a depth-local opening tag group
 * @returns {Layout} flat serialization and tag document
 */
const createStartTag = (event, html, hug, groupId) => {
	const source = event.text;
	const tag = /** @type {PrintedStartTag} */ (event.tag);
	if (!tag.valid || !/^[A-Za-z][A-Za-z0-9_:.-]*$/.test(tag.name)) {
		return { text: source, document: source };
	}
	const { group, hardline, ifBreak, indent, join, line, softline } =
		printDocBuilders();
	const lower = asciiLowercase(tag.name);
	const known = html && HTML_ELEMENTS.has(lower);
	const opener = `<${known ? lower : tag.name}`;
	/** @type {string[]} */
	const attributes = [];
	/** @type {Doc[]} */
	const documents = [];
	let error = false;
	let multiline = false;
	for (let k = 0; k < tag.names.length; k++) {
		const sourceName = tag.names[k];
		if (!/^[A-Za-z_:][A-Za-z0-9_:.-]*$/.test(sourceName)) error = true;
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
			documents.push(printedName);
			continue;
		}
		const delimiter =
			name === "style" || isEventHandlerAttribute(lower, name)
				? '"'
				: undefined;
		const value = html
			? attributeValue(lower, name, raw, delimiter)
			: quotedValue(raw, delimiter);
		attributes.push(`${printedName}=${value.text}`);
		documents.push([`${printedName}=`, value.document]);
		if (
			typeof value.document === "string" &&
			LINE_TERMINATOR_REGEXP.test(value.text)
		) {
			multiline = true;
		}
	}
	const closer = html && VOID.has(lower) ? "/>" : tag.tail.trim();
	if (error || closer === "") return { text: source, document: source };
	const separator = closer === "/>" ? " " : "";
	const text = `${opener}${attributes.length === 0 ? "" : ` ${attributes.join(" ")}`}${separator}${closer}`;
	if (attributes.length === 0 && !hug) return { text, document: text };
	const headDocuments = [
		opener,
		attributes.length === 0
			? ""
			: indent([multiline ? hardline : line, join(line, documents)])
	];
	const document = hug
		? [group(headDocuments), ifBreak(indent(softline), "", { groupId }), closer]
		: [...headDocuments, ifBreak(softline, separator), closer];
	return {
		text,
		groupId: hug ? groupId : undefined,
		document: hug ? document : group(document)
	};
};

/**
 * Lay out a beautifying print from the tags, comments and text it emitted,
 * preserving every content byte. A raw text element's body is text, as a reader
 * with scripting on takes it, and so is all that follows a `<plaintext>`.
 * @param {(string | MarkupEvent)[]} items the strings and events the print emitted
 * @param {LayoutOptions=} options layout settings
 * @returns {string} laid-out HTML
 */
const layoutMarkup = (items, options = {}) => {
	const { group, ifBreak, indent, printDoc, softline } = printDocBuilders();
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	// Deeper indentation cannot fit and makes compact nested input quadratic.
	const indentationLimit = Number.isFinite(width)
		? Math.max(0, width - size)
		: 80;
	/** @type {Doc[]} */
	const root = [];
	/** @type {{ name: string, namespace: string, html: boolean, mathText: boolean, preserve: boolean, ignored: boolean, groupId?: symbol, documents: Doc[], parts: Doc[], document: Doc[] }[]} */
	const stack = [
		{
			name: "",
			namespace: "html",
			html: true,
			mathText: false,
			preserve: false,
			ignored: false,
			documents: root,
			parts: root,
			document: root
		}
	];
	// Whether only whitespace followed a formatting directive's comment so far.
	let ignoring = false;
	// The raw text element whose body is being read, `""` outside one.
	let rawName = "";
	let plaintext = false;
	// Siblings reuse identities: the renderer's group map stays bounded by depth.
	/** @type {symbol[]} */
	const groupIds = [];
	const current = () => stack[stack.length - 1];
	/**
	 * @param {number} index an item's index
	 * @returns {string} the text after it, up to two characters
	 */
	const following = (index) => {
		let text = "";
		for (let i = index + 1; i < items.length && text.length < 2; i++) {
			const item = items[i];
			text += typeof item === "string" ? item : item.text;
		}
		return text;
	};
	for (let index = 0; index < items.length; index++) {
		const item = items[index];
		if (
			typeof item === "string" ||
			plaintext ||
			(rawName !== "" &&
				!(item.kind === EVENT_CLOSE && item.name === rawName)) ||
			item.kind === EVENT_DOCTYPE
		) {
			const text = typeof item === "string" ? item : item.text;
			if (ignoring && !isAllAsciiWhitespace(text)) ignoring = false;
			current().documents.push(text);
			continue;
		}
		if (item.kind === EVENT_COMMENT) {
			const text = item.text;
			ignoring =
				text.startsWith("<!--") &&
				text.endsWith("-->") &&
				text.length >= 7 &&
				isFormatIgnored(text.slice(4, -3));
			current().documents.push(text);
			continue;
		}
		if (item.kind === EVENT_OPEN) {
			const name = item.name;
			const parent = current();
			let namespace = parent.namespace;
			if (parent.mathText && (name === "mglyph" || name === "malignmark")) {
				namespace = "math";
			}
			if (namespace === "html" && (name === "svg" || name === "math")) {
				namespace = name;
			}
			const ignored = parent.ignored || ignoring;
			const preserved = parent.preserve || ignored;
			ignoring = false;
			const html = namespace === "html";
			const tag = item.text;
			const next = following(index);
			const canWrap = stack.length * Math.max(1, size) <= indentationLimit;
			const hug =
				canWrap &&
				!item.selfClosing &&
				!(html && VOID.has(name)) &&
				next !== "" &&
				!/[\t\n\r\f ]/.test(next[0]) &&
				!next.startsWith("</");
			if (hug && groupIds[stack.length] === undefined) {
				groupIds[stack.length] = Symbol("html-tag");
			}
			const layout = preserved
				? undefined
				: createStartTag(
						item,
						namespace === "html",
						hug,
						groupIds[stack.length]
					);
			const opening =
				layout === undefined ? tag : canWrap ? layout.document : layout.text;
			if (name === "plaintext") {
				plaintext = true;
			} else if (getContentModeForTag(name, true) !== STATE_DATA) {
				rawName = name;
			}
			if (
				(namespace === "html" && VOID.has(name)) ||
				(namespace !== "html" && item.selfClosing)
			) {
				parent.documents.push(opening);
			} else {
				/** @type {Doc[]} */
				const children = [];
				const id = canWrap && layout !== undefined ? layout.groupId : undefined;
				/** @type {Doc[]} */
				const parts = [
					opening,
					stack.length * size <= indentationLimit ? indent(children) : children
				];
				const document = [id === undefined ? parts : group(parts, { id })];
				parent.documents.push(document);
				if (
					namespace === "svg" &&
					(name === "foreignobject" || name === "desc" || name === "title")
				) {
					namespace = "html";
				}
				const mathText =
					namespace === "math" && MATHML_TEXT_INTEGRATION.has(name);
				if (mathText) {
					namespace = "html";
				}
				stack.push({
					name,
					namespace,
					html,
					mathText,
					preserve:
						preserved ||
						(namespace === "html" &&
							(name === "pre" || name === "listing" || name === "textarea")),
					groupId: id,
					ignored,
					documents: children,
					parts,
					document
				});
			}
			continue;
		}
		// An end tag.
		ignoring = false;
		rawName = "";
		const name = item.name;
		const frame = current();
		const parentPreserved =
			stack.length > 1 && stack[stack.length - 2].preserve;
		let token = item.text;
		if (
			!frame.ignored &&
			!parentPreserved &&
			frame.html &&
			HTML_ELEMENTS.has(name)
		) {
			token = `</${name}>`;
		}
		if (stack.length > 1 && frame.name === name) {
			stack.pop();
			const parent = current();
			const next = following(index);
			const adjacent = next[0] === "<" && !next.startsWith("</");
			const groupId =
				adjacent && parent.groupId !== undefined
					? parent.groupId
					: frame.groupId;
			if (
				frame.preserve ||
				groupId === undefined ||
				stack.length * size > indentationLimit
			) {
				frame.parts.push(token);
			} else {
				frame.parts.push(token.slice(0, -1));
				frame.document.push(ifBreak(softline, "", { groupId }), ">");
			}
		} else {
			frame.documents.push(token);
		}
	}
	return printDoc(root, options);
};

/**
 * Wrap XML attribute boundaries without rewriting their values.
 * @param {string} source serialized start tag
 * @param {XmlStartTagParts | undefined} tag its parts, undefined to keep it as written
 * @param {LayoutOptions=} options layout settings
 * @returns {string} formatted start tag
 */
const formatStartTag = (source, tag, options = {}) => {
	const { fill, group, ifBreak, indent, join, line, printDoc, softline } =
		printDocBuilders();
	if (!WHITESPACE_REGEXP.test(source)) return source;
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	if (
		source.length <= width &&
		!LINE_TERMINATOR_REGEXP.test(source) &&
		CANONICAL_OPEN_TAG_REGEXP.test(source)
	) {
		return source;
	}
	if (tag === undefined || tag.attributes.length === 0) return source;
	const { opener, attributes, closer } = tag;
	const separator = closer === "/>" && tag.unquoted ? " " : "";
	const flat = `${opener} ${attributes.join(" ")}${separator}${closer}`;
	if (flat.length <= width && !LINE_TERMINATOR_REGEXP.test(flat)) return flat;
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

printSteps.layoutMarkup = layoutMarkup;
printSteps.formatStartTag = formatStartTag;

module.exports.printer = printer;
