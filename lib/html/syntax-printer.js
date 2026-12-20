/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

const {
	CSS_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");

const { JSON_TYPE, SVG_TYPE } = require("../util/dataURL");
const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const {
	JAVASCRIPT_SCRIPT_TYPES,
	JSON_SCRIPT_TYPES,
	LEADING_NEWLINE_ELEMENTS,
	LITERAL_TEXT_PARENTS,
	TRANSPARENT_IMPLIED_ELEMENTS,
	VOID
} = require("./data");
const {
	FLAG_FOSTER_REGION,
	FOREIGN_ELEMENT,
	Field,
	Flag,
	Namespace,
	NodeType,
	Part,
	S,
	XML_ABOVE_BREAKS_OUT,
	XML_NOT_INLINE,
	asciiLowercase,
	attributeCountOf,
	attributeList,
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
	endsOutsideLineBox,
	escapeXmlText,
	firstChild,
	formNeedsPointerReset,
	fosterRunMoves,
	fosterSourceRegion,
	getCompressionPlugin,
	headLeftBefore,
	impliedCloseTag,
	impliedTableGroupStartNeeded,
	isAllAsciiWhitespace,
	isCssStyleElement,
	isRemovableEmptyElement,
	isSvgRoot,
	isXmlWellFormedText,
	keepComment,
	keepTemplateOpenersEscaped,
	minifyOpenTag,
	namespaceOf,
	nextSibling,
	onlyTextChild,
	openTagSource,
	opensImpliedShell,
	parentOf,
	printedAttributeCount,
	printsNothing,
	renderEmbeddedOrNull,
	renderedSheet,
	rendersNow,
	sourceCdataBody,
	sourceIgnoredElement,
	startsCharacterReference,
	startsOutsideLineBox,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	synthesizeOpenTag,
	tagNameOf,
	whitespaceInertUnder,
	xmlBreaksOut,
	xmlCharacterData,
	xmlElementIsStyled,
	xmlForeignFlags,
	xmlOpenTag
} = require("./syntax-core");
const {
	MINIFY_MERGE_SCRIPTS,
	MINIFY_MERGE_STYLES
} = require("./syntax-options");
const { MINIFY_REMOVE_EMPTY_ELEMENTS } = require("./syntax-options");
const {
	CC_NUMBER_SIGN,
	isAsciiAlphanumeric,
	tokenize
} = require("./syntax-tokenizer");

/**
 * What `renderedSheet` answers for this body, handed over once: the printer
 * takes it, so the next `<style>` with the same text is asked afresh.
 * @param {string} css the body
 * @returns {string} what it prints
 */
const takeRenderedSheet = (css) => {
	const printed = renderedSheet(css);
	/** @type {Map<string, string>} */ (S._renderedSheets).delete(css);
	return printed;
};

/**
 * What a `<style>` body's deferred answer would overturn, for `processAsync` to
 * print again with it: the element going empty.
 * @returns {((answer: string | undefined) => boolean) | undefined} the test, or undefined where no choice rests on it
 */
const sheetDecides = () =>
	(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0
		? answersEmpty
		: undefined;

/**
 * @param {string | undefined} answer a renderer's answer
 * @returns {boolean} true when it prints nothing
 */
const answersEmpty = (answer) => answer === "";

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

// JavaScript's two top level productions. Which one a body is decides whether
// `import` parses, whether it is strict, and whether `-->` opens a comment.
const MODULE_SCRIPT = "module";
const CLASSIC_SCRIPT = "script";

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
const isXmlStylesheet = (path) => {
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
 * The stylesheet an SVG or XHTML `<style>` holds across comments the print
 * drops: the sheet is the element's text, which they split only in the source.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {PrintContext} writer the print context, whose print of a comment says whether it is kept
 * @returns {string | null} that text, or null when a single text node, an element or a kept comment is the body
 */
const xmlSplitStylesheet = (path, writer) => {
	const first = firstChild(path.node);
	if (first === 0 || nextSibling(first) === 0) return null;
	if (!isXmlStyleElement(path, path.node)) return null;
	let data = "";
	for (let c = first; c !== 0; c = nextSibling(c)) {
		const type = T._types[c];
		if (type === NodeType.Text) {
			data += dataOf(c);
		} else if (type !== NodeType.Comment || writer.lookup(c) !== "") {
			// A kept comment's print is cached, so its predicate is asked once.
			return null;
		}
	}
	// A blank sheet is printed as written, as the renderer is never asked.
	return data.trim() === "" ? null : data;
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

// XML 1.0 §2.8 XMLDecl with only version 1.0, UTF-8 and standalone "no", what a
// parser assumes without one (§2.9); "yes" stays, as external declarations read it.
const XML_DEFAULT_DECLARATION =
	/^<\?xml[\t\n\r ]+version[\t\n\r ]*=[\t\n\r ]*(["'])1\.0\1(?:[\t\n\r ]+encoding[\t\n\r ]*=[\t\n\r ]*(["'])[Uu][Tt][Ff]-8\2)?(?:[\t\n\r ]+standalone[\t\n\r ]*=[\t\n\r ]*(["'])no\3)?[\t\n\r ]*\?>$/;

/**
 * @typedef {{ leaders: Set<HtmlNodeRef>, data: Map<HtmlNodeRef, string>, merged: Set<HtmlNodeRef> }} XmlTextRunInfo
 */

/** @type {WeakMap<PrintContext, Map<HtmlNodeRef, XmlTextRunInfo>>} */
const XML_TEXT_RUNS = new WeakMap();

/**
 * Cached XML text runs by parent for one print operation.
 * @param {PrintContext} writer the print context
 * @returns {Map<HtmlNodeRef, XmlTextRunInfo>} cache for this print operation
 */
const xmlTextRunsCache = (writer) => {
	const cached = XML_TEXT_RUNS.get(writer);
	if (cached !== undefined) return cached;
	/** @type {Map<HtmlNodeRef, XmlTextRunInfo>} */
	const map = new Map();
	XML_TEXT_RUNS.set(writer, map);
	return map;
};

/**
 * The XML text runs under one parent, merging text across dropped nodes.
 * @param {HtmlPath} path the accessor
 * @param {PrintContext} writer the print context
 * @param {HtmlNodeRef} parent one parent node
 * @returns {XmlTextRunInfo} its text run leaders and merged text
 */
const xmlTextRuns = (path, writer, parent) => {
	const cache = xmlTextRunsCache(writer);
	const cached = cache.get(parent);
	if (cached !== undefined) return cached;
	/** @type {XmlTextRunInfo} */
	const info = {
		leaders: new Set(),
		data: new Map(),
		merged: new Set()
	};
	let leader = 0;
	let text = "";
	let merged = false;
	const flush = () => {
		if (leader === 0) return;
		info.leaders.add(leader);
		info.data.set(leader, text);
		if (merged) info.merged.add(leader);
		leader = 0;
		text = "";
		merged = false;
	};
	for (let c = firstChild(parent); c !== 0; c = nextSibling(c)) {
		const type = T._types[c];
		if (type !== NodeType.Element && printsNothing(path, c)) continue;
		if (type === NodeType.Text) {
			if (leader === 0) {
				leader = c;
				text = dataOf(c);
			} else {
				text += dataOf(c);
				merged = true;
			}
			continue;
		}
		flush();
	}
	flush();
	cache.set(parent, info);
	return info;
};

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
			const sheet = minify ? xmlSplitStylesheet(path, writer) : null;
			let inner = "";
			if (sheet !== null) {
				inner = xmlRenderedStylesheet(
					sheet,
					writer.options.removeUnusedSvgNamespaces,
					xmlReadsAsForeign(path.node)
				);
			} else {
				for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
					inner += writer.get(c);
				}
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
			let merged = false;
			let data = dataOf(node);
			if (minify) {
				const parent = parentOf(node);
				if (parent !== 0) {
					const runs = xmlTextRuns(path, writer, parent);
					if (!runs.leaders.has(node)) return "";
					const runData = runs.data.get(node);
					if (runData !== undefined) data = runData;
					merged = runs.merged.has(node);
				}
			}
			const raw = path.source();
			const stylesheet = minify && isXmlStylesheet(path);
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
				return raw.includes("<![CDATA[") && !raw.endsWith("]]>")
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
			// Text a pass wrote has no source, so its spelling is the escaped one.
			return !merged &&
				raw !== "" &&
				raw.length < escaped.length &&
				isXmlWellFormedText(raw)
				? raw
				: escaped;
		}
		case NodeType.Comment: {
			const source = path.source();
			if (minify && !keepComment(dataOf(path.node), source, path.start())) {
				return "";
			}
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
			// Text outside the root reaches the tree as a comment, so only a dropped
			// comment, or a declaration like this one, which drops too, may print first.
			for (let c = firstChild(parent); c !== path.node; c = nextSibling(c)) {
				if (
					T._types[c] === NodeType.ProcessingInstruction &&
					XML_DEFAULT_DECLARATION.test(S._input.slice(T._starts[c], T._ends[c]))
				) {
					continue;
				}
				if (
					T._types[c] !== NodeType.Comment ||
					keepComment(
						dataOf(c),
						S._input.slice(T._starts[c], T._ends[c]),
						T._starts[c]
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

/**
 * Offer a `<style>` body to the renderer, blank text kept as written. Webpack
 * minifies no CSS here itself: `builtinEmbeddedRenderer` is what a caller
 * passes for that.
 * @param {string} css the element's text
 * @returns {string} the rendered text, the marker standing for it, or the text as written
 */
const minifyStyleBody = (css) => {
	if (css.trim() === "") return css;
	// Through the emptiness check's memo, which may have rendered it already.
	if (rendersNow()) return takeRenderedSheet(css);
	return renderEmbedded(css, CSS_TYPE, EMBEDDED_STYLESHEET, sheetDecides());
};

/**
 * A `<script>`'s lowercased `type`, or `""` when it has none.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the `<script>` element
 * @returns {string} the type
 */
const scriptType = (path, element) => {
	for (const attribute of attributeList(element)) {
		if (attribute.name === "type") {
			// The value the spec matches is the one the parser read, so a reference
			// is decoded first: `text&#47;javascript` runs, it is not a data block.
			return asciiLowercase(
				stripAsciiWhitespace(decodeEntities(attribute.value, true))
			);
		}
	}
	return "";
};

const JSON_SUBTYPE_REGEXP =
	/^[!#$%&'*+.^_`|~\w-]+\/[!#$%&'*+.^_`|~\w-]*\+json$/;

/**
 * Offer a JSON `<script>` body to the renderer, blank text kept as written;
 * `stripJsonWhitespace` is what webpack's own answers with.
 * @param {string} json a `<script>` body
 * @returns {string} the rendered body, the marker standing for it, or the body as written
 */
const minifyInlineJson = (json) =>
	json.trim() === "" ? json : renderEmbedded(json, JSON_TYPE);

/**
 * The text the first `<style>` of a run prints: every sheet in it joined and
 * offered as one, the rest of the run marked absorbed so their tags and text
 * print as nothing. A sheet after the first carrying `@import` (or `@charset` /
 * `@namespace`) is not joined, since it would stop applying.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the run's first `<style>`
 * @param {string} css its own text
 * @returns {string} the run's text
 */
const mergedStyleRun = (path, element, css) =>
	minifyStyleBody(
		getCompressionPlugin().styleRunText(path, element, css, true)
	);

/**
 * Whether a script body ends where another can be appended after it. A body
 * still inside a string, template or block comment would swallow the next one;
 * a trailing line comment is fine because the join writes a newline first. The
 * body is read rather than parsed, so a regex literal can be taken for a string
 * or a comment - the answer holds for a body that parses, and one that does not
 * takes its whole run with it however this reads.
 * @param {string} js the script's text
 * @returns {boolean} true when nothing is left open
 */
const scriptEndsClean = (js) => {
	let state = 0; // 0 none, 1 line comment, 2 block comment, 3 ' 4 " 5 `
	// Read by code unit: a body is scanned whole, and `js[i]` would allocate a
	// one-character string at every position of it.
	for (let i = 0; i < js.length; i++) {
		const c = js.charCodeAt(i);
		if (state === 0) {
			if (c === 47 /* / */) {
				const next = js.charCodeAt(i + 1);
				if (next === 47) {
					state = 1;
					i++;
				} else if (next === 42 /* * */) {
					state = 2;
					i++;
				}
			} else if (c === 39 /* ' */) {
				state = 3;
			} else if (c === 34 /* " */) {
				state = 4;
			} else if (c === 96 /* ` */) {
				state = 5;
			}
		} else if (state === 1) {
			// Every line terminator ends a line comment, not just the two HTML
			// normalizes text to - a `"` past one really does open a string.
			if (c === 10 || c === 13 || c === 0x2028 || c === 0x2029) state = 0;
		} else if (state === 2) {
			if (c === 42 && js.charCodeAt(i + 1) === 47) {
				state = 0;
				i++;
			}
		} else if (c === 92 /* \\ */) {
			i++;
		} else if (
			(state === 3 && c === 39) ||
			(state === 4 && c === 34) ||
			(state === 5 && c === 96)
		) {
			state = 0;
		}
	}
	return state === 0 || state === 1;
};

// ECMAScript's own whitespace and line terminators, which are wider than the
// HTML ones: a BOM, a form feed and U+2028 all sit before a directive.
const JS_WHITESPACE_REGEXP = /\s/;
const JS_LINE_TERMINATOR_REGEXP = /[\n\r\u2028\u2029]/;
const BOM_REGEXP = /^\uFEFF/;

/**
 * Whether a script body opens with what only a script's own start carries: a
 * hashbang, or a directive prologue - the leading string `"use strict"` is one.
 * Appended after another body neither means that any more.
 * @param {string} js the script's text
 * @returns {boolean} true when the body must start a script of its own
 */
const opensAScript = (js) => {
	// A hashbang is only one at the very start, a BOM aside.
	if (js.replace(BOM_REGEXP, "").startsWith("#!")) return true;
	let i = 0;
	while (i < js.length) {
		const c = js[i];
		if (JS_WHITESPACE_REGEXP.test(c)) {
			i++;
		} else if (c === "/" && js[i + 1] === "/") {
			i += 2;
			while (i < js.length && !JS_LINE_TERMINATOR_REGEXP.test(js[i])) i++;
		} else if (c === "/" && js[i + 1] === "*") {
			// Asked only once `scriptEndsClean` held, so the comment is closed; the
			// walk moves on either way.
			i = Math.max(i + 2, js.indexOf("*/", i + 2) + 2);
		} else {
			break;
		}
	}
	return js[i] === '"' || js[i] === "'";
};

/**
 * Whether a body opens with `-->` still on its first line. That is a single
 * line comment only where nothing but whitespace and same-line comments comes
 * before it on the line, which an appended body no longer begins.
 * @param {string} js the script's text
 * @returns {boolean} true when appending the body would change what `-->` means
 */
const opensWithHtmlCloseComment = (js) => {
	let i = 0;
	while (i < js.length) {
		const c = js[i];
		if (JS_LINE_TERMINATOR_REGEXP.test(c)) return false;
		if (JS_WHITESPACE_REGEXP.test(c)) {
			i++;
		} else if (c === "/" && js[i + 1] === "*") {
			const end = js.indexOf("*/", i + 2);
			// One spanning a line terminator ends the line it opened, so what
			// follows starts a line of its own.
			if (end === -1 || JS_LINE_TERMINATOR_REGEXP.test(js.slice(i + 2, end))) {
				return false;
			}
			i = end + 2;
		} else {
			return js.startsWith("-->", i);
		}
	}
	return false;
};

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
 * The `<script>` that may be folded into `element`: the next sibling, when only
 * whitespace lies between them and neither carries a single attribute. Bare is
 * the whole test - a `src`, `type`, `nonce`, `async` or `id` all say the two
 * elements are not interchangeable with one.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element a `<script>` element
 * @returns {HtmlElement} the next `<script>` of the run, or 0
 */
const mergeableScriptAfter = (path, element) => {
	// The caller asks only of a bare one: `element` prints no attribute.
	for (
		let next = T._nextSiblings[element];
		next !== 0;
		next = T._nextSiblings[next]
	) {
		const type = T._types[next];
		if (type === NodeType.Text) {
			if (!isAllAsciiWhitespace(T._strings[next])) return 0;
			continue;
		}
		// A comment this print drops leaves the two adjacent, so it is not what
		// stands between them; one it keeps still is.
		if (type === NodeType.Comment) {
			if (printsNothing(path, next)) continue;
			return 0;
		}
		return type === NodeType.Element &&
			namespaceOf(next) === NS_HTML &&
			tagNameOf(next) === "script" &&
			printedAttributeCount(path, next) === 0 &&
			onlyTextChild(next) !== 0
			? next
			: 0;
	}
	return 0;
};

/**
 * The text the first `<script>` of a run prints: every body in it, joined by a
 * newline and a `;`. The newline ends a trailing line comment and the `;` keeps
 * the next body from continuing the last statement - `var a = 1` followed by
 * `(f)()` is one call without it.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the run's first `<script>`
 * @param {string} js its own text
 * @returns {string} the run's text
 */
const mergedScriptRun = (path, element, js) => {
	// A deferred body is a stand-in the caller swaps out after the print, so the
	// text read here is neither the code that runs nor what a guard can judge.
	if (S._deferEmbeddedSource !== undefined) return js;
	// Asked before the body is scanned: a lone `<script>` is the common case and
	// scanning it whole to then find nothing to fold into is the whole cost.
	const first = mergeableScriptAfter(path, element);
	if (first === 0) return js;
	// A prologue reaches whatever is appended after it, so a strict first body
	// would put the rest of the run in strict mode too.
	if (!scriptEndsClean(js) || opensAScript(js)) return js;
	let out = js;
	for (let next = first; next !== 0; next = mergeableScriptAfter(path, next)) {
		const body = T._strings[onlyTextChild(next)];
		if (
			!scriptEndsClean(body) ||
			opensAScript(body) ||
			opensWithHtmlCloseComment(body)
		) {
			break;
		}
		if (S._absorbed === null) S._absorbed = new Set();
		S._absorbed.add(next);
		out += `\n;${body}`;
	}
	return out;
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
		if (!isCssStyleElement(path, parent)) return data;
		if ((S._minifyOptions & MINIFY_MERGE_STYLES) === 0) {
			return minifyStyleBody(data);
		}
		// The run's first sheet prints the whole run; the rest printed
		// into it here, before their own text or tags are reached.
		return S._absorbed !== null && S._absorbed.has(parent)
			? ""
			: mergedStyleRun(path, parent, data);
	}
	if (literalName === "script") {
		const type = scriptType(path, parent);
		if (JSON_SCRIPT_TYPES.has(type) || JSON_SUBTYPE_REGEXP.test(type)) {
			return minifyInlineJson(data);
		}
		// A bare `<script>` is the classic one a run may fold into, and
		// the run's first prints all of it - the rest printed into it here.
		let body = data;
		if (
			(S._minifyOptions & MINIFY_MERGE_SCRIPTS) !== 0 &&
			printedAttributeCount(path, parent) === 0
		) {
			if (S._absorbed !== null && S._absorbed.has(parent)) return "";
			body = mergedScriptRun(path, parent, data);
		}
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
 * @returns {string} the children's text
 */
const composeAroundFoster = (path, writer) => {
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
		return fosterSourceRegion(path, node);
	}
	let inner = "";
	for (let i = 0; i < order.length; i++) inner += writer.get(order[i]);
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
	new SourceProcessor()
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
			fragmentContext: "body",
			scripting: true,
			parseError: () => {
				valid = false;
			}
		});
	if (!valid) return source;

	const { formatMarkup } = require("./syntax-layout");

	return match[1] + formatMarkup(match[2], writer.options) + match[3];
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
 * Whether `collapseWhitespace: "all"` owes a text node one trailing space: the
 * next text printed beside it, past comments and the elements the print drops,
 * joins it in one run with whitespace between them, which renders as a space.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node a text node holding more than whitespace
 * @param {boolean} space whether its own text ends with whitespace
 * @returns {boolean} true when its print ends with a space
 */
const spaceJoinsNextText = (path, node, space) => {
	for (let next = nextSibling(node); next !== 0; next = nextSibling(next)) {
		const type = T._types[next];
		if (type === NodeType.Text) {
			const text = dataOf(next);
			if (!isAllAsciiWhitespace(text)) {
				// One printed as written, for its `<`, keeps its own leading whitespace.
				return startsWithAsciiWhitespace(text) ? !text.includes("<") : space;
			}
			space = true;
		} else if (type !== NodeType.Comment && !printsNothing(path, next)) {
			return false;
		}
	}
	return false;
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
			// Folded into the `<style>` before it, which printed the whole run, or
			// carrying nothing at all.
			if (
				minify &&
				((S._absorbed !== null && S._absorbed.has(path.node)) ||
					isRemovableEmptyElement(path, path.node))
			) {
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
				return open !== "" || !minify ? tag : synthesizeOpenTag(path);
			}
			// `<template>` holds its children in a content fragment, not the child
			// chain; every other element reconstructs from its children in order.
			const tc = path.field(0, Field.content);
			let inner = "";
			const authored = minify ? undefined : sourceCdataBody(path);
			if (authored !== undefined) {
				inner = authored;
			} else if (tc !== 0) {
				inner = writer.get(tc);
			} else {
				const fostered = S._fosteredRuns !== null && fosterTouches(path.node);
				if (fostered) {
					inner = composeAroundFoster(path, writer);
				} else {
					for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
						inner += writer.get(c);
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
						return `<${name}>${inner}${
							endTagReadsAsText(path.node) ||
							(minify && canOmitEndTag(path, name, path.node))
								? ""
								: `</${name}>`
						}`;
					}
					// The parser re-implies the start tag, but not the end tag the
					// source carried: without it whatever follows moves inside.
					return inner + impliedCloseTag(path, name, path.node);
				}
				// Anything else tag-less (adoption-agency clone, reconstructed
				// formatting element) must materialize or its formatting is lost.
				return (
					(minify ? synthesizeOpenTag(path) : tag) +
					inner +
					(endTagReadsAsText(path.node) ||
					(minify && canOmitEndTag(path, name, path.node))
						? ""
						: `</${name}>`)
				);
			}
			const composed =
				(name === "form" && formNeedsPointerReset(path) ? "</form>" : "") +
				tag +
				inner +
				// Its content came out of the source unchanged, so an end tag the
				// source never wrote would leave the parser somewhere else.
				((T._flags[path.node] & FLAG_FOSTER_REGION) !== 0 &&
				!endTagOutsideSpan(path)
					? ""
					: elementCloseTag(path, name, open, inner === "", minify));
			return svgRoot
				? renderEmbedded(composed, SVG_TYPE, FOREIGN_ELEMENT)
				: composed;
		}
		case NodeType.Text: {
			const node = path.node;
			const data = dataOf(node);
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
			let joint = "";
			if (minify && S._collapseWhitespace !== "none") {
				// Only elements rendering whitespace verbatim without any CSS are
				// excluded - by ancestor, since `white-space` inherits.
				let preformatted = false;
				for (
					let ancestor = parent;
					ancestor !== 0;
					ancestor = parentOf(ancestor)
				) {
					if (
						namespaceOf(ancestor) === NS_HTML &&
						LEADING_NEWLINE_ELEMENTS.has(tagNameOf(ancestor))
					) {
						preformatted = true;
						break;
					}
				}
				// A `<` puts the node on the source-passthrough path below, which is what
				// keeps `<%= x %>` off the escaper - worth more than the whitespace, but
				// not than the space a run joined past a dropped node renders.
				if (preformatted) {
					// Rendered verbatim, so its whitespace is printed as written.
				} else if (data.includes("<")) {
					if (
						S._collapseWhitespace === "all" &&
						!/[\t\n\f\r ]$/.test(data) &&
						spaceJoinsNextText(path, node, false)
					) {
						joint = " ";
					}
				} else {
					let collapsed = collapseWhitespaceRuns(data);
					// Past `"conservative"`, whitespace against a boundary no line box
					// reaches is dropped rather than kept as one space.
					if (S._collapseWhitespace !== "conservative") {
						const all = S._collapseWhitespace === "all";
						if (all || startsOutsideLineBox(path, node, parent)) {
							collapsed = collapsed.replace(/^ /, "");
						}
						// A dropped comment or element is no edge: the text after it joins on.
						if (
							all
								? collapsed === "" ||
									!spaceJoinsNextText(path, node, collapsed.endsWith(" "))
								: endsOutsideLineBox(path, node, parent)
						) {
							collapsed = collapsed.replace(/ $/, "");
						} else if (all && !collapsed.endsWith(" ")) {
							collapsed += " ";
						}
					}
					if (collapsed !== data) {
						// A delimiter the source spelled through a reference keeps it.
						return withInertOpenerTail(
							keepTemplateOpenersEscaped(
								escapeTextContent(
									collapsed,
									minify,
									false,
									endsOpen(collapsed) ? followingText(path, node) : undefined
								),
								path.source(),
								false
							),
							path,
							node
						);
					}
				}
			}
			const source = path.source();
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
			return (
				withInertOpenerTail(
					escapeTextContent(
						data,
						minify,
						templates,
						endsOpen(data) ? followingText(path, node) : undefined
					),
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
			if (!minify && !S._edited) {
				const trailing = S._input.slice(path.end());
				if (isAllAsciiWhitespace(trailing)) printed += trailing;
			}
			return printed;
		}
		case NodeType.Comment:
			return minify &&
				!keepComment(dataOf(path.node), path.source(), path.start())
				? ""
				: minify
					? closedCommentSource(path)
					: formatConditionalComment(path, writer);
		case NodeType.ProcessingInstruction:
			// A leaf whose source is already tight, and unlike a comment it carries
			// instructions for a consumer, so minification never drops it.
			return closedCommentSource(path);
		default: {
			// Document / DocumentFragment: concatenate children in order.
			if (S._fosteredRuns !== null && fosterTouches(path.node)) {
				return composeAroundFoster(path, writer);
			}
			let out = "";
			for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
				out += writer.get(c);
			}
			return out;
		}
	}
};

module.exports.printer = printer;
