/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

// cspell:ignore apos notpre noncharacter noncharacters DFFF FFFE CCLS ALNUM
// cspell:ignore definitionurl malignmark mglyph selectedcontent megamorphic attributeless rowspan imagesizes novalidate maxlength mtext

const { declineDeferredWrites } = require("../util/SourceProcessor");
const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const { haltVisitorsAgain, resumeVisitors } = require("../util/haltVisitors");
const {
	ACKNOWLEDGED_NON_VOID,
	ADDRESS_DIV_P,
	APPLET_MARQUEE_OBJECT,
	BLOCK_END,
	BLOCK_START,
	BODY_HTML_BR,
	CAPTION_IGNORED_ENDS,
	CAPTION_TABLE_STARTS,
	CELL_IGNORED_ENDS,
	CLEAR_TABLE,
	CLEAR_TABLE_BODY,
	CLEAR_TABLE_ROW,
	END_TAG_OPTIONAL_AT_BODY_END,
	FONT_BREAKOUT_ATTRS,
	FOREIGN_ATTR_NS,
	FOREIGN_BREAKOUT,
	FORMATTING,
	HEADING,
	HEAD_BODY_HTML_BR,
	HEAD_ELEMENTS,
	HEAD_VOID_ELEMENTS,
	HTML_SCOPE,
	IGNORED_BODY_TABLE_STARTS,
	IMPLIED,
	IMPLIED_THOROUGH,
	IN_HEAD_NOSCRIPT_PASSTHROUGH,
	IN_TABLE_IGNORED_ENDS,
	LITERAL_TEXT_PARENTS,
	MATHML_SPECIAL,
	MATHML_TEXT_INTEGRATION,
	NOFRAMES_STYLE_NOSCRIPT,
	NO_DECODE_TEXT,
	NO_END_TAG,
	PARAM_SOURCE_TRACK,
	QUIRKY_EXACT,
	QUIRKY_PREFIXES,
	RAW_TEXT_ELEMENTS,
	REDUNDANT_DEFAULT_ATTRIBUTES,
	REDUNDANT_TYPE_ATTRIBUTES,
	RESERVED_ELEMENT_NAMES,
	REWRITABLE_ATTRIBUTES,
	ROW_IGNORED_ENDS,
	ROW_TRIGGER_STARTS,
	SHADOW_HOSTS,
	SPECIAL,
	STYLE_SCRIPT_TEMPLATE,
	SVG_ASPECT_RATIO_ELEMENTS,
	SVG_ATTRIBUTES,
	SVG_ATTR_ADJUST,
	SVG_COLOR_ATTRIBUTES,
	SVG_DEFINITION_ELEMENTS,
	SVG_EDITOR_NAMESPACES,
	SVG_ELEMENTS,
	SVG_EMPTY_CONTAINERS,
	SVG_EMPTY_DRAWING_CONTAINERS,
	SVG_GEOMETRY_ELEMENTS,
	SVG_GROUP_ATTRIBUTE_TARGETS,
	SVG_GROUP_INERT_ATTRIBUTES,
	SVG_HIDDEN_ELEMENT_TARGETS,
	SVG_INHERITED_CLEANUP_ATTRIBUTES,
	SVG_INHERITED_INITIAL_VALUES,
	SVG_LOCAL_DEFAULTS,
	SVG_NUMERIC_ATTRIBUTES,
	SVG_PATH_ARGUMENTS,
	SVG_PRESENTATION_NUMERIC_ATTRIBUTES,
	SVG_SHAPE_ZERO_ATTRIBUTES,
	SVG_SPECIAL,
	SVG_STRUCTURAL_PRESENTATION_VALUES,
	SVG_TAG_ADJUST,
	SVG_TRANSFORM_FOLD_TARGETS,
	SVG_UNUSED_DEFINITION_CONTENT,
	SVG_WHITESPACE_CONTAINERS,
	TABLE_CONTEXT,
	TABLE_SCOPE_STOP,
	TBODY_GROUP,
	TBODY_IGNORED_ENDS,
	TBODY_TRIGGER_STARTS,
	TD_TH,
	TD_TH_TR,
	TEMPLATE_START_TAG_MODES: TEMPLATE_START_TAG_MODE_NAMES,
	VOID,
	VOID_FORMATTING,
	XML_ID_LIST_ATTRIBUTES
} = require("./data");
const {
	A,
	ALL_TRANSFORMS,
	ATTRIBUTE_VALUE_NORMALIZED_BY_DTD,
	DEFAULT_TRANSFORMS,
	EMPTY_VISITORS,
	FLAG_FOSTER_REGION,
	FLAG_HAS_TEMPLATE,
	FLAG_SELF_CLOSING,
	FLAG_SHADOW_ROOT,
	FOREIGN_ELEMENT,
	Field,
	Flag,
	NS_HTML,
	NS_MASK,
	NS_MATHML,
	NS_SVG,
	NS_XML,
	Namespace,
	NodeType,
	Part,
	S,
	SHELL_END_BODY,
	SHELL_END_HEAD,
	SHELL_END_HTML,
	SHRINK_CAPACITY,
	SVG_DATA_NUMBER_REGEXP,
	SVG_ZERO_NUMBER,
	SyntaxParser,
	SyntaxTree,
	T,
	TOKEN_EOF,
	UTF8_LABEL_REGEXP,
	WALK_STOPPED,
	XML_ENTITY_DEPTH_LIMIT,
	XML_STYLED_NAMESPACES,
	activeTrees,
	asciiLowercase,
	attrValueDecoded,
	attrValueOf,
	attributeCountOf,
	attributeList,
	collapseWhitespaceRuns,
	composeSvgTransform,
	dataOf,
	decodeEntities,
	decodeXmlAttribute,
	decodeXmlReferences,
	editedTree,
	emitOpening,
	endOf,
	endTagStart,
	endsXmlReferenceName,
	enterNode,
	escapeAttribute,
	escapeXmlAttribute,
	escapeXmlText,
	exactSvgPathCoordinate,
	exitNode,
	findAttr,
	firstChild,
	fosterRunMoves,
	fosterRunReplays,
	hasSourceTag,
	isAllAsciiWhitespace,
	isBooleanAttribute,
	isEventHandlerAttribute,
	isHtmlTemplateEl,
	isRedundantAttribute,
	isRemovableEmptyAttribute,
	isRemovableEmptyElement,
	isSvgColor,
	isWordSpan,
	isXmlChar,
	isXmlWellFormedText,
	keepComment,
	keepTemplateOpenersEscaped,
	minifyStyleAttribute,
	namespaceOf,
	nextSibling,
	openStreamed,
	parentOf,
	parseSrcset,
	prescan,
	prescanUtf8,
	readParsedTree,
	refuseDuringRun,
	releaseColumns,
	renderedSheet,
	rendersNow,
	respellAttributes,
	returnLent,
	roundSvgDecimal,
	setXmlAttributeValue,
	settleUtf8,
	sheetClosing,
	shortenSvgNumber,
	shortenSvgNumericValue,
	shortenSvgPath,
	shortenSvgTransform,
	sourceCdataDocument,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	svgLocalName,
	swapTrees,
	swapVisitorPath,
	tagNameOf,
	takeTree,
	templateContentOf,
	transformsFrom,
	trimSvgValue,
	xmlAttributeValue,
	xmlCharacterData,
	xmlElementIsStyled,
	xmlForeignCache,
	xmlNamespaceCache
} = require("./syntax-core");
const {
	MINIFY_CONVERT_SVG_TRANSFORMS,
	MINIFY_DEFER_SRCDOC,
	MINIFY_MERGE_DISJOINT_SVG_PATHS,
	MINIFY_MERGE_SCRIPTS,
	MINIFY_MERGE_STYLES,
	MINIFY_MODE,
	MINIFY_REMOVE_EMPTY_ATTRIBUTES,
	MINIFY_REMOVE_EMPTY_ELEMENTS,
	MINIFY_REMOVE_SVG_EDITOR_DATA,
	MINIFY_REMOVE_SVG_METADATA,
	MINIFY_REMOVE_UNUSED_SVG_NAMESPACES,
	MINIFY_SHORTEN_SVG_COLORS,
	MINIFY_SHORTEN_SVG_NUMBERS,
	MINIFY_SHORTEN_SVG_PATH_DATA,
	MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS,
	MINIFY_SORT_ATTRIBUTES,
	MINIFY_SORT_TOKEN_LISTS
} = require("./syntax-options");
const {
	CC_AMPERSAND,
	CC_APOSTROPHE,
	CC_CR,
	CC_GREATER_THAN,
	CC_HYPHEN_MINUS,
	CC_LEFT_SQUARE_BRACKET,
	CC_LESS_THAN,
	CC_LF,
	CC_LOW_LINE,
	CC_NO_BREAK_SPACE,
	CC_QUESTION_MARK,
	CC_QUOTATION_MARK,
	CC_SEMICOLON,
	CC_SOLIDUS,
	QUOTE_NONE,
	Quote,
	STATE_DATA,
	getContentModeForTag,
	isAsciiAlpha,
	isAsciiAlphanumeric,
	isAsciiWhitespace,
	isXmlWhitespace,
	rangeAsciiCaseInsensitiveMatch,
	skipXmlWhitespace,
	tokenize,
	tokenizeXml,
	xmlNameEnd
} = require("./syntax-tokenizer");

/** @import { MutableToken, SyntaxPath } from "./syntax-core.js" */
/** @import { HtmlTransformOptions, PrintContext, CompiledVisitorMap } from "./syntax-printer.js" */
/* eslint-disable webpack/prefer-import-tag -- HtmlProcessOptions is re-exported by this module. */
/** @typedef {import("./syntax-tokenizer").ParseErrorSeverity} ParseErrorSeverity */
/** @typedef {import("./syntax-tokenizer").HtmlTokenCallbacks} HtmlTokenCallbacks */
/** @typedef {import("./syntax-printer").HtmlProcessOptions} HtmlProcessOptions */
/* eslint-enable webpack/prefer-import-tag */
/** @typedef {GenericVisitorFn<HtmlPath>} VisitorFn */
/** @import { OutputHtmlOptions } from "../../declarations/WebpackOptions.js" */
/** @import { VisitorFn as GenericVisitorFn, TypedNodePath, VisitorBucket, EditContext, KeptTree } from "../util/SourceProcessor.js" */
/** @import syntaxParser from "../css/syntax-parser.js" */
/**
 * Renders one nested body this document embeds - an inline `<style>`, every
 * `style=""` (handed over as a whole stylesheet), a `<script>` holding JSON or
 * JavaScript, every event handler attribute (`as` says it is a function body
 * rather than a script), an `<svg>` subtree (`as: "foreign-element"`), and the
 * document an `<iframe srcdoc>` holds. Returning the input unchanged declines
 * it. Synchronous: it is called from inside the print walk, so a caller with an
 * async minifier collects the bodies in a walk-only pass first and looks the
 * results up here.
 *
 * What comes back is spliced in as-is, so an `<svg>` renderer must return
 * markup - everything else is literal text. A `<style>` / `<script>` body may
 * therefore carry its own `sourceMappingURL`, which is the only way a map
 * reaches inline content; nothing else here can hold one.
 * @typedef {(source: string, info: EmbeddedPrintInfo) => string | undefined} EmbeddedSourceRenderer
 */
/** @import { EmbeddedPrintInfo } from "../util/dataURL.js" */
/* eslint-disable webpack/prefer-import-tag -- DeferredEmbeddedSource is exported by this module. */
/**
 * One embedded source recorded for a caller that can only answer
 * asynchronously, and the text to print once it has.
 * @typedef {import("../util/dataURL").DeferredEmbeddedSource} DeferredEmbeddedSource
 */
/* eslint-enable webpack/prefer-import-tag */
/** @typedef {{ text: string, map: number[] | undefined }} DecodedEntitiesWithMap */
/**
 * A contiguous run of attribute ids in the attribute columns - how a start-tag
 * token and an element refer to their attributes. `start` is the first id
 * (`count` 0 = none).
 * @typedef {{ start: number, count: number }} AttributeRun
 */
/**
 * A materialized attribute as returned by `A.attributes` (tests/tooling) -
 * the parser-facing representation is an id into the attribute columns, read
 * through the scalar `A.attr*` accessors.
 * @typedef {object} HtmlAttribute
 * @property {string} name lowercased (and, in foreign content, adjusted) attribute name
 * @property {string} value
 * @property {string=} serializedName name used by the html5lib tree serializer (foreign-namespaced)
 * @property {number} nameStart source offset, or -1 on adoption-agency clones
 * @property {number} nameEnd
 * @property {number} valueStart source offset, or -1 when valueless / on clones
 * @property {number} valueEnd
 */
/**
 * A node reference into the struct-of-arrays AST: an integer id indexing the
 * parallel `_h*` columns. Read fields through the exported accessor `A`. Refs
 * are only valid until the next `parseHtml` call - the columns are reused
 * across parses - so consume a tree fully before parsing again.
 * @typedef {number} HtmlNodeRef
 */
/** @typedef {HtmlNodeRef} HtmlElement ref to an Element node */
/** @typedef {HtmlNodeRef} HtmlText ref to a Text node */
/** @typedef {HtmlNodeRef} HtmlComment ref to a Comment node */
/** @typedef {HtmlNodeRef} HtmlDoctype ref to a Doctype node */
/** @typedef {HtmlNodeRef} HtmlProcessingInstruction ref to a ProcessingInstruction node */
/** @typedef {HtmlNodeRef} HtmlDocument ref to the Document node */
/** @typedef {HtmlNodeRef} HtmlDocumentFragment ref to a DocumentFragment node */
/** @typedef {HtmlNodeRef} HtmlNode */
/**
 * An attribute as a node: a negative id, which the shared reads (`A.name`,
 * `A.value`, `A.start`, ...) take. Same validity contract as `HtmlNodeRef`.
 * @typedef {number} HtmlAttributeRef
 */
/** @typedef {{ start: number, end: number, tagEnd: number, nameEnd: number }} TagPos */
/** @typedef {{ type: typeof TOKEN_CHAR, data: string, start: number, end: number }} CharToken */
/** @typedef {{ type: typeof TOKEN_COMMENT, data: string, start: number, end: number }} CommentToken */
/** @typedef {{ type: typeof TOKEN_DOCTYPE, name: string, publicId: (string | null), systemId: (string | null), publicStart: number, publicEnd: number, systemStart: number, systemEnd: number, forceQuirks: boolean, start: number, end: number }} DoctypeToken */
/**
 * @typedef {{ type: typeof TOKEN_START_TAG, name: string, attrs: AttributeRun, selfClosing: boolean, pos: TagPos, swallowNewline?: InteriorMutable<boolean> }} StartTagToken
 */
/** @typedef {{ type: typeof TOKEN_END_TAG, name: string, pos: TagPos }} EndTagToken */
/** @typedef {{ type: typeof TOKEN_EOF }} EofToken */
/** @typedef {{ type: typeof TOKEN_PROCESSING_INSTRUCTION, name: string, data: string, start: number, end: number }} ProcessingInstructionToken the target rides in `name`, as the doctype's does */
/**
 * Internal token passed through the tree-construction insertion modes.
 * @typedef {CharToken | CommentToken | DoctypeToken | StartTagToken | EndTagToken | EofToken | ProcessingInstructionToken} Token
 */
/** @typedef {{ parent: HtmlNodeRef, beforeNode: HtmlNodeRef }} InsertionPlace `beforeNode` 0 = plain append */
/** @typedef {ReturnType<typeof buildNameInternTable>} NameInternTable */
/**
 * Optional node kinds a consumer can drop from the AST for speed/memory. Each
 * is a pure output reduction - tree construction (and quirks detection) runs
 * unchanged, so element structure and offsets are identical either way.
 * @typedef {object} HtmlAstSkip
 * @property {boolean=} text drop every `Text` node. Raw-text element bodies (`<script>`/`<style>`/...) aren't emitted either - their content span is recorded as the element's `contentEnd` (see `RAW_TEXT_ELEMENTS`) so a consumer can read `[tagEnd, contentEnd]` by offset. For consumers that read text by offset (e.g. `HtmlParser`), never the html5lib serializer.
 * @property {boolean=} comments drop comment nodes entirely. Not for consumers that read comments (e.g. webpack magic comments).
 * @property {boolean=} doctype drop the doctype node; quirks-mode detection is unaffected.
 */
/**
 * @typedef {object} HtmlParseOptions
 * @property {string=} fragmentContext context element name for fragment parsing (e.g. `td`, `svg path`); omit for a full document
 * @property {boolean=} xml parse as XML instead of applying the HTML tree-construction rules
 * @property {HtmlAstSkip=} skip node kinds to omit from the AST (see `HtmlAstSkip`); omit to build the full tree
 * @property {boolean=} scripting parse as a browser with scripting on does, where a `noscript` holds raw text; off by default, so what it holds is read as markup
 * @property {boolean=} srcdoc parse as an `<iframe srcdoc>` document, which is never in quirks mode whatever its doctype says
 * @property {((input: string, code: string, start: number, end: number, severity: ParseErrorSeverity) => void)=} parseError optional callback for each parse error of the tokenizer, as `HtmlTokenCallbacks#parseError` receives it, and of tree construction, named as html5lib names them since WHATWG names only one; those are `"warning"`
 */
/**
 * @typedef {object} XmlAttributeDeclaration
 * @property {boolean} tokenized whether the type is not CDATA, so §3.3.3 also trims and collapses spaces
 * @property {string | null} defaultValue the default as written, null for `#REQUIRED` / `#IMPLIED`
 */
/** @typedef {{ tag: string, ids: string[], classes: string[], attributes: [string, string | null][], pseudo: string[], not: SvgCssCompound[], child: boolean }} SvgCssCompound */
/** @typedef {[string, number, number]} ParsedSource */
/**
 * The HTML path, the single argument every visitor receives. `A` is the same
 * object, for reads outside a walk with the node passed in.
 * @typedef {SyntaxPath} HtmlPath
 */
/**
 * HTML's parts by node type, which type each visitor's path.
 * @typedef {{
 * types: HtmlNodeType,
 * field: typeof Field.attributes | typeof Field.content | typeof Field.childNodes,
 * flag: typeof Flag.mathml | typeof Flag.svg | typeof Flag.selfClosing,
 * part: 1 | 2 | 3 | 4 | 5 | 6 | 7,
 * text: typeof Part.publicId | typeof Part.systemId,
 * fields: { 1: typeof Field.childNodes, 2: typeof Field.childNodes, 3: typeof Field.attributes | typeof Field.content | typeof Field.childNodes, 4: never, 5: never, 6: never, 7: never, 8: never },
 * flags: { 1: never, 2: never, 3: typeof Flag.mathml | typeof Flag.svg | typeof Flag.selfClosing, 4: never, 5: never, 6: never, 7: never, 8: never },
 * parts: { 1: never, 2: never, 3: typeof Part.name | typeof Part.content | typeof Part.startTag | typeof Part.endTag, 4: never, 5: never, 6: typeof Part.publicId | typeof Part.systemId, 7: never, 8: typeof Part.name | typeof Part.value },
 * texts: { 1: never, 2: never, 3: never, 4: never, 5: never, 6: typeof Part.publicId | typeof Part.systemId, 7: never, 8: never },
 * items: { [field: number]: number, 1: 8, 2: 2 },
 * }} HtmlParts
 */
/**
 * The path a visitor of node type `T` receives, with the run's state `S`.
 * @template [T=number]
 * @template [S=undefined]
 * @typedef {TypedNodePath<HtmlPath, HtmlNodeRef, HtmlParts, T, S>} HtmlNodePath
 */
/**
 * A visitor map whose each visitor's path is typed by its node type and run state.
 * @template [S=undefined]
 * @typedef {{
 * 1?: VisitorBucket<HtmlNodePath<1, S>>,
 * 2?: VisitorBucket<HtmlNodePath<2, S>>,
 * 3?: VisitorBucket<HtmlNodePath<3, S>>,
 * 4?: VisitorBucket<HtmlNodePath<4, S>>,
 * 5?: VisitorBucket<HtmlNodePath<5, S>>,
 * 6?: VisitorBucket<HtmlNodePath<6, S>>,
 * 7?: VisitorBucket<HtmlNodePath<7, S>>,
 * 8?: VisitorBucket<HtmlNodePath<8, S>>,
 * }} HtmlVisitorMap
 */
/** @typedef {(typeof NodeType)[keyof typeof NodeType]} HtmlNodeType a `NodeType` member */

/**
 * Escape a string per the WHATWG "escape a string" algorithm in text mode:
 * `&`, U+00A0, `<` and `>`. CR/LF are additionally encoded as numeric
 * references so the result stays single-line (usable in a `data:` URI).
 * Single pass, returns the input unchanged when nothing needs escaping.
 * @param {string} s string to escape
 * @returns {string} HTML text-content-safe string
 */
const escapeText = (s) => {
	// fast path: native indexOf scans beat any per-character loop
	if (
		!s.includes("&") &&
		!s.includes("<") &&
		!s.includes(">") &&
		!s.includes("\u00A0") &&
		!s.includes("\n") &&
		!s.includes("\r")
	) {
		return s;
	}
	let out = "";
	let last = 0;
	for (let i = 0; i < s.length; i++) {
		let rep;
		switch (s.charCodeAt(i)) {
			case CC_AMPERSAND:
				rep = "&amp;";
				break;
			case CC_LESS_THAN:
				rep = "&lt;";
				break;
			case CC_GREATER_THAN:
				rep = "&gt;";
				break;
			case CC_NO_BREAK_SPACE:
				rep = "&nbsp;";
				break;
			case CC_LF:
				rep = "&#10;";
				break;
			case CC_CR:
				rep = "&#13;";
				break;
			default:
				continue;
		}
		out += s.slice(last, i) + rep;
		last = i + 1;
	}
	return out + s.slice(last);
};

/**
 * @param {string} name meta name
 * @param {string} content meta content
 * @returns {string} meta tag
 */
const metaTag = (name, content) => {
	// og: uses property=; all others (including twitter:) use name=
	const attr = name.startsWith("og:")
		? `property="${escapeAttribute(name)}"`
		: `name="${escapeAttribute(name)}"`;
	return `<meta ${attr} content="${escapeAttribute(content)}">`;
};

/**
 * @param {string | { href: string, target?: string }} base base option
 * @returns {string} base tag
 */
const baseTag = (base) => {
	const href = typeof base === "string" ? base : base.href;
	const targetAttr =
		typeof base === "object" && base.target
			? ` target="${escapeAttribute(base.target)}"`
			: "";
	return `<base href="${escapeAttribute(href)}"${targetAttr}>`;
};

/**
 * Serializes head tags in spec order - charset, base, meta, title - for a page
 * built from scratch; an authored page merges the same options in `parse`.
 * @param {OutputHtmlOptions} opts html options
 * @returns {string} head tags string
 */
const buildHeadTags = (opts) => {
	let out = "";
	const meta = opts.meta;
	if (meta && meta.charset) {
		out += `<meta charset="${escapeAttribute(meta.charset)}">`;
	}
	if (opts.base) out += baseTag(opts.base);
	for (const [name, content] of Object.entries(meta || {})) {
		if (name === "charset") continue;
		out += metaTag(name, content);
	}
	if (opts.title) {
		out += `<title>${escapeText(opts.title)}</title>`;
	}
	return out;
};

// Shared frozen empty run for attributeless elements and synthesized tags.
/** @type {AttributeRun} */
const EMPTY_ATTRS = Object.freeze({ start: 0, count: 0 });
const FLAG_SHADOW_HOST = 32;
// An element that stops a "have an element in scope" walk (§13.2.4.2), decided
// once at creation: an element's namespace and name never change after it.
const FLAG_SCOPE_BOUNDARY = 64;

/**
 * @param {HtmlNodeRef} el an element
 * @returns {boolean} whether a shadow root can be attached to it
 */
const isShadowHost = (el) => {
	if (namespaceOf(el) !== NS_HTML) return false;
	const tagName = tagNameOf(el);
	if (SHADOW_HOSTS.has(tagName)) return true;
	return (
		tagName.includes("-") &&
		tagName.charCodeAt(0) >= 97 &&
		tagName.charCodeAt(0) <= 122 &&
		!RESERVED_ELEMENT_NAMES.has(tagName)
	);
};

// === Attribute columns ===

/**
 * The attribute capacity an XML document is growing towards, carried over from
 * the attributes per byte its start holds: an icon set writes one every 20 bytes
 * and a font one every 300, so no ratio of the input length fits both.
 * @param {number} need minimum capacity
 * @param {number} doubled the capacity doubling grows to
 * @returns {number} the capacity to grow to, never under `doubled`
 */
const xmlAttrCapacity = (need, doubled) => {
	// Where the last token ended: the tag holding this attribute starts there.
	if (S.tokenEnd <= 0) return doubled;
	const predicted = Math.ceil((need / S.tokenEnd) * S._input.length);
	// A dense start may not speak for the rest, so it is trusted up to fourfold.
	let cap = Math.min(predicted + Math.ceil(predicted / 8), need * 4);
	// The headroom alone must not take the columns past what a release keeps.
	if (cap > SHRINK_CAPACITY && predicted <= SHRINK_CAPACITY) {
		cap = SHRINK_CAPACITY;
	}
	return cap > doubled ? cap : doubled;
};

/**
 * @param {number} need minimum capacity
 * @param {boolean=} exact allocate `need` directly (initial pre-size) instead of doubling
 * @returns {void}
 */
const growAttrColumns = (need, exact) => {
	let cap = T._attrCapacity || 4096;
	if (exact) {
		if (need > cap) cap = need;
	} else {
		while (cap < need) cap *= 2;
		// A capacity over the shrink threshold is released after the parse, so
		// doubling just past the pre-size costs the next one its columns.
		if (cap > SHRINK_CAPACITY && need <= SHRINK_CAPACITY) {
			cap = SHRINK_CAPACITY;
		}
		// Each doubling the document is known to outgrow is columns copied twice.
		if (S._xmlMode) cap = xmlAttrCapacity(need, cap);
	}
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const nameStart = new Int32Array(cap);
	nameStart.set(T._attrNameStarts);
	T._attrNameStarts = nameStart;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const nameEnd = new Int32Array(cap);
	nameEnd.set(T._attrNameEnds);
	T._attrNameEnds = nameEnd;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const valStart = new Int32Array(cap);
	valStart.set(T._attrValueStarts);
	T._attrValueStarts = valStart;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const valEnd = new Int32Array(cap);
	valEnd.set(T._attrValueEnds);
	T._attrValueEnds = valEnd;
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const fl = new Uint8Array(cap);
	fl.set(T._attrFlags);
	T._attrFlags = fl;
	// Keep the string columns filled to capacity (see `growNodeColumns`), each
	// in one store: appended slot by slot, a column is reallocated as it grows.
	const filled = T._attrNames.length;
	T._attrNames.length = cap;
	T._attrNames.fill("", filled);
	T._attrValues.length = cap;
	T._attrValues.fill(null, filled);
	T._attrCapacity = cap;
};

/** @type {(name: string, value: string | null, nameStart: number, nameEnd: number, valueStart: number, valueEnd: number) => number} */
const makeAttr = (name, value, nameStart, nameEnd, valueStart, valueEnd) => {
	const i = ++T._attrCount;
	if (i >= T._attrCapacity) growAttrColumns(i + 1);
	T._attrNameStarts[i] = nameStart;
	T._attrNameEnds[i] = nameEnd;
	T._attrValueStarts[i] = valueStart;
	T._attrValueEnds[i] = valueEnd;
	T._attrFlags[i] = 0;
	// Ids are sequential, so these indexed writes append (arrays stay packed).
	T._attrNames[i] = name;
	T._attrValues[i] = value;
	return i;
};

/** @type {(i: number) => number} exact copy of an attribute into a new id */
const copyAttr = (i) => {
	const c = makeAttr(
		T._attrNames[i],
		T._attrValues[i],
		T._attrNameStarts[i],
		T._attrNameEnds[i],
		T._attrValueStarts[i],
		T._attrValueEnds[i]
	);
	T._attrFlags[c] = T._attrFlags[i];
	return c;
};

/**
 * @param {number} need minimum capacity
 * @param {boolean=} exact allocate `need` directly (initial pre-size) instead of doubling
 * @returns {void}
 */
const growNodeColumns = (need, exact) => {
	let cap = T._nodeCapacity || 4096;
	// `exact` (the initial pre-size): allocate the estimate directly. Doubling
	// from 4096 would overshoot it to the next power of two (~2x) and waste that
	// capacity for the process lifetime. Incremental growth still doubles.
	if (exact) {
		if (need > cap) cap = need;
	} else {
		while (cap < need) cap *= 2;
		// A capacity over the shrink threshold is released after the parse, so
		// doubling just past the pre-size costs the next one its columns.
		if (cap > SHRINK_CAPACITY && need <= SHRINK_CAPACITY) {
			cap = SHRINK_CAPACITY;
		}
	}
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const ty = new Uint8Array(cap);
	ty.set(T._types);
	T._types = ty;
	/** @type {Mutable<Uint8Array<ArrayBuffer>>} */
	const fl = new Uint8Array(cap);
	fl.set(T._flags);
	T._flags = fl;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const st = new Int32Array(cap);
	st.set(T._starts);
	T._starts = st;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const en = new Int32Array(cap);
	en.set(T._ends);
	T._ends = en;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const tagEnd = new Int32Array(cap);
	tagEnd.set(T._tagEnds);
	T._tagEnds = tagEnd;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const nameEnd = new Int32Array(cap);
	nameEnd.set(T._nameEnds);
	T._nameEnds = nameEnd;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const cEnd = new Int32Array(cap);
	cEnd.set(T._contentEnds);
	T._contentEnds = cEnd;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const parent = new Int32Array(cap);
	parent.set(T._parents);
	T._parents = parent;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const first = new Int32Array(cap);
	first.set(T._firstChildren);
	T._firstChildren = first;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const last = new Int32Array(cap);
	last.set(T._lastChildren);
	T._lastChildren = last;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const next = new Int32Array(cap);
	next.set(T._nextSiblings);
	T._nextSiblings = next;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const aStart = new Int32Array(cap);
	aStart.set(T._attrStarts);
	T._attrStarts = aStart;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const aCount = new Int32Array(cap);
	aCount.set(T._attrCounts);
	T._attrCounts = aCount;
	// Keep the string column filled to capacity so per-node writes are in-place
	// packed stores, not length-growing appends re-paying the regrowth cascade.
	for (let i = T._strings.length; i < cap; i++) T._strings.push("");
	T._nodeCapacity = cap;
	if (S._ordinals.length < cap) {
		/** @type {Mutable<Int32Array<ArrayBuffer>>} */
		const ordinals = new Int32Array(cap);
		ordinals.set(S._ordinals);
		S._ordinals = ordinals;
	}
};

/** Start a new parse: invalidate all prior refs, release prior heap refs. */
const resetColumns = () => {
	if (S._xmlAttributeValues.length !== 0) S._xmlAttributeValues.length = 0;
	S._ordinalCount = 0;
	if (S._ordinals.length < T._nodeCapacity) {
		S._ordinals = new Int32Array(T._nodeCapacity);
	}
	S._leadingWhitespace = undefined;
	// Overwrite the used prefix (releases the prior parse's strings) instead of
	// truncating: a `length = 0` would right-size the backing store and make
	// every write of the next parse a length-growing append again.
	const written =
		T._nodeCount > T._nodeHighWater ? T._nodeCount : T._nodeHighWater;
	const usedNodes = Math.min(written, T._strings.length - 1);
	T._strings.fill("", 0, usedNodes + 1);
	const usedAttrs = Math.min(T._attrCount, T._attrNames.length - 1);
	T._attrNames.fill("", 0, usedAttrs + 1);
	T._attrValues.fill(null, 0, usedAttrs + 1);
	T._nodeCount = 0;
	T._nodeHighWater = 0;
	T._attrCount = 0;
	// Clearing allocates a fresh table even when the collection is empty.
	if (S._mergedAttrNodes.size !== 0) S._mergedAttrNodes.clear();
	if (S._foreignSyntaxAttrRuns.size !== 0) S._foreignSyntaxAttrRuns.clear();
	if (S._piTargets.size !== 0) S._piTargets.clear();
	S._doctypePublicId = null;
	S._doctypeSystemId = null;
	S._doctypePublicStart = -1;
	S._doctypePublicEnd = -1;
	S._doctypeSystemStart = -1;
	S._doctypeSystemEnd = -1;
};
const SPARSE_MARKUP_LIMIT = 512;

/** @type {(type: number, start: number, end: number) => HtmlNodeRef} */
// The element-only columns (tagEnds/nameEnds/contentEnds/attrStarts/
// attrCounts) are left stale here - they are only ever read for Element
// nodes, and every Element writes them in mkEl/cloneSubtree.
/**
 * @param {number} type node type, a `NodeType` member
 * @param {number} start start offset
 * @param {number} end end offset
 * @returns {HtmlNodeRef} the new node
 */
const makeNode = (type, start, end) => {
	const columns = T;
	const i = ++columns._nodeCount;
	if (i >= columns._nodeCapacity) growNodeColumns(i + 1);
	S._ordinals[i] = ++S._ordinalCount;
	columns._types[i] = type;
	columns._flags[i] = 0;
	columns._starts[i] = start;
	columns._ends[i] = end;
	columns._parents[i] = 0;
	columns._firstChildren[i] = 0;
	columns._lastChildren[i] = 0;
	columns._nextSiblings[i] = 0;
	// `_strings[i]` is written by every caller right after this returns
	// (tag name / text / comment data; "" at the few string-less sites), as a
	// packed in-place store - no placeholder double-write here.
	return i;
};

// Raw child append - no text merging, no `<template>` content redirect (the
// tree builder layers those on top). `node` must be detached (`next` = 0).
/** @type {(parent: HtmlNodeRef, node: HtmlNodeRef) => void} */
const appendChild = (parent, node) => {
	const columns = T;
	columns._parents[node] = parent;
	const last = columns._lastChildren[parent];
	if (last === 0) columns._firstChildren[parent] = node;
	else columns._nextSiblings[last] = node;
	columns._lastChildren[parent] = node;
};

/** @type {(data: string, start: number, end: number) => HtmlNodeRef} */
const makeTextNode = (data, start, end) => {
	const i = makeNode(NodeType.Text, start, end);
	T._strings[i] = data;
	return i;
};

/** @type {(data: string, start: number, end: number) => HtmlNodeRef} */
const makeCommentNode = (data, start, end) => {
	const i = makeNode(NodeType.Comment, start, end);
	T._strings[i] = data;
	return i;
};

/** @type {(target: string, data: string, start: number, end: number) => HtmlNodeRef} */
const makeProcessingInstructionNode = (target, data, start, end) => {
	const i = makeNode(NodeType.ProcessingInstruction, start, end);
	T._strings[i] = data;
	S._piTargets.set(i, target);
	return i;
};

// Marker entry in the active-formatting-elements list (never a valid ref).
const AFE_MARKER = -1;

/**
 * Clones an element's attribute run, dropping source offsets so the consumer
 * emits no duplicate dependency for the reopened element's spans.
 * @param {HtmlElement} el element whose attributes are cloned
 * @returns {AttributeRun} the cloned run
 */
const cloneAttrs = (el) => {
	const start = T._attrStarts[el];
	const count = T._attrCounts[el];
	const newStart = T._attrCount + 1;
	for (let i = start; i < start + count; i++) {
		const c = makeAttr(T._attrNames[i], attrValueOf(i), -1, -1, -1, -1);
		T._attrFlags[c] = T._attrFlags[i];
	}
	return { start: newStart, count };
};

/**
 * Merges a repeated `<html>`/`<body>` tag's attributes into the element, adding
 * only names not already present. Runs are contiguous, so any addition
 * re-allocates the whole run and orphans the old slots.
 * @param {HtmlElement} el element receiving the attributes
 * @param {Borrowed<AttributeRun>} run attributes of the repeated tag
 * @returns {void}
 */
const mergeAttrs = (el, run) => {
	const start = T._attrStarts[el];
	const count = T._attrCounts[el];
	let extra = 0;
	for (let i = run.start; i < run.start + run.count; i++) {
		if (findAttr(start, count, T._attrNames[i]) === 0) extra++;
	}
	if (extra === 0) return;
	const newStart = T._attrCount + 1;
	for (let i = start; i < start + count; i++) copyAttr(i);
	for (let i = run.start; i < run.start + run.count; i++) {
		if (findAttr(start, count, T._attrNames[i]) === 0) copyAttr(i);
	}
	T._attrStarts[el] = newStart;
	T._attrCounts[el] = count + extra;
	S._mergedAttrNodes.add(el);
};

// Tree-construction token `type` discriminators. Numeric for the same reason
// as `NodeType` / the CSS `TT_*` constants: the insertion modes dispatch on
// `t.type` per token, and integer `===` beats string comparison there.
const TOKEN_CHAR = 1;
const TOKEN_COMMENT = 2;
const TOKEN_DOCTYPE = 3;
const TOKEN_START_TAG = 4;
const TOKEN_END_TAG = 5;
const TOKEN_PROCESSING_INSTRUCTION = 7;

/**
 * Every insertion mode handles a processing instruction token on the same arc
 * as a comment token, so the arcs test both.
 * @param {Borrowed<Token>} t current token
 * @returns {t is CommentToken | ProcessingInstructionToken} true for a comment or processing instruction token
 */
const isCommentOrProcessingInstruction = (t) =>
	t.type === TOKEN_COMMENT || t.type === TOKEN_PROCESSING_INSTRUCTION;

// Insertion modes (§13.2.4.1). Numeric for the same reason as the token and
// `NodeType` enums: `runMode` dispatches on `mode` once per token.
const MODE_INITIAL = 1;
const MODE_BEFORE_HTML = 2;
const MODE_BEFORE_HEAD = 3;
const MODE_IN_HEAD = 4;
const MODE_IN_HEAD_NOSCRIPT = 5;
const MODE_AFTER_HEAD = 6;
const MODE_IN_BODY = 7;
const MODE_TEXT = 8;
const MODE_IN_TABLE = 9;
const MODE_IN_TABLE_TEXT = 10;
const MODE_IN_CAPTION = 11;
const MODE_IN_COLUMN_GROUP = 12;
const MODE_IN_TABLE_BODY = 13;
const MODE_IN_ROW = 14;
const MODE_IN_CELL = 15;
const MODE_IN_TEMPLATE = 16;
const MODE_AFTER_BODY = 17;
const MODE_IN_FRAMESET = 18;
const MODE_AFTER_FRAMESET = 19;
const MODE_AFTER_AFTER_BODY = 20;
const MODE_AFTER_AFTER_FRAMESET = 21;

// The §13.2.6.4.18 re-dispatch table, bound to this file's numbering. A name the
// binding does not cover would silently dispatch to `undefined`, so it throws.
/** @type {Record<string, number>} */
const MODE_BY_NAME = {
	IN_TABLE: MODE_IN_TABLE,
	IN_COLUMN_GROUP: MODE_IN_COLUMN_GROUP,
	IN_TABLE_BODY: MODE_IN_TABLE_BODY,
	IN_ROW: MODE_IN_ROW
};
const TEMPLATE_START_TAG_MODES = new Map(
	Object.entries(TEMPLATE_START_TAG_MODE_NAMES).map(([tag, name]) => {
		const mode = MODE_BY_NAME[name];
		if (mode === undefined) throw new Error(`Unknown insertion mode ${name}`);
		return [tag, mode];
	})
);

/**
 * MathML/SVG specials are handled via namespace checks rather than one table.
 * @param {HtmlElement} el element to test
 * @returns {boolean} true when the element is "special" (§13.2.4.2)
 */
const isSpecial = (el) => {
	const ns = namespaceOf(el);
	const tag = tagNameOf(el);
	if (ns === NS_HTML) return SPECIAL.has(tag);
	if (ns === NS_MATHML) return MATHML_SPECIAL.has(tag);
	// SVG, the one namespace left: no other reaches the HTML tree builder.
	return SVG_SPECIAL.has(asciiLowercase(tag));
};

/**
 * `<font color|face|size>` breaks out of foreign content (§13.2.6.5).
 * @param {Borrowed<AttributeRun>} run the tag's attributes
 * @returns {boolean} true when one of the breakout attributes is present
 */
const hasFontBreakoutAttr = (run) => {
	for (let i = run.start; i < run.start + run.count; i++) {
		if (FONT_BREAKOUT_ATTRS.has(T._attrNames[i])) return true;
	}
	return false;
};

/**
 * Hash of `name` for the intern tables below; must stay in sync with the range
 * hash in `internLowerName`, whose fold every name in the tables already has.
 * @param {string} name lowercase name
 * @returns {number} hash
 */
const hashLowerName = (name) => {
	let h = name.length;
	for (let i = 0; i < name.length; i++) {
		h = (Math.imul(h, 31) + name.charCodeAt(i)) | 0;
	}
	return h;
};

// Text-run scan classes for the `skip.text` fast path: 2 = stop the fast
// path (& / NUL / CR), 1 = ASCII whitespace, 0 = ordinary text.
const TEXT_SCAN_CLASS = new Uint8Array(128);
TEXT_SCAN_CLASS[0x09] = 1;
TEXT_SCAN_CLASS[0x0a] = 1;
TEXT_SCAN_CLASS[0x0c] = 1;
TEXT_SCAN_CLASS[0x20] = 1;
TEXT_SCAN_CLASS[0x26] = 2;
TEXT_SCAN_CLASS[0x00] = 2;
TEXT_SCAN_CLASS[0x0d] = 2;

/**
 * @param {Iterable<string>} names lowercase names to intern
 * @returns {{ mask: number, hashes: Int32Array, values: (string | undefined)[], memo: string[], sourceBacked: number[], noted: Uint8Array }} open-addressed intern table
 */
const buildNameInternTable = (names) => {
	// Open-addressed table (~25% load): the per-name probe is one or two array
	// reads instead of a `Map#get`, and the tables are built once at startup.
	const unique = [...new Set(names)];
	let size = 8;
	while (size < unique.length * 4) size <<= 1;
	const mask = size - 1;
	/** @type {Mutable<Int32Array<ArrayBuffer>>} */
	const hashes = new Int32Array(size);
	/** @type {Mutable<(string | undefined)[]>} */
	const values = Array.from({ length: size });
	for (const name of unique) {
		const h = hashLowerName(name);
		let slot = h & mask;
		// Two names sharing a hash take two slots rather than one bucket, so a
		// slot holds one string and the lookup's load stays monomorphic.
		while (values[slot] !== undefined) slot = (slot + 1) & mask;
		hashes[slot] = h;
		values[slot] = name;
	}
	// `memo` short-circuits the hash walk for a name just seen, with `""` as the
	// empty slot so the load stays monomorphic. `sourceBacked` lists the slots
	// holding a slice of the input - the only ones the next parse drops.
	return {
		mask,
		hashes,
		values,
		memo: /** @type {string[]} */ (Array.from({ length: 512 }, () => "")),
		sourceBacked: [],
		noted: new Uint8Array(512)
	};
};

/**
 * Drop the memo entries holding a slice of the last parsed input, so no parse
 * retains another's source. Past the memo's own size a full clear is cheaper.
 * @param {MutablyBorrowed<NameInternTable>} table intern table
 * @returns {void}
 */
const dropSourceBackedNames = (table) => {
	/** @type {MutablyBorrowed<number[]>} */
	const slots = table.sourceBacked;
	if (slots.length === 0) return;
	/** @type {{ memo: MutablyBorrowed<string[]>, noted: MutablyBorrowed<Uint8Array> }} */
	const { memo, noted } = table;
	// A slot a known name has since claimed is dropped with the rest: the entry is
	// safe to keep, but noting that costs a write on the path every name takes.
	if (slots.length >= memo.length) {
		memo.fill("");
		noted.fill(0);
	} else {
		for (const slot of slots) {
			memo[slot] = "";
			noted[slot] = 0;
		}
	}
	slots.length = 0;
};

/**
 * The lowercased name for `input[start..end)`, returning the shared interned
 * string for known names - skipping the per-tag `slice().toLowerCase()`
 * allocation, and making the tree builder's many Set/Map lookups and `===`
 * comparisons on the name hit one string instance with a cached hash.
 * @param {MutablyBorrowed<NameInternTable>} table intern table
 * @param {string} input source text
 * @param {number} start name start
 * @param {number} end name end
 * @returns {string} lowercased name
 */
const internLowerName = (table, input, start, end) => {
	// A document spells the same few names over and over, so a direct-mapped memo
	// keyed on folded first char and length answers most calls in one compare.
	// Every hit re-verifies, so a collision misses rather than lies.
	let c0 = input.charCodeAt(start);
	if (c0 >= 0x41 && c0 <= 0x5a) c0 += 0x20;
	/** @type {MutablyBorrowed<string[]>} */
	const memo = table.memo;
	const memoSlot = (Math.imul(c0, 31) + (end - start)) & 511;
	const cached = memo[memoSlot];
	// The source spelling a name in lowercase is the common case: one builtin
	// call, where the matcher loops a call a character.
	if (
		cached.length !== 0 &&
		cached.length === end - start &&
		input.startsWith(cached, start)
	) {
		return cached;
	}
	if (
		cached.length !== 0 &&
		rangeAsciiCaseInsensitiveMatch(input, start, end, cached)
	) {
		return cached;
	}
	let h = end - start;
	for (let i = start; i < end; i++) {
		let c = input.charCodeAt(i);
		if (c >= 0x41 && c <= 0x5a) c += 0x20;
		h = (Math.imul(h, 31) + c) | 0;
	}
	const { mask, hashes, values } = table;
	let slot = h & mask;
	for (;;) {
		const hit = values[slot];
		// Only an empty slot ends the walk: a name that hashes the same as another
		// sits one slot along, so an equal hash that does not match is not a miss.
		if (hit === undefined) break;
		if (
			hashes[slot] === h &&
			rangeAsciiCaseInsensitiveMatch(input, start, end, hit)
		) {
			return (memo[memoSlot] = hit);
		}
		slot = (slot + 1) & mask;
	}
	// Unknown name (custom element, data-* attribute, non-ASCII, ...). Only ASCII
	// folds - a Unicode `toLowerCase` maps U+212A onto `k` and U+0130 onto two
	// characters, neither of which the tokenizer does. It reads U+0000 as U+FFFD.
	if (table.noted[memoSlot] === 0) {
		table.noted[memoSlot] = 1;
		table.sourceBacked.push(memoSlot);
	}
	return (memo[memoSlot] = asciiLowercase(
		input.slice(start, end).replace(/\0/g, "\uFFFD")
	));
};

// Every tag name the tree builder compares against (the sets above already
// cover most of the spec), plus the remaining standard/foreign names so
// ordinary documents intern every tag.
/** @type {Mutable<NameInternTable>} */
const TAG_NAME_INTERN = buildNameInternTable([
	...VOID,
	...SPECIAL,
	...FORMATTING,
	...HEADING,
	...MATHML_TEXT_INTEGRATION,
	...MATHML_SPECIAL,
	...SVG_SPECIAL,
	...HTML_SCOPE,
	...TABLE_CONTEXT,
	...VOID_FORMATTING,
	...NO_DECODE_TEXT,
	...FOREIGN_BREAKOUT,
	...HEAD_ELEMENTS,
	...Object.keys(SVG_TAG_ADJUST),
	..."a abbr audio bdi bdo canvas cite data datalist del dfn dialog ins kbd label legend map mark math menuitem meter optgroup option output picture progress q rb rp rt rtc ruby samp selectedcontent slot span sub sup svg time u var video".split(
		" "
	)
]);

// Common attribute names (unknown ones - data-*, ARIA, events - fall back).
/** @type {Mutable<NameInternTable>} */
const ATTR_NAME_INTERN = buildNameInternTable(
	"href src srcset sizes alt title class id style name type value content charset rel media target action method placeholder disabled checked selected multiple readonly required hidden tabindex role lang dir width height loading decoding async defer integrity crossorigin referrerpolicy nonce as for colspan rowspan span label max min step pattern autocomplete autofocus autoplay controls loop muted poster preload download ping imagesrcset imagesizes slot part is property http-equiv accept enctype novalidate maxlength minlength size cols rows wrap open scope headers datetime cite usemap ismap shape coords start reversed face color encoding xmlns".split(
		" "
	)
);

/**
 * Shared empty skip set so the common (no-skip) call allocates nothing.
 * @type {HtmlAstSkip}
 */
const EMPTY_SKIP = Object.freeze({});

/**
 * @param {string} name raw SVG tag name
 * @returns {string} case-adjusted SVG tag name
 */
const adjustSvgTag = (name) => SVG_TAG_ADJUST[name] || name;

/**
 * @param {string} p lowercased public id
 * @returns {boolean} whether it is HTML 4.01 Frameset or Transitional, whose mode
 * turns on whether a system id is given
 */
const isHtml401Loose = (p) =>
	p.startsWith("-//w3c//dtd html 4.01 frameset//") ||
	p.startsWith("-//w3c//dtd html 4.01 transitional//");

/**
 * Whether readers disagree on the mode: an empty system id is given, which the
 * standard reads as present, but some browsers read as missing.
 * @param {string | null} pub public id
 * @param {string | null} sys system id
 * @returns {boolean} true when the document mode depends on the reader
 */
const isDisputedDoctype = (pub, sys) =>
	sys === "" && pub !== null && isHtml401Loose(asciiLowercase(pub));

/**
 * @param {string} name doctype name
 * @param {string | null} pub public id
 * @param {string | null} sys system id
 * @returns {boolean} whether the doctype forces quirks mode
 */
const isQuirky = (name, pub, sys) => {
	if (name !== "html") return true;
	// An empty identifier is one the doctype spells, not a missing one.
	const p = pub !== null ? asciiLowercase(pub) : null;
	const sl = sys !== null ? asciiLowercase(sys) : null;
	if (p !== null) {
		if (QUIRKY_EXACT.has(p)) return true;
		for (const pre of QUIRKY_PREFIXES) if (p.startsWith(pre)) return true;
		if (sl === null && isHtml401Loose(p)) return true;
	}
	// eslint-disable-next-line unicorn/prefer-https -- This is a literal DOCTYPE identifier.
	return sl === "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd";
};

// One bit per name set the "in body" rules and `mkEl` test a tag name against.
const KIND_NO_END_TAG = 1;
const KIND_HTML_SCOPE = 2;
const KIND_HEAD_ELEMENT = 4;
const KIND_BLOCK_START = 8;
const KIND_BLOCK_END = 16;
const KIND_HEADING = 32;
const KIND_FORMATTING = 64;
const KIND_APPLET_MARQUEE_OBJECT = 128;
const KIND_VOID_FORMATTING = 256;
const KIND_PARAM_SOURCE_TRACK = 512;
const KIND_IGNORED_BODY_TABLE_START = 1024;
const KIND_IMPLIED = 2048;

// Every interned tag name with the bits of the sets holding it, so one lookup
// answers what a `Set#has` per rule did.
/** @type {Mutable<Map<string, number>>} */
const TAG_KINDS = new Map();
for (const name of TAG_NAME_INTERN.values) {
	if (name !== undefined) TAG_KINDS.set(name, 0);
}
/**
 * Adds a kind's bit to every name of a set in `TAG_KINDS`.
 * @param {number} kind the kind's bit
 * @param {Borrowed<Set<string>>} names the names it holds
 * @returns {void}
 */
const addTagKind = (kind, names) => {
	for (const name of names) {
		TAG_KINDS.set(name, (TAG_KINDS.get(name) || 0) | kind);
	}
};
addTagKind(KIND_NO_END_TAG, NO_END_TAG);
addTagKind(KIND_HTML_SCOPE, HTML_SCOPE);
addTagKind(KIND_HEAD_ELEMENT, HEAD_ELEMENTS);
addTagKind(KIND_BLOCK_START, BLOCK_START);
addTagKind(KIND_BLOCK_END, BLOCK_END);
addTagKind(KIND_HEADING, HEADING);
addTagKind(KIND_FORMATTING, FORMATTING);
addTagKind(KIND_APPLET_MARQUEE_OBJECT, APPLET_MARQUEE_OBJECT);
addTagKind(KIND_VOID_FORMATTING, VOID_FORMATTING);
addTagKind(KIND_PARAM_SOURCE_TRACK, PARAM_SOURCE_TRACK);
addTagKind(KIND_IGNORED_BODY_TABLE_START, IGNORED_BODY_TABLE_STARTS);
addTagKind(KIND_IMPLIED, IMPLIED);

// The last name `tagKind` found: a tag's rules, the element they insert and
// the end tag closing it ask about the same one.
let lastKindName = "";
let lastKind = 0;

/**
 * The `KIND_*` bits of an HTML tag name.
 * @param {string} name lowercased tag name
 * @returns {number} its bits, `0` for a name in none of the sets
 */
const tagKind = (name) => {
	if (name === lastKindName) return lastKind;
	const kind = TAG_KINDS.get(name);
	// An unknown name can be a slice of the source, which is not kept here.
	if (kind === undefined) return 0;
	lastKindName = name;
	return (lastKind = kind);
};

/**
 * Whether a foreign element of this name and namespace bounds a scope
 * (§13.2.4.2); an HTML name's answer is its tag kind's `KIND_HTML_SCOPE` bit.
 * @param {string} tagName the element's name
 * @param {number} ns the element's namespace, MathML or SVG
 * @returns {boolean} true when it stops a "have an element in scope" walk
 */
const boundsScope = (tagName, ns) => {
	if (ns === NS_MATHML) return MATHML_SPECIAL.has(tagName);
	if (ns === NS_SVG) return SVG_SPECIAL.has(asciiLowercase(tagName));
	return false;
};

/**
 * Allocates an element node.
 * @param {string} tagName tag name
 * @param {number} ns namespace flag (`NS_HTML`, `NS_MATHML`, `NS_SVG`)
 * @param {Borrowed<AttributeRun>} attrs the element's attributes
 * @param {Borrowed<TagPos | null | undefined>} pos source position, absent for synthesized elements
 * @returns {HtmlElement} the new element
 */
const mkEl = (tagName, ns, attrs, pos) => {
	const columns = T;
	// Inlined element allocation: every column is written exactly once (the
	// generic makeNode would zero five columns mkEl immediately overwrites).
	const el = ++columns._nodeCount;
	if (el >= columns._nodeCapacity) growNodeColumns(el + 1);
	S._ordinals[el] = ++S._ordinalCount;
	columns._types[el] = NodeType.Element;
	// An HTML element printed with no end tag is marked self-closing: the void
	// ones, and those tree construction pops at once, never receive children.
	let flags = ns;
	if (ns === NS_HTML) {
		const kind = tagKind(tagName);
		if ((kind & KIND_NO_END_TAG) !== 0) flags |= FLAG_SELF_CLOSING;
		if ((kind & KIND_HTML_SCOPE) !== 0) flags |= FLAG_SCOPE_BOUNDARY;
	} else if (boundsScope(tagName, ns)) {
		flags |= FLAG_SCOPE_BOUNDARY;
	}
	columns._flags[el] = flags;
	if (pos) {
		columns._starts[el] = pos.start;
		columns._ends[el] = pos.end;
		columns._tagEnds[el] = pos.tagEnd;
		columns._nameEnds[el] = pos.nameEnd;
		// End of a raw-text element's body under `skip.text` (defaults to the
		// body start, i.e. empty); lets consumers read `<script>`/`<style>`
		// content as [`tagEnd`, `contentEnd`] without a `Text` node.
		columns._contentEnds[el] = pos.tagEnd;
	} else {
		columns._starts[el] = 0;
		columns._ends[el] = 0;
		columns._tagEnds[el] = 0;
		columns._nameEnds[el] = 0;
		columns._contentEnds[el] = 0;
	}
	columns._parents[el] = 0;
	columns._firstChildren[el] = 0;
	columns._lastChildren[el] = 0;
	columns._nextSiblings[el] = 0;
	columns._attrStarts[el] = attrs.start;
	columns._attrCounts[el] = attrs.count;
	columns._strings[el] = tagName;
	return el;
};

/**
 * A `<template>`'s children live in its content fragment; inserting into a
 * template really inserts there (the spec's "template contents" redirect).
 * @param {HtmlNodeRef} parent container
 * @returns {HtmlNodeRef} effective container to link children into
 */
const effParent = (parent) => {
	const tc = templateContentOf(parent);
	return tc !== 0 ? tc : parent;
};

/**
 * Elements that stop a "have an element in scope" walk (§13.2.4.2).
 * @param {HtmlElement} el element to test
 * @returns {boolean} true when the element bounds a scope
 */
const isScopeBoundary = (el) => (T._flags[el] & FLAG_SCOPE_BOUNDARY) !== 0;

/**
 * Compares two attribute values, by source range while both are unresolved -
 * `attrValueOf` would slice a string per side just to throw it away.
 * @param {number} i first attribute id
 * @param {number} j second attribute id
 * @returns {boolean} true when both values are equal
 */
const attrValueEquals = (i, j) => {
	if (T._attrValues[i] === null && T._attrValues[j] === null) {
		const start = T._attrValueStarts[i];
		const len = T._attrValueEnds[i] - start;
		const otherStart = T._attrValueStarts[j];
		if (len !== T._attrValueEnds[j] - otherStart) return false;
		for (let k = 0; k < len; k++) {
			if (
				S._input.charCodeAt(start + k) !== S._input.charCodeAt(otherStart + k)
			) {
				return false;
			}
		}
		return true;
	}
	return attrValueOf(i) === attrValueOf(j);
};

/**
 * Compares two elements' attribute runs, as the active-formatting-elements
 * "Noah's Ark" clause does.
 * @param {HtmlElement} a first element
 * @param {HtmlElement} b second element
 * @returns {boolean} true when both carry the same attributes
 */
const sameAttrs = (a, b) => {
	const aStart = T._attrStarts[a];
	const aCount = T._attrCounts[a];
	const bStart = T._attrStarts[b];
	const bCount = T._attrCounts[b];
	if (aCount !== bCount) return false;
	// Names are unique (deduped), counts tiny - a nested scan beats a Map
	// here on this formatting-element hot path.
	for (let i = bStart; i < bStart + bCount; i++) {
		const j = findAttr(aStart, aCount, T._attrNames[i]);
		if (j === 0 || !attrValueEquals(j, i)) return false;
	}
	return true;
};

/**
 * @param {HtmlElement} el element to test
 * @returns {boolean} true for a MathML text integration point (§13.2.6.5)
 */
const mathmlTextIntegrationPoint = (el) =>
	namespaceOf(el) === NS_MATHML && MATHML_TEXT_INTEGRATION.has(tagNameOf(el));

/**
 * @param {HtmlElement} el element to test
 * @returns {boolean} true for an HTML integration point (§13.2.6.5)
 */
const htmlIntegrationPoint = (el) => {
	if (namespaceOf(el) === NS_MATHML && tagNameOf(el) === "annotation-xml") {
		const enc = findAttr(T._attrStarts[el], T._attrCounts[el], "encoding");
		if (enc !== 0) {
			const value = asciiLowercase(attrValueDecoded(enc));
			if (value === "text/html" || value === "application/xhtml+xml") {
				return true;
			}
		}
		return false;
	}
	return Boolean(
		namespaceOf(el) === NS_SVG && SVG_SPECIAL.has(asciiLowercase(tagNameOf(el)))
	);
};

/**
 * Rewrites SVG camelCase names and flags namespaced ones for the serializer.
 * In place: the run is consumed only by this tag's element.
 * @param {Borrowed<AttributeRun>} run the tag's attributes
 * @param {number} ns namespace flag of the tag
 * @returns {void}
 */
const adjustForeignAttrs = (run, ns) => {
	for (let i = run.start; i < run.start + run.count; i++) {
		const name = T._attrNames[i];
		if (ns === NS_SVG && SVG_ATTR_ADJUST[name]) {
			T._attrNames[i] = SVG_ATTR_ADJUST[name];
		}
		if (FOREIGN_ATTR_NS[name]) {
			T._attrFlags[i] |= 1;
		}
	}
};

/**
 * Only `definitionurl` is rewritten (in place - the run is consumed only by
 * this tag's element); the camelCase name serializes as itself.
 * @param {Borrowed<AttributeRun>} run the tag's attributes
 * @returns {void}
 */
const adjustMathmlAttrs = (run) => {
	for (let i = run.start; i < run.start + run.count; i++) {
		if (T._attrNames[i] === "definitionurl") {
			T._attrNames[i] = "definitionURL";
		}
	}
};

/**
 * @returns {boolean} whether the parser is parsing template contents
 */
const parsingTemplateContents = () =>
	S._open.some((e) => isHtmlTemplateEl(e)) ||
	(S._fragment !== 0 && isHtmlTemplateEl(S._fragment));
const decode = decodeEntities;

const XML_CHARACTER_REFERENCE_REGEXP = /&#(?:x([\da-fA-F]+)|(\d+));/g;
const XML_LINE_END_REGEXP = /\r\n?/g;
// Characters one parse may expand entities into beyond the source itself, so
// a declaration nesting its references ("billion laughs") stays bounded.
const XML_ENTITY_EXPANSION_BUDGET = 1 << 20;

/**
 * @param {string} match the reference as written
 * @param {string | undefined} hex hexadecimal digits of a character reference
 * @param {string | undefined} decimal decimal digits of a character reference
 * @returns {string} the character, or U+FFFD for one XML does not allow
 */
const xmlCharacterReference = (match, hex, decimal) => {
	const code = Number.parseInt(
		hex === undefined ? /** @type {string} */ (decimal) : hex,
		hex === undefined ? 10 : 16
	);
	return isXmlChar(code) ? String.fromCodePoint(code) : "\uFFFD";
};

/**
 * Decode the character data of XML content.
 * @param {string} value source text, its line ends already folded
 * @returns {string} decoded text
 */
const decodeXmlEntities = (value) =>
	value.includes("&") ? decodeXmlReferences(value, false) : value;

/**
 * Whether an attribute's value may hold a reference (§4.1), which only an `&`
 * opens: resolving one reads the entities declared and the expansion budget left
 * as they stand, where any other value normalizes the same whenever it is read.
 * @param {number} i attribute index
 * @returns {boolean} false when the value, read from the source, holds no `&`
 */
const xmlAttributeMayHoldReference = (i) =>
	// Held as a string: an entity's replacement text, a DTD's default, or no value.
	T._attrValues[i] !== null ||
	xmlSourceHoldsAmpersand(T._attrValueStarts[i], T._attrValueEnds[i]);

/**
 * Whether the source holds an `&` in a range. Ranges are asked about in source
 * order, so the source is searched once per `&` rather than once per range.
 * @param {number} start offset of the range
 * @param {number} end offset past it
 * @returns {boolean} true when an `&` is in `[start, end)`
 */
const xmlSourceHoldsAmpersand = (start, end) => {
	if (S._xmlNextAmpersand < start) {
		const next = S._input.indexOf("&", start);
		S._xmlNextAmpersand = next === -1 ? S._input.length : next;
	}
	return S._xmlNextAmpersand < end;
};

/**
 * Read an attribute-list declaration (§3.3) into `_xmlAttributeDeclarations`.
 * @param {string} input source
 * @param {number} pos offset past `<!ATTLIST`
 * @param {number} end offset of the internal subset's `]`
 * @returns {number} offset past the declaration
 */
const readXmlAttributeListDeclaration = (input, pos, end) => {
	pos = skipXmlWhitespace(input, pos);
	const elementEnd = xmlNameEnd(input, pos);
	const element = input.slice(pos, elementEnd);
	pos = elementEnd;
	while (pos < end) {
		pos = skipXmlWhitespace(input, pos);
		if (pos >= end || input.charCodeAt(pos) === CC_GREATER_THAN) break;
		const nameEnd = xmlNameEnd(input, pos);
		if (nameEnd === pos) break;
		const name = input.slice(pos, nameEnd);
		pos = skipXmlWhitespace(input, nameEnd);
		// AttType: a keyword, an enumeration, or NOTATION and an enumeration.
		let tokenized = true;
		if (input.startsWith("CDATA", pos)) {
			tokenized = false;
			pos += 5;
		} else {
			if (input.startsWith("NOTATION", pos)) {
				pos = skipXmlWhitespace(input, pos + 8);
			}
			if (input.charCodeAt(pos) === 0x28 /* ( */) {
				const close = input.indexOf(")", pos);
				pos = close === -1 || close > end ? end : close + 1;
			} else {
				pos = xmlNameEnd(input, pos);
			}
		}
		pos = skipXmlWhitespace(input, pos);
		/** @type {string | null} */
		let defaultValue = null;
		if (input.startsWith("#FIXED", pos)) {
			pos = skipXmlWhitespace(input, pos + 6);
		} else if (input.charCodeAt(pos) === 0x23 /* # */) {
			pos = xmlNameEnd(input, pos + 1);
		}
		const quote = input.charCodeAt(pos);
		if (quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE) {
			const close = input.indexOf(quote === CC_APOSTROPHE ? "'" : '"', pos + 1);
			if (close === -1 || close > end) return end;
			defaultValue = input.slice(pos + 1, close);
			pos = close + 1;
		}
		if (S._xmlAttributeDeclarations === null) {
			S._xmlAttributeDeclarations = new Map();
		}
		/** @type {MutablyBorrowed<Map<string, XmlAttributeDeclaration> | undefined>} */
		let declarations = S._xmlAttributeDeclarations.get(element);
		if (declarations === undefined) {
			declarations = new Map();
			S._xmlAttributeDeclarations.set(element, declarations);
		}
		// §3.3: the first declaration of an attribute binds it.
		if (!declarations.has(name)) {
			declarations.set(name, { tokenized, defaultValue });
		}
	}
	const close = input.indexOf(">", pos);
	return close === -1 || close > end ? end : close + 1;
};

/**
 * Apply what the DTD declares to a start tag's attribute run: a tokenized type's
 * value is trimmed and its spaces collapsed, and a missing attribute with a
 * default gets one. Both are stored as a spelling `decodeXmlAttribute` reads.
 * @param {MutablyBorrowed<{ start: number, count: number }>} attrs the tag's attribute run, updated in place
 * @param {Borrowed<Map<string, XmlAttributeDeclaration>>} declarations the element's declared attributes
 * @returns {void}
 */
const applyXmlAttributeDeclarations = (attrs, declarations) => {
	const start = attrs.start;
	const count = attrs.count;
	for (let i = start; i < start + count; i++) {
		const declaration = declarations.get(T._attrNames[i]);
		if (declaration === undefined || !declaration.tokenized) continue;
		const value = xmlAttributeValue(i);
		const collapsed = value.replace(/ +/g, " ").replace(/^ | $/g, "");
		if (collapsed !== value) {
			T._attrValues[i] = escapeXmlAttribute(collapsed, '"');
			T._attrFlags[i] |= ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
			setXmlAttributeValue(i, collapsed);
		}
	}
	// By key: an entry is a pair made per declaration and start tag.
	for (const name of declarations.keys()) {
		const declaration = /** @type {XmlAttributeDeclaration} */ (
			declarations.get(name)
		);
		if (declaration.defaultValue === null) continue;
		let present = false;
		for (let i = start; i < start + count; i++) {
			if (T._attrNames[i] === name) {
				present = true;
				break;
			}
		}
		if (present) continue;
		let value = decodeXmlAttribute(declaration.defaultValue);
		if (declaration.tokenized) {
			value = value.replace(/ +/g, " ").replace(/^ | $/g, "");
		}
		// No source offsets: the attribute is the DTD's, not the tag's.
		const index = makeAttr(
			name,
			escapeXmlAttribute(value, '"'),
			-1,
			-1,
			-1,
			-1
		);
		writeSvgAttribute(index, value);
		if (attrs.count === 0) attrs.start = index;
		attrs.count++;
	}
};

/**
 * Read the general entities an internal DTD subset declares (§4.2). A literal's
 * character references are expanded as it is declared; its entity references
 * wait until the entity is used.
 * @param {string} input source
 * @param {number} start offset past the `[`
 * @param {number} end offset of the `]`
 * @returns {void}
 */
const readXmlInternalSubset = (input, start, end) => {
	let pos = start;
	while (pos < end) {
		const cc = input.charCodeAt(pos);
		if (cc === 0x25 /* % */) {
			// §5.1: once a parameter entity went unread, a non-validating processor
			// must not process the declarations after it.
			return;
		}
		if (cc !== CC_LESS_THAN) {
			pos++;
			continue;
		}
		if (input.startsWith("<!--", pos)) {
			const close = input.indexOf("-->", pos + 4);
			pos = close === -1 ? end : close + 3;
			continue;
		}
		if (input.startsWith("<?", pos)) {
			const close = input.indexOf("?>", pos + 2);
			pos = close === -1 ? end : close + 2;
			continue;
		}
		if (input.startsWith("<!ATTLIST", pos)) {
			pos = readXmlAttributeListDeclaration(input, pos + 9, end);
			continue;
		}
		const isEntity = input.startsWith("<!ENTITY", pos);
		let i = skipXmlWhitespace(input, pos + (isEntity ? 8 : 2));
		const parameter = isEntity && input.charCodeAt(i) === 0x25;
		if (parameter) i = skipXmlWhitespace(input, i + 1);
		const nameStart = i;
		const nameEnd = xmlNameEnd(input, i);
		i = skipXmlWhitespace(input, nameEnd);
		const quote = input.charCodeAt(i);
		if (
			isEntity &&
			!parameter &&
			nameEnd !== nameStart &&
			(quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE)
		) {
			const close = input.indexOf(quote === CC_APOSTROPHE ? "'" : '"', i + 1);
			if (close === -1 || close > end) return;
			const name = input.slice(nameStart, nameEnd);
			if (S._xmlEntities === null) S._xmlEntities = new Map();
			// §4.2: the first declaration of a name binds it.
			if (!S._xmlEntities.has(name)) {
				S._xmlEntities.set(
					name,
					input
						.slice(i + 1, close)
						.replace(XML_LINE_END_REGEXP, "\n")
						.replace(XML_CHARACTER_REFERENCE_REGEXP, xmlCharacterReference)
				);
			}
			i = close + 1;
		}
		// The rest of the declaration: skip what it quotes, since a literal may
		// hold a `>`.
		while (i < end) {
			const c = input.charCodeAt(i);
			if (c === CC_GREATER_THAN) break;
			if (c === CC_QUOTATION_MARK || c === CC_APOSTROPHE) {
				const close = input.indexOf(c === CC_APOSTROPHE ? "'" : '"', i + 1);
				i = close === -1 ? end : close + 1;
			} else {
				i++;
			}
		}
		pos = i + 1;
	}
};

/**
 * @returns {HtmlElement} the current node, the open stack's last element (`0` when empty)
 */
const cur = () => {
	const open = S._open;
	return /** @type {HtmlElement} */ (
		open.length > 0 ? open[open.length - 1] : 0
	);
};
/**
 * Remove an element from the middle of the open element stack. A removal that
 * leaves still-open descendants above it breaks the streamed walk whether or
 * not the walk entered the element: it drops off the stack without its subtree
 * ending, so those descendants would be entered under a parent the walk has no
 * open-stack evidence for. Removing the top is just a pop and keeps streaming -
 * which is the common `</form>` after implied end tags.
 * @param {number} index position in `open` to remove
 * @returns {void}
 */
const removeOpenAt = (index) => {
	S._open.splice(index, 1);
	if (S._scopeIndexed > index) S._scopeIndexed = index;
	S._openSpliced = true;
	S._openStackChanged = true;
	if (S._streaming && index < S._open.length) S._streamHalted = true;
};

/**
 * Pop the open element stack. Every pop routes through here so the streamed
 * walk has a single completion point - the HTML analog of the CSS parser's
 * `onRule` sink - instead of being polled once per token.
 * @returns {HtmlElement} the popped element
 */
const popOpen = () => {
	const tree = S;
	const columns = T;
	const el = /** @type {HtmlElement} */ (tree._open.pop());
	if (tree._scopeIndexed > tree._open.length) {
		tree._scopeIndexed = tree._open.length;
	}
	// A parser-inserted element keeps the range it was made with.
	if (columns._nameEnds[el] !== 0) endClosedElement(el);
	// Only mark: an element's end offset is assigned after it is popped, so the
	// walk has to wait for the token to finish.
	tree._openStackChanged = true;
	return el;
};

/**
 * Pop the element the end tag being processed names, which ends where that
 * tag does: the end `popOpen` works out would be replaced by it at once.
 * @returns {HtmlElement} the popped element
 */
const popOpenAtTokenEnd = () => {
	const el = /** @type {HtmlElement} */ (S._open.pop());
	if (S._scopeIndexed > S._open.length) S._scopeIndexed = S._open.length;
	T._ends[el] = S.tokenEnd;
	S._openStackChanged = true;
	return el;
};

/**
 * End a popped element where the token closing it starts, never before its
 * own tag or last child; an end tag naming it moves the end past the tag.
 * Kept out of `popOpen` so that stays small enough to inline into `runMode`.
 * @param {HtmlElement} el the element
 */
const endClosedElement = (el) => {
	// What it holds so far: its start tag, or the end tag a caller just set.
	let end = T._ends[el];
	const at = currentTokenStart();
	if (at > end) end = at;
	const last = T._lastChildren[el];
	if (last !== 0 && T._ends[last] > end) end = T._ends[last];
	T._ends[el] = end;
};

/**
 * @returns {number} where the token being processed starts (the input's end at EOF)
 */
const currentTokenStart = () => {
	const type = S._tok.type;
	if (type === TOKEN_START_TAG || type === TOKEN_END_TAG) {
		return S._tok.pos.start;
	}
	return type === TOKEN_EOF ? S._input.length : S._tok.start;
};

/**
 * @returns {HtmlElement} the adjusted current node: the fragment context alone on the stack, else the current node
 */
const adjustedCurrent = () => {
	const tree = S;
	if (tree._open.length === 1 && tree._fragment) return tree._fragment;
	return cur();
};

/**
 * Appends a node, merging it into the previous sibling when both are text.
 * @param {HtmlNodeRef} parent container
 * @param {HtmlNodeRef} node node to append
 * @returns {void}
 */
const appendTo = (parent, node) => {
	const columns = T;
	const p = effParent(parent);
	const last = columns._lastChildren[p];
	if (
		columns._types[node] === NodeType.Text &&
		last !== 0 &&
		columns._types[last] === NodeType.Text
	) {
		columns._strings[last] += columns._strings[node];
		columns._ends[last] = columns._ends[node];
		return;
	}
	appendChild(p, node);
};

/**
 * @param {HtmlNodeRef} parent container
 * @param {HtmlNodeRef} beforeNode node to insert before (`0` = append)
 * @returns {InsertionPlace} the shared insertion place
 */
const placeAt = (parent, beforeNode) => {
	const tree = S;
	tree._sharedPlace.parent = parent;
	tree._sharedPlace.beforeNode = beforeNode;
	return tree._sharedPlace;
};

/**
 * §13.2.6.1 "appropriate place for inserting a node", the foster-parenting
 * branch: where a node goes when the target is a table context - inside the
 * innermost `<template>` when one stands above the innermost `<table>`, else
 * before that table, and at the root when neither is open.
 * @returns {[HtmlNodeRef, HtmlNodeRef]} the parent and the node to insert before (`0` = append)
 */
const fosterPlace = () => {
	// The innermost of each still open, found in one walk down the stack.
	let lastTemplate = -1;
	let lastTable = -1;
	for (let i = S._open.length - 1; i >= 0; i--) {
		if (namespaceOf(S._open[i]) !== NS_HTML) continue;
		const name = tagNameOf(S._open[i]);
		if (lastTemplate === -1 && name === "template") lastTemplate = i;
		else if (lastTable === -1 && name === "table") lastTable = i;
	}
	if (lastTemplate !== -1 && (lastTable === -1 || lastTemplate > lastTable)) {
		return [S._open[lastTemplate], 0];
	}
	if (lastTable === -1) return [S._open[0], 0];
	const table = S._open[lastTable];
	// No script runs to take an open table out of the tree, so it has a parent:
	// the spec's "no parent node" fallback before the element below it is moot.
	return [T._parents[table], table];
};

// "appropriate place for inserting a node"
/**
 * @returns {InsertionPlace} the appropriate place for inserting a node
 */
const appropriatePlace = () => {
	const target = cur();
	if (
		S.fosterParenting &&
		TABLE_CONTEXT.has(tagNameOf(target)) &&
		namespaceOf(target) === NS_HTML
	) {
		const [parent, beforeNode] = fosterPlace();
		return placeAt(parent, beforeNode);
	}
	return placeAt(target, 0);
};

/**
 * Inserts a node at an insertion place, appending when `beforeNode` is `0`.
 * @param {Borrowed<InsertionPlace>} place where the node goes
 * @param {HtmlNodeRef} node node to insert
 * @returns {void}
 */
const insertAtPlace = (place, node) => {
	const before = place.beforeNode;
	if (before !== 0) {
		const p = effParent(place.parent);
		// Only `fosterPlace` names a `before` (the open table, under `parent`), and
		// text takes `insertCharacters`, so a non-text node goes in before it. The
		// sibling scan stays off the hot path: insert-before is the rare foster one.
		let prev = 0;
		let c = T._firstChildren[p];
		while (c !== 0 && c !== before) {
			prev = c;
			c = T._nextSiblings[c];
		}
		T._parents[node] = p;
		T._nextSiblings[node] = before;
		if (prev === 0) T._firstChildren[p] = node;
		else T._nextSiblings[prev] = node;
		recordFostered(before, node);
	} else {
		appendTo(place.parent, node);
	}
};

/**
 * Remember that `node` was foster parented out of `table`. The parent it landed
 * in is not recorded: the adoption agency can move it elsewhere afterwards, so
 * only the tree answers that.
 * @param {HtmlNodeRef} table the table it was written inside
 * @param {HtmlNodeRef} node the fostered node
 * @returns {void}
 */
const recordFostered = (table, node) => {
	if (S._fosteredLog === null) S._fosteredLog = [];
	S._fosteredLog.push(table, node);
};

/**
 * Inserts a character run at the appropriate place (§13.2.6.1).
 * @param {string} data decoded text
 * @param {number} start source offset of the run
 * @param {number} end source offset past the run
 * @returns {void}
 */
const insertCharacters = (data, start, end) => {
	const tree = S;
	const columns = T;
	const place = appropriatePlace();
	// `skip.text` drops every `Text` node, which construction has already used,
	// so element structure is unaffected. A raw-text element instead records its
	// body end, giving a consumer the span [`tagEnd`, `contentEnd`].
	if (tree.skipText) {
		const p = place.parent;
		if (
			columns._types[p] === NodeType.Element &&
			RAW_TEXT_ELEMENTS.has(tagNameOf(p))
		) {
			columns._contentEnds[p] = end;
		}
		return;
	}
	// Inlined text insert: a run merging into the adjacent text sibling, common
	// with inline formatting, appends the string alone rather than allocating a
	// throwaway node. Mirrors `insertAtPlace` / `appendTo`, `end` included.
	const p = effParent(place.parent);
	const before = place.beforeNode;
	if (before !== 0) {
		// `before` is the open table `fosterPlace` named, under `parent`.
		let prev = 0;
		let c = columns._firstChildren[p];
		while (c !== 0 && c !== before) {
			prev = c;
			c = columns._nextSiblings[c];
		}
		if (prev !== 0 && columns._types[prev] === NodeType.Text) {
			columns._strings[prev] += data;
			return;
		}
		const node = makeTextNode(data, start, end);
		columns._parents[node] = p;
		columns._nextSiblings[node] = before;
		if (prev === 0) columns._firstChildren[p] = node;
		else columns._nextSiblings[prev] = node;
		recordFostered(before, node);
	} else {
		const last = columns._lastChildren[p];
		if (last !== 0 && columns._types[last] === NodeType.Text) {
			columns._strings[last] += data;
			columns._ends[last] = end;
			return;
		}
		appendChild(p, makeTextNode(data, start, end));
	}
};

/**
 * Every insertion mode inserts a processing instruction where it inserts a
 * comment (§13.2.6.4). `skip.comments` drops comments alone.
 * @param {Borrowed<CommentToken | ProcessingInstructionToken>} t comment or processing instruction token
 * @param {Borrowed<InsertionPlace>=} place explicit insertion place
 * @returns {void}
 */
const insertCommentOrProcessingInstruction = (t, place) => {
	const isPi = t.type === TOKEN_PROCESSING_INSTRUCTION;
	if (S._skipComments && !isPi) return;
	const p = place || appropriatePlace();
	insertAtPlace(
		p,
		isPi
			? makeProcessingInstructionNode(t.name, t.data, t.start, t.end)
			: makeCommentNode(t.data, t.start, t.end)
	);
};

/**
 * Inserts an HTML element and pushes it onto the open element stack.
 * @param {string} tagName tag name
 * @param {Borrowed<AttributeRun>} attrs the element's attributes
 * @param {Borrowed<TagPos | null>} pos source position, `null` for a synthesized element
 * @returns {HtmlElement} the inserted element
 */
const insertHtmlElement = (tagName, attrs, pos) => {
	const el = mkEl(tagName, NS_HTML, attrs, pos);
	const place = appropriatePlace();
	insertAtPlace(place, el);
	S._open.push(el);
	return el;
};

/**
 * Inserts a MathML/SVG element and pushes it onto the open element stack.
 * @param {string} tagName tag name
 * @param {number} ns namespace flag (`NS_MATHML`, `NS_SVG`)
 * @param {Borrowed<AttributeRun>} attrs the element's attributes
 * @param {Borrowed<TagPos | null>} pos source position, `null` for a synthesized element
 * @returns {HtmlElement} the inserted element
 */
const insertForeignElement = (tagName, ns, attrs, pos) => {
	const el = mkEl(tagName, ns, attrs, pos);
	const place = appropriatePlace();
	insertAtPlace(place, el);
	S._open.push(el);
	return el;
};

// ---- scopes ----
// Scope "kind" selects which extra elements act as boundaries, as a small int so
// the checks below - several per body tag - allocate no predicate closure.
const SCOPE_DEFAULT = 0;
const SCOPE_BUTTON = 1;
const SCOPE_LIST_ITEM = 2;
/**
 * @param {HtmlElement} el element to test
 * @param {number} kind scope kind (`SCOPE_DEFAULT`, `SCOPE_BUTTON`, `SCOPE_LIST_ITEM`)
 * @returns {boolean} true when the element bounds that scope
 */
const isBoundaryForKind = (el, kind) => {
	if (isScopeBoundary(el)) return true;
	if (namespaceOf(el) !== NS_HTML) return false;
	if (kind === SCOPE_BUTTON) return tagNameOf(el) === "button";
	if (kind === SCOPE_LIST_ITEM) {
		return tagNameOf(el) === "ol" || tagNameOf(el) === "ul";
	}
	return false;
};
/**
 * "have an element in scope": walks the open stack from the top until the
 * named HTML element is found (true) or a scope boundary is hit (false).
 * @param {string} tagName tag name to look for
 * @param {number} kind scope kind (`SCOPE_DEFAULT`, `SCOPE_BUTTON`, `SCOPE_LIST_ITEM`)
 * @returns {boolean} true when the element is in that scope
 */
const hasNameInScope = (tagName, kind) => {
	const tree = S;
	const columns = T;
	// `open[0]` is the `<html>` element, a boundary for every kind of scope.
	const open = tree._open;
	const flags = columns._flags;
	const strings = columns._strings;
	for (let i = open.length - 1; i > 0; i--) {
		const el = open[i];
		const f = flags[el];
		if ((f & NS_MASK) === NS_HTML && strings[el] === tagName) {
			return true;
		}
		if ((f & FLAG_SCOPE_BOUNDARY) !== 0) return false;
		if (kind !== SCOPE_DEFAULT && isBoundaryForKind(el, kind)) return false;
	}
	return false;
};
/**
 * @param {string} tagName tag name to look for
 * @returns {boolean} true when the element is in scope
 */
const inScope = (tagName) => hasNameInScope(tagName, SCOPE_DEFAULT);
/**
 * @param {string} tagName tag name to look for
 * @returns {boolean} true when the element is in button scope
 */
const inButtonScope = (tagName) =>
	tagName === "p" ? pInButtonScope() : hasNameInScope(tagName, SCOPE_BUTTON);
/**
 * "have a `p` element in button scope", asked before most block start tags:
 * kept from the positions of the open `p`s and boundaries rather than a walk
 * of the stack, so deep nesting parses in linear time.
 * @returns {boolean} true when an HTML `p` is in button scope
 */
const pInButtonScope = () => {
	const tree = S;
	const columns = T;
	const open = tree._open;
	/** @type {MutablyBorrowed<number[]>} */
	const ps = tree._openPs;
	/** @type {MutablyBorrowed<number[]>} */
	const bounds = tree._openButtonBounds;
	const from = tree._scopeIndexed;
	// Entries from `from` up name elements popped or moved since last asked.
	while (ps.length > 0 && ps[ps.length - 1] >= from) ps.pop();
	while (bounds.length > 0 && bounds[bounds.length - 1] >= from) bounds.pop();
	const flags = columns._flags;
	const strings = columns._strings;
	for (let i = from; i < open.length; i++) {
		const el = open[i];
		const f = flags[el];
		const html = (f & NS_MASK) === NS_HTML;
		// `open[0]` is the `<html>` element, a boundary for every kind of scope.
		if (i === 0) {
			bounds.push(i);
		} else if (html && strings[el] === "p") {
			ps.push(i);
		} else if (
			(f & FLAG_SCOPE_BOUNDARY) !== 0 ||
			(html && strings[el] === "button")
		) {
			bounds.push(i);
		}
	}
	tree._scopeIndexed = open.length;
	return (
		ps.length > 0 &&
		(bounds.length === 0 || ps[ps.length - 1] > bounds[bounds.length - 1])
	);
};
/**
 * @param {string} tagName tag name to look for
 * @returns {boolean} true when the element is in list item scope
 */
const inListItemScope = (tagName) => hasNameInScope(tagName, SCOPE_LIST_ITEM);
/**
 * @param {HtmlElement} target element to look for
 * @returns {boolean} true when that element itself is in scope
 */
const inScopeEl = (target) => {
	// `open[0]` is the `<html>` element, a scope boundary and never the target.
	for (let i = S._open.length - 1; i > 0; i--) {
		const el = S._open[i];
		if (el === target) return true;
		if (isScopeBoundary(el)) return false;
	}
	return false;
};
/**
 * @overload
 * @param {string} target a single tag name, the common case
 * @returns {boolean} true when it is in table scope
 */
/**
 * @overload
 * @param {Set<string>} target a set of names
 * @returns {boolean} true when one of them is in table scope
 */
/**
 * @param {Borrowed<string | Set<string>>} target a single tag name (the common case) or a set of names
 * @returns {boolean} true when one of them is in table scope
 */
const inTableScope = (target) => {
	const set = typeof target === "string" ? null : target;
	// `open[0]` is the `<html>` element, which stops a table scope walk.
	for (let i = S._open.length - 1; i > 0; i--) {
		const el = S._open[i];
		if (namespaceOf(el) === NS_HTML) {
			if (set ? set.has(tagNameOf(el)) : tagNameOf(el) === target) {
				return true;
			}
			if (TABLE_SCOPE_STOP.has(tagNameOf(el))) return false;
		}
	}
	return false;
};
/**
 * Pops the elements whose end tags are implied.
 * @param {string=} except a tag name to leave open
 * @returns {void}
 */
const generateImpliedEndTags = (except = "") => {
	const tree = S;
	const columns = T;
	const open = tree._open;
	const flags = columns._flags;
	const strings = columns._strings;
	while (open.length) {
		const el = open[open.length - 1];
		const name = strings[el];
		if (
			(flags[el] & NS_MASK) === NS_HTML &&
			(tagKind(name) & KIND_IMPLIED) !== 0 &&
			name !== except
		) {
			popOpen();
		} else {
			break;
		}
	}
};
/**
 * Pops the elements whose end tags are implied, thoroughly.
 * @returns {void}
 */
const generateImpliedEndTagsThorough = () => {
	while (S._open.length) {
		const el = cur();
		if (namespaceOf(el) === NS_HTML && IMPLIED_THOROUGH.has(tagNameOf(el))) {
			popOpen();
		} else {
			break;
		}
	}
};

// ---- active formatting elements ----

/**
 * `splice` allocates an array for the removed element on every call; the list
 * is short, so shifting in place is both cheaper and allocation-free.
 * @param {number} i position in `afe` to remove
 * @returns {void}
 */
const afeRemoveAt = (i) => {
	const last = S._afe.length - 1;
	for (let k = i; k < last; k++) S._afe[k] = S._afe[k + 1];
	S._afe.pop();
};
/**
 * Pushes a formatting element, applying the "Noah's Ark" clause: a third
 * equal entry since the last marker drops the earliest of them.
 * @param {HtmlElement} el formatting element to push
 * @returns {void}
 */
const pushAfe = (el) => {
	let count = 0;
	for (let i = S._afe.length - 1; i >= 0; i--) {
		const e = S._afe[i];
		if (e === AFE_MARKER) break;
		if (
			tagNameOf(e) === tagNameOf(el) &&
			namespaceOf(e) === namespaceOf(el) &&
			sameAttrs(e, el)
		) {
			count++;
			if (count === 3) {
				afeRemoveAt(i);
				break;
			}
		}
	}
	S._afe.push(el);
};
/**
 * Pushes a marker onto the active formatting elements.
 * @returns {void}
 */
const insertMarker = () => {
	S._afe.push(AFE_MARKER);
};
/**
 * Clears the active formatting elements up to the last marker.
 * @returns {void}
 */
const clearAfeToMarker = () => {
	while (S._afe.length) {
		if (S._afe.pop() === AFE_MARKER) break;
	}
};
/**
 * Reconstructs the active formatting elements.
 * @returns {void}
 */
const reconstructAfe = () => {
	if (S._afe.length === 0) return;
	let i = S._afe.length - 1;
	if (S._afe[i] === AFE_MARKER || S._open.includes(S._afe[i])) return;
	while (i > 0) {
		i--;
		if (S._afe[i] === AFE_MARKER || S._open.includes(S._afe[i])) {
			i++;
			break;
		}
	}
	for (; i < S._afe.length; i++) {
		const e = S._afe[i];
		// §13.2.6.4.7 gives `a` and `nobr` a start-tag rule of their own; every other
		// formatting element re-nests as written.
		S._printFromSource = true;
		const el = mkEl(tagNameOf(e), namespaceOf(e), cloneAttrs(e), null);
		const place = appropriatePlace();
		insertAtPlace(place, el);
		S._open.push(el);
		S._afe[i] = el;
	}
};

// ---- close p ----
/**
 * @returns {void}
 */
const closePElement = () => {
	generateImpliedEndTags("p");
	if (!isHtmlNamed(cur(), "p")) {
		treeError("unexpected-end-tag", /** @type {Token} */ (S._tok));
	}
	// pop until a p has been popped
	const endTag = S._tok.type === TOKEN_END_TAG;
	while (S._open.length) {
		const el = S._open[S._open.length - 1];
		if (namespaceOf(el) === NS_HTML && tagNameOf(el) === "p") {
			if (endTag) popOpenAtTokenEnd();
			else popOpen();
			break;
		}
		popOpen();
	}
};

/**
 * Pops the open element stack through the named HTML element.
 * @param {string} tagName tag name to pop through
 * @returns {void}
 */
const popUntil = (tagName) => {
	const tree = S;
	const columns = T;
	const endTag = tree._tok.type === TOKEN_END_TAG;
	const open = tree._open;
	const flags = columns._flags;
	const strings = columns._strings;
	while (open.length) {
		const el = open[open.length - 1];
		if ((flags[el] & NS_MASK) === NS_HTML && strings[el] === tagName) {
			if (endTag) popOpenAtTokenEnd();
			else popOpen();
			break;
		}
		popOpen();
	}
};
/**
 * Pops the open element stack through the first of the named HTML elements.
 * @param {Borrowed<Set<string>>} set tag names to pop through
 * @returns {void}
 */
const popUntilOneOf = (set) => {
	const endTag = S._tok.type === TOKEN_END_TAG;
	while (S._open.length) {
		const el = S._open[S._open.length - 1];
		if (namespaceOf(el) === NS_HTML && set.has(tagNameOf(el))) {
			if (endTag) popOpenAtTokenEnd();
			else popOpen();
			break;
		}
		popOpen();
	}
};

// ---- reset insertion mode appropriately ----
/**
 * @returns {void}
 */
const resetInsertionMode = () => {
	let last = false;
	for (let i = S._open.length - 1; i >= 0; i--) {
		let node = S._open[i];
		if (i === 0) {
			last = true;
			if (S._fragment) node = S._fragment;
		}
		const tn = tagNameOf(node);
		if (namespaceOf(node) === NS_HTML) {
			if ((tn === "td" || tn === "th") && !last) {
				S.mode = MODE_IN_CELL;
				return;
			}
			if (tn === "tr") {
				S.mode = MODE_IN_ROW;
				return;
			}
			if (TBODY_GROUP.has(tn)) {
				S.mode = MODE_IN_TABLE_BODY;
				return;
			}
			if (tn === "caption") {
				S.mode = MODE_IN_CAPTION;
				return;
			}
			if (tn === "colgroup") {
				S.mode = MODE_IN_COLUMN_GROUP;
				return;
			}
			if (tn === "table") {
				S.mode = MODE_IN_TABLE;
				return;
			}
			if (tn === "template") {
				S.mode = S._templateModes[S._templateModes.length - 1];
				return;
			}
			if (tn === "head" && !last) {
				S.mode = MODE_IN_HEAD;
				return;
			}
			if (tn === "body") {
				S.mode = MODE_IN_BODY;
				return;
			}
			if (tn === "frameset") {
				S.mode = MODE_IN_FRAMESET;
				return;
			}
			if (tn === "html") {
				S.mode = S.head ? MODE_AFTER_HEAD : MODE_BEFORE_HEAD;
				return;
			}
		}
		if (last) {
			S.mode = MODE_IN_BODY;
			return;
		}
	}
};

// ---------- token processing ----------
/**
 * Splits a character token's leading whitespace; per the spec each character
 * is its own token, so a mixed run can straddle a mode change.
 * @param {Borrowed<CharToken>} t character token
 * @param {boolean} insert whether to insert the leading whitespace
 * @returns {CharToken | null} the non-whitespace remainder, `null` when the token was all whitespace
 */
const leadingWs = (t, insert) => {
	const m = /^[\t\n\f\r ]+/.exec(t.data);
	const ws = m ? m[0] : "";
	// `t.data` is decoded and the offsets are raw, so counting one in the other
	// lines up only where decoding changed no length. Otherwise the whole span is
	// kept: too wide is harmless, too narrow names source that is not this text.
	const aligned = t.end - t.start === t.data.length;
	if (ws && insert) {
		insertCharacters(ws, t.start, aligned ? t.start + ws.length : t.end);
	}
	if (ws.length === t.data.length) return null;
	return {
		...t,
		data: t.data.slice(ws.length),
		start: aligned ? t.start + ws.length : t.start
	};
};

/**
 * Report a tree-construction parse error at a token, named as html5lib-python
 * names it, since WHATWG names only the tokenizer's.
 * @param {string} code parse-error code (kebab-case)
 * @param {Borrowed<Token>} t the token being processed
 * @returns {void}
 */
const treeError = (code, t) => {
	if (S._parseError === undefined) return;
	const type = t.type;
	if (type === TOKEN_START_TAG || type === TOKEN_END_TAG) {
		S._parseError(S._input, code, t.pos.start, t.pos.end, "warning");
	} else if (type === TOKEN_EOF) {
		const end = S._input.length;
		S._parseError(S._input, code, end, end, "warning");
	} else {
		S._parseError(S._input, code, t.start, t.end, "warning");
	}
};

/**
 * @param {Borrowed<Token>} t a token that is no DOCTYPE where one was expected
 * @returns {void}
 */
const expectedDoctype = (t) => {
	// §13.2.6.4.1: an `<iframe srcdoc>` document may leave its doctype out.
	if (S._parseError === undefined || S._srcdocDocument) return;
	const type = t.type;
	treeError(
		type === TOKEN_START_TAG
			? "expected-doctype-but-got-start-tag"
			: type === TOKEN_END_TAG
				? "expected-doctype-but-got-end-tag"
				: type === TOKEN_EOF
					? "expected-doctype-but-got-eof"
					: "expected-doctype-but-got-chars",
		t
	);
};

/**
 * Runs one token through tree construction (§13.2.6).
 * @param {Borrowed<Token>} t token to process
 * @returns {void}
 */
const process = (t) => {
	// Track the current token's end so explicit closes can set element `.end`.
	// Dispatch on `type` instead of the `in` operator, which goes megamorphic
	// across the token union and shows up on the per-token hot path.
	const ty = t.type;
	if (ty === TOKEN_START_TAG || ty === TOKEN_END_TAG) S.tokenEnd = t.pos.end;
	else if (ty !== TOKEN_EOF) S.tokenEnd = t.end;
	// foreign content dispatch
	const ac = adjustedCurrent();
	const useForeign =
		S._open.length > 0 &&
		ac !== 0 &&
		namespaceOf(ac) !== NS_HTML &&
		ty !== TOKEN_EOF &&
		shouldUseForeignRules(ac, t);
	if (useForeign) {
		foreignContent(t);
		return;
	}
	runMode(t);
};

/**
 * XML has no insertion modes: elements are appended to the current element
 * and an end tag closes the element with the same case-sensitive name.
 * @param {MutablyBorrowed<Token>} t token to process
 * @returns {void}
 */
const processXml = (t) => {
	const ty = t.type;
	// `tokenizeXml` reports no end-of-file token, so every token has a range.
	if (S._xmlEntityRangeStart !== -1) {
		if (ty === TOKEN_START_TAG || ty === TOKEN_END_TAG) {
			t.pos.start = S._xmlEntityRangeStart;
			t.pos.end = S._xmlEntityRangeEnd;
			t.pos.tagEnd = S._xmlEntityRangeEnd;
			t.pos.nameEnd = 0;
		} else {
			const located = /** @type {CharToken} */ (t);
			located.start = S._xmlEntityRangeStart;
			located.end = S._xmlEntityRangeEnd;
		}
	}
	S.tokenEnd =
		ty === TOKEN_START_TAG || ty === TOKEN_END_TAG
			? t.pos.end
			: /** @type {CharToken} */ (t).end;
	if (ty === TOKEN_CHAR) {
		if (S._open.length === 0) return;
		insertCharacters(t.data, t.start, t.end);
		return;
	}
	if (ty === TOKEN_COMMENT || ty === TOKEN_PROCESSING_INSTRUCTION) {
		insertCommentOrProcessingInstruction(
			t,
			S._open.length === 0 ? { parent: S._doc, beforeNode: 0 } : undefined
		);
		return;
	}
	if (ty === TOKEN_DOCTYPE) {
		// One the input ran out in would hold the end tags printed after it, so
		// inside an element it is dropped, as a tag the input ends in is.
		if (!S._skipDoctype && (!t.forceQuirks || S._open.length === 0)) {
			const dt = makeNode(NodeType.Doctype, t.start, t.end);
			T._strings[dt] = t.name;
			S._doctypePublicId = t.publicId;
			S._doctypeSystemId = t.systemId;
			S._doctypePublicStart = t.publicStart;
			S._doctypePublicEnd = t.publicEnd;
			S._doctypeSystemStart = t.systemStart;
			S._doctypeSystemEnd = t.systemEnd;
			// One inside an element stays where it stands, as text outside the root does.
			appendChild(S._open.length === 0 ? S._doc : cur(), dt);
		}
		return;
	}
	if (ty === TOKEN_START_TAG) {
		if (S._xmlAttributeDeclarations !== null) {
			const declarations = S._xmlAttributeDeclarations.get(t.name);
			if (declarations !== undefined) {
				applyXmlAttributeDeclarations(t.attrs, declarations);
			}
		}
		// A source tag without an `&` holds no reference to resolve now. Its other
		// values are a DTD's, resolved already, or empty.
		if (
			S._xmlEntityRangeStart !== -1 ||
			xmlSourceHoldsAmpersand(t.pos.start, t.pos.end)
		) {
			for (let i = t.attrs.start; i < t.attrs.start + t.attrs.count; i++) {
				if (xmlAttributeMayHoldReference(i)) xmlAttributeValue(i);
			}
		}
		const el = mkEl(t.name, NS_XML, t.attrs, t.pos);
		if (t.selfClosing) T._flags[el] |= FLAG_SELF_CLOSING;
		// An element merges with no sibling, and XML has no template contents.
		appendChild(S._open.length === 0 ? S._doc : cur(), el);
		if (!t.selfClosing) S._open.push(el);
		return;
	}
	// An end tag, the one kind left. A misnested one closes the element it names
	// and the ones opened inside it; one naming no open element is dropped.
	const end = /** @type {EndTagToken} */ (t);
	for (let i = S._open.length - 1; i >= 0; i--) {
		if (tagNameOf(S._open[i]) !== end.name) continue;
		while (S._open.length > i + 1) popOpen();
		popOpenAtTokenEnd();
		return;
	}
};

/**
 * @param {HtmlElement} ac adjusted current node, a foreign element
 * @param {Borrowed<Token>} t token to process
 * @returns {boolean} true when the token follows the foreign content rules
 */
const shouldUseForeignRules = (ac, t) => {
	if (t.type === TOKEN_START_TAG) {
		if (
			mathmlTextIntegrationPoint(ac) &&
			t.name !== "mglyph" &&
			t.name !== "malignmark"
		) {
			return false;
		}
		if (
			namespaceOf(ac) === NS_MATHML &&
			tagNameOf(ac) === "annotation-xml" &&
			t.name === "svg"
		) {
			return false;
		}
		if (htmlIntegrationPoint(ac)) return false;
		return true;
	}
	if (t.type === TOKEN_CHAR) {
		if (mathmlTextIntegrationPoint(ac)) return false;
		if (htmlIntegrationPoint(ac)) return false;
		return true;
	}
	if (t.type === TOKEN_END_TAG) return true;
	// A DOCTYPE, which every mode a foreign element is open in ignores, as the
	// foreign content rules do.
	return isCommentOrProcessingInstruction(t);
};

/**
 * "in foreign content" rules (§13.2.6.5).
 * @param {Borrowed<Token>} t token to process
 * @returns {void}
 */
const foreignContent = (t) => {
	if (t.type === TOKEN_CHAR) {
		if (S.inputHasNul && S._parseError !== undefined) nulErrors(t);
		const data = S.inputHasNul ? t.data.replace(/\0/g, "\uFFFD") : t.data;
		insertCharacters(data, t.start, t.end);
		// eslint-disable-next-line no-control-regex
		if (/[^\t\n\f\r \u0000]/.test(t.data)) S.framesetOk = false;
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_START_TAG) {
		const acn = namespaceOf(adjustedCurrent());
		if (
			FOREIGN_BREAKOUT.has(t.name) ||
			(t.name === "font" && hasFontBreakoutAttr(t.attrs))
		) {
			treeError("unexpected-html-element-in-foreign-content", t);
			// pop until integration point / html / mathml-text-integration
			while (S._open.length > 1) {
				const c = cur();
				if (
					namespaceOf(c) === NS_HTML ||
					mathmlTextIntegrationPoint(c) ||
					htmlIntegrationPoint(c)
				) {
					break;
				}
				popOpen();
			}
			runMode(t);
			return;
		}
		const ns = acn;
		let name = t.name;
		const attrs = t.attrs;
		if (ns === NS_SVG) {
			name = adjustSvgTag(name);
		}
		if (ns === NS_MATHML) {
			adjustMathmlAttrs(attrs);
		}
		adjustForeignAttrs(attrs, ns);
		insertForeignElement(name, ns, attrs, t.pos);
		if (t.selfClosing) {
			popOpen();
			S.selfClosingAcknowledged = true;
		}
		return;
	}
	// Only an end tag is left: `shouldUseForeignRules` keeps a DOCTYPE out.
	const name = /** @type {EndTagToken} */ (t).name;
	if (
		name === "script" &&
		tagNameOf(cur()) === "script" &&
		namespaceOf(cur()) === NS_SVG
	) {
		popOpenAtTokenEnd();
		return;
	}
	// `</p>` and `</br>` break out: pop foreign elements up to the
	// nearest HTML element or integration point, then process in HTML.
	if (name === "p" || name === "br") {
		treeError("unexpected-html-element-in-foreign-content", t);
		while (
			S._open.length > 1 &&
			namespaceOf(cur()) !== NS_HTML &&
			!mathmlTextIntegrationPoint(cur()) &&
			!htmlIntegrationPoint(cur())
		) {
			popOpen();
		}
		runMode(t);
		return;
	}
	// any other end tag
	let i = S._open.length - 1;
	let node = S._open[i];
	if (asciiLowercase(tagNameOf(node)) !== name) {
		treeError("unexpected-end-tag", t);
	}
	while (i >= 0) {
		node = S._open[i];
		if (i === 0) return;
		if (
			namespaceOf(node) !== NS_HTML &&
			asciiLowercase(tagNameOf(node)) === name
		) {
			while (S._open.length > i) popOpen();
			T._ends[node] = S.tokenEnd;
			return;
		}
		i--;
		if (S._open[i] && namespaceOf(S._open[i]) === NS_HTML) {
			runMode(t);
			return;
		}
	}
};

// ---------- adoption agency algorithm ----------
/**
 * Adoption agency algorithm (§13.2.6.4.7).
 * @param {string} subject tag name of the end tag being handled
 * @param {Borrowed<TagPos | null>} pos source position of that end tag
 * @returns {boolean} false when the caller must fall back to "any other end tag"
 */
const adoptionAgency = (subject, pos) => {
	// step 1
	const c = cur();
	if (
		namespaceOf(c) === NS_HTML &&
		tagNameOf(c) === subject &&
		!S._afe.includes(c)
	) {
		popOpen();
		return true;
	}
	let outer = 0;
	while (outer < 8) {
		outer++;
		// find formatting element
		let fmtIdx = -1;
		for (let i = S._afe.length - 1; i >= 0; i--) {
			if (S._afe[i] === AFE_MARKER) {
				if (afeNameBelowMarker(i, subject)) S._printFromSource = true;
				break;
			}
			if (
				tagNameOf(S._afe[i]) === subject &&
				namespaceOf(S._afe[i]) === NS_HTML
			) {
				fmtIdx = i;
				break;
			}
		}
		if (fmtIdx === -1) return false; // act as any other end tag
		const fmt = S._afe[fmtIdx];
		const openIdx = S._open.indexOf(fmt);
		if (openIdx === -1) {
			treeError("adoption-agency-1.2", /** @type {Token} */ (S._tok));
			afeRemoveAt(fmtIdx);
			return true;
		}
		if (!inScopeEl(fmt)) {
			treeError("adoption-agency-4.4", /** @type {Token} */ (S._tok));
			return true;
		}
		if (fmt !== cur()) {
			treeError("adoption-agency-1.3", /** @type {Token} */ (S._tok));
		}
		// step: furthest block
		let furthestIdx = -1;
		for (let i = openIdx + 1; i < S._open.length; i++) {
			if (isSpecial(S._open[i])) {
				furthestIdx = i;
				break;
			}
		}
		if (furthestIdx === -1) {
			while (S._open.length > openIdx) {
				T._ends[S._open[S._open.length - 1]] = S.tokenEnd;
				popOpen();
			}
			afeRemoveAt(fmtIdx);
			return true;
		}
		const furthest = S._open[furthestIdx];
		const commonAncestor = S._open[openIdx - 1];
		let bookmark = fmtIdx;
		let node = furthest;
		let lastNode = furthest;
		let nodeIdx = furthestIdx;
		let inner = 0;
		while (true) {
			inner++;
			nodeIdx--;
			node = S._open[nodeIdx];
			if (node === fmt) break;
			let nodeAfeIdx = S._afe.indexOf(node);
			if (inner > 3 && nodeAfeIdx !== -1) {
				afeRemoveAt(nodeAfeIdx);
				if (nodeAfeIdx < bookmark) bookmark--;
				nodeAfeIdx = -1;
			}
			if (nodeAfeIdx === -1) {
				removeOpenAt(nodeIdx);
				continue;
			}
			// create clone
			const clone = mkEl(
				tagNameOf(node),
				namespaceOf(node),
				cloneAttrs(node),
				null
			);
			S._afe[nodeAfeIdx] = clone;
			S._open[nodeIdx] = clone;
			node = clone;
			if (lastNode === furthest) bookmark = nodeAfeIdx + 1;
			// append lastNode to node
			detach(lastNode);
			appendTo(node, lastNode);
			lastNode = node;
		}
		// insert lastNode into common ancestor (with foster parenting)
		detach(lastNode);
		const place = placeForCommonAncestor(commonAncestor);
		insertAtPlace(place, lastNode);
		// create element for fmt token, take children of furthest
		S._printFromSource = true;
		const cloneFmt = mkEl(
			tagNameOf(fmt),
			namespaceOf(fmt),
			cloneAttrs(fmt),
			null
		);
		// Take the direct children of `furthest`; a template's content fragment
		// stays put. A declarative shadow root is not one of them - the engine took
		// it out of the tree on attaching, so it stays with its host.
		let k = T._firstChildren[furthest];
		T._firstChildren[furthest] = 0;
		T._lastChildren[furthest] = 0;
		while (k !== 0) {
			const next = T._nextSiblings[k];
			T._nextSiblings[k] = 0;
			T._parents[k] = 0;
			appendTo((T._flags[k] & FLAG_SHADOW_ROOT) === 0 ? cloneFmt : furthest, k);
			k = next;
		}
		appendTo(furthest, cloneFmt);
		// remove fmt from afe, insert clone at bookmark; the inner loop removes only
		// entries other than fmt, so it is still in both lists
		const curFmtIdx = S._afe.indexOf(fmt);
		afeRemoveAt(curFmtIdx);
		if (curFmtIdx < bookmark) bookmark--;
		S._afe.splice(bookmark, 0, cloneFmt);
		// remove fmt from open, insert clone below furthest
		removeOpenAt(S._open.indexOf(fmt));
		const newFurthestIdx = S._open.indexOf(furthest);
		S._open.splice(newFurthestIdx + 1, 0, cloneFmt);
		if (S._scopeIndexed > newFurthestIdx + 1) {
			S._scopeIndexed = newFurthestIdx + 1;
		}
		S._openSpliced = true;
		S._openStackChanged = true;
	}
	return true;
};

/**
 * @param {HtmlElement} commonAncestor common ancestor node of the adoption agency
 * @returns {InsertionPlace} where the moved node goes
 */
const placeForCommonAncestor = (commonAncestor) => {
	if (
		TABLE_CONTEXT.has(tagNameOf(commonAncestor)) &&
		namespaceOf(commonAncestor) === NS_HTML
	) {
		// The same place `appropriatePlace` fosters to, spelled as its own object:
		// the adoption agency holds this one while it moves nodes about, so the
		// shared one would be overwritten under it.
		const [parent, beforeNode] = fosterPlace();
		return { parent, beforeNode };
	}
	return { parent: commonAncestor, beforeNode: 0 };
};

/**
 * Unlinks a node from its parent so it can be inserted again.
 * @param {HtmlNodeRef} node node to detach
 * @returns {void}
 */
const detach = (node) => {
	const p = T._parents[node];
	if (p === 0) return;
	// A node with a parent is in that parent's child list: the walk finds it.
	let prev = 0;
	let c = T._firstChildren[p];
	while (c !== 0 && c !== node) {
		prev = c;
		c = T._nextSiblings[c];
	}
	if (prev === 0) T._firstChildren[p] = T._nextSiblings[node];
	else T._nextSiblings[prev] = T._nextSiblings[node];
	if (T._lastChildren[p] === node) T._lastChildren[p] = prev;
	T._nextSiblings[node] = 0;
	T._parents[node] = 0;
};

// ---------- insertion modes ----------

/** @type {Record<string, (t: Token) => void>} */
const modes = {};

/**
 * Dispatches the current insertion mode. An integer switch keeps each
 * `modes.x(t)` call site monomorphic, where `modes[mode]` would not.
 * @param {Borrowed<Token>} t token to process
 * @returns {void}
 */
const runMode = (t) => {
	switch (S.mode) {
		case MODE_IN_BODY:
			return modes.inBody(t);
		case MODE_TEXT:
			return modes.text(t);
		case MODE_IN_CELL:
			return modes.inCell(t);
		case MODE_IN_ROW:
			return modes.inRow(t);
		case MODE_IN_TABLE_BODY:
			return modes.inTableBody(t);
		case MODE_IN_TABLE:
			return modes.inTable(t);
		case MODE_IN_TABLE_TEXT:
			return modes.inTableText(t);
		case MODE_IN_CAPTION:
			return modes.inCaption(t);
		case MODE_IN_COLUMN_GROUP:
			return modes.inColumnGroup(t);
		case MODE_IN_TEMPLATE:
			return modes.inTemplate(t);
		case MODE_IN_HEAD:
			return modes.inHead(t);
		case MODE_IN_HEAD_NOSCRIPT:
			return modes.inHeadNoscript(t);
		case MODE_AFTER_HEAD:
			return modes.afterHead(t);
		case MODE_BEFORE_HEAD:
			return modes.beforeHead(t);
		case MODE_BEFORE_HTML:
			return modes.beforeHtml(t);
		case MODE_INITIAL:
			return modes.initial(t);
		case MODE_AFTER_BODY:
			return modes.afterBody(t);
		case MODE_AFTER_AFTER_BODY:
			return modes.afterAfterBody(t);
		case MODE_IN_FRAMESET:
			return modes.inFrameset(t);
		case MODE_AFTER_FRAMESET:
			return modes.afterFrameset(t);
		// MODE_AFTER_AFTER_FRAMESET - every mode is enumerated, so the last
		// one is the `default` (also satisfies exhaustiveness linting).
		default:
			return modes.afterAfterFrameset(t);
	}
};

modes.initial = (t) => {
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, false);
		if (!r) return;
		expectedDoctype(r);
		S._quirks = !S._srcdocDocument;
		S.mode = MODE_BEFORE_HTML;
		process(r);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t, { parent: S._doc, beforeNode: 0 });
		return;
	}
	if (t.type === TOKEN_DOCTYPE) {
		// `skip.doctype` drops the node only; quirks detection below is unaffected.
		if (!S._skipDoctype) {
			const dt = makeNode(NodeType.Doctype, t.start, t.end);
			T._strings[dt] = t.name;
			// At most one doctype node is ever inserted (later doctype tokens
			// are ignored), so its ids live in two per-parse scalars.
			S._doctypePublicId = t.publicId;
			S._doctypeSystemId = t.systemId;
			S._doctypePublicStart = t.publicStart;
			S._doctypePublicEnd = t.publicEnd;
			S._doctypeSystemStart = t.systemStart;
			S._doctypeSystemEnd = t.systemEnd;
			appendChild(S._doc, dt);
		}
		if (
			t.name !== "html" ||
			t.publicId !== null ||
			(t.systemId !== null && t.systemId !== "about:legacy-compat")
		) {
			treeError("unknown-doctype", t);
		}
		S._quirks =
			!S._srcdocDocument &&
			(t.forceQuirks || isQuirky(t.name, t.publicId, t.systemId));
		S._quirksDisputed =
			!S._srcdocDocument &&
			!t.forceQuirks &&
			t.name === "html" &&
			isDisputedDoctype(t.publicId, t.systemId);
		S.mode = MODE_BEFORE_HTML;
		return;
	}
	expectedDoctype(t);
	S._quirks = !S._srcdocDocument;
	S.mode = MODE_BEFORE_HTML;
	process(t);
};

modes.beforeHtml = (t) => {
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t, { parent: S._doc, beforeNode: 0 });
		return;
	}
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, false);
		if (!r) return;
		t = r;
	}
	if (t.type === TOKEN_START_TAG && t.name === "html") {
		const el = mkEl("html", NS_HTML, t.attrs, t.pos);
		appendChild(S._doc, el);
		S._open.push(el);
		S.mode = MODE_BEFORE_HEAD;
		return;
	}
	if (t.type === TOKEN_END_TAG && !HEAD_BODY_HTML_BR.has(t.name)) {
		return treeError("unexpected-end-tag-before-html", t);
	}
	const el = mkEl("html", NS_HTML, EMPTY_ATTRS, null);
	appendChild(S._doc, el);
	S._open.push(el);
	S.mode = MODE_BEFORE_HEAD;
	process(t);
};

modes.beforeHead = (t) => {
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, false);
		if (!r) return;
		t = r;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_START_TAG && t.name === "head") {
		S.head = insertHtmlElement("head", t.attrs, t.pos);
		S.mode = MODE_IN_HEAD;
		return;
	}
	if (t.type === TOKEN_END_TAG && !HEAD_BODY_HTML_BR.has(t.name)) {
		return treeError("end-tag-after-implied-root", t);
	}
	S.head = insertHtmlElement("head", EMPTY_ATTRS, null);
	S.mode = MODE_IN_HEAD;
	process(t);
};

modes.inHead = (t) => {
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, true);
		if (!r) return;
		popOpen();
		S.mode = MODE_AFTER_HEAD;
		process(r);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG) {
		if (t.name === "html") return modes.inBody(t);
		if (HEAD_VOID_ELEMENTS.has(t.name)) {
			insertHtmlElement(t.name, t.attrs, t.pos);
			popOpen();
			return;
		}
		if (t.name === "title") {
			genericRcdata(t);
			return;
		}
		if (NOFRAMES_STYLE_NOSCRIPT.has(t.name)) {
			if (t.name === "noscript" && !S._scripting) {
				insertHtmlElement("noscript", t.attrs, t.pos);
				S.mode = MODE_IN_HEAD_NOSCRIPT;
				return;
			}
			genericRawtext(t);
			return;
		}
		if (t.name === "script") {
			genericRawtext(t);
			return;
		}
		if (t.name === "template") {
			insertHtmlElement("template", t.attrs, t.pos);
			insertMarker();
			S.framesetOk = false;
			S.mode = MODE_IN_TEMPLATE;
			S._templateModes.push(MODE_IN_TEMPLATE);
			const el = cur();
			const fragment = makeNode(NodeType.DocumentFragment, 0, 0);
			T._strings[fragment] = "";
			// Parent link so the iterative walk can ascend out of the content.
			T._parents[fragment] = el;
			T._contentEnds[el] = fragment;
			T._flags[el] |= FLAG_HAS_TEMPLATE;
			// The engine attaches this content to the parent as a shadow root and
			// drops the template from the tree; the one thing that leaves behind is
			// that the tree construction can no longer move it away from its host.
			const host = T._parents[el];
			const shadowRootMode = findAttr(
				t.attrs.start,
				t.attrs.count,
				"shadowrootmode"
			);
			if (
				shadowRootMode !== 0 &&
				host !== 0 &&
				host !== S._open[0] &&
				(T._flags[host] & FLAG_SHADOW_HOST) === 0 &&
				T._types[host] === NodeType.Element &&
				isShadowHost(host)
			) {
				const mode = asciiLowercase(attrValueDecoded(shadowRootMode));
				if (mode === "open" || mode === "closed") {
					T._flags[el] |= FLAG_SHADOW_ROOT;
					T._flags[host] |= FLAG_SHADOW_HOST;
				}
			}
			return;
		}
		if (t.name === "head") {
			return treeError("two-heads-are-not-better-than-one", t);
		}
	}
	if (t.type === TOKEN_END_TAG) {
		if (t.name === "head") {
			S._sourceShellEnds |= SHELL_END_HEAD;
			popOpen();
			S.mode = MODE_AFTER_HEAD;
			return;
		}
		if (BODY_HTML_BR.has(t.name)) {
			/* fallthrough */
		} else if (t.name === "template") {
			if (S._open.every((e) => !isHtmlTemplateEl(e))) {
				return treeError("unexpected-end-tag", t);
			}
			generateImpliedEndTagsThorough();
			if (!isHtmlTemplateEl(cur())) treeError("end-tag-too-early", t);
			popUntil("template");
			clearAfeToMarker();
			S._templateModes.pop();
			resetInsertionMode();
			return;
		} else {
			return treeError("unexpected-end-tag", t);
		}
	}
	// anything else
	popOpen();
	S.mode = MODE_AFTER_HEAD;
	process(t);
};

modes.inHeadNoscript = (t) => {
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_END_TAG && t.name === "noscript") {
		popOpen();
		S.mode = MODE_IN_HEAD;
		return;
	}
	if (t.type === TOKEN_CHAR) {
		// Each character is its own token: the whitespace before the first other
		// one is the head rules', so it stays in the `<noscript>`.
		const r = leadingWs(t, true);
		if (!r) return;
		t = r;
	}
	if (isCommentOrProcessingInstruction(t)) return modes.inHead(t);
	if (t.type === TOKEN_START_TAG && IN_HEAD_NOSCRIPT_PASSTHROUGH.has(t.name)) {
		return modes.inHead(t);
	}
	// A stray end tag other than </br>/</noscript> is ignored (the comment
	// or content stays inside <noscript>); only </br> and other content fall
	// back to popping <noscript>.
	if (t.type === TOKEN_END_TAG && t.name !== "br") {
		return treeError("unexpected-end-tag", t);
	}
	if (
		t.type === TOKEN_START_TAG &&
		(t.name === "head" || t.name === "noscript")
	) {
		return treeError("unexpected-start-tag", t);
	}
	treeError(
		t.type === TOKEN_CHAR
			? "char-in-head-noscript"
			: t.type === TOKEN_EOF
				? "eof-in-head-noscript"
				: "unexpected-inhead-noscript-tag",
		t
	);
	popOpen();
	S.mode = MODE_IN_HEAD;
	process(t);
};

modes.afterHead = (t) => {
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, true);
		if (!r) return;
		insertHtmlElement("body", EMPTY_ATTRS, null);
		S.framesetOk = true;
		S.mode = MODE_IN_BODY;
		process(r);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG) {
		if (t.name === "html") return modes.inBody(t);
		if (t.name === "body") {
			insertHtmlElement("body", t.attrs, t.pos);
			S.framesetOk = false;
			S.mode = MODE_IN_BODY;
			return;
		}
		if (t.name === "frameset") {
			insertHtmlElement("frameset", t.attrs, t.pos);
			S.mode = MODE_IN_FRAMESET;
			return;
		}
		if (HEAD_ELEMENTS.has(t.name)) {
			treeError("unexpected-start-tag-out-of-my-head", t);
			const headEl = S.head;
			S._open.push(headEl);
			modes.inHead(t);
			// None of these start tags pops what it was inserted into.
			removeOpenAt(S._open.indexOf(headEl));
			return;
		}
		if (t.name === "head") return treeError("unexpected-start-tag", t);
	}
	if (t.type === TOKEN_END_TAG) {
		if (t.name === "template") return modes.inHead(t);
		if (!BODY_HTML_BR.has(t.name)) return treeError("unexpected-end-tag", t);
	}
	insertHtmlElement("body", EMPTY_ATTRS, null);
	S.framesetOk = true;
	S.mode = MODE_IN_BODY;
	process(t);
};

modes.inBody = (t) => {
	if (t.type === TOKEN_CHAR) {
		// Deliberately not guarded by `inputHasNul`: this `includes` flattens the
		// decoded rope, and skipping it makes the inserts below allocate more.
		if (t.data.includes("\0")) {
			if (S._parseError !== undefined) nulErrors(t);
			t = { ...t, data: t.data.replace(/\0/g, "") };
		}
		if (t.data === "") return;
		reconstructAfe();
		insertCharacters(t.data, t.start, t.end);
		// After the implicit-body reset in "after head", `framesetOk` only goes
		// true->false, so once false skip this per-text-token whitespace scan.
		if (S.framesetOk && !isAllAsciiWhitespace(t.data)) S.framesetOk = false;
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG) return startTagInBody(t);
	if (t.type === TOKEN_END_TAG) return endTagInBody(t);
	// The end of the input, the one kind of token left.
	if (S._templateModes.length) return modes.inTemplate(t);
	if (hasUnclosedElement()) treeError("expected-closing-tag-but-got-eof", t);
};

/**
 * Report each U+0000 NULL in a character token, every one a parse error.
 * @param {Borrowed<CharToken>} t character token
 * @returns {void}
 */
const nulErrors = (t) => {
	const aligned = t.end - t.start === t.data.length;
	for (
		let i = t.data.indexOf("\0");
		i !== -1;
		i = t.data.indexOf("\0", i + 1)
	) {
		treeError("invalid-codepoint", {
			...t,
			start: aligned ? t.start + i : t.start,
			end: aligned ? t.start + i + 1 : t.end
		});
	}
};

/**
 * Whether the stack holds an element the end of the body leaves unclosed,
 * one whose end tag is not optional there.
 * @returns {boolean} true when one is open
 */
const hasUnclosedElement = () => {
	for (let i = 0; i < S._open.length; i++) {
		const node = S._open[i];
		if (
			namespaceOf(node) !== NS_HTML ||
			!END_TAG_OPTIONAL_AT_BODY_END.has(tagNameOf(node))
		) {
			return true;
		}
	}
	return false;
};

/**
 * @param {HtmlElement} node an element, or 0
 * @param {string} name tag name
 * @returns {boolean} whether it is the HTML element of that name
 */
const isHtmlNamed = (node, name) =>
	node !== 0 && namespaceOf(node) === NS_HTML && tagNameOf(node) === name;

/**
 * Closes a `p` element in button scope.
 * @returns {void}
 */
const closeIfPInButtonScope = () => {
	if (inButtonScope("p")) closePElement();
};

/**
 * "any other end tag" in body: pops to the matching open element, stopping at
 * the first special element; also the adoption agency's no-element fallback.
 * @param {string} name tag name of the end tag
 * @returns {void}
 */
const anyOtherEndTag = (name) => {
	for (let i = S._open.length - 1; i >= 0; i--) {
		const node = S._open[i];
		if (namespaceOf(node) === NS_HTML && tagNameOf(node) === name) {
			generateImpliedEndTags(name);
			if (node !== cur()) {
				treeError("unexpected-end-tag", /** @type {Token} */ (S._tok));
			}
			while (S._open.length > i) {
				T._ends[S._open[S._open.length - 1]] = S.tokenEnd;
				popOpen();
			}
			return;
		}
		if (isSpecial(node)) {
			return treeError("unexpected-end-tag", /** @type {Token} */ (S._tok));
		}
	}
};

/**
 * "in body" start tag rules (§13.2.6.4.7).
 * @param {Borrowed<StartTagToken>} t start tag token
 * @returns {void}
 */
const startTagInBody = (t) => {
	const name = t.name;
	const kind = tagKind(name);
	if (name === "html") {
		treeError("non-html-root", t);
		if (S._open.some((e) => isHtmlTemplateEl(e))) {
			return;
		}
		mergeAttrs(S._open[0], t.attrs);
		return;
	}
	if ((kind & KIND_HEAD_ELEMENT) !== 0) {
		return modes.inHead(t);
	}
	if (name === "body") {
		treeError("unexpected-start-tag", t);
		// A stack of one node, as in a fragment, has no second.
		const second = S._open.length > 1 ? S._open[1] : 0;
		if (
			!second ||
			tagNameOf(second) !== "body" ||
			S._open.some((e) => isHtmlTemplateEl(e))
		) {
			return;
		}
		S.framesetOk = false;
		mergeAttrs(second, t.attrs);
		return;
	}
	if (name === "frameset") {
		treeError("unexpected-start-tag", t);
		const second = S._open.length > 1 ? S._open[1] : 0;
		if (!second || tagNameOf(second) !== "body") return;
		if (!S.framesetOk) return;
		detach(second);
		while (S._open.length > 1) popOpen();
		insertHtmlElement("frameset", t.attrs, t.pos);
		S.mode = MODE_IN_FRAMESET;
		return;
	}
	if ((kind & KIND_BLOCK_START) !== 0) {
		closeIfPInButtonScope();
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if ((kind & KIND_HEADING) !== 0) {
		closeIfPInButtonScope();
		if (namespaceOf(cur()) === NS_HTML && HEADING.has(tagNameOf(cur()))) {
			treeError("unexpected-start-tag", t);
			popOpen();
		}
		// A heading left open under another (a `</form>` removed what was between)
		// cannot be printed as a child: the printed start tag would close it.
		if (namespaceOf(cur()) === NS_HTML && HEADING.has(tagNameOf(cur()))) {
			S._printFromSource = true;
		}
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if (name === "pre" || name === "listing") {
		closeIfPInButtonScope();
		insertHtmlElement(name, t.attrs, t.pos);
		t.swallowNewline = true;
		S.framesetOk = false;
		return;
	}
	if (name === "form") {
		if (S._form && !parsingTemplateContents()) {
			return treeError("unexpected-start-tag", t);
		}
		closeIfPInButtonScope();
		// The end tag this needs generates implied end tags where the source's did
		// not, so anything open between the two forms moves.
		if (formResetWouldPop()) S._printFromSource = true;
		const el = insertHtmlElement("form", t.attrs, t.pos);
		if (!parsingTemplateContents()) {
			S._form = el;
		}
		return;
	}
	if (name === "li") {
		S.framesetOk = false;
		for (let i = S._open.length - 1; i >= 0; i--) {
			const node = S._open[i];
			if (namespaceOf(node) === NS_HTML && tagNameOf(node) === "li") {
				generateImpliedEndTags("li");
				if (!isHtmlNamed(cur(), "li")) treeError("end-tag-too-early", t);
				popUntil("li");
				break;
			}
			if (
				isSpecial(node) &&
				!(namespaceOf(node) === NS_HTML && ADDRESS_DIV_P.has(tagNameOf(node)))
			) {
				// A list-item-scope boundary (`ul`, `ol`, a table cell) keeps every item
				// below it out of reach of any `</li>`, whatever the print writes or drops.
				if (isBoundaryForKind(node, SCOPE_LIST_ITEM)) break;
				// Inlined rather than a call: this runs for every `<li>` in a list.
				for (let j = i - 1; j >= 0 && !S._printFromSource; j--) {
					const below = S._open[j];
					if (namespaceOf(below) === NS_HTML && tagNameOf(below) === "li") {
						S._printFromSource = true;
					}
				}
				break;
			}
		}
		closeIfPInButtonScope();
		insertHtmlElement("li", t.attrs, t.pos);
		return;
	}
	if (name === "dd" || name === "dt") {
		S.framesetOk = false;
		for (let i = S._open.length - 1; i >= 0; i--) {
			const node = S._open[i];
			if (
				namespaceOf(node) === NS_HTML &&
				(tagNameOf(node) === "dd" || tagNameOf(node) === "dt")
			) {
				generateImpliedEndTags(tagNameOf(node));
				if (!isHtmlNamed(cur(), tagNameOf(node))) {
					treeError("end-tag-too-early", t);
				}
				popUntil(tagNameOf(node));
				break;
			}
			if (
				isSpecial(node) &&
				!(namespaceOf(node) === NS_HTML && ADDRESS_DIV_P.has(tagNameOf(node)))
			) {
				for (let j = i - 1; j >= 0 && !S._printFromSource; j--) {
					const below = S._open[j];
					if (namespaceOf(below) !== NS_HTML) continue;
					const bn = tagNameOf(below);
					if (bn === "dd" || bn === "dt") S._printFromSource = true;
				}
				break;
			}
		}
		closeIfPInButtonScope();
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if (name === "plaintext") {
		closeIfPInButtonScope();
		insertHtmlElement("plaintext", t.attrs, t.pos);
		return;
	}
	if (name === "button") {
		if (inScope("button")) {
			treeError("unexpected-start-tag-implies-end-tag", t);
			generateImpliedEndTags();
			popUntil("button");
		}
		reconstructAfe();
		insertHtmlElement("button", t.attrs, t.pos);
		S.framesetOk = false;
		return;
	}
	if (name === "a") {
		// if there's an <a> in afe after last marker
		for (let i = S._afe.length - 1; i >= 0; i--) {
			if (S._afe[i] === AFE_MARKER) {
				if (afeNameBelowMarker(i, "a")) S._printFromSource = true;
				break;
			}
			if (tagNameOf(S._afe[i]) === "a") {
				treeError("unexpected-start-tag-implies-end-tag", t);
				// That element, not the first `a` in the list: one below a marker is
				// another scope's, which this tag leaves alone.
				const el = S._afe[i];
				adoptionAgency("a", t.pos);
				const idx = S._afe.indexOf(el);
				// Left only when it was not in scope, so still on the stack (§13.2.6.4.7).
				if (idx !== -1) {
					afeRemoveAt(idx);
					removeOpenAt(S._open.indexOf(el));
				}
				break;
			}
		}
		reconstructAfe();
		const el = insertHtmlElement("a", t.attrs, t.pos);
		pushAfe(el);
		return;
	}
	if ((kind & KIND_FORMATTING) !== 0 && name !== "a" && name !== "nobr") {
		reconstructAfe();
		const el = insertHtmlElement(name, t.attrs, t.pos);
		pushAfe(el);
		return;
	}
	if (name === "nobr") {
		reconstructAfe();
		if (inScope("nobr")) {
			treeError("unexpected-start-tag-implies-end-tag", t);
			// The adoption agency returns false when a marker shields the nobr
			// from the active formatting list; then act as "any other end tag".
			if (!adoptionAgency("nobr", t.pos)) anyOtherEndTag("nobr");
			reconstructAfe();
		}
		const el = insertHtmlElement("nobr", t.attrs, t.pos);
		pushAfe(el);
		return;
	}
	if ((kind & KIND_APPLET_MARQUEE_OBJECT) !== 0) {
		reconstructAfe();
		insertHtmlElement(name, t.attrs, t.pos);
		insertMarker();
		S.framesetOk = false;
		return;
	}
	if (name === "table") {
		if (!S._quirks) closeIfPInButtonScope();
		insertHtmlElement("table", t.attrs, t.pos);
		S.framesetOk = false;
		S.mode = MODE_IN_TABLE;
		return;
	}
	if ((kind & KIND_VOID_FORMATTING) !== 0) {
		reconstructAfe();
		insertHtmlElement(name, t.attrs, t.pos);
		popOpen();
		S.framesetOk = false;
		return;
	}
	if (name === "input") {
		// `<input>` inside a select is dropped; if a select is open it is
		// closed first (keygen/textarea no longer behave this way).
		if (inScope("select")) {
			treeError("unexpected-input-in-select", t);
			popUntil("select");
			resetInsertionMode();
		} else if (
			S._fragment &&
			namespaceOf(S._fragment) === NS_HTML &&
			tagNameOf(S._fragment) === "select"
		) {
			return treeError("unexpected-input-in-select", t);
		}
		reconstructAfe();
		insertHtmlElement("input", t.attrs, t.pos);
		popOpen();
		const ty = findAttr(t.attrs.start, t.attrs.count, "type");
		if (ty === 0 || asciiLowercase(attrValueDecoded(ty)) !== "hidden") {
			S.framesetOk = false;
		}
		return;
	}
	if ((kind & KIND_PARAM_SOURCE_TRACK) !== 0) {
		insertHtmlElement(name, t.attrs, t.pos);
		popOpen();
		return;
	}
	if (name === "hr") {
		closeIfPInButtonScope();
		// An `<hr>` is a `<select>`'s own separator, so inside one it leaves what
		// it was written in; outside one it is ordinary content and nests.
		if (inScope("select")) {
			generateImpliedEndTags();
			if (inScope("option") || inScope("optgroup")) {
				treeError("unexpected-start-tag", t);
			}
		}
		insertHtmlElement("hr", t.attrs, t.pos);
		popOpen();
		S.framesetOk = false;
		return;
	}
	if (name === "image") {
		treeError("unexpected-start-tag-treated-as", t);
		return startTagInBody({ ...t, name: "img" });
	}
	if (name === "textarea") {
		genericRcdata(t, true);
		S.framesetOk = false;
		return;
	}
	if (name === "xmp") {
		closeIfPInButtonScope();
		reconstructAfe();
		S.framesetOk = false;
		genericRawtext(t);
		return;
	}
	if (name === "iframe") {
		S.framesetOk = false;
		genericRawtext(t);
		return;
	}
	if (name === "noembed" || (name === "noscript" && S._scripting)) {
		genericRawtext(t);
		return;
	}
	if (name === "select") {
		reconstructAfe();
		if (inScope("select")) {
			treeError("unexpected-select-in-select", t);
			generateImpliedEndTags();
			popUntil("select");
			resetInsertionMode();
			return;
		}
		insertHtmlElement("select", t.attrs, t.pos);
		S.framesetOk = false;
		return;
	}
	if (name === "optgroup" || name === "option") {
		// Inside a select these end what is open like a list item does, an
		// `<option>` sparing its `<optgroup>`; outside one only an option gives way.
		if (inScope("select")) {
			generateImpliedEndTags(name === "option" ? "optgroup" : "");
			if (inScope("option") || (name === "optgroup" && inScope("optgroup"))) {
				treeError("unexpected-start-tag-implies-end-tag", t);
			}
		} else if (
			namespaceOf(cur()) === NS_HTML &&
			tagNameOf(cur()) === "option"
		) {
			popOpen();
		}
		reconstructAfe();
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if (name === "rb" || name === "rtc") {
		if (inScope("ruby")) generateImpliedEndTags();
		if (!isHtmlNamed(cur(), "ruby")) treeError("unexpected-start-tag", t);
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if (name === "rp" || name === "rt") {
		if (inScope("ruby")) generateImpliedEndTags("rtc");
		if (!isHtmlNamed(cur(), "ruby") && !isHtmlNamed(cur(), "rtc")) {
			treeError("unexpected-start-tag", t);
		}
		insertHtmlElement(name, t.attrs, t.pos);
		return;
	}
	if (name === "math") {
		reconstructAfe();
		const attrs = t.attrs;
		adjustMathmlAttrs(attrs);
		adjustForeignAttrs(attrs, NS_MATHML);
		insertForeignElement("math", NS_MATHML, attrs, t.pos);
		if (t.selfClosing) {
			popOpen();
			S.selfClosingAcknowledged = true;
		}
		return;
	}
	if (name === "svg") {
		reconstructAfe();
		const attrs = t.attrs;
		adjustForeignAttrs(attrs, NS_SVG);
		insertForeignElement("svg", NS_SVG, attrs, t.pos);
		if (t.selfClosing) {
			popOpen();
			S.selfClosingAcknowledged = true;
		}
		return;
	}
	if ((kind & KIND_IGNORED_BODY_TABLE_START) !== 0) {
		return treeError("unexpected-start-tag-ignored", t);
	}
	// any other start tag
	reconstructAfe();
	insertHtmlElement(name, t.attrs, t.pos);
};

/**
 * "in body" end tag rules (§13.2.6.4.7).
 * @param {Borrowed<EndTagToken>} t end tag token
 * @returns {void}
 */
const endTagInBody = (t) => {
	const name = t.name;
	const kind = tagKind(name);
	if (name === "template") return modes.inHead(t);
	if (name === "select") {
		if (!inScope("select")) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), "select")) treeError("end-tag-too-early", t);
		popUntil("select");
		return;
	}
	if (name === "body" || name === "html") {
		if (!inScope("body")) return treeError("unexpected-end-tag", t);
		if (hasUnclosedElement()) {
			treeError("expected-one-end-tag-but-got-another", t);
		}
		S._sourceShellEnds |= name === "html" ? SHELL_END_HTML : SHELL_END_BODY;
		S.mode = MODE_AFTER_BODY;
		if (name === "html") process(t);
		return;
	}
	if ((kind & KIND_BLOCK_END) !== 0) {
		if (!inScope(name)) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), name)) treeError("end-tag-too-early", t);
		popUntil(name);
		return;
	}
	if (name === "form") {
		if (!parsingTemplateContents()) {
			const node = S._form;
			S._form = 0;
			if (!node || !inScopeEl(node)) {
				return treeError("unexpected-end-tag", t);
			}
			// In scope, so on the stack, and no implied end tag pops a form.
			generateImpliedEndTags();
			if (node !== cur()) treeError("end-tag-too-early-ignored", t);
			removeOpenAt(S._open.indexOf(node));
		} else {
			if (!inScope("form")) return treeError("unexpected-end-tag", t);
			generateImpliedEndTags();
			if (!isHtmlNamed(cur(), "form")) {
				treeError("end-tag-too-early-ignored", t);
			}
			popUntil("form");
		}
		return;
	}
	if (name === "p") {
		if (!inButtonScope("p")) {
			treeError("unexpected-end-tag", t);
			insertHtmlElement("p", EMPTY_ATTRS, t.pos);
		}
		closePElement();
		return;
	}
	if (name === "li") {
		if (!inListItemScope("li")) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags("li");
		if (!isHtmlNamed(cur(), "li")) treeError("end-tag-too-early", t);
		popUntil("li");
		return;
	}
	if (name === "dd" || name === "dt") {
		if (!inScope(name)) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags(name);
		if (!isHtmlNamed(cur(), name)) treeError("end-tag-too-early", t);
		popUntil(name);
		return;
	}
	if ((kind & KIND_HEADING) !== 0) {
		let anyHeadingInScope = false;
		for (const h of HEADING) {
			if (inScope(h)) {
				anyHeadingInScope = true;
				break;
			}
		}
		if (!anyHeadingInScope) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), name)) treeError("end-tag-too-early", t);
		popUntilOneOf(HEADING);
		return;
	}
	if (name === "sarcasm") {
		/* take a deep breath */
	}
	if ((kind & KIND_FORMATTING) !== 0) {
		// With no such element in the list, §13.2.6.4.7 hands the token back rather
		// than swallowing it - which is what Noah's Ark leaves behind: an element
		// still open that the list no longer names.
		if (!adoptionAgency(name, t.pos)) anyOtherEndTag(name);
		return;
	}
	if ((kind & KIND_APPLET_MARQUEE_OBJECT) !== 0) {
		if (!inScope(name)) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), name)) treeError("end-tag-too-early", t);
		popUntil(name);
		clearAfeToMarker();
		return;
	}
	if (name === "br") {
		treeError("unexpected-end-tag-treated-as", t);
		reconstructAfe();
		insertHtmlElement("br", EMPTY_ATTRS, t.pos);
		popOpen();
		S.framesetOk = false;
		return;
	}
	anyOtherEndTag(name);
};

/**
 * Generic RAWTEXT: inserts the element and switches to "text" mode, which
 * appends the characters the tokenizer already emits and pops on the end tag.
 * @param {Borrowed<StartTagToken>} t start tag token
 * @returns {void}
 */
const genericRawtext = (t) => {
	insertHtmlElement(t.name, t.attrs, t.pos);
	S._originalMode = S.mode;
	S.mode = MODE_TEXT;
};
/**
 * Generic RCDATA, as `genericRawtext` for the elements whose text is decoded.
 * @param {Borrowed<StartTagToken>} t start tag token
 * @param {boolean=} swallow whether a newline right after the tag is dropped
 * @returns {void}
 */
const genericRcdata = (t, swallow = false) => {
	insertHtmlElement(t.name, t.attrs, t.pos);
	if (swallow) t.swallowNewline = true;
	S._originalMode = S.mode;
	S.mode = MODE_TEXT;
};

modes.text = (t) => {
	if (t.type === TOKEN_CHAR) {
		insertCharacters(t.data, t.start, t.end);
		return;
	}
	// The element this mode was entered for (`<html>` in a fragment) is open.
	if (t.type === TOKEN_EOF) {
		treeError("expected-named-closing-tag-but-got-eof", t);
		popOpen();
		S.mode = S._originalMode;
		process(t);
		return;
	}
	// An end tag, the one kind left: the raw text states emit nothing else.
	const end = /** @type {EndTagToken} */ (t);
	// One the input ran out inside, past its name, is dropped (eof-in-tag).
	if (S.eofInTag) return;
	// Rawtext rather than an end tag where it cannot close the current
	// element: a name that does not match, or one running to EOF with no
	// delimiter, which the tokenizer still emits as a partial tag.
	if (end.name !== tagNameOf(cur()) || end.pos.end === end.pos.nameEnd) {
		insertCharacters(
			S._input.slice(end.pos.start, end.pos.end),
			end.pos.start,
			end.pos.end
		);
		return;
	}
	// span the close tag, like every other explicit-close pop
	popOpenAtTokenEnd();
	S.mode = S._originalMode;
};

// ---------- table modes ----------

modes.inTable = (t) => {
	if (t.type === TOKEN_CHAR) {
		const c = cur();
		const name = tagNameOf(c);
		if (
			(TABLE_CONTEXT.has(name) || name === "template") &&
			namespaceOf(c) === NS_HTML
		) {
			S._pendingTableChars = { list: [], hasNonWs: false };
			S._originalMode = S.mode;
			S.mode = MODE_IN_TABLE_TEXT;
			return process(t);
		}
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG) {
		const name = t.name;
		if (name === "caption") {
			clearStackToTableContext();
			insertMarker();
			insertHtmlElement("caption", t.attrs, t.pos);
			S.mode = MODE_IN_CAPTION;
			return;
		}
		if (name === "colgroup") {
			clearStackToTableContext();
			insertHtmlElement("colgroup", t.attrs, t.pos);
			S.mode = MODE_IN_COLUMN_GROUP;
			return;
		}
		if (name === "col") {
			clearStackToTableContext();
			insertHtmlElement("colgroup", EMPTY_ATTRS, t.pos);
			S.mode = MODE_IN_COLUMN_GROUP;
			return process(t);
		}
		if (TBODY_GROUP.has(name)) {
			clearStackToTableContext();
			insertHtmlElement(name, t.attrs, t.pos);
			S.mode = MODE_IN_TABLE_BODY;
			return;
		}
		if (TD_TH_TR.has(name)) {
			clearStackToTableContext();
			insertHtmlElement("tbody", EMPTY_ATTRS, t.pos);
			S.mode = MODE_IN_TABLE_BODY;
			return process(t);
		}
		if (name === "table") {
			treeError("unexpected-start-tag-implies-end-tag", t);
			if (!inTableScope("table")) return;
			popUntil("table");
			resetInsertionMode();
			return process(t);
		}
		if (STYLE_SCRIPT_TEMPLATE.has(name)) {
			return modes.inHead(t);
		}
		if (name === "input") {
			const ty = findAttr(t.attrs.start, t.attrs.count, "type");
			if (ty !== 0 && asciiLowercase(attrValueDecoded(ty)) === "hidden") {
				treeError("unexpected-hidden-input-in-table", t);
				insertHtmlElement("input", t.attrs, t.pos);
				popOpen();
				return;
			}
		} else if (name === "form") {
			treeError("unexpected-form-in-table", t);
			const inTemplate = parsingTemplateContents();
			if (S._form && !inTemplate) {
				return;
			}
			const el = insertHtmlElement("form", t.attrs, t.pos);
			if (!inTemplate) S._form = el;
			popOpen();
			return;
		}
	}
	if (t.type === TOKEN_END_TAG) {
		if (t.name === "table") {
			if (!inTableScope("table")) return treeError("unexpected-end-tag", t);
			popUntil("table");
			resetInsertionMode();
			return;
		}
		if (IN_TABLE_IGNORED_ENDS.has(t.name)) {
			return treeError("unexpected-end-tag", t);
		}
		if (t.name === "template") return modes.inHead(t);
	}
	if (t.type === TOKEN_EOF) return modes.inBody(t);
	// anything else: foster parenting
	if (t.type === TOKEN_CHAR) {
		characterErrors("unexpected-character-implies-table-voodoo", t, true);
	} else {
		treeError(
			t.type === TOKEN_START_TAG
				? "unexpected-start-tag-implies-table-voodoo"
				: "unexpected-end-tag-implies-table-voodoo",
			t
		);
	}
	S.fosterParenting = true;
	modes.inBody(t);
	S.fosterParenting = false;
};

modes.inTableText = (t) => {
	if (t.type === TOKEN_CHAR) {
		let data = t.data;
		if (S.inputHasNul && data.includes("\0")) {
			if (S._parseError !== undefined) nulErrors(t);
			data = data.replace(/\0/g, "");
		}
		if (data === "") return;
		// Snapshot into a fresh token: these are buffered and replayed after
		// later tokens arrive, so they must not alias the reused token.
		/** @type {CharToken} */
		const tc = { type: TOKEN_CHAR, data, start: t.start, end: t.end };
		const pending =
			/** @type {MutablyBorrowed<{ list: CharToken[], hasNonWs: boolean }>} */ (
				S._pendingTableChars
			);
		pending.list.push(tc);
		if (!isAllAsciiWhitespace(data)) pending.hasNonWs = true;
		return;
	}
	// flush
	const chars = /** @type {{ list: CharToken[], hasNonWs: boolean }} */ (
		S._pendingTableChars
	);
	S._pendingTableChars = null;
	S.mode = S._originalMode;
	for (const ct of chars.list) {
		if (chars.hasNonWs) {
			characterErrors("unexpected-character-implies-table-voodoo", ct, true);
		}
		if (chars.hasNonWs) {
			S.fosterParenting = true;
			modes.inBody(ct);
			S.fosterParenting = false;
		} else {
			insertCharacters(ct.data, ct.start, ct.end);
		}
	}
	process(t);
};

/**
 * Pops the open elements down to a table context.
 * @returns {void}
 */
const clearStackToTableContext = () => {
	while (S._open.length) {
		const c = cur();
		if (namespaceOf(c) === NS_HTML && CLEAR_TABLE.has(tagNameOf(c))) {
			break;
		}
		popOpen();
	}
};
/**
 * Pops the open elements down to a table body context.
 * @returns {void}
 */
const clearStackToTableBodyContext = () => {
	while (S._open.length) {
		const c = cur();
		if (namespaceOf(c) === NS_HTML && CLEAR_TABLE_BODY.has(tagNameOf(c))) {
			break;
		}
		popOpen();
	}
};
/**
 * Pops the open elements down to a table row context.
 * @returns {void}
 */
const clearStackToTableRowContext = () => {
	while (S._open.length) {
		const c = cur();
		if (namespaceOf(c) === NS_HTML && CLEAR_TABLE_ROW.has(tagNameOf(c))) {
			break;
		}
		popOpen();
	}
};

modes.inCaption = (t) => {
	if (
		(t.type === TOKEN_END_TAG && t.name === "caption") ||
		(t.type === TOKEN_START_TAG && CAPTION_TABLE_STARTS.has(t.name)) ||
		(t.type === TOKEN_END_TAG && t.name === "table")
	) {
		if (!inTableScope("caption")) {
			return treeError(
				t.type === TOKEN_START_TAG
					? "unexpected-start-tag"
					: "unexpected-end-tag",
				t
			);
		}
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), "caption")) {
			treeError("expected-one-end-tag-but-got-another", t);
		}
		popUntil("caption");
		clearAfeToMarker();
		S.mode = MODE_IN_TABLE;
		if (!(t.type === TOKEN_END_TAG && t.name === "caption")) {
			return process(t);
		}
		return;
	}
	if (t.type === TOKEN_END_TAG && CAPTION_IGNORED_ENDS.has(t.name)) {
		return treeError("unexpected-end-tag", t);
	}
	return modes.inBody(t);
};

modes.inColumnGroup = (t) => {
	if (t.type === TOKEN_CHAR) {
		const r = leadingWs(t, true);
		if (!r) return;
		if (tagNameOf(cur()) !== "colgroup") {
			characterErrors("unexpected-char-in-column-group", r);
			// Each character is a token of its own: the whitespace between the
			// ignored ones is still inserted.
			const ws = r.data.replace(/[^\t\n\f\r ]/g, "");
			if (ws) insertCharacters(ws, r.start, r.end);
			return;
		}
		popOpen();
		S.mode = MODE_IN_TABLE;
		process(r);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_START_TAG && t.name === "col") {
		insertHtmlElement("col", t.attrs, t.pos);
		popOpen();
		return;
	}
	if (t.type === TOKEN_END_TAG && t.name === "colgroup") {
		if (tagNameOf(cur()) !== "colgroup") {
			return treeError("unexpected-end-tag", t);
		}
		popOpen();
		S.mode = MODE_IN_TABLE;
		return;
	}
	if (t.type === TOKEN_END_TAG && t.name === "col") {
		return treeError("no-end-tag", t);
	}
	if (
		(t.type === TOKEN_START_TAG || t.type === TOKEN_END_TAG) &&
		t.name === "template"
	) {
		return modes.inHead(t);
	}
	if (t.type === TOKEN_EOF) return modes.inBody(t);
	if (tagNameOf(cur()) !== "colgroup") {
		return treeError(
			t.type === TOKEN_START_TAG
				? "unexpected-start-tag"
				: "unexpected-end-tag",
			t
		);
	}
	popOpen();
	S.mode = MODE_IN_TABLE;
	process(t);
};

modes.inTableBody = (t) => {
	if (t.type === TOKEN_START_TAG && t.name === "tr") {
		clearStackToTableBodyContext();
		insertHtmlElement("tr", t.attrs, t.pos);
		S.mode = MODE_IN_ROW;
		return;
	}
	if (t.type === TOKEN_START_TAG && (t.name === "th" || t.name === "td")) {
		treeError("unexpected-cell-in-table-body", t);
		clearStackToTableBodyContext();
		insertHtmlElement("tr", EMPTY_ATTRS, t.pos);
		S.mode = MODE_IN_ROW;
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && TBODY_GROUP.has(t.name)) {
		if (!inTableScope(t.name)) {
			return treeError("unexpected-end-tag-in-table-body", t);
		}
		clearStackToTableBodyContext();
		popOpen();
		S.mode = MODE_IN_TABLE;
		return;
	}
	if (
		(t.type === TOKEN_START_TAG && TBODY_TRIGGER_STARTS.has(t.name)) ||
		(t.type === TOKEN_END_TAG && t.name === "table")
	) {
		if (!inTableScope(TBODY_GROUP)) {
			return treeError(
				t.type === TOKEN_START_TAG
					? "unexpected-start-tag"
					: "unexpected-end-tag",
				t
			);
		}
		clearStackToTableBodyContext();
		popOpen();
		S.mode = MODE_IN_TABLE;
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && TBODY_IGNORED_ENDS.has(t.name)) {
		return treeError("unexpected-end-tag-in-table-body", t);
	}
	return modes.inTable(t);
};

modes.inRow = (t) => {
	if (t.type === TOKEN_START_TAG && (t.name === "th" || t.name === "td")) {
		clearStackToTableRowContext();
		insertHtmlElement(t.name, t.attrs, t.pos);
		S.mode = MODE_IN_CELL;
		insertMarker();
		return;
	}
	if (t.type === TOKEN_END_TAG && t.name === "tr") {
		if (!inTableScope("tr")) return treeError("unexpected-end-tag", t);
		clearStackToTableRowContext();
		popOpen();
		S.mode = MODE_IN_TABLE_BODY;
		return;
	}
	if (
		(t.type === TOKEN_START_TAG && ROW_TRIGGER_STARTS.has(t.name)) ||
		(t.type === TOKEN_END_TAG && t.name === "table")
	) {
		if (!inTableScope("tr")) {
			return treeError(
				t.type === TOKEN_START_TAG
					? "unexpected-start-tag"
					: "unexpected-end-tag",
				t
			);
		}
		clearStackToTableRowContext();
		popOpen();
		S.mode = MODE_IN_TABLE_BODY;
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && TBODY_GROUP.has(t.name)) {
		// A table section opens only right inside a table or template, and this
		// mode follows it only with a row open inside it: with one in table scope,
		// a `tr` is too.
		if (!inTableScope(t.name)) return treeError("unexpected-end-tag", t);
		clearStackToTableRowContext();
		popOpen();
		S.mode = MODE_IN_TABLE_BODY;
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && ROW_IGNORED_ENDS.has(t.name)) {
		return treeError("unexpected-end-tag-in-table-row", t);
	}
	return modes.inTable(t);
};

modes.inCell = (t) => {
	if (t.type === TOKEN_END_TAG && (t.name === "td" || t.name === "th")) {
		if (!inTableScope(t.name)) return treeError("unexpected-end-tag", t);
		generateImpliedEndTags();
		if (!isHtmlNamed(cur(), t.name)) treeError("unexpected-cell-end-tag", t);
		popUntil(t.name);
		clearAfeToMarker();
		S.mode = MODE_IN_ROW;
		return;
	}
	if (t.type === TOKEN_START_TAG && CAPTION_TABLE_STARTS.has(t.name)) {
		// The spec asserts a cell in table scope: only a cell opens this mode.
		closeCell();
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && TABLE_CONTEXT.has(t.name)) {
		if (!inTableScope(t.name)) return treeError("unexpected-end-tag", t);
		closeCell();
		return process(t);
	}
	if (t.type === TOKEN_END_TAG && CELL_IGNORED_ENDS.has(t.name)) {
		return treeError("unexpected-end-tag", t);
	}
	return modes.inBody(t);
};
/**
 * Closes the open table cell.
 * @returns {void}
 */
const closeCell = () => {
	generateImpliedEndTags();
	if (!isHtmlNamed(cur(), "td") && !isHtmlNamed(cur(), "th")) {
		treeError("unexpected-cell-end-tag", /** @type {Token} */ (S._tok));
	}
	popUntilOneOf(TD_TH);
	clearAfeToMarker();
	S.mode = MODE_IN_ROW;
};

modes.inTemplate = (t) => {
	if (
		t.type === TOKEN_CHAR ||
		isCommentOrProcessingInstruction(t) ||
		t.type === TOKEN_DOCTYPE
	) {
		return modes.inBody(t);
	}
	if (t.type === TOKEN_START_TAG) {
		if (HEAD_ELEMENTS.has(t.name)) {
			return modes.inHead(t);
		}
		const target = TEMPLATE_START_TAG_MODES.get(t.name) || MODE_IN_BODY;
		S._templateModes[S._templateModes.length - 1] = target;
		S.mode = target;
		return process(t);
	}
	if (t.type === TOKEN_END_TAG) {
		if (t.name === "template") return modes.inHead(t);
		return treeError("unexpected-end-tag", t);
	}
	// The end of the file, the one token left.
	if (S._open.every((e) => !isHtmlTemplateEl(e))) {
		return;
	}
	treeError("eof-in-template", t);
	popUntil("template");
	clearAfeToMarker();
	S._templateModes.pop();
	resetInsertionMode();
	return process(t);
};

modes.afterBody = (t) => {
	if (t.type === TOKEN_CHAR && isAllAsciiWhitespace(t.data)) {
		S._leftBodyAt = -1;
		return modes.inBody(t);
	}
	if (isCommentOrProcessingInstruction(t)) {
		if (S._leftBodyAt === -1) S._leftBodyAt = t.start;
		insertCommentOrProcessingInstruction(t, {
			parent: S._open[0],
			beforeNode: 0
		});
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_END_TAG && t.name === "html") {
		if (S._fragment) {
			return treeError("unexpected-end-tag-after-body-innerhtml", t);
		}
		S._sourceShellEnds |= SHELL_END_HTML;
		S.mode = MODE_AFTER_AFTER_BODY;
		return;
	}
	if (t.type === TOKEN_EOF) return;
	treeError(
		t.type === TOKEN_START_TAG
			? "unexpected-start-tag-after-body"
			: t.type === TOKEN_END_TAG
				? "unexpected-end-tag-after-body"
				: "unexpected-char-after-body",
		t
	);
	S._leftBodyAt = -1;
	S.mode = MODE_IN_BODY;
	process(t);
};

/**
 * Report a parse error per character of a token, as the spec processes one
 * character token at a time.
 * @param {string} code parse-error code
 * @param {Borrowed<CharToken>} t character token
 * @param {boolean=} whitespaceToo whether ASCII whitespace is an error as well
 * @returns {void}
 */
const characterErrors = (code, t, whitespaceToo = false) => {
	if (S._parseError === undefined) return;
	const data = t.data;
	const aligned = t.end - t.start === data.length;
	for (let i = 0; i < data.length; i++) {
		if (!whitespaceToo && isAsciiWhitespace(data.charCodeAt(i))) continue;
		treeError(code, {
			...t,
			start: aligned ? t.start + i : t.start,
			end: aligned ? t.start + i + 1 : t.end
		});
	}
};

modes.inFrameset = (t) => {
	if (t.type === TOKEN_CHAR) {
		characterErrors("unexpected-char-in-frameset", t);
		const ws = t.data.replace(/[^\t\n\f\r ]/g, "");
		if (ws) insertCharacters(ws, t.start, t.end);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_START_TAG && t.name === "frameset") {
		insertHtmlElement("frameset", t.attrs, t.pos);
		return;
	}
	if (t.type === TOKEN_END_TAG && t.name === "frameset") {
		if (tagNameOf(cur()) === "html") {
			return treeError("unexpected-frameset-in-frameset-innerhtml", t);
		}
		popOpen();
		if (!S._fragment && tagNameOf(cur()) !== "frameset") {
			S.mode = MODE_AFTER_FRAMESET;
		}
		return;
	}
	if (t.type === TOKEN_START_TAG && t.name === "frame") {
		insertHtmlElement("frame", t.attrs, t.pos);
		popOpen();
		S.selfClosingAcknowledged = true;
		return;
	}
	if (t.type === TOKEN_START_TAG && t.name === "noframes") {
		return modes.inHead(t);
	}
	if (t.type === TOKEN_EOF) {
		if (S._open.length > 1) treeError("eof-in-frameset", t);
		return;
	}
	treeError(
		t.type === TOKEN_START_TAG
			? "unexpected-start-tag-in-frameset"
			: "unexpected-end-tag-in-frameset",
		t
	);
};

modes.afterFrameset = (t) => {
	if (t.type === TOKEN_CHAR) {
		characterErrors("unexpected-char-after-frameset", t);
		const ws = t.data.replace(/[^\t\n\f\r ]/g, "");
		if (ws) insertCharacters(ws, t.start, t.end);
		return;
	}
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t);
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return treeError("unexpected-doctype", t);
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_END_TAG && t.name === "html") {
		S._sourceShellEnds |= SHELL_END_HTML;
		S.mode = MODE_AFTER_AFTER_FRAMESET;
		return;
	}
	if (t.type === TOKEN_START_TAG && t.name === "noframes") {
		return modes.inHead(t);
	}
	if (t.type === TOKEN_EOF) return;
	treeError(
		t.type === TOKEN_START_TAG
			? "unexpected-start-tag-after-frameset"
			: "unexpected-end-tag-after-frameset",
		t
	);
};

modes.afterAfterBody = (t) => {
	if (isCommentOrProcessingInstruction(t)) {
		if (S._leftBodyAt === -1) S._leftBodyAt = t.start;
		insertCommentOrProcessingInstruction(t, { parent: S._doc, beforeNode: 0 });
		return;
	}
	if (t.type === TOKEN_EOF) return;
	// The in-body rules ignore a DOCTYPE and fold an `<html>` into the root, so
	// neither goes back into the body.
	if (
		t.type === TOKEN_DOCTYPE ||
		(t.type === TOKEN_START_TAG && t.name === "html")
	) {
		return modes.inBody(t);
	}
	S._leftBodyAt = -1;
	if (t.type === TOKEN_CHAR && isAllAsciiWhitespace(t.data)) {
		return modes.inBody(t);
	}
	expectedEof(t);
	S.mode = MODE_IN_BODY;
	process(t);
};

/**
 * @param {Borrowed<Token>} t a token after the document's end
 * @returns {void}
 */
const expectedEof = (t) => {
	if (S._parseError === undefined) return;
	treeError(
		t.type === TOKEN_START_TAG
			? "expected-eof-but-got-start-tag"
			: t.type === TOKEN_END_TAG
				? "expected-eof-but-got-end-tag"
				: "expected-eof-but-got-char",
		t
	);
};

modes.afterAfterFrameset = (t) => {
	if (isCommentOrProcessingInstruction(t)) {
		insertCommentOrProcessingInstruction(t, { parent: S._doc, beforeNode: 0 });
		return;
	}
	if (t.type === TOKEN_DOCTYPE) return modes.inBody(t);
	if (t.type === TOKEN_CHAR && isAllAsciiWhitespace(t.data)) {
		return modes.inBody(t);
	}
	if (t.type === TOKEN_START_TAG && t.name === "html") return modes.inBody(t);
	if (t.type === TOKEN_START_TAG && t.name === "noframes") {
		return modes.inHead(t);
	}
	if (t.type === TOKEN_CHAR) {
		return characterErrors("expected-eof-but-got-char", t);
	}
	if (t.type !== TOKEN_EOF) expectedEof(t);
};

/**
 * Hands the current token to the tree builder.
 * @returns {void}
 */
const dispatch = () => {
	const tree = S;
	process(
		/** @type {Token} */ (/** @type {Token | MutableToken} */ (tree._tok))
	);
	// One boolean per token: only a stack change can complete a subtree.
	if (tree._streamEligible && (tree._openStackChanged || tree._openSpliced)) {
		streamAfterToken();
	}
};

/**
 * Bring a streamed walk up to date once a token changed the open stack.
 * @returns {void}
 */
const streamAfterToken = () => {
	S._openStackChanged = false;
	if (S._streaming) {
		streamSync();
	} else if (T._nodeCount >= STREAM_MIN_NODES) {
		// Big enough to be worth recycling: start streaming here. The tree so
		// far is unvisited, so the first sync enters the open stack and flushes
		// everything already finished under it.
		S._streaming = true;
		streamSync();
	}
};

// WHY: tokenizer callbacks hoisted to module scope, over the parser state on
// `S`, so `tokenize`'s indirect `callbacks.text(...)` / `openTag` /
// `attribute(...)` sites see one stable function identity across every parse.
// They stay monomorphic and V8 inlines them; a fresh per-parse closure made
// them megamorphic and blocked that. `parseHtml` refreshes only
// `fragmentContext` on the shared object before each tokenize.

/** @type {() => boolean} */
const currentNodeIsForeign = () => {
	const tree = S;
	const columns = T;
	const open = tree._open;
	const n = open.length;
	if (n === 0) return false;
	const node = n === 1 && tree._fragment ? tree._fragment : open[n - 1];
	return node !== 0 && (columns._flags[node] & NS_MASK) !== NS_HTML;
};
/**
 * Whether the tree builder skips the tokenizer switch for this start tag, so
 * its content stays markup: foreign content, every frameset-mode tag but
 * `noframes`, which those modes ignore rather than hand to the head rules, and
 * a tag the column group mode ignored, the only way it is still the mode after
 * one (no colgroup to close: a `<template>`'s, or a fragment's).
 * @param {string} name the start tag's lowercased name
 * @returns {boolean} true when the tokenizer stays in the data state
 */
const isContentModeVetoed = (name) => {
	if (currentNodeIsForeign()) return true;
	return (
		S.mode === MODE_IN_COLUMN_GROUP ||
		(name !== "noframes" &&
			(S.mode === MODE_IN_FRAMESET ||
				S.mode === MODE_AFTER_FRAMESET ||
				S.mode === MODE_AFTER_AFTER_FRAMESET))
	);
};
/** @type {NonNullable<HtmlParseOptions["parseError"]>} */
const reportParseError = (input, code, start, end, severity) => {
	if (code === "eof-in-tag") S.eofInTag = true;
	else if (code === "unexpected-null-character") S.inputHasNul = true;
	// An XML entity's replacement text is tokenized too; its offsets name no source.
	if (S._parseError !== undefined && input === S._input) {
		S._parseError(input, code, start, end, severity);
	}
};
/**
 * @param {string} input input
 * @param {number} rangeStart start of the range
 * @param {number} rangeEnd end of the range
 * @returns {string} the range with NULLs replaced, per the DOCTYPE states
 */
const doctypePart = (input, rangeStart, rangeEnd) => {
	const raw = input.slice(rangeStart, rangeEnd);
	return S.inputHasNul ? raw.replace(/\0/g, "\uFFFD") : raw;
};
/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number, publicStart: number, publicEnd: number, systemStart: number, systemEnd: number, forceQuirks: boolean) => number} */
const handleDoctypeToken = (
	input,
	start,
	end,
	nameStart,
	nameEnd,
	publicStart,
	publicEnd,
	systemStart,
	systemEnd,
	forceQuirks
) => {
	// Only the token immediately after the start tag may be the swallowed
	// newline; anything else clears the flag (§13.2.6.4.7 "the next token").
	S.swallowNextNewline = false;
	S._tok.type = TOKEN_DOCTYPE;
	// A missing name and an empty one are alike to every consumer here, since the
	// spec's name states always append a character. Folding is ASCII-only, as
	// those states lowercase upper alpha and append the rest as written.
	S._tok.name =
		nameStart === -1
			? ""
			: asciiLowercase(doctypePart(input, nameStart, nameEnd));
	S._tok.publicId =
		publicStart === -1 ? null : doctypePart(input, publicStart, publicEnd);
	S._tok.systemId =
		systemStart === -1 ? null : doctypePart(input, systemStart, systemEnd);
	S._tok.publicStart = publicStart;
	S._tok.publicEnd = publicEnd;
	S._tok.systemStart = systemStart;
	S._tok.systemEnd = systemEnd;
	S._tok.forceQuirks = forceQuirks;
	S._tok.start = start;
	S._tok.end = end;
	dispatch();
	return end;
};
// A `<?...>` bogus comment is a processing instruction when its target is
// well-formed (§13.2.5). The tokenizer reports the source range; the DOM-level
// distinction is drawn here, so `tokenize` keeps reporting one comment token.
const PI_SCAN_COMMENT = 0;
const PI_SCAN_MATCH = 1;
// Cut short by EOF - the spec emits only an end-of-file token, so no node.
const PI_SCAN_DROP = 2;

/**
 * @param {string} input source
 * @param {number} start offset of the `<`
 * @param {number} end offset past the token
 * @returns {number} one of the `PI_SCAN_*` outcomes
 */
const scanProcessingInstruction = (input, start, end) => {
	const targetStart = start + 2;
	// Nothing after `<?`, so EOF landed in the open state and drops the token.
	if (targetStart >= end) return PI_SCAN_DROP;
	const first = input.charCodeAt(targetStart);
	if (!isAsciiAlpha(first) && first !== CC_LOW_LINE) return PI_SCAN_COMMENT;
	let i = targetStart + 1;
	while (i < end) {
		const cc = input.charCodeAt(i);
		if (
			isAsciiWhitespace(cc) ||
			cc === CC_QUESTION_MARK ||
			cc === CC_GREATER_THAN
		) {
			break;
		}
		if (
			!isAsciiAlphanumeric(cc) &&
			cc !== CC_HYPHEN_MINUS &&
			cc !== CC_LOW_LINE
		) {
			return PI_SCAN_COMMENT;
		}
		i++;
	}
	// EOF while still reading the target drops the token, whatever it spells; a
	// target that ends at a delimiter is judged below first.
	if (i === end) return PI_SCAN_DROP;
	// Reserved for XML, and common enough in legacy pages to keep as comments.
	if (
		rangeAsciiCaseInsensitiveMatch(input, targetStart, i, "xml") ||
		rangeAsciiCaseInsensitiveMatch(input, targetStart, i, "xml-stylesheet")
	) {
		return PI_SCAN_COMMENT;
	}
	S._piScanTargetEnd = i;
	// The rest ran into EOF instead of the closing `>`, so the token is dropped.
	if (input.charCodeAt(end - 1) !== CC_GREATER_THAN) return PI_SCAN_DROP;
	let contentEnd = end - 1;
	while (i < contentEnd && isAsciiWhitespace(input.charCodeAt(i))) i++;
	// A `?` right before the `>` closes the instruction instead of being data.
	if (contentEnd > i && input.charCodeAt(contentEnd - 1) === CC_QUESTION_MARK) {
		contentEnd--;
	}
	S._piScanDataStart = i;
	S._piScanDataEnd = contentEnd;
	return PI_SCAN_MATCH;
};

/** @type {(input: string, start: number, end: number, dataStart: number, dataEnd: number) => number} */
const handleCommentToken = (input, start, end, dataStart, dataEnd) => {
	// Only the token immediately after the start tag may be the swallowed
	// newline; anything else clears the flag (§13.2.6.4.7 "the next token").
	S.swallowNextNewline = false;
	// A CDATA section in foreign content arrives through this callback but is
	// character data, not a comment.
	if (
		input.startsWith("<![CDATA[", start) &&
		S._open.length > 0 &&
		adjustedCurrent() &&
		namespaceOf(adjustedCurrent()) !== NS_HTML
	) {
		const data = input.slice(dataStart, dataEnd).replace(/\r\n?/g, "\n");
		if (data !== "") {
			S._tok.type = TOKEN_CHAR;
			// A NUL stays a NUL: foreign content replaces it without clearing
			// frameset-ok, and an HTML integration point drops it (§13.2.5.69).
			S._tok.data = data;
			S._tok.start = start;
			S._tok.end = end;
			dispatch();
		}
		return end;
	}
	if (input.charCodeAt(start + 1) === CC_QUESTION_MARK) {
		const scan = scanProcessingInstruction(input, start, end);
		if (scan === PI_SCAN_DROP) return end;
		if (scan === PI_SCAN_MATCH) {
			S._tok.type = TOKEN_PROCESSING_INSTRUCTION;
			S._tok.name = input.slice(start + 2, S._piScanTargetEnd);
			const piRaw = input.slice(S._piScanDataStart, S._piScanDataEnd);
			S._tok.data = S.inputHasNul ? piRaw.replace(/\0/g, "\uFFFD") : piRaw;
			S._tok.start = start;
			S._tok.end = end;
			dispatch();
			return end;
		}
	}
	S._tok.type = TOKEN_COMMENT;
	const commentRaw = input.slice(dataStart, dataEnd);
	S._tok.data = S.inputHasNul
		? commentRaw.replace(/\0/g, "\uFFFD")
		: commentRaw;
	S._tok.start = start;
	S._tok.end = end;
	dispatch();
	return end;
};
/**
 * Whether `[start, end)` of the input holds a `&`. The parse's next `&` is
 * searched once per `&` rather than once per text run, as runs come in order.
 * @param {string} input the parse's source
 * @param {number} start offset of the run
 * @param {number} end offset past the run
 * @returns {boolean} whether the run holds a `&`
 */
const textHasAmpersand = (input, start, end) => {
	let amp = S.nextAmpersand;
	if (amp < start) {
		amp = input.indexOf("&", start);
		if (amp === -1) amp = input.length;
		S.nextAmpersand = amp;
	}
	return amp < end;
};
/** @type {(input: string, start: number, end: number) => number} */
const handleTextToken = (input, start, end) => {
	const tree = S;
	let data = "";
	// Whether `data` is known to hold no NUL: `skip.text`'s marker, or a run with
	// no reference to decode while the tokenizer has reported no NUL.
	let nulFree = false;
	// `skip.text` drops the node, so only whitespace-ness matters. Absent `&`,
	// `\0`, `\r` and a pending newline-swallow the decoded value is the raw range,
	// so a canonical marker stands in for it without slicing or decoding.
	if (tree.skipText && !tree.swallowNextNewline) {
		let hasNonWhitespace = false;
		let i = start;
		for (; i < end; i++) {
			const charCode = input.charCodeAt(i);
			// 2 = break (& / NUL / CR), 1 = whitespace, 0 = other.
			const scanClass = charCode < 128 ? TEXT_SCAN_CLASS[charCode] : 0;
			if (scanClass === 2) break;
			if (scanClass === 0) hasNonWhitespace = true;
		}
		if (i === end) {
			data = hasNonWhitespace ? "x" : " ";
			nulFree = true;
		}
	}
	if (!nulFree) {
		const raw = input.slice(start, end);
		// CR normalization only when a CR is actually present (common case has none).
		const normalized =
			tree.inputHasCr && raw.includes("\r") ? raw.replace(/\r\n?/g, "\n") : raw;
		data = normalized;
		// `decode` returns a run without `&` as it came and only a reported NUL is
		// replaced, so the current element is read for the few runs holding either.
		if (tree.inputHasNul || textHasAmpersand(input, start, end)) {
			const top = adjustedCurrent();
			const rawMode =
				tree.mode === MODE_TEXT ||
				(top !== 0 &&
					namespaceOf(top) === NS_HTML &&
					tagNameOf(top) === "plaintext");
			// The PLAINTEXT state never ends, and the insertion mode a `<plaintext>` was
			// opened in (a table's, a cell's, a caption's) stays the mode around it.
			const noDecode =
				top !== 0 &&
				namespaceOf(top) === NS_HTML &&
				(NO_DECODE_TEXT.has(tagNameOf(top)) ||
					(tree._scripting && tagNameOf(top) === "noscript")) &&
				(tree.mode === MODE_TEXT ||
					tree.mode === MODE_IN_BODY ||
					tagNameOf(top) === "plaintext");
			if (!noDecode) data = decode(normalized, false);
			// In RAWTEXT/RCDATA/script/PLAINTEXT, NULL becomes U+FFFD (tokenizer
			// rule); in data state NULLs pass through to be dropped in "in body".
			if (rawMode && tree.inputHasNul && data.includes("\0")) {
				data = data.replace(/\0/g, "\uFFFD");
			}
		} else {
			nulFree = true;
		}
		// pre/listing/textarea swallow a leading newline (post entity decode).
		if (tree.swallowNextNewline) {
			tree.swallowNextNewline = false;
			if (data[0] === "\n") data = data.slice(1);
		}
		if (data === "") return end;
	}
	// "In body" inserts a run holding no NUL as it is, and "in cell" hands it
	// there (§13.2.6.4.7, §13.2.6.4.15): no token to fill, no mode to dispatch.
	if (
		nulFree &&
		(tree.mode === MODE_IN_BODY || tree.mode === MODE_IN_CELL) &&
		!currentNodeIsForeign()
	) {
		tree.tokenEnd = end;
		reconstructAfe();
		insertCharacters(data, start, end);
		if (tree.framesetOk && !isAllAsciiWhitespace(data)) tree.framesetOk = false;
		if (tree._streamEligible && (tree._openStackChanged || tree._openSpliced)) {
			streamAfterToken();
		}
		return end;
	}
	tree._tok.type = TOKEN_CHAR;
	tree._tok.data = data;
	tree._tok.start = start;
	tree._tok.end = end;
	dispatch();
	return end;
};
/** @type {(input: string, nameStart: number, nameEnd: number, valueStart: number, valueEnd: number, quoteType: number) => number} */
const handleAttributeToken = (
	input,
	nameStart,
	nameEnd,
	valueStart,
	valueEnd,
	quoteType
) => {
	const tree = S;
	const columns = T;
	const name = internLowerName(ATTR_NAME_INTERN, input, nameStart, nameEnd);
	if (tree.pendAttrStart === 0) {
		tree.pendAttrStart = columns._attrCount + 1;
		tree.pendAttrDropped = false;
	}
	// Drop duplicate attribute names (per spec). Plain loop avoids a
	// per-attribute closure allocation on this hot path.
	let dup = false;
	for (let i = tree.pendAttrStart; i <= columns._attrCount; i++) {
		if (columns._attrNames[i] === name) {
			dup = true;
			break;
		}
	}
	if (dup) tree.pendAttrDropped = true;
	if (!dup) {
		// The raw value is read from the source by offset on demand, since
		// consumers re-resolve requests from it and the offsets have to stay
		// aligned. Only a valueless attribute stores an override.
		makeAttr(
			name,
			valueStart !== -1 ? null : "",
			nameStart,
			nameEnd,
			valueStart,
			valueEnd
		);
	}
	if (valueStart === -1) return nameEnd;
	return quoteType !== QUOTE_NONE ? valueEnd + 1 : valueEnd;
};
/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number, selfClosing: boolean) => number} */
const handleStartTagToken = (
	input,
	start,
	end,
	nameStart,
	nameEnd,
	selfClosing
) => {
	const tree = S;
	const columns = T;
	// Only the token immediately after the start tag may be the swallowed
	// newline; anything else clears the flag (§13.2.6.4.7 "the next token").
	tree.swallowNextNewline = false;
	// A start tag the tokenizer only emitted because it hit EOF mid-tag
	// is dropped, matching the spec's eof-in-tag handling.
	if (tree.eofInTag) {
		// Any attribute slots already allocated for it are orphaned.
		tree.pendAttrStart = 0;
		tree.pendAttrDropped = false;
		return end;
	}
	const name = internLowerName(TAG_NAME_INTERN, input, nameStart, nameEnd);
	if (name === "selectedcontent") tree._sawSelectedContent = true;
	tree._tok.type = TOKEN_START_TAG;
	tree._tok.name = name;
	// The reused token carries the tag's attribute run; every consumer of
	// `t.attrs` runs synchronously within this dispatch.
	tree._tok.attrs.start = tree.pendAttrStart;
	tree._tok.attrs.count =
		tree.pendAttrStart === 0 ? 0 : columns._attrCount + 1 - tree.pendAttrStart;
	// Only a name the run kept is tested: a dropped one repeats one of them.
	if (tree.pendAttrDropped) {
		for (let i = tree.pendAttrStart; i <= columns._attrCount; i++) {
			const attributeName = columns._attrNames[i];
			if (!isWordSpan(attributeName, 0, attributeName.length)) {
				tree._foreignSyntaxAttrRuns.add(tree.pendAttrStart);
				break;
			}
		}
	}
	tree.pendAttrStart = 0;
	tree.pendAttrDropped = false;
	tree._tok.selfClosing = selfClosing;
	tree._tok.swallowNewline = false;
	tree._tok.pos.start = start;
	tree._tok.pos.end = end;
	tree._tok.pos.tagEnd = end;
	tree._tok.pos.nameEnd = nameEnd;
	tree.selfClosingAcknowledged = false;
	// "In body" takes a start tag in HTML content without the token dispatch,
	// which would hand it to the same rules (§13.2.6.4.7).
	if (tree.mode === MODE_IN_BODY && !currentNodeIsForeign()) {
		tree.tokenEnd = end;
		startTagInBody(/** @type {StartTagToken} */ (tree._tok));
		if (tree._streamEligible && (tree._openStackChanged || tree._openSpliced)) {
			streamAfterToken();
		}
	} else {
		dispatch();
	}
	if (
		selfClosing &&
		tree._parseError !== undefined &&
		!tree.selfClosingAcknowledged &&
		!VOID.has(name) &&
		!ACKNOWLEDGED_NON_VOID.has(name)
	) {
		treeError(
			"non-void-html-element-start-tag-with-trailing-solidus",
			/** @type {Token} */ (tree._tok)
		);
	}
	if (tree._tok.swallowNewline) tree.swallowNextNewline = true;
	return end;
};
/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number) => number} */
const handleEndTagToken = (input, start, end, nameStart, nameEnd) => {
	const tree = S;
	const columns = T;
	// Only the token immediately after the start tag may be the swallowed
	// newline; anything else clears the flag (§13.2.6.4.7 "the next token").
	tree.swallowNextNewline = false;
	// The context's text has no end tag, so this one and all after it are text.
	if (tree._fragmentRawText) {
		if (input.includes("\0", start)) tree.inputHasNul = true;
		handleTextToken(input, start, input.length);
		return input.length;
	}
	// Dropped like a start tag the input ran out inside: `</p` and `</br` would
	// otherwise build the element a stray one of them inserts (§13.2.6.4.7).
	// Not in raw text, whose text mode reads an unfinished end tag as text.
	if (tree.eofInTag && tree.mode !== MODE_TEXT) {
		tree.pendAttrStart = 0;
		tree.pendAttrDropped = false;
		return end;
	}
	// Most end tags close the current element: compare the raw range against
	// its already-interned tag name - one case-folding walk, no hash/probe.
	let name;
	if (tree._open.length > 0) {
		const topName = columns._strings[tree._open[tree._open.length - 1]];
		if (rangeAsciiCaseInsensitiveMatch(input, nameStart, nameEnd, topName)) {
			name = topName;
		}
	}
	if (name === undefined) {
		name = internLowerName(TAG_NAME_INTERN, input, nameStart, nameEnd);
	}
	// End tags drop any parsed attributes (the slots are orphaned).
	tree.pendAttrStart = 0;
	tree.pendAttrDropped = false;
	tree._tok.type = TOKEN_END_TAG;
	tree._tok.name = name;
	tree._tok.pos.start = start;
	tree._tok.pos.end = end;
	tree._tok.pos.tagEnd = end;
	tree._tok.pos.nameEnd = nameEnd;
	// As a start tag: "in body" takes one in HTML content without the dispatch.
	if (tree.mode === MODE_IN_BODY && !currentNodeIsForeign()) {
		tree.tokenEnd = end;
		endTagInBody(/** @type {EndTagToken} */ (tree._tok));
		if (tree._streamEligible && (tree._openStackChanged || tree._openSpliced)) {
			streamAfterToken();
		}
		return end;
	}
	dispatch();
	return end;
};

/**
 * Hands the current token to the XML tree builder.
 * @returns {void}
 */
const dispatchXml = () => {
	processXml(
		/** @type {Token} */ (/** @type {Token | MutableToken} */ (S._tok))
	);
};

// A reference in the shape `decodeXmlReferences` reads one, matched in place.
const XML_REFERENCE_STICKY_REGEXP =
	/&(?:#(?:x[\da-fA-F]+|\d+)|([^\s&;#<>"'=/%]+));/y;

/**
 * @param {string} data decoded character data
 * @param {number} start source offset the token is reported at
 * @param {number} end source offset past it
 * @returns {void}
 */
const dispatchXmlCharacters = (data, start, end) => {
	if (data === "") return;
	S._tok.type = TOKEN_CHAR;
	S._tok.data = data;
	S._tok.start = start;
	S._tok.end = end;
	dispatchXml();
};

/**
 * Whether an entity's replacement text is markup once the entities it names are
 * expanded too. Memoized per parse, so nesting costs one visit per name.
 * @param {string} name declared entity name
 * @param {number=} depth entities traversed so far
 * @returns {boolean} true when expanding it can build a node other than text
 */
const xmlEntityHoldsMarkup = (name, depth = 0) => {
	if (S._xmlMarkupEntities === null) S._xmlMarkupEntities = new Map();
	const known = S._xmlMarkupEntities.get(name);
	if (known !== undefined) return known;
	// Beyond the expansion limit, tokenize conservatively without searching deeper.
	if (depth >= XML_ENTITY_DEPTH_LIMIT) return true;
	// A cycle reads its own name as text-only, which is what it expands to.
	S._xmlMarkupEntities.set(name, false);
	const replacement = /** @type {Map<string, string>} */ (S._xmlEntities).get(
		name
	);
	let holds = replacement !== undefined && replacement.includes("<");
	if (replacement !== undefined && !holds) {
		for (
			let i = replacement.indexOf("&");
			i !== -1 && !holds;
			i = replacement.indexOf("&", i + 1)
		) {
			XML_REFERENCE_STICKY_REGEXP.lastIndex = i;
			const match = XML_REFERENCE_STICKY_REGEXP.exec(replacement);
			holds =
				match !== null &&
				match[1] !== undefined &&
				xmlEntityHoldsMarkup(match[1], depth + 1);
		}
	}
	S._xmlMarkupEntities.set(name, holds);
	return holds;
};

/**
 * Where a position in a text token's folded text sits in the source: §2.11
 * folds each CRLF to one LF, so each one before it moves the position on by one.
 * The scan resumes from a position already mapped, so a token costs one pass.
 * @param {string} text the token's text, line ends folded
 * @param {number} start source offset of the text
 * @param {number} end source offset past it
 * @param {number} from a position in the text at or before `at`
 * @param {number} fromOffset the source offset `from` was read from
 * @param {number} at the position to map
 * @returns {number} the source offset it was read from
 */
const xmlSourceOffset = (text, start, end, from, fromOffset, at) => {
	if (text.length === end - start) return start + at;
	const source = S._input;
	let offset = fromOffset;
	for (let i = from; i < at; i++) {
		offset +=
			source.charCodeAt(offset) === CC_CR &&
			source.charCodeAt(offset + 1) === CC_LF
				? 2
				: 1;
	}
	return offset;
};

/**
 * Dispatch XML character data, expanding a reference to an entity whose
 * replacement text is itself markup (§4.4.2 "included") by tokenizing it in
 * place. What it builds is reported at the range of the reference that named it.
 * @param {string} text source text, line ends folded
 * @param {number} start source offset of the text
 * @param {number} end source offset past it
 * @returns {void}
 */
const dispatchXmlText = (text, start, end) => {
	if (S._xmlEntities === null || !text.includes("&")) {
		dispatchXmlCharacters(decodeXmlEntities(text), start, end);
		return;
	}
	let last = 0;
	let lastStart = start;
	for (let i = text.indexOf("&"); i !== -1; i = text.indexOf("&", i + 1)) {
		// An entity reference as `XML_REFERENCE_STICKY_REGEXP` reads one, scanned
		// where it is written: a match array per `&` costs more than its name.
		let nameEnd = i + 1;
		while (
			nameEnd < text.length &&
			!endsXmlReferenceName(text.charCodeAt(nameEnd))
		) {
			nameEnd++;
		}
		if (
			nameEnd === i + 1 ||
			nameEnd === text.length ||
			text.charCodeAt(nameEnd) !== CC_SEMICOLON
		) {
			continue;
		}
		const name = text.slice(i + 1, nameEnd);
		const replacement = S._xmlEntities.get(name);
		if (
			replacement === undefined ||
			!xmlEntityHoldsMarkup(name) ||
			S._xmlEntityStack.length >= XML_ENTITY_DEPTH_LIMIT ||
			S._xmlEntityStack.includes(name) ||
			S._xmlExpansionBudget < replacement.length
		) {
			continue;
		}
		const outer = S._xmlEntityRangeStart;
		// Inside an entity every node is reported at the outermost reference anyway.
		const referenceStart =
			outer === -1
				? xmlSourceOffset(text, start, end, last, lastStart, i)
				: start;
		dispatchXmlCharacters(
			decodeXmlEntities(text.slice(last, i)),
			lastStart,
			referenceStart
		);
		last = nameEnd + 1;
		lastStart =
			outer === -1
				? xmlSourceOffset(text, start, end, i, referenceStart, last)
				: end;
		i = last - 1;
		S._xmlExpansionBudget -= replacement.length;
		// The printer cannot rebuild a reference from what it expanded to, so a
		// document holding one prints as written.
		S._xmlVerbatim = true;
		if (outer === -1) {
			S._xmlEntityRangeStart = referenceStart;
			S._xmlEntityRangeEnd = lastStart;
		}
		S._xmlEntityStack.push(name);
		// A tag the replacement text ends inside is the entity's to drop, not the document's.
		const outerEofInTag = S.eofInTag;
		S.tokenizeXml(replacement, 0);
		S.eofInTag = outerEofInTag;
		S._xmlEntityStack.pop();
		if (outer === -1) S._xmlEntityRangeStart = -1;
	}
	dispatchXmlCharacters(
		decodeXmlEntities(last === 0 ? text : text.slice(last)),
		lastStart,
		end
	);
};

/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number, publicStart: number, publicEnd: number, systemStart: number, systemEnd: number, forceQuirks: boolean, subsetStart?: number, subsetEnd?: number) => number} */
const handleXmlDoctypeToken = (
	input,
	start,
	end,
	nameStart,
	nameEnd,
	publicStart,
	publicEnd,
	systemStart,
	systemEnd,
	forceQuirks,
	subsetStart,
	subsetEnd
) => {
	// §2.8: only the first DOCTYPE declares anything. `tokenizeXml`, the one
	// caller, passes the subset's range every time, -1 for none.
	if (
		subsetStart !== -1 &&
		S._xmlEntities === null &&
		S._xmlAttributeDeclarations === null
	) {
		readXmlInternalSubset(
			input,
			/** @type {number} */ (subsetStart),
			/** @type {number} */ (subsetEnd)
		);
	}
	S._tok.type = TOKEN_DOCTYPE;
	S._tok.name = nameStart === -1 ? "" : doctypePart(input, nameStart, nameEnd);
	S._tok.publicId =
		publicStart === -1 ? null : doctypePart(input, publicStart, publicEnd);
	S._tok.systemId =
		systemStart === -1 ? null : doctypePart(input, systemStart, systemEnd);
	S._tok.publicStart = publicStart;
	S._tok.publicEnd = publicEnd;
	S._tok.systemStart = systemStart;
	S._tok.systemEnd = systemEnd;
	// Set where the input ran out in it, as HTML's eof-in-doctype does: no `>`
	// closed it, or a quote or the subset ran to the end and took the last one.
	S._tok.forceQuirks =
		forceQuirks ||
		(end === input.length &&
			(input.charCodeAt(end - 1) !== CC_GREATER_THAN ||
				subsetEnd === end ||
				systemEnd === end ||
				publicEnd === end));
	S._tok.start = start;
	S._tok.end = end;
	dispatchXml();
	return end;
};

/** @type {(input: string, start: number, end: number, dataStart: number, dataEnd: number) => number} */
const handleXmlCommentToken = (input, start, end, dataStart, dataEnd) => {
	// Only `<![` opens a CDATA section: a comment or an instruction costs one read.
	const cdata =
		input.charCodeAt(start + 2) === CC_LEFT_SQUARE_BRACKET &&
		input.startsWith("<![CDATA[", start);
	// Character data needs an element to go in; outside the root it is a comment.
	if (cdata && S._open.length > 0) {
		const raw = input.slice(dataStart, dataEnd);
		const data =
			S._xmlEntityRangeStart === -1
				? raw.replace(XML_LINE_END_REGEXP, "\n")
				: raw;
		if (data !== "") {
			S._tok.type = TOKEN_CHAR;
			S._tok.data = S.inputHasNul ? data.replace(/\0/g, "\uFFFD") : data;
			S._tok.start = start;
			S._tok.end = end;
			dispatchXml();
		}
		return end;
	}
	if (input.charCodeAt(start + 1) === CC_QUESTION_MARK) {
		// §2.6: the target is a name, and the data starts past the whitespace after it.
		const targetEnd = xmlNameEnd(input, dataStart);
		S._tok.type = TOKEN_PROCESSING_INSTRUCTION;
		S._tok.name = input.slice(dataStart, targetEnd);
		const piRaw = input.slice(skipXmlWhitespace(input, targetEnd), dataEnd);
		S._tok.data =
			S.inputHasCr || S._xmlEntityRangeStart !== -1
				? piRaw.replace(XML_LINE_END_REGEXP, "\n")
				: piRaw;
	} else {
		S._tok.type = TOKEN_COMMENT;
		const raw = input.slice(dataStart, dataEnd);
		const commentRaw =
			S.inputHasCr || S._xmlEntityRangeStart !== -1
				? raw.replace(XML_LINE_END_REGEXP, "\n")
				: raw;
		S._tok.data = S.inputHasNul
			? commentRaw.replace(/\0/g, "\uFFFD")
			: commentRaw;
	}
	S._tok.start = start;
	S._tok.end = end;
	dispatchXml();
	return end;
};

/** @type {(input: string, start: number, end: number) => number} */
const handleXmlTextToken = (input, start, end) => {
	// Without declared entities, text builds a `Text` node and nothing else, and
	// `skip.text` drops it: only where it ended is left to record.
	if (S.skipText && S._xmlEntities === null) {
		S.tokenEnd = end;
		if (S._open.length !== 0) insertCharacters("", start, end);
		return end;
	}
	let text = input.slice(start, end);
	if (S.inputHasCr && S._xmlEntityRangeStart === -1) {
		text = text.replace(XML_LINE_END_REGEXP, "\n");
	}
	if (S.inputHasNul) text = text.replace(/\0/g, "\uFFFD");
	// Text of the source without an `&` holds no reference to decode or expand.
	if (S._xmlEntityRangeStart === -1 && !xmlSourceHoldsAmpersand(start, end)) {
		dispatchXmlCharacters(text, start, end);
	} else {
		dispatchXmlText(text, start, end);
	}
	return end;
};

/** @type {(input: string, nameStart: number, nameEnd: number, valueStart: number, valueEnd: number, quoteType: number) => number} */
const handleXmlAttributeToken = (
	input,
	nameStart,
	nameEnd,
	valueStart,
	valueEnd,
	quoteType
) => {
	// Names are case-sensitive and never interned: XML has no vocabulary to share.
	const name = input.slice(nameStart, nameEnd);
	if (S.pendAttrStart === 0) S.pendAttrStart = T._attrCount + 1;
	let duplicate = false;
	const names = T._attrNames;
	const count = T._attrCount;
	for (let i = S.pendAttrStart; i <= count; i++) {
		if (names[i] === name) {
			duplicate = true;
			break;
		}
	}
	if (!duplicate) {
		if (S._xmlEntityRangeStart !== -1) {
			// Inside an entity's replacement text, which no offset into the source reaches.
			makeAttr(
				name,
				valueStart === -1 ? "" : input.slice(valueStart, valueEnd),
				-1,
				-1,
				-1,
				-1
			);
		} else {
			// `makeAttr`, inlined: this runs once per attribute of the document.
			const i = count + 1;
			T._attrCount = i;
			if (i >= T._attrCapacity) growAttrColumns(i + 1);
			T._attrNameStarts[i] = nameStart;
			T._attrNameEnds[i] = nameEnd;
			T._attrValueStarts[i] = valueStart;
			T._attrValueEnds[i] = valueEnd;
			T._attrFlags[i] = 0;
			T._attrNames[i] = name;
			T._attrValues[i] = valueStart !== -1 ? null : "";
		}
	}
	if (valueStart === -1) return nameEnd;
	return quoteType !== QUOTE_NONE ? valueEnd + 1 : valueEnd;
};

/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number, selfClosing: boolean) => number} */
const handleXmlStartTagToken = (
	input,
	start,
	end,
	nameStart,
	nameEnd,
	selfClosing
) => {
	const attrStart = S.pendAttrStart;
	S.pendAttrStart = 0;
	// The input or the next `<` ended the tag before its `>`, which drops it
	// as HTML's eof-in-tag does, so its bytes read alone parse the same.
	if (S.eofInTag || input.charCodeAt(end - 1) !== CC_GREATER_THAN) return end;
	S._tok.type = TOKEN_START_TAG;
	S._tok.name = input.slice(nameStart, nameEnd);
	S._tok.attrs.start = attrStart;
	S._tok.attrs.count = attrStart === 0 ? 0 : T._attrCount + 1 - attrStart;
	S._tok.selfClosing = selfClosing;
	S._tok.pos.start = start;
	S._tok.pos.end = end;
	S._tok.pos.tagEnd = end;
	S._tok.pos.nameEnd = nameEnd;
	dispatchXml();
	return end;
};

/** @type {(input: string, start: number, end: number, nameStart: number, nameEnd: number) => number} */
const handleXmlEndTagToken = (input, start, end, nameStart, nameEnd) => {
	S.pendAttrStart = 0;
	S._tok.type = TOKEN_END_TAG;
	S._tok.name = input.slice(nameStart, nameEnd);
	S._tok.pos.start = start;
	S._tok.pos.end = end;
	S._tok.pos.tagEnd = end;
	S._tok.pos.nameEnd = nameEnd;
	dispatchXml();
	return end;
};

/**
 * `parseHtml` without its check, for the parses a `grammar` run makes itself.
 * @param {string} input HTML source
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {HtmlParseOptions=} options parse options (fragment context, AST skips)
 * @returns {HtmlDocument} ref to the document node - read through `A`; valid until the next parse
 */
const parseHtmlUnchecked = (input, pos = 0, options = {}) => {
	S._input = input;
	S.nextAmpersand = -1;
	S.inputHasCr = input.includes("\r");
	// The tokenizer reports every literal NUL before emitting its token, letting
	// the parse-error callback set this flag without a separate full-input scan.
	S.inputHasNul = false;
	// Only an unknown name's entry is a slice of the last document; one naming a
	// known element is a shared constant, and stays warm across parses.
	if (!S._appending) {
		dropSourceBackedNames(TAG_NAME_INTERN);
		dropSourceBackedNames(ATTR_NAME_INTERN);
		S._treeBuilt = false;
	}
	const fragmentContext = options.fragmentContext;
	const skip = options.skip === undefined ? EMPTY_SKIP : options.skip;
	S._parseError = options.parseError;
	S._scripting = options.scripting === true;
	S._srcdocDocument = options.srcdoc === true;
	S._xmlMode = options.xml === true;
	S._xmlEntities = null;
	S._xmlAttributeDeclarations = null;
	S._xmlEntityRangeStart = -1;
	S._xmlNextAmpersand = -1;
	S._xmlMarkupEntities = null;
	S._xmlVerbatim = false;
	S._xmlEntityStack.length = 0;
	S._xmlExpansionBudget = XML_ENTITY_EXPANSION_BUDGET;
	S._sourceShellEnds = 0;
	S._leftBodyAt = -1;
	S.skipText = skip.text === true;
	S._skipComments = skip.comments === true;
	S._skipDoctype = skip.doctype === true;
	if (!S._appending) resetColumns();
	if (S._entered.length !== 0) S._entered.length = 0;
	S._skipFrom = -1;
	S._streaming = false;
	S._docSkipped = false;
	S._openStackChanged = false;
	S._openSpliced = false;
	S._streamHalted = false;
	// WHY: pre-size the columns from the input length. A document past
	// `SHRINK_CAPACITY` re-enters with released columns, and the doubling
	// cascade would re-allocate and copy every one of them several times per
	// parse. The densest realistic HTML runs about 12 bytes per node and 50 per
	// attribute, so `len/12` and `len/48` reach the final capacity in one
	// allocation, a sparser document over-allocates scratch the release frees,
	// and doubling stays as the net under a short estimate. `skip.text`, which
	// `HtmlParser` uses, drops roughly half the nodes and so estimates `len/24`;
	// attributes are untouched by it.
	let nodeEstimate = (input.length / (S.skipText ? 24 : 12)) | 0;
	let attrEstimate = (input.length / 48) | 0;
	// A long inline style/script or comment has very few markup delimiters, so
	// estimating columns from its byte length wastes memory. Probe only until the
	// document proves dense; `indexOf` skips the long raw-text spans natively.
	if (
		nodeEstimate > (T._nodeCapacity || 4096) ||
		attrEstimate > (T._attrCapacity || 4096)
	) {
		let markupCount = 0;
		let searchFrom = 0;
		while (markupCount <= SPARSE_MARKUP_LIMIT) {
			const next = input.indexOf("<", searchFrom);
			if (next < 0) break;
			markupCount++;
			searchFrom = next + 1;
		}
		if (markupCount <= SPARSE_MARKUP_LIMIT) {
			nodeEstimate = Math.min(nodeEstimate, markupCount * 2 + 16);
			attrEstimate = Math.min(attrEstimate, markupCount * 8 + 16);
		}
	}
	if (S._streamEligible) {
		// Streaming recycles node ids, so a document past the threshold peaks at
		// the activation point plus a batch of headroom rather than at the whole
		// estimate. Attributes are not recycled, so their estimate stands.
		const cap = STREAM_MIN_NODES + FLUSH_BATCH * 2;
		if (nodeEstimate > cap) nodeEstimate = cap;
	}
	if (!S._appending && nodeEstimate > T._nodeCapacity) {
		growNodeColumns(nodeEstimate, true);
	}
	if (!S._appending && attrEstimate > T._attrCapacity) {
		growAttrColumns(attrEstimate, true);
	}
	S._locConverter = undefined;
	S._cursorEpoch = (S._cursorEpoch + 1) | 0;
	S._doc = makeNode(NodeType.Document, 0, 0);
	T._strings[S._doc] = "";
	S.mode = MODE_INITIAL;
	S._originalMode = 0;
	S._open.length = 0;
	S._scopeIndexed = 0;
	S._afe.length = 0;
	S.head = 0;
	S._form = 0;
	S.framesetOk = true;
	S.pendAttrStart = 0;
	S.pendAttrDropped = false;
	S.fosterParenting = false;
	S._fosteredLog = null;
	S._printFromSource = false;
	S._fosteredRuns = null;
	S._fosteredNodes = null;
	S._fosterHolders = null;
	// Node slots are reused between parses, so the marks come off with the sets.
	if (!S._appending && S._fosterVerbatim !== null) {
		for (const n of S._fosterVerbatim) T._flags[n] &= ~FLAG_FOSTER_REGION;
	}
	S._fosterVerbatim = null;
	S._fosterOpenTail = null;
	S._fosterSpanEnd = 0;
	S._fosterMoves = null;
	S._templateModes.length = 0;
	S._quirks = false;
	S._quirksDisputed = false;
	S._fragment = 0;
	S.tokenEnd = 0;
	S._sharedPlace.parent = S._doc;
	S._sharedPlace.beforeNode = 0;
	S._pendingTableChars = null;
	S.swallowNextNewline = false;
	S.eofInTag = false;
	S._fragmentRawText = false;
	S._sawSelectedContent = false;

	// ---------- fragment setup ----------
	if (fragmentContext) {
		let ctxName = fragmentContext.toLowerCase();
		let ctxNs = NS_HTML;
		if (ctxName.startsWith("svg ")) {
			ctxNs = NS_SVG;
			ctxName = ctxName.slice(4);
		} else if (ctxName.startsWith("math ")) {
			ctxNs = NS_MATHML;
			ctxName = ctxName.slice(5);
		}
		S._fragment = mkEl(ctxName, ctxNs, EMPTY_ATTRS, null);
		const htmlEl = mkEl("html", NS_HTML, EMPTY_ATTRS, null);
		appendChild(S._doc, htmlEl);
		S._open.push(htmlEl);
		if (ctxNs !== NS_HTML) {
			S.mode = MODE_IN_BODY;
		} else if (
			[
				"title",
				"textarea",
				"style",
				"xmp",
				"iframe",
				"noembed",
				"noframes",
				"script"
			].includes(ctxName)
		) {
			S._originalMode = MODE_IN_BODY;
			S.mode = MODE_TEXT;
		} else if (ctxName === "noscript" || ctxName === "plaintext") {
			S.mode = MODE_IN_BODY;
		} else {
			// A template context's mode goes on first, so the reset reads it.
			if (ctxName === "template") S._templateModes.push(MODE_IN_TEMPLATE);
			resetInsertionMode();
		}
		S._fragmentRawText =
			ctxNs === NS_HTML &&
			getContentModeForTag(ctxName, S._scripting) !== STATE_DATA;
	}

	// Everything outside the root element is the document's too, so it spans all.
	T._ends[S._doc] = input.length;
	// A `skipChildren()` on the root means nothing under it is visited, so the
	// walk never starts and only the document's own `exit` is left to fire.
	if (S._streamEligible && !enterNode(S._doc)) {
		S._streamEligible = false;
		S._docSkipped = true;
	}
	if (S._xmlMode) {
		S._xmlEntityMemoOpen = true;
		// A `parseError` callback may throw; the next parse must not read these.
		try {
			S.tokenizeXml(S._input, pos);
		} finally {
			S._xmlEntityMemoOpen = false;
			S._xmlTextEntityMemo = null;
			S._xmlAttributeEntityMemo = null;
		}
	} else {
		// Read after the document's `enter`, which may run a nested process
		// that sets the fragment and the scripting flag too.
		S.tokenize(S._input, pos, S._fragment ? tagNameOf(S._fragment) : undefined);
		S._tok.type = TOKEN_EOF;
		dispatch();
	}
	S._parseError = undefined;
	if (!S._appending) S._treeBuilt = true;
	// What the input left open ends with it, short of the nodes placed after the
	// body, which `html` alone holds.
	for (let i = 0; i < S._open.length; i++) {
		if (T._nameEnds[S._open[i]] !== 0) {
			T._ends[S._open[i]] =
				i !== 0 && S._leftBodyAt !== -1 ? S._leftBodyAt : S._input.length;
		}
	}

	// WHY: not while printing. The mirror is content the engine makes, with no
	// source text behind it, and the printer emits what it walks - so serializing
	// it would write the selected option's subtree into the document, which the
	// engine reading that output would then mirror a second time.
	if (S._sawSelectedContent && S._writer === undefined && !S._keeping) {
		mirrorSelectedContent(S._doc, 0);
	}
	if (S._streamEligible) streamFinish(S._doc);
	else if (S._docSkipped) exitNode(S._doc, true);

	return S._doc;
};

/**
 * @param {string} input HTML source
 * @param {number=} pos start byte offset (string input only; default `0`)
 * @param {HtmlParseOptions=} options parse options (fragment context, AST skips)
 * @returns {HtmlDocument} ref to the document node - read through `A`; valid until the next parse
 */
const parseHtml = (input, pos, options) => {
	beginParse("parseHtml");
	S._directParsing = true;
	try {
		return parseHtmlUnchecked(input, pos, options);
	} finally {
		S._directParsing = false;
	}
};

/**
 * Deep-clone a node into fresh ids, dropping attribute source offsets and the
 * raw-text body span so cloned content does not re-emit dependencies.
 * @param {HtmlNodeRef} node node
 * @returns {HtmlNodeRef} clone
 */
const cloneSubtree = (node) => {
	const ty = T._types[node];
	const clone = makeNode(ty, T._starts[node], T._ends[node]);
	T._strings[clone] = T._strings[node];
	if (ty !== NodeType.Element) return clone;
	T._flags[clone] = T._flags[node];
	const attrs = cloneAttrs(node);
	T._attrStarts[clone] = attrs.start;
	T._attrCounts[clone] = attrs.count;
	T._tagEnds[clone] = T._tagEnds[node];
	T._nameEnds[clone] = T._nameEnds[node];
	// Empty body span: the clone re-emits no raw-text dependency.
	T._contentEnds[clone] = T._tagEnds[node];
	for (let k = T._firstChildren[node]; k !== 0; k = T._nextSiblings[k]) {
		appendChild(clone, cloneSubtree(k));
	}
	// Clone `<template>` content into the clone's own fragment.
	const tc = templateContentOf(node);
	if (tc !== 0) {
		const fragment = makeNode(NodeType.DocumentFragment, 0, 0);
		T._strings[fragment] = "";
		// Parent link so the iterative walk can ascend out of the content.
		T._parents[fragment] = clone;
		T._contentEnds[clone] = fragment;
		T._flags[clone] |= FLAG_HAS_TEMPLATE;
		for (let k = T._firstChildren[tc]; k !== 0; k = T._nextSiblings[k]) {
			appendChild(fragment, cloneSubtree(k));
		}
	}
	return clone;
};

/**
 * The selected option of a select: the last `<option selected>`, else the
 * first option (scanning direct children and `<optgroup>` children).
 * @param {HtmlElement} select select element
 * @returns {HtmlElement} selected option (0 = none)
 */
const selectedOption = (select) => {
	/** @type {Mutable<HtmlElement[]>} */
	const options = [];
	/** @param {HtmlElement} el element */
	const collect = (el) => {
		for (let c = T._firstChildren[el]; c !== 0; c = T._nextSiblings[c]) {
			if (T._types[c] !== NodeType.Element || namespaceOf(c) !== NS_HTML) {
				continue;
			}
			if (T._strings[c] === "option") options.push(c);
			else if (T._strings[c] === "optgroup") collect(c);
		}
	};
	collect(select);
	if (options.length === 0) return 0;
	for (let i = options.length - 1; i >= 0; i--) {
		const el = options[i];
		if (findAttr(T._attrStarts[el], T._attrCounts[el], "selected") !== 0) {
			return el;
		}
	}
	return options[0];
};

/**
 * Fill each `<selectedcontent>` with a clone of its `<select>`'s selected
 * option subtree (the customizable-select mirroring behavior). Not while
 * printing: the clone has no source behind it, and the printer writes what it
 * walks (see the call site).
 * @param {HtmlNodeRef} node node
 * @param {HtmlElement} select nearest ancestor select (0 = none)
 */
const mirrorSelectedContent = (node, select) => {
	// A `<template>`'s children live in its content fragment.
	const tc = templateContentOf(node);
	const container = tc !== 0 ? tc : node;
	for (
		let child = T._firstChildren[container];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		if (T._types[child] !== NodeType.Element) continue;
		if (namespaceOf(child) === NS_HTML && T._strings[child] === "select") {
			mirrorSelectedContent(child, child);
		} else if (
			select !== 0 &&
			namespaceOf(child) === NS_HTML &&
			T._strings[child] === "selectedcontent"
		) {
			const option = selectedOption(select);
			if (option !== 0) {
				// Replace the children with clones of the option's subtree.
				T._firstChildren[child] = 0;
				T._lastChildren[child] = 0;
				for (
					let k = T._firstChildren[option];
					k !== 0;
					k = T._nextSiblings[k]
				) {
					appendChild(child, cloneSubtree(k));
				}
				// A `<select>` carried into the clone is a select of its own there, so
				// its `<selectedcontent>` mirrors inside the copy as it would anywhere.
				mirrorSelectedContent(child, 0);
			}
		} else if (
			select !== 0 &&
			namespaceOf(child) === NS_HTML &&
			T._strings[child] === "option"
		) {
			// An option is what a `<selectedcontent>` mirrors, so nothing inside one
			// mirrors: not a `<selectedcontent>` written there, and not a `<select>`
			// nested under it either.
		} else {
			mirrorSelectedContent(child, select);
		}
	}
};

// An end tag naming `noscript`, or text spelling one: a false match costs a reparse.
const NOSCRIPT_END_TAG_REGEXP = /<\/noscript[\t\n\f\r />]/gi;
const NOSCRIPT_START_TAG_REGEXP = /<noscript/i;

/**
 * Whether the source writes more `</noscript>` end tags than the tree closed a
 * `noscript` with: one it ignored can still close a `noscript` with scripting off.
 * @param {string} input the source
 * @returns {boolean} true when a reader with scripting off may read the print apart
 */
const noscriptEndIgnored = (input) => {
	const ends = input.match(NOSCRIPT_END_TAG_REGEXP);
	if (ends === null) return false;
	let closed = 0;
	for (let n = 1; n <= T._nodeCount; n++) {
		if (
			T._types[n] === NodeType.Element &&
			tagNameOf(n) === "noscript" &&
			endTagStart(n) !== -1
		) {
			closed++;
		}
	}
	return ends.length > closed;
};

/**
 * Whether a `noscript` read as text holds a `<`: with scripting off that text is
 * markup, and a comment, quote or raw-text element left open in it runs past
 * the end tag where the print may spell what follows differently.
 * @returns {boolean} true when a reader with scripting off may read the print apart
 */
const noscriptHoldsMarkup = () => {
	const tree = S;
	const columns = T;
	// An HTML tree holds a `noscript` only where the source spells its start tag
	// or as a fragment's context; in XML an entity's replacement text can spell one.
	if (
		!tree._xmlMode &&
		tree._fragment === 0 &&
		!NOSCRIPT_START_TAG_REGEXP.test(tree._input)
	) {
		return false;
	}
	const types = columns._types;
	const strings = columns._strings;
	const element = NodeType.Element;
	for (let n = 1; n <= columns._nodeCount; n++) {
		if (types[n] !== element || strings[n] !== "noscript") continue;
		for (let c = firstChild(n); c !== 0; c = nextSibling(c)) {
			if (types[c] === NodeType.Text && dataOf(c).includes("<")) {
				return true;
			}
		}
	}
	return false;
};

/**
 * The text of every comment in the tree, which is what the print may drop: one a
 * reader with scripting off finds outside it, the print read as text instead.
 * @returns {Set<string>} the comments' data
 */
const commentData = () => {
	/** @type {Mutable<Set<string>>} */
	const out = new Set();
	for (let n = 1; n <= T._nodeCount; n++) {
		if (T._types[n] === NodeType.Comment) out.add(dataOf(n));
	}
	return out;
};

/**
 * The `comments` option resolved to what it means per comment: `true` every
 * one, `false` none, `"some"` the ones that carry something, or a predicate
 * over the comment's own text - which is what a pattern compiles to here, so no
 * print re-reads one per comment. A pattern is matched from the start each
 * time, since a `g` flag would otherwise carry an index between comments.
 * @param {Required<HtmlTransformOptions>["comments"]} comments the option
 * @returns {boolean | "some" | ((comment: string, line: number, column: number) => boolean)} what it keeps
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
 * `optimization.minimize.html` names beside the transforms that are off until
 * asked for. Exported so the minify function the minimizer plugin ships to its
 * workers can pick them without repeating the names.
 * @param {HtmlTransformOptions} options an options object that may carry them
 * @returns {HtmlTransformOptions | undefined} the switches, or undefined when none is set
 */
const pickTransforms = (options) => {
	/** @type {HtmlTransformOptions | undefined} */
	let out;
	for (const name of Object.keys(ALL_TRANSFORMS)) {
		const value = options[/** @type {keyof HtmlTransformOptions} */ (name)];
		if (value === undefined) continue;
		if (out === undefined) out = {};
		/** @type {{ [name: string]: HtmlTransformOptions[keyof HtmlTransformOptions] }} */ (
			out
		)[name] = value;
	}
	return out;
};

/**
 * Preserve ID-bearing subtrees without guessing which references can reach them.
 * @returns {void}
 */
const collectSvgIdAncestors = () => {
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		for (let attribute = start; attribute < end; attribute++) {
			const name = T._attrNames[attribute];
			if (
				(name !== "id" && name !== "xml:id") ||
				xmlAttributeValue(attribute) === "" ||
				(S._xmlRemovedAttributes !== null &&
					S._xmlRemovedAttributes.has(attribute))
			) {
				continue;
			}
			// Each ancestor is marked once even when many descendants have IDs.
			for (
				let ancestor = node;
				ancestor !== 0 && !S._svgIdAncestors.has(ancestor);
				ancestor = T._parents[ancestor]
			) {
				S._svgIdAncestors.add(ancestor);
			}
			break;
		}
	}
};

// The CSS parser loads on first use, not at module load - `HtmlGenerator`
// defers it the same way, and most documents carry no SVG styling or URLs.
/** @type {typeof syntaxParser | undefined} */
let loadedCssParser;

/**
 * @returns {typeof syntaxParser} the CSS parser, through the CSS syntax facade
 */
const cssParser = () =>
	loadedCssParser || (loadedCssParser = require("../css/syntax").parser);

/**
 * Whether CSS depends on attribute spellings, mentions a property or imports unread styles.
 * @param {string} source a stylesheet or declaration list
 * @param {string=} property the geometry property, or omitted to check attribute selectors
 * @returns {boolean} whether the stylesheet can depend on the spelling
 */
const hasSvgStyleProperty = (source, property) => {
	const { TokenType, readToken, unescapeIdentifier } = cssParser();

	const token = {
		type: 0,
		start: 0,
		end: 0,
		isId: false,
		contentStart: 0,
		contentEnd: 0,
		unitStart: 0
	};
	let position = 0;
	while (readToken(source, position, token) !== undefined) {
		position = token.end;
		if (property === undefined && token.type === TokenType.LeftSquareBracket) {
			return true;
		}
		if (
			(token.type === TokenType.AtKeyword &&
				asciiLowercase(
					unescapeIdentifier(source.slice(token.start + 1, token.end))
				) === "import") ||
			(token.type === TokenType.Function &&
				asciiLowercase(
					unescapeIdentifier(source.slice(token.start, token.end - 1))
				) === "attr")
		) {
			return true;
		}
		if (
			token.type === TokenType.Ident &&
			asciiLowercase(
				unescapeIdentifier(source.slice(token.start, token.end))
			) === property
		) {
			return true;
		}
	}
	return false;
};

/**
 * Keep attribute spellings compatible with selectors, animation targets and unread styles.
 * @param {string=} property the geometry property, or omitted to check attribute selectors
 * @returns {boolean} whether a document may depend on the spelling
 */
const hasSvgGeometryDependency = (property) => {
	// Only an element's own attributes: a tag the input ran out in leaves its
	// attributes in the columns, but no element holds them.
	const removedNodes = S._xmlRemovedNodes;
	const removedAttributes = S._xmlRemovedAttributes;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			(removedNodes !== null && removedNodes.has(node))
		) {
			continue;
		}
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		for (let attribute = start; attribute < end; attribute++) {
			// What an earlier pass removed, an inlined stylesheet among it, is gone.
			if (removedAttributes !== null && removedAttributes.has(attribute)) {
				continue;
			}
			const name = T._attrNames[attribute];
			if (name === "attributeName") {
				const value = xmlAttributeValue(attribute);
				if (
					value === property ||
					(property === "transform" && value.endsWith("Transform"))
				) {
					return true;
				}
			} else if (
				(name === "rel" &&
					asciiLowercase(xmlAttributeValue(attribute))
						.split(/[\t\n\f\r ]+/)
						.includes("stylesheet")) ||
				(name === "style" &&
					hasSvgStyleProperty(xmlAttributeValue(attribute), property))
			) {
				return true;
			}
		}
	}
	for (let node = 1; node <= T._nodeCount; node++) {
		if (removedNodes !== null && removedNodes.has(node)) continue;
		if (
			T._types[node] === NodeType.ProcessingInstruction &&
			S._piTargets.get(node) === "xml-stylesheet"
		) {
			return true;
		}
		if (T._types[node] !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			property === "transform" &&
			(localName === "animateTransform" || localName === "animateMotion")
		) {
			return true;
		}
		if (localName !== "style") continue;
		let source = "";
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] === NodeType.Text) source += T._strings[child];
		}
		if (hasSvgStyleProperty(source, property)) return true;
	}
	return false;
};

/**
 * Find a stylesheet or a link to one inside an element, which applies wherever it sits.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} whether a descendant is a style or links a stylesheet
 */
const holdsXmlStylesheetLink = (node) => {
	/** @type {Mutable<number[]>} */
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			if (svgLocalName(child) === "style") return true;
			const start = T._attrStarts[child];
			for (let i = start; i < start + T._attrCounts[child]; i++) {
				if (
					T._attrNames[i] === "rel" &&
					/(?:^|[\t\n\f\r ])stylesheet(?:$|[\t\n\f\r ])/i.test(
						xmlAttributeValue(i)
					)
				) {
					return true;
				}
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Unlink every removed node from its parent's children.
 * @returns {void}
 */
const spliceRemovedXmlNodes = () => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removed.has(node)) continue;
		let previous = 0;
		for (let child = T._firstChildren[node]; child !== 0;) {
			const next = T._nextSiblings[child];
			if (removed.has(child)) {
				if (previous === 0) T._firstChildren[node] = next;
				else T._nextSiblings[previous] = next;
				if (T._lastChildren[node] === child) {
					T._lastChildren[node] = previous;
				}
			} else {
				previous = child;
			}
			child = next;
		}
	}
};

/**
 * Resolve a prefix through the `xmlns` declarations in scope at an element.
 * @param {HtmlNodeRef} node the element
 * @param {string} prefix the prefix
 * @returns {string} its namespace, or "" when none is declared
 */
const xmlPrefixNamespace = (node, prefix) => {
	const declaration = `xmlns:${prefix}`;
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const start = T._attrStarts[current];
		for (let i = start; i < start + T._attrCounts[current]; i++) {
			if (T._attrNames[i] === declaration) return xmlAttributeValue(i);
		}
	}
	return "";
};

/**
 * Whether an element sits inside one with a given local name.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the ancestor's local name
 * @returns {boolean} true when an ancestor has that name
 */
const hasSvgAncestor = (node, name) => {
	for (
		let ancestor = T._parents[node];
		T._types[ancestor] === NodeType.Element;
		ancestor = T._parents[ancestor]
	) {
		if (svgLocalName(ancestor) === name) return true;
	}
	return false;
};

/**
 * Whether an element is a link inside a switch, which Blink renders as a switch itself.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when its children must keep their order and count
 */
const isSvgSwitchLink = (node) =>
	svgLocalName(node) === "a" && hasSvgAncestor(node, "switch");

/**
 * Whether an element holds a descendant with a given local name.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the local name
 * @returns {boolean} true when a descendant has it
 */
const svgSubtreeHas = (node, name) => {
	/** @type {Mutable<number[]>} */
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			if (svgLocalName(child) === name) return true;
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Drop transform attributes whose lists compose to the identity, as if never written.
 * A transform stays above a foreign object, whose fixed boxes it would contain, and
 * on a gradient or pattern with a template, which would lend its own instead.
 * @param {HtmlNodeRef} node the element
 * @param {string} localName its local name
 * @param {MutablyBorrowed<Map<string, number>>} attributes its attributes, updated in place
 * @returns {void}
 */
const dropIdentitySvgTransforms = (node, localName, attributes) => {
	const name =
		localName === "pattern"
			? "patternTransform"
			: localName === "linearGradient" || localName === "radialGradient"
				? "gradientTransform"
				: "transform";
	const index = attributes.get(name);
	if (index === undefined) return;
	if (name === "transform") {
		if (
			!SVG_TRANSFORM_FOLD_TARGETS.has(localName) ||
			svgSubtreeHas(node, "foreignObject")
		) {
			return;
		}
	} else {
		for (const attribute of attributes.keys()) {
			if (attribute === "href" || attribute.endsWith(":href")) return;
		}
	}
	const value = svgAttributeValue(index);
	const short =
		trimSvgValue(value) === ""
			? ""
			: shortenSvgNumericValue(value, "transform");
	if (
		short === "" ||
		(short !== null &&
			/^(?:translate\(0\)|scale\(1\)|rotate\(0\)|skew[XY]\(0\))$/.test(short))
	) {
		/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
		attributes.delete(name);
	}
};

/**
 * Repeat cleanup passes until a round removes and rewrites nothing, at most eight times.
 * @param {() => void} round one round of the passes
 * @returns {void}
 */
const settleSvgCleanup = (round) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let count = 0; count < 8; count++) {
		const before = `${removedNodes.size} ${removedAttributes.size} ${T._attrCount}`;
		round();
		if (
			`${removedNodes.size} ${removedAttributes.size} ${T._attrCount}` ===
			before
		) {
			return;
		}
	}
};

/**
 * Mark an element and everything inside it removed.
 * @param {HtmlNodeRef} node the element
 * @returns {void}
 */
const removeXmlSubtree = (node) => {
	/** @type {MutablyBorrowed<Set<number>>} */
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Mutable<number[]>} */
	const pending = [node];
	while (pending.length !== 0) {
		const current = /** @type {number} */ (pending.pop());
		removed.add(current);
		if (T._types[current] !== NodeType.Element) continue;
		for (
			let child = T._firstChildren[current];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			pending.push(child);
		}
	}
};

/**
 * Spell a CSS escape's code point, U+FFFD standing for zero, a surrogate or one past U+10FFFF.
 * @param {number} code the code point
 * @returns {string} its character
 */
const cssCodePoint = (code) =>
	code === 0 || (code >= 0xd800 && code <= 0xdfff) || code > 0x10ffff
		? "\uFFFD"
		: String.fromCodePoint(code);

/**
 * Trim the whitespace CSS reads as such, which U+00A0 and other spaces are not.
 * @param {string} text the text
 * @returns {string} the text without leading and trailing CSS whitespace
 */
const trimCss = (text) => text.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "");

/**
 * Split CSS text at a delimiter outside strings, parentheses and brackets.
 * @param {string} text the text
 * @param {string} delimiter the one-character delimiter
 * @returns {string[] | null} the parts, or null where a string or group never closes
 */
const splitSvgCss = (text, delimiter) => {
	/** @type {Mutable<string[]>} */
	const parts = [];
	let depth = 0;
	let quote = "";
	let start = 0;
	for (let index = 0; index < text.length; index++) {
		const char = text.charAt(index);
		if (quote !== "") {
			if (char === quote) quote = "";
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "{" || char === "}") {
			return null;
		} else if (char === "(" || char === "[") {
			depth++;
		} else if (char === ")" || char === "]") {
			depth--;
			if (depth < 0) return null;
		} else if (char === delimiter && depth === 0) {
			parts.push(text.slice(start, index));
			start = index + 1;
		}
	}
	if (quote !== "" || depth !== 0) return null;
	parts.push(text.slice(start));
	return parts;
};

/**
 * Replace CSS comments outside strings with a space, as CSS reads them.
 * @param {string} text the CSS
 * @returns {string | null} the text without comments, or null where one never closes
 */
const stripSvgCssComments = (text) => {
	if (!text.includes("/*")) return text;
	let output = "";
	let quote = "";
	for (let index = 0; index < text.length; index++) {
		const char = text.charAt(index);
		if (quote !== "") {
			if (char === quote) quote = "";
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "/" && text.charAt(index + 1) === "*") {
			const end = text.indexOf("*/", index + 2);
			if (end === -1) return null;
			output += " ";
			index = end + 1;
			continue;
		}
		output += char;
	}
	return output;
};

/**
 * Read a declaration list into names and values, `!important` kept on the value.
 * @param {string} text the declarations, without braces
 * @returns {[string, string][] | null} the declarations in order, or null where one does not parse
 */
const svgCssDeclarations = (text) => {
	const parts = splitSvgCss(text, ";");
	if (parts === null) return null;
	/** @type {Mutable<[string, string][]>} */
	const declarations = [];
	for (const part of parts) {
		if (/^[\t\n\f\r ]*$/.test(part)) continue;
		const colon = part.indexOf(":");
		if (colon === -1) return null;
		const name = trimCss(part.slice(0, colon));
		const value = trimCss(part.slice(colon + 1)).replace(
			/[\t\n\f\r ]*![\t\n\f\r ]*important$/i,
			"!important"
		);
		if (!/^-?-?[a-zA-Z][a-zA-Z0-9-]*$/.test(name) || value === "") return null;
		declarations.push([
			name.startsWith("--") ? name : asciiLowercase(name),
			value
		]);
	}
	return declarations;
};

/**
 * Read a selector into compounds of the kinds the inliner matches: type or `*`,
 * classes, IDs, attribute presence or equality, tree-structural pseudo-classes and
 * `:not()` of one compound, joined by descendant or `>`.
 * @param {string} text one selector of a list
 * @returns {{ compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> } | null} left to right, each compound's `child` for its link to the one before; null for anything else
 */
const svgCssSelector = (text) => {
	/** @type {SvgCssCompound[]} */
	const compounds = [];
	let ids = 0;
	let classes = 0;
	let types = 0;
	const simple =
		"[.#][a-zA-Z_-][\\w-]*|\\[[\\t\\n\\f\\r ]*[a-zA-Z_][\\w-]*[\\t\\n\\f\\r ]*(?:=[\\t\\n\\f\\r ]*(?:\"[^\"]*\"|'[^']*'|[a-zA-Z_-][\\w-]*)[\\t\\n\\f\\r ]*)?\\]|:(?:first-child|last-child|only-child|root)(?![\\w-])";
	const compoundPattern = new RegExp(
		`[\\t\\n\\f\\r ]*(>)?[\\t\\n\\f\\r ]*([a-zA-Z_][\\w-]*|\\*)?((?:${simple}|:not\\((?:[^()"']|"[^"]*"|'[^']*')*\\))*)`,
		"y"
	);
	const simplePattern =
		/([.#])([\w-]+)|\[[\t\n\f\r ]*([\w-]+)[\t\n\f\r ]*(?:=[\t\n\f\r ]*(?:"([^"]*)"|'([^']*)'|([\w-]+))[\t\n\f\r ]*)?\]|:(first-child|last-child|only-child|root)|:not\(((?:[^()"']|"[^"]*"|'[^']*')*)\)/g;
	const trimmed = trimCss(text);
	let position = 0;
	while (position < trimmed.length) {
		compoundPattern.lastIndex = position;
		const match = compoundPattern.exec(trimmed);
		if (
			match === null ||
			(match[2] === undefined && match[3] === "") ||
			(match[1] !== undefined && compounds.length === 0)
		) {
			return null;
		}
		/** @type {SvgCssCompound} */
		const compound = {
			tag: match[2] || "*",
			ids: [],
			classes: [],
			attributes: [],
			pseudo: [],
			not: [],
			child: match[1] !== undefined
		};
		if (match[2] !== undefined && match[2] !== "*") types++;
		simplePattern.lastIndex = 0;
		let part;
		while ((part = simplePattern.exec(match[3])) !== null) {
			if (part[1] === "#") {
				compound.ids.push(part[2]);
				ids++;
			} else if (part[1] === ".") {
				compound.classes.push(part[2]);
				classes++;
			} else if (part[7] !== undefined) {
				compound.pseudo.push(part[7]);
				classes++;
			} else if (part[8] !== undefined) {
				const inner = svgCssSelector(part[8]);
				if (inner === null || inner.compounds.length !== 1) return null;
				compound.not.push(inner.compounds[0]);
				ids += inner.specificity >> 16;
				classes += (inner.specificity >> 8) & 255;
				types += inner.specificity & 255;
			} else {
				const value =
					part[4] !== undefined
						? part[4]
						: part[5] !== undefined
							? part[5]
							: part[6];
				compound.attributes.push([part[3], value === undefined ? null : value]);
				classes++;
			}
		}
		compounds.push(compound);
		position = compoundPattern.lastIndex;
	}
	return compounds.length === 0
		? null
		: {
				compounds,
				specificity: ids * 65536 + classes * 256 + types,
				memo: /** @type {Map<number, boolean>} */ (new Map())
			};
};

/**
 * Whether an element matches a selector from one of its compounds leftwards.
 * @param {HtmlNodeRef} node the element
 * @param {SvgCssCompound[]} compounds the selector, left to right
 * @param {number} index the compound the element must match
 * @param {Map<number, boolean>} memo what this selector's compounds gave per element,
 * so a descendant chain that fails tries each element once per compound
 * @returns {boolean} true when it and its ancestors match through the first compound
 */
const svgCssMatches = (node, compounds, index, memo) => {
	const compound = compounds[index];
	if (compound.tag !== "*" && compound.tag !== svgLocalName(node)) {
		return false;
	}
	const attributes = svgAttributes(node);
	const id = attributes.get("id");
	const classAttribute = attributes.get("class");
	const classes =
		classAttribute === undefined
			? []
			: xmlAttributeValue(classAttribute).split(/[\t\n\f\r ]+/);
	if (
		compound.ids.some(
			(name) => id === undefined || xmlAttributeValue(id) !== name
		) ||
		compound.classes.some((name) => !classes.includes(name)) ||
		compound.attributes.some(([name, value]) => {
			const attribute = attributes.get(name);
			return (
				attribute === undefined ||
				(value !== null && xmlAttributeValue(attribute) !== value)
			);
		})
	) {
		return false;
	}
	for (const pseudo of compound.pseudo) {
		if (pseudo === "root") {
			if (T._types[T._parents[node]] !== NodeType.Document) return false;
			continue;
		}
		let before = false;
		let after = false;
		for (
			let sibling = T._firstChildren[T._parents[node]];
			sibling !== 0;
			sibling = T._nextSiblings[sibling]
		) {
			if (sibling === node) {
				before = after;
				after = false;
			} else if (
				T._types[sibling] === NodeType.Element &&
				// What another switch removed is gone from the tree the rules match.
				(S._xmlRemovedNodes === null || !S._xmlRemovedNodes.has(sibling))
			) {
				after = true;
			}
		}
		if (
			(pseudo !== "last-child" && before) ||
			(pseudo !== "first-child" && after)
		) {
			return false;
		}
	}
	for (const inner of compound.not) {
		if (svgCssMatches(node, [inner], 0, memo)) return false;
	}
	if (index === 0) return true;
	const key = node * compounds.length + index;
	const known = memo.get(key);
	if (known !== undefined) return known;
	let matches = false;
	for (
		let parent = T._parents[node];
		T._types[parent] === NodeType.Element;
		parent = T._parents[parent]
	) {
		if (svgCssMatches(parent, compounds, index - 1, memo)) {
			matches = true;
			break;
		}
		if (compound.child) break;
	}
	memo.set(key, matches);
	return matches;
};

/**
 * Move every rule of the document's stylesheets into the style attributes of the
 * elements it matches, then drop the stylesheets and the classes they named.
 * Rules come first in cascade order and an element's own declarations after, so
 * importance and order resolve within one attribute as the cascade did.
 * @param {string[]} pseudoClasses pseudo-classes, lowercase and without the colon, to inline as if always held
 * @returns {void}
 */
const inlineSvgStyles = (pseudoClasses) => {
	// WHY: anything else a rule could reach declines the whole document: other
	// selectors, at-rules, escapes, scripts, external sheets, animated classes or
	// styles, and a result that grows.
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Mutable<HtmlNodeRef[]>} */
	const sheets = [];
	let css = "";
	let used = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (removedNodes.has(node)) continue;
		const type = T._types[node];
		if (
			type === NodeType.Doctype ||
			(type === NodeType.ProcessingInstruction &&
				S._piTargets.get(node) === "xml-stylesheet")
		) {
			return;
		}
		if (type !== NodeType.Element) continue;
		const localName = svgLocalName(node);
		const attributes = svgAttributes(node);
		const rel = attributes.get("rel");
		if (
			localName === "script" ||
			localName === "handler" ||
			// Only a stylesheet link brings rules in; a help link, say, stays inert.
			(localName === "link" &&
				(rel === undefined ||
					/(?:^|[\t\n\f\r ])stylesheet(?:$|[\t\n\f\r ])/i.test(
						xmlAttributeValue(rel)
					)))
		) {
			return;
		}
		for (const [name, index] of attributes) {
			if (
				asciiLowercase(name).startsWith("on") ||
				(name === "attributeName" &&
					/^[\t\n\f\r ]*(?:class|style)[\t\n\f\r ]*$/.test(
						xmlAttributeValue(index)
					))
			) {
				return;
			}
		}
		if (localName === "use") used = true;
		if (localName !== "style") continue;
		const typeAttribute = attributes.get("type");
		if (
			typeAttribute !== undefined &&
			!/^[\t\n\f\r ]*(?:text\/css)?[\t\n\f\r ]*$/i.test(
				xmlAttributeValue(typeAttribute)
			)
		) {
			// Not CSS, so not a stylesheet either.
			continue;
		}
		for (const name of attributes.keys()) {
			if (
				name !== "type" &&
				name !== "id" &&
				name !== "xmlns" &&
				!name.startsWith("xmlns:") &&
				name !== "xml:space"
			) {
				return;
			}
		}
		if (!xmlElementIsStyled(node, true)) return;
		let sheet = "";
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			const childType = T._types[child];
			if (childType === NodeType.Text) sheet += dataOf(child);
			else if (childType !== NodeType.Comment) return;
		}
		// CSS reads each sheet alone, so no rule or comment may start in one and end in the next.
		if (
			stripSvgCssComments(sheet) === null ||
			/[{}]/.test(sheet.replace(/\{[^{}]*\}/g, "")) ||
			/[^\t\n\r ]/.test(sheet.slice(sheet.lastIndexOf("}") + 1))
		) {
			return;
		}
		css += `${sheet}\n`;
		sheets.push(node);
	}
	if (sheets.length === 0) return;
	// A comment between selector tokens is no whitespace, so it is no combinator.
	if (css.replace(/\{[^{}]*\}/g, "").includes("/*")) return;
	const stripped = stripSvgCssComments(css);
	if (stripped === null) return;
	css = stripped;
	// At-rules, escapes and markup-comment tokens are left for a CSS reader.
	if (
		/[@\\<{}]/.test(css.replace(/\{[^{}]*\}/g, "")) ||
		/[@\\<]|--!?>/.test(css)
	) {
		return;
	}
	/** @type {{ selectors: { compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> }[], declarations: [string, string][] }[]} */
	const rules = [];
	/** @type {Set<string>} */
	const named = new Set();
	const blocks = /([^{}]*)\{([^{}]*)\}/g;
	// The sheets as they would print minified, which inlining must not outgrow.
	let printed = sheets.length * "<style></style>".length;
	let block;
	while ((block = blocks.exec(css)) !== null) {
		const selectorList = splitSvgCss(block[1], ",");
		const declarations = svgCssDeclarations(block[2]);
		if (selectorList === null || declarations === null) return;
		printed += selectorList.map((part) => part.trim()).join(",").length + 1;
		for (const [name, value] of declarations) {
			printed += name.length + value.length + 2;
		}
		/** @type {{ compounds: SvgCssCompound[], specificity: number, memo: Map<number, boolean> }[]} */
		const selectors = [];
		for (const text of selectorList) {
			// A pseudo-class asked to always hold matches as if absent, yet still ranks.
			let held = 0;
			const selector = svgCssSelector(
				pseudoClasses.length === 0
					? text
					: text.replace(
							/:([a-zA-Z-]+)(?![\w(-])/g,
							/**
							 * @param {string} match the pseudo-class
							 * @param {string} name its name
							 * @returns {string} nothing for one asked to hold, else itself
							 */
							(match, name) => {
								if (!pseudoClasses.includes(asciiLowercase(name))) return match;
								held++;
								return "";
							}
						)
			);
			if (selector !== null) selector.specificity += held * 256;
			// Blink matches a use clone where it sits in the shadow tree, so only
			// what an element carries itself matches it alike there.
			if (
				selector === null ||
				(used &&
					(selector.compounds.length !== 1 ||
						selector.compounds[0].pseudo.length !== 0 ||
						selector.compounds[0].not.some(
							(inner) => inner.pseudo.length !== 0
						)))
			) {
				return;
			}
			for (const compound of selector.compounds) {
				for (const name of compound.classes) named.add(name);
			}
			selectors.push(selector);
		}
		rules.push({ selectors, declarations });
	}
	/** @type {Map<HtmlNodeRef, { declarations: [string, string][], style: [string, string][] }>} */
	const writes = new Map();
	let growth = -printed;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		/** @type {[number, number, [string, string][]][]} */
		const matched = [];
		for (let order = 0; order < rules.length; order++) {
			let specificity = -1;
			for (const selector of rules[order].selectors) {
				if (
					selector.specificity > specificity &&
					svgCssMatches(
						node,
						selector.compounds,
						selector.compounds.length - 1,
						selector.memo
					)
				) {
					specificity = selector.specificity;
				}
			}
			if (specificity !== -1 && rules[order].declarations.length !== 0) {
				matched.push([specificity, order, rules[order].declarations]);
			}
		}
		const attributes = svgAttributes(node);
		const classAttribute = attributes.get("class");
		if (matched.length === 0 && classAttribute === undefined) continue;
		const styleAttribute = attributes.get("style");
		const style =
			styleAttribute === undefined
				? []
				: svgCssDeclarations(xmlAttributeValue(styleAttribute));
		if (style === null) return;
		matched.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
		/** @type {[string, string][]} */
		const declarations = [];
		for (const [, , list] of matched) declarations.push(...list);
		for (const [name, value] of declarations) {
			growth += name.length + value.length + 2;
		}
		if (styleAttribute === undefined && declarations.length !== 0) growth += 8;
		if (classAttribute !== undefined) {
			for (const token of xmlAttributeValue(classAttribute).split(
				/[\t\n\f\r ]+/
			)) {
				if (named.has(token)) growth -= token.length + 1;
			}
		}
		writes.set(node, { declarations, style });
	}
	if (growth > 0) return;
	for (const [node, { declarations, style }] of writes) {
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of svgAttributes(node)) {
			if (name === "class") {
				const kept = xmlAttributeValue(index)
					.split(/[\t\n\f\r ]+/)
					.filter((token) => token !== "" && !named.has(token));
				if (kept.length !== 0) values.set(name, kept.join(" "));
			} else if (name !== "style") {
				values.set(name, svgAttributeValue(index));
			}
		}
		const merged = [...declarations, ...style];
		if (merged.length !== 0) {
			values.set(
				"style",
				merged.map(([name, value]) => `${name}:${value}`).join(";")
			);
		}
		writeSvgAttributes(node, values);
	}
	for (const sheet of sheets) removeXmlSubtree(sheet);
};

/**
 * Read an `element:attribute:value` removal pattern, as svgo's `removeAttrs` does:
 * each part is a case-insensitive regular expression matched whole, `*` any.
 * @param {string} pattern the pattern; a lone attribute or `element:attribute` matches any value
 * @returns {RegExp[]} the element, attribute and value expressions
 */
const svgAttributePattern = (pattern) => {
	const parts = pattern.split(":");
	if (parts.length === 1) parts.unshift(".*");
	// A value can hold colons of its own, as a URL does.
	parts.splice(
		2,
		parts.length,
		parts.length > 2 ? parts.slice(2).join(":") : ".*"
	);
	return parts.map(
		(part) => new RegExp(`^(?:${part === "*" ? ".*" : part})$`, "i")
	);
};

/**
 * Say an `xlink:title`, which browsers do not all read, as the `title` child they all do.
 * Titles that go anyway take the attribute along, and an element with a `title` keeps it.
 * @param {HtmlNodeRef} node the element
 * @param {number} attribute its `xlink:title`
 * @param {boolean} untitled whether titles are removed
 * @returns {boolean} whether the attribute went
 */
const spellSvgXlinkTitle = (node, attribute, untitled) => {
	/** @type {MutablyBorrowed<Set<number>>} */
	const removed = /** @type {Set<number>} */ (S._xmlRemovedAttributes);
	if (untitled) {
		removed.add(attribute);
		return true;
	}
	const text = xmlAttributeValue(attribute);
	if (text.trim() === "") return false;
	for (let child = T._firstChildren[node]; child !== 0;) {
		if (
			T._types[child] === NodeType.Element &&
			svgLocalName(child) === "title"
		) {
			return false;
		}
		child = T._nextSiblings[child];
	}
	const tag = tagNameOf(node);
	const content = makeTextNode(text, 0, 0);
	const element = mkEl(
		`${tag.slice(0, tag.indexOf(":") + 1)}title`,
		NS_SVG,
		{ start: T._attrCount + 1, count: 0 },
		null
	);
	appendChild(element, content);
	T._parents[element] = node;
	T._nextSiblings[element] = T._firstChildren[node];
	if (T._lastChildren[node] === 0) T._lastChildren[node] = element;
	T._firstChildren[node] = element;
	removed.add(attribute);
	return true;
};

/**
 * Remove what the opt-in SVG switches name: scripts, titles, descriptions,
 * raster images, a bare DOCTYPE, `xlink:href` spellings and root dimensions.
 * @param {HtmlProcessOptions} options the switches
 * @param {HtmlNodeRef} document the document node
 * @returns {void}
 */
const removeOptionalSvgContent = (options, document) => {
	// The first pass to remove anything, so the later ones keep these sets.
	const removedNodes = (S._xmlRemovedNodes = new Set());
	const removedAttributes = (S._xmlRemovedAttributes = new Set());
	const attributePatterns =
		options.removeSvgAttributes === undefined
			? []
			: options.removeSvgAttributes.map(svgAttributePattern);
	const removedElements = options.removeSvgElements || {};
	const removedIds = new Set(removedElements.id);
	const removedClasses = new Set(removedElements.class);
	if (
		options.removeXmlDoctype === true &&
		// An undeclared entity is well-formed only while a DTD could declare it.
		!/&(?!(?:lt|gt|amp|quot|apos);|#)/.test(S._input)
	) {
		let previous = 0;
		for (let node = T._firstChildren[document]; node !== 0;) {
			const next = T._nextSiblings[node];
			if (
				T._types[node] === NodeType.Doctype &&
				!S._input.slice(T._starts[node], T._ends[node]).includes("[")
			) {
				// The root element follows, so a DOCTYPE is never the last child.
				removedNodes.add(node);
				if (previous === 0) T._firstChildren[document] = next;
				else T._nextSiblings[previous] = next;
			} else {
				previous = node;
			}
			node = next;
		}
	}
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node)
		) {
			continue;
		}
		const name = svgLocalName(node);
		const svg = xmlElementIsStyled(node, true);
		if (
			(options.removeSvgScripts === true && name === "script") ||
			(svg &&
				((options.removeSvgTitles === true && name === "title") ||
					(options.removeSvgDescriptions === true && name === "desc")) &&
				!holdsXmlStylesheetLink(node))
		) {
			removeXmlSubtree(node);
			continue;
		}
		const attributes = svgAttributes(node);
		const id = attributes.get("id");
		const classes = attributes.get("class");
		if (
			(id !== undefined && removedIds.has(xmlAttributeValue(id))) ||
			(classes !== undefined &&
				removedClasses.size !== 0 &&
				xmlAttributeValue(classes)
					.split(/[\t\n\r ]+/)
					.some((token) => removedClasses.has(token)))
		) {
			removeXmlSubtree(node);
			continue;
		}
		if (attributePatterns.length !== 0) {
			const tagName = tagNameOf(node);
			for (const [attribute, index] of attributes) {
				const value = xmlAttributeValue(index);
				for (const [element, name, written] of attributePatterns) {
					if (
						element.test(tagName) &&
						name.test(attribute) &&
						written.test(value)
					) {
						removedAttributes.add(index);
						attributes.delete(attribute);
						break;
					}
				}
			}
		}
		if (options.removeSvgScripts === true) {
			for (const [attribute, index] of attributes) {
				const colon = attribute.indexOf(":");
				// Handlers and URLs are unprefixed; only XLink spells a link with one.
				if (
					colon !== -1 &&
					(attribute.slice(colon + 1) !== "href" ||
						xmlPrefixNamespace(node, attribute.slice(0, colon)) !==
							"http://www.w3.org/1999/xlink")
				) {
					continue;
				}
				const local = asciiLowercase(attribute.slice(colon + 1));
				// URL parsing drops tabs and newlines, and leading spaces and controls.
				const url = xmlAttributeValue(index)
					.replace(/[\t\n\r]/g, "")
					.replace(/^[\0- ]+/, "");
				if (
					local.startsWith("on") ||
					local === "srcdoc" ||
					((local === "href" ||
						local === "src" ||
						local === "action" ||
						local === "formaction" ||
						local === "data") &&
						(/^(?:java|vb)script:/i.test(url) ||
							// An SVG image's data URL draws a picture; a link's opens a document.
							((name === "a" || !svg) &&
								/^data:(?:text\/html|application\/xhtml\+xml|image\/svg\+xml)[;,]/i.test(
									url
								))))
				) {
					removedAttributes.add(index);
					attributes.delete(attribute);
				}
			}
		}
		if (!svg) continue;
		// XLink by namespace, whichever prefix spells it.
		/** @type {Map<string, number>} */
		const xlink = new Map();
		for (const [attribute, index] of attributes) {
			const colon = attribute.indexOf(":");
			if (
				colon !== -1 &&
				xmlPrefixNamespace(node, attribute.slice(0, colon)) ===
					"http://www.w3.org/1999/xlink"
			) {
				xlink.set(attribute.slice(colon + 1), index);
			}
		}
		const href = xlink.get("href");
		if (
			options.removeSvgRasterImages === true &&
			name === "image" &&
			// A data URL's media type, or else the path's extension, says what it is.
			/^(?:data:image\/(?:jpe?g|png|gif)[;,]|(?!data:)[^?#]*\.(?:jpe?g|png|gif)(?:[?#]|$))/i.test(
				trimSvgValue(
					xmlAttributeValue(
						/** @type {number} */ (
							attributes.get("href") || (href === undefined ? 0 : href)
						)
					)
				)
			)
		) {
			removeXmlSubtree(node);
			continue;
		}
		if (options.removeSvgXlink === true) {
			if (href !== undefined && !attributes.has("href")) {
				T._attrNames[href] = "href";
			}
			const title = xlink.get("title");
			if (
				title !== undefined &&
				spellSvgXlinkTitle(node, title, options.removeSvgTitles === true)
			) {
				attributes.delete(T._attrNames[title]);
			}
			const type = xlink.get("type");
			if (type !== undefined && xmlAttributeValue(type) === "simple") {
				removedAttributes.add(type);
			}
			// Browsers never read `xlink:show`; `target` says the same to them.
			const show = xlink.get("show");
			const target =
				show === undefined
					? undefined
					: { new: "_blank", replace: "_self" }[xmlAttributeValue(show)];
			if (
				show !== undefined &&
				target !== undefined &&
				name === "a" &&
				!attributes.has("target")
			) {
				T._attrNames[show] = "target";
				writeSvgAttribute(show, target);
			}
		}
		if (T._types[T._parents[node]] !== NodeType.Document || name !== "svg") {
			continue;
		}
		const width = attributes.get("width");
		const height = attributes.get("height");
		const viewBox = attributes.get("viewBox");
		const size = (/** @type {number | undefined} */ index) =>
			index === undefined
				? null
				: /^(?:[0-9]+|[0-9]*\.[0-9]+)(?:px)?$/.exec(
						trimSvgValue(xmlAttributeValue(index))
					);
		const w = size(width);
		const h = size(height);
		if (
			options.removeSvgViewBox === true &&
			viewBox !== undefined &&
			w !== null &&
			h !== null
		) {
			const box = trimSvgValue(xmlAttributeValue(viewBox)).split(/[\t\n\r ,]+/);
			if (
				box.length === 4 &&
				Number(box[0]) === 0 &&
				Number(box[1]) === 0 &&
				Number(box[2]) === Number.parseFloat(w[0]) &&
				Number(box[3]) === Number.parseFloat(h[0])
			) {
				removedAttributes.add(viewBox);
				attributes.delete("viewBox");
			}
		}
		if (options.removeSvgDimensions === true) {
			if (attributes.has("viewBox")) {
				for (const index of [width, height]) {
					if (index !== undefined) removedAttributes.add(index);
				}
			} else if (w !== null && h !== null) {
				// The size becomes the viewBox, which scales the drawing to its box.
				/** @type {Map<string, string>} */
				const values = new Map();
				for (const [attribute, index] of attributes) {
					values.set(
						attribute === "width" ? "viewBox" : attribute,
						attribute === "width"
							? `0 0 ${Number.parseFloat(w[0])} ${Number.parseFloat(h[0])}`
							: xmlAttributeValue(index)
					);
				}
				values.delete("height");
				writeSvgAttributes(node, values);
			}
		}
	}
};

/**
 * Read the element ID a local URL fragment names, which URL parsing percent-decodes.
 * @param {string} fragment the text after `#`
 * @returns {string | null} the ID, or null where a CSS escape leaves it unclear
 */
const svgFragmentId = (fragment) => {
	if (fragment.includes("\\")) return null;
	try {
		return decodeURIComponent(fragment);
	} catch (_err) {
		return fragment;
	}
};

/**
 * Name the nth shortened ID: a letter, then letters and digits.
 * @param {number} index position in the renaming order
 * @returns {string} the name
 */
const shortSvgId = (index) => {
	const first = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	const rest = `${first}0123456789`;
	let name = first.charAt(index % first.length);
	for (
		let n = Math.floor(index / first.length);
		n > 0;
		n = Math.floor(n / rest.length)
	) {
		n -= 1;
		name += rest.charAt(n % rest.length);
	}
	return name;
};

/**
 * Drop IDs nothing in the document references and rename the rest to the shortest names.
 * References outside the document, such as a sprite's `file.svg#icon`, stop resolving.
 * @returns {void}
 */
const cleanupSvgIds = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	/** @type {Map<string, number>} */
	const ids = new Map();
	/** @type {Map<string, number>} */
	const used = new Map();
	/** @type {[number, string][]} */
	const references = [];
	const url = /url\(\s*(["']?)#([^"'()\s]+)\1\s*\)/gi;
	/**
	 * @param {string} name attribute name
	 * @param {string} value attribute value
	 * @param {(id: string) => string} rename what an ID becomes
	 * @returns {string} the value with each local reference renamed
	 */
	const rewrite = (name, value, rename) => {
		if (name === "href" || name === "xlink:href") {
			const match = /^([\t\n\r ]*)#(.+?)([\t\n\r ]*)$/.exec(value);
			return match === null
				? value
				: `${match[1]}#${rename(match[2])}${match[3]}`;
		}
		if (XML_ID_LIST_ATTRIBUTES.has(name)) {
			return value.replace(/[^\t\n\r ]+/g, rename);
		}
		// A syncbase, event or repeat value names its element before the dot;
		// an offset, `wallclock()` or `accessKey()` names none.
		if (name === "begin" || name === "end") {
			return value.replace(
				/(^|;)([\t\n\r ]*)([^\t\n\r ;.()0-9+-][^\t\n\r ;.()]*)\./g,
				/**
				 * @param {string} match the whole reference
				 * @param {string} separator the `;` before it, if any
				 * @param {string} space the whitespace before it
				 * @param {string} id the element it names
				 * @returns {string} the reference to the renamed element
				 */
				(match, separator, space, id) => `${separator}${space}${rename(id)}.`
			);
		}
		return value.replace(
			url,
			/**
			 * @param {string} match the whole reference
			 * @param {string} quote the quote around the fragment, if any
			 * @param {string} id the fragment
			 * @returns {string} the reference to the renamed fragment
			 */
			(match, quote, id) => `url(${quote}#${rename(id)}${quote})`
		);
	};
	/** @type {number[]} */
	const others = [];
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		let removed = false;
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (removedNodes.has(current)) removed = true;
		}
		if (removed) continue;
		for (const [name, index] of svgAttributes(node)) {
			if (name === "xml:id") return;
			if (name === "id") {
				// A reference resolves to the first element with the ID.
				if (ids.has(xmlAttributeValue(index))) removedAttributes.add(index);
				else ids.set(xmlAttributeValue(index), index);
				continue;
			}
			// An escape can hide a dot in a timing ID, and an animated value can
			// name a fragment anywhere in its list.
			if (
				((name === "begin" || name === "end") &&
					xmlAttributeValue(index).includes("\\")) ||
				((name === "from" ||
					name === "to" ||
					name === "by" ||
					name === "values") &&
					xmlAttributeValue(index).includes("#"))
			) {
				return;
			}
			let referencing = false;
			let unclear = false;
			const colon = name.indexOf(":");
			const kind =
				colon !== -1 &&
				name.slice(colon + 1) === "href" &&
				xmlPrefixNamespace(node, name.slice(0, colon)) ===
					"http://www.w3.org/1999/xlink"
					? "xlink:href"
					: name;
			rewrite(kind, xmlAttributeValue(index), (fragment) => {
				const id = XML_ID_LIST_ATTRIBUTES.has(name)
					? fragment
					: svgFragmentId(fragment);
				if (id === null) unclear = true;
				else used.set(id, (used.get(id) || 0) + 1);
				referencing = true;
				return fragment;
			});
			// A CSS escape can spell `url` or the fragment some other way.
			if (unclear || /\\[\s\S]*#|#[\s\S]*\\/.test(xmlAttributeValue(index))) {
				return;
			}
			if (referencing) references.push([index, kind]);
			else if (xmlAttributeValue(index).includes("#")) others.push(index);
		}
	}
	// A local fragment spelled any other way, such as under another XLink prefix,
	// stops it; one after a document's URL names that document's element.
	const local = /(?:^|url\(\s*["']?)[\t\n\r ]*#([^\s"'()#;,]+)/gi;
	for (const index of others) {
		const value = xmlAttributeValue(index);
		local.lastIndex = 0;
		let match;
		while ((match = local.exec(value)) !== null) {
			const id = svgFragmentId(match[1]);
			if (id === null || ids.has(id)) return;
		}
	}
	/** @type {Map<string, string>} */
	const names = new Map();
	/** @type {Set<string>} */
	const shortest = new Set();
	for (const [id, index] of ids) {
		if (used.has(id)) shortest.add(shortSvgId(shortest.size));
		else removedAttributes.add(index);
	}
	// An ID already among the shortest names keeps it, so a second pass changes nothing.
	for (const id of ids.keys()) {
		if (used.has(id) && shortest.has(id)) names.set(id, id);
	}
	let next = 0;
	// A name a missing ID is referenced by would make that reference resolve.
	const taken = (/** @type {string} */ name) =>
		[...names.values()].includes(name) || (used.has(name) && !ids.has(name));
	for (const id of ids.keys()) {
		if (!used.has(id) || names.has(id)) continue;
		while (taken(shortSvgId(next))) next++;
		names.set(id, shortSvgId(next++));
	}
	for (const [id, index] of ids) {
		const name = names.get(id);
		if (name !== undefined) writeSvgAttribute(index, name);
	}
	for (const [index, kind] of references) {
		const value = xmlAttributeValue(index);
		const list = XML_ID_LIST_ATTRIBUTES.has(kind);
		const rewritten = rewrite(kind, value, (fragment) => {
			const name = names.get(
				list ? fragment : /** @type {string} */ (svgFragmentId(fragment))
			);
			return name === undefined ? fragment : name;
		});
		if (rewritten === value) continue;
		writeSvgAttribute(index, rewritten);
		if (S._xmlRenderedStyles !== null && S._xmlRenderedStyles.has(index)) {
			S._xmlRenderedStyles.set(index, minifyStyleAttribute(rewritten));
		}
	}
	S._svgIdAncestors.clear();
	collectSvgIdAncestors();
};

// Unprefixed SVG attributes whose empty value says something an absent one does not:
// a link to the document itself, an unknown language, a conditional test that fails, or
// an anonymous CORS fetch.
const SVG_EMPTY_MEANINGFUL_ATTRIBUTES = new Set([
	"xmlns",
	"href",
	"target",
	"download",
	"lang",
	"requiredExtensions",
	"requiredFeatures",
	"systemLanguage",
	"crossorigin"
]);

/**
 * Count the coordinate pairs a point list renders before its first error.
 * @param {string} points the `points` value
 * @returns {number} how many points it draws through
 */
const svgPointCount = (points) => {
	SVG_DATA_NUMBER_REGEXP.lastIndex = 0;
	let numbers = 0;
	while (SVG_DATA_NUMBER_REGEXP.exec(points) !== null) numbers++;
	return Math.floor(numbers / 2);
};

/**
 * Whether path data reaches its first error, or its end, without a drawn segment.
 * Arcs count as drawn once begun, since compact flags read as one number.
 * @param {string} data the `d` value
 * @returns {boolean} true when only moves come before the data stops
 */
const svgPathDrawsNothing = (data) => {
	const counts = { l: 2, t: 2, h: 1, v: 1, c: 6, s: 4, q: 4 };
	let index = 0;
	/**
	 * @param {number} count how many numbers to read
	 * @returns {boolean} whether all of them were there
	 */
	const read = (count) => {
		for (let n = 0; n < count; n++) {
			SVG_DATA_NUMBER_REGEXP.lastIndex = index;
			if (SVG_DATA_NUMBER_REGEXP.exec(data) === null) return false;
			index = SVG_DATA_NUMBER_REGEXP.lastIndex;
		}
		return true;
	};
	for (let first = true; ; first = false) {
		const command = /^[\t\n\f\r ]*([A-Za-z])/.exec(data.slice(index));
		if (command === null) return true;
		index += command[0].length;
		const letter = command[1].toLowerCase();
		if (letter === "m") {
			if (!read(2)) return true;
			// More pairs after a move are lines.
			if (read(2)) return false;
			continue;
		}
		// Data must begin with a move; anything else drawn ends it.
		if (first) return true;
		if (letter === "z" || letter === "a") return false;
		const count = counts[/** @type {keyof typeof counts} */ (letter)];
		return count === undefined || !read(count);
	}
};

/**
 * Find a descendant that sets a property itself, by attribute or style, or a use whose content might.
 * @param {HtmlNodeRef} node the ancestor
 * @param {string} name the property
 * @returns {boolean} whether one does
 */
const svgSubtreeSets = (node, name) => {
	/** @type {Mutable<number[]>} */
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			const attributes = svgAttributes(child);
			const style = attributes.get("style");
			if (
				svgLocalName(child) === "use" ||
				attributes.has(name) ||
				(style !== undefined &&
					asciiLowercase(xmlAttributeValue(style)).includes(name))
			) {
				return true;
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Whether an element a use names draws nothing: removed, an empty container, or a
 * path with no drawn segment and no markers of its own.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when nothing renders from it
 */
const svgDrawsNothing = (node) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	if (removedNodes.has(node)) return true;
	const name = svgLocalName(node);
	const attributes = svgAttributes(node);
	const style = attributes.get("style");
	// A filter can paint its region however empty what it filters is.
	if (
		attributes.has("filter") ||
		(style !== undefined && /filter/i.test(xmlAttributeValue(style)))
	) {
		return false;
	}
	if (name === "path") {
		const data = attributes.get("d");
		for (const attribute of attributes.keys()) {
			if (attribute === "style" || attribute.startsWith("marker")) return false;
		}
		return data === undefined || svgPathDrawsNothing(xmlAttributeValue(data));
	}
	if (!SVG_EMPTY_DRAWING_CONTAINERS.has(name)) {
		return false;
	}
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (
			!removedNodes.has(child) &&
			(type === NodeType.Element ||
				(type === NodeType.Text && !/^[\t\n\r ]*$/.test(dataOf(child))))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Read the value an element takes for an inherited presentation property, as written.
 * @param {HtmlNodeRef} node the element
 * @param {string} name the property
 * @returns {string | null} its value, `""` for the initial one, or null where a style hides it
 */
const svgInheritedValue = (node, name) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const attributes = svgAttributes(current);
		const style = attributes.get("style");
		let value;
		if (style !== undefined) {
			const declarations = svgPresentationStyle(xmlAttributeValue(style));
			if (declarations === null) {
				const text = asciiLowercase(xmlAttributeValue(style));
				// `all` resets the property too, and an escape or comment can hide either.
				if (
					text.includes(name.split("-", 1)[0]) ||
					/(?:^|[;\s])all\s*:/.test(text) ||
					/[\\]|\/\*/.test(text)
				) {
					return null;
				}
			} else {
				value = declarations.get(name);
			}
		}
		const own = attributes.get(name);
		if (value === undefined && own !== undefined) {
			value = trimSvgValue(xmlAttributeValue(own));
		}
		// An empty value is invalid, so the element inherits as if it were absent.
		if (value === undefined || value === "") continue;
		const keyword = asciiLowercase(value);
		// An inherited property that rolls back past the author origin inherits.
		if (
			keyword === "inherit" ||
			keyword === "unset" ||
			keyword === "revert" ||
			keyword === "revert-layer"
		) {
			continue;
		}
		return keyword === "initial" ? "" : value;
	}
	return "";
};

/**
 * Whether a shape paints neither fill nor stroke where it sits.
 * @param {HtmlNodeRef} node the shape
 * @param {boolean} hit whether a pointer on it can matter, which a transparent paint still takes
 * @returns {boolean} true when both are none or, unless hit, fully transparent, or the stroke has no width
 */
const svgPaintsNothing = (node, hit) => {
	/**
	 * @param {string | null} value a written number
	 * @returns {boolean} whether it is zero
	 */
	const zero = (value) =>
		value !== null && /^[+-]?(?:0+\.?0*|\.0+)(?:%|px)?$/.test(value);
	const stroke = svgInheritedValue(node, "stroke");
	return (
		(svgInheritedValue(node, "fill") === "none" ||
			(!hit && zero(svgInheritedValue(node, "fill-opacity")))) &&
		(stroke === "" ||
			stroke === "none" ||
			(!hit && zero(svgInheritedValue(node, "stroke-opacity"))) ||
			zero(svgInheritedValue(node, "stroke-width")))
	);
};

/**
 * Collect what an animation can change: each target with its descendants, which
 * inherit from it, and each animation's ancestors, which hold it.
 * @returns {Set<HtmlNodeRef> | null} those elements, or null where a target is unclear
 */
const svgAnimatedNodes = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Set<HtmlNodeRef>} */
	const animated = new Set();
	/** @type {HtmlNodeRef[]} */
	const targets = [];
	/** @type {Map<string, HtmlNodeRef> | undefined} */
	let ids;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		const name = svgLocalName(node);
		if (!name.startsWith("animate") && name !== "set") continue;
		for (
			let ancestor = node;
			T._types[ancestor] === NodeType.Element;
			ancestor = T._parents[ancestor]
		) {
			animated.add(ancestor);
		}
		let target = T._parents[node];
		for (const [attribute, index] of svgAttributes(node)) {
			if (attribute !== "href" && !attribute.endsWith(":href")) continue;
			const reference = trimSvgValue(xmlAttributeValue(index));
			if (reference.charAt(0) !== "#" || reference.includes("\\")) {
				return null;
			}
			if (ids === undefined) {
				ids = new Map();
				for (let other = 1; other <= T._nodeCount; other++) {
					const id =
						T._types[other] === NodeType.Element
							? svgAttributes(other).get("id")
							: undefined;
					if (id !== undefined && !ids.has(xmlAttributeValue(id))) {
						ids.set(xmlAttributeValue(id), other);
					}
				}
			}
			const found = ids.get(
				/** @type {string} */ (svgFragmentId(reference.slice(1)))
			);
			if (found === undefined) return null;
			target = found;
		}
		targets.push(target);
	}
	// Nodes are numbered in document order, so a subtree is one run of them.
	for (const target of targets) {
		for (let node = target; node <= T._nodeCount; node++) {
			let ancestor = node;
			while (ancestor > target) ancestor = T._parents[ancestor];
			if (ancestor !== target) break;
			animated.add(node);
		}
	}
	return animated;
};

/**
 * Remove SVG-namespace elements no SVG specification defines, with their content, which
 * renders nothing either; a switch child stays, since the switch weighs it.
 * @returns {void}
 */
const removeUnknownSvgElements = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let removedAny = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			!removedNodes.has(node) &&
			T._types[T._parents[node]] === NodeType.Element &&
			svgElementIsUnknown(node) &&
			!hasSvgAncestor(node, "switch")
		) {
			removeXmlSubtree(node);
			removedAny = true;
		}
	}
	if (removedAny) spliceRemovedXmlNodes();
};

/**
 * Trim every attribute value and collapse each run of whitespace in it to one space.
 * @returns {void}
 */
const collapseSvgAttributeWhitespace = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		const start = T._attrStarts[node];
		for (let index = start; index < start + T._attrCounts[node]; index++) {
			const value = xmlAttributeValue(index);
			const collapsed = value.replace(/[\t\n\r ]+/g, " ").trim();
			if (collapsed !== value) writeSvgAttribute(index, collapsed);
		}
	}
};

/**
 * Say an SVG element's `xml:lang` as `lang` in place of the `lang` it overrides, or drop it.
 * @param {boolean} unsafe whether to drop `xml:lang` outright, losing the language it names
 * @returns {void}
 */
const removeDeprecatedSvgAttributes = (unsafe) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const language = attributes.get("xml:lang");
		if (language === undefined) continue;
		/** @type {Mutable<Map<string, string>>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			// `xml:lang` wins over `lang`, so its language takes the place of both.
			if (name === "xml:lang") {
				if (!unsafe) values.set("lang", xmlAttributeValue(language));
			} else if (name !== "lang" || unsafe) {
				values.set(name, svgAttributeValue(index));
			}
		}
		writeSvgAttributes(node, values);
	}
};

/**
 * Remove the unprefixed attributes no SVG, ARIA or animation specification defines from
 * the elements SVG does; data, ARIA and event handler attributes stay.
 * @param {boolean} unsafe whether `role` goes too, as svgo's default drops it, though assistive technology reads it
 * @returns {void}
 */
const removeUnknownSvgAttributes = (unsafe) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {MutablyBorrowed<Set<number>>} */
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true) ||
			!SVG_ELEMENTS.has(svgLocalName(node))
		) {
			continue;
		}
		for (const [name, index] of svgAttributes(node)) {
			if (
				!name.includes(":") &&
				name !== "xmlns" &&
				!/^(?:aria-|data-|on)/.test(name) &&
				(!SVG_ATTRIBUTES.has(name) || (unsafe && name === "role"))
			) {
				removedAttributes.add(index);
			}
		}
	}
};

/**
 * Remove SVG content that renders nothing and that nothing references.
 * Opacity and zero sizes still count toward boxes, so filters, masks and clips decline them.
 * @returns {void}
 */
const removeHiddenSvgElements = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const animated = svgAnimatedNodes();
	if (animated === null) return;
	let removedAny = false;
	/** @type {Map<string, HtmlNodeRef> | undefined} */
	let targets;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			S._svgIdAncestors.has(node) ||
			animated.has(node) ||
			T._types[T._parents[node]] !== NodeType.Element ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const name = svgLocalName(node);
		if (!SVG_HIDDEN_ELEMENT_TARGETS.has(name)) continue;
		const attributes = svgAttributes(node);
		const style = attributes.get("style");
		// A style can set geometry, such as a path's `d`, or override what hides it.
		const declarations =
			style === undefined
				? /** @type {Map<string, string>} */ (new Map())
				: svgPresentationStyle(xmlAttributeValue(style));
		if (declarations === null) continue;
		// A switch still picks a hidden child, a link in one acts as one, and
		// hidden text still takes up its advance.
		// A tref without a reference holds no characters, so it advances nothing.
		const bareReference =
			name === "tref" &&
			[...attributes.keys()].every(
				(attribute) => !(attribute === "href" || attribute.endsWith(":href"))
			);
		if (
			hasSvgAncestor(node, "switch") ||
			(hasSvgAncestor(node, "text") && !bareReference)
		) {
			continue;
		}
		let boxed = false;
		let clipped = false;
		let pointed = false;
		// Its own filter can paint a region however empty its geometry.
		for (
			let ancestor = node;
			T._types[ancestor] === NodeType.Element;
			ancestor = T._parents[ancestor]
		) {
			const own = svgAttributes(ancestor);
			const style = own.get("style");
			// A use can filter, mask or clip an ancestor with an ID elsewhere.
			if (
				own.has("id") ||
				own.has("filter") ||
				own.has("mask") ||
				own.has("clip-path") ||
				(style !== undefined &&
					/filter|mask|clip/i.test(xmlAttributeValue(style)))
			) {
				boxed = true;
			}
			if (svgLocalName(ancestor) === "clipPath") clipped = true;
			if (
				own.has("pointer-events") ||
				(style !== undefined && /pointer/i.test(xmlAttributeValue(style)))
			) {
				pointed = true;
			}
		}
		/** @type {number | undefined} */
		let link;
		for (const [attribute, index] of attributes) {
			const colon = attribute.indexOf(":");
			if (
				colon === -1
					? attribute === "href"
					: attribute.slice(colon + 1) === "href" &&
						link === undefined &&
						xmlPrefixNamespace(node, attribute.slice(0, colon)) ===
							"http://www.w3.org/1999/xlink"
			) {
				link = index;
			}
		}
		let target = 0;
		if (name === "use" && link !== undefined) {
			const reference = trimSvgValue(xmlAttributeValue(link));
			if (targets === undefined) {
				targets = new Map();
				for (let other = 1; other <= T._nodeCount; other++) {
					const id =
						T._types[other] === NodeType.Element
							? svgAttributes(other).get("id")
							: undefined;
					if (id !== undefined && !targets.has(xmlAttributeValue(id))) {
						targets.set(xmlAttributeValue(id), other);
					}
				}
			}
			if (reference.charAt(0) === "#") {
				target = targets.get(reference.slice(1)) || 0;
			}
		}
		/**
		 * @param {string} attribute the attribute name
		 * @returns {string | undefined} its trimmed value
		 */
		const value = (attribute) => {
			const declared = declarations.get(attribute);
			if (declared !== undefined) return trimSvgValue(declared);
			const index = attributes.get(attribute);
			return index === undefined
				? undefined
				: trimSvgValue(xmlAttributeValue(index));
		};
		/**
		 * @param {string} attribute the attribute name
		 * @returns {boolean} whether it is written as a zero length
		 */
		const zero = (attribute) => {
			const written = value(attribute);
			return (
				written !== undefined && /^[+-]?(?:0+\.?0*|\.0+)(?:px)?$/.test(written)
			);
		};
		const visibility = value("visibility");
		const data = value("d") || "";
		let marked = false;
		for (
			let current = node;
			T._types[current] === NodeType.Element && !marked;
			current = T._parents[current]
		) {
			for (const [attribute, index] of svgAttributes(current)) {
				if (
					((attribute === "marker" || attribute.startsWith("marker-")) &&
						trimSvgValue(xmlAttributeValue(index)) !== "none") ||
					(attribute === "style" &&
						asciiLowercase(xmlAttributeValue(index)).includes("marker"))
				) {
					marked = true;
				}
			}
		}
		if (
			(name === "tref" && link === undefined) ||
			value("display") === "none" ||
			(!boxed &&
				((!clipped && /^(?:0+\.?0*|\.0+)$/.test(value("opacity") || "")) ||
					(name === "rect" && (zero("width") || zero("height"))) ||
					(name === "circle" && zero("r")) ||
					(name === "ellipse" && (zero("rx") || zero("ry"))) ||
					(name === "image" && (zero("width") || zero("height"))) ||
					// No vertex either without data, so no marker.
					(name === "path" &&
						(/^[\t\n\f\r ]*$/.test(data) ||
							(!marked && svgPathDrawsNothing(data)))) ||
					(!marked &&
						name === "polyline" &&
						svgPointCount(value("points") || "") < 2) ||
					(name === "polygon" && svgPointCount(value("points") || "") === 0) ||
					// Nothing painted is nothing to hit either, unless pointer events say so.
					(!clipped &&
						!marked &&
						!pointed &&
						SVG_GEOMETRY_ELEMENTS.has(name) &&
						T._firstChildren[node] === 0 &&
						// A link or an event-begun animation hears a pointer on a
						// transparent paint, which `visiblePainted` still hit-tests.
						svgPaintsNothing(
							node,
							animated.size !== 0 || hasSvgAncestor(node, "a")
						)) ||
					// A use of what draws nothing draws nothing either.
					(target !== 0 &&
						!marked &&
						!animated.has(target) &&
						svgDrawsNothing(target)) ||
					// A use's content can make itself visible again.
					(name !== "use" &&
						(visibility === "hidden" || visibility === "collapse") &&
						!svgSubtreeSets(node, "visibility"))))
		) {
			removeXmlSubtree(node);
			removedAny = true;
		}
	}
	if (!removedAny) return;
	/** @type {Set<string>} */
	const prefixes = new Set();
	for (const node of removedNodes) {
		if (T._types[node] !== NodeType.Element) continue;
		for (const name of [tagNameOf(node), ...svgAttributes(node).keys()]) {
			if (name.includes(":") && !name.startsWith("xml")) {
				prefixes.add(name.slice(0, name.indexOf(":")));
			}
		}
	}
	pruneRemovedSvgPrefixes(prefixes);
	spliceRemovedXmlNodes();
};

/**
 * Apply optional SVG cleanup and merge newly adjacent text.
 * @returns {void}
 */
const removeXmlData = () => {
	// `:empty` and unread stylesheets can tell whitespace-only text from none.
	let collapseWhitespace =
		S._collapseWhitespace !== "none" && !hasSvgGeometryDependency("empty");
	// The unread part of a DTD can supply defaults, including namespace bindings.
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Doctype ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node))
		) {
			continue;
		}
		const declarations = S._input.slice(T._starts[node], T._ends[node]);
		if (declarations.includes("<!ELEMENT")) {
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ELEMENTS;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_METADATA;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
		}
		if (S._doctypeSystemId !== null || declarations.includes("%")) {
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_METADATA;
			S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ATTRIBUTES;
			S._minifyOptions &= ~MINIFY_REMOVE_UNUSED_SVG_NAMESPACES;
			collapseWhitespace = false;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_NUMBERS;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_COLORS;
			S._minifyOptions &= ~MINIFY_SHORTEN_SVG_PATH_DATA;
			S._minifyOptions &= ~MINIFY_REMOVE_EMPTY_ELEMENTS;
			break;
		}
	}
	// Kept from the opt-in removals, which run first so the rest sees them.
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	/** @type {MutablyBorrowed<Set<number>>} */
	const removedNodes = S._xmlRemovedNodes;
	const removedAttributes = S._xmlRemovedAttributes;
	/** @type {Map<HtmlNodeRef, Map<string, number>>} */
	const scopes = new Map();
	/** @type {Set<HtmlNodeRef>} */
	const svgContexts = new Set();
	/** @type {Set<HtmlNodeRef>} */
	const whitespaceContainers = new Set();
	/** @type {HtmlNodeRef[]} */
	const emptyContainers = [];
	/** @type {Map<string, number>} */
	const emptyScope = new Map();
	// XML allocates parents before children; inherit each scope without walking
	// ancestors, and copy it only where a namespace declaration changes it.
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element) continue;
		const parent = T._parents[node];
		if (removedNodes.has(parent)) {
			removedNodes.add(node);
			continue;
		}
		const inherited = scopes.get(parent) || emptyScope;
		let scope = inherited;
		const start = T._attrStarts[node];
		const count = T._attrCounts[node];
		for (let i = start; i < start + count; i++) {
			const name = T._attrNames[i];
			if (name !== "xmlns" && !name.startsWith("xmlns:")) continue;
			if (scope === inherited) scope = new Map(inherited);
			scope.set(name === "xmlns" ? "" : name.slice(6), i);
		}
		scopes.set(node, scope);
		const name = tagNameOf(node);
		const colon = name.indexOf(":");
		const binding = scope.get(colon === -1 ? "" : name.slice(0, colon));
		const namespace = binding === undefined ? "" : xmlAttributeValue(binding);
		const svg = namespace === "http://www.w3.org/2000/svg";
		if (
			svg &&
			(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0 &&
			T._types[parent] === NodeType.Element &&
			SVG_EMPTY_CONTAINERS.has(name.slice(colon + 1))
		) {
			const parentName = tagNameOf(parent);
			const parentColon = parentName.indexOf(":");
			const parentBinding = inherited.get(
				parentColon === -1 ? "" : parentName.slice(0, parentColon)
			);
			if (
				SVG_WHITESPACE_CONTAINERS.has(parentName.slice(parentColon + 1)) &&
				parentBinding !== undefined &&
				xmlAttributeValue(parentBinding) === "http://www.w3.org/2000/svg" &&
				!isSvgSwitchLink(parent)
			) {
				emptyContainers.push(node);
			}
		}
		const withinSvg = svg || svgContexts.has(parent);
		if (withinSvg) svgContexts.add(node);
		if (
			collapseWhitespace &&
			svg &&
			SVG_WHITESPACE_CONTAINERS.has(name.slice(colon + 1)) &&
			(!svgContexts.has(parent) || whitespaceContainers.has(parent))
		) {
			whitespaceContainers.add(node);
		}
		if (
			T._types[parent] === NodeType.Element &&
			!S._svgIdAncestors.has(node) &&
			(((S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 &&
				svg &&
				name.slice(colon + 1) === "metadata" &&
				!holdsXmlStylesheetLink(node)) ||
				((S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
					withinSvg &&
					SVG_EDITOR_NAMESPACES.has(namespace || "") &&
					!holdsXmlStylesheetLink(node)))
		) {
			removedNodes.add(node);
			continue;
		}
		if (!withinSvg) continue;
		const numeric =
			svg &&
			((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0)
				? SVG_NUMERIC_ATTRIBUTES[name.slice(colon + 1)] ||
					SVG_PRESENTATION_NUMERIC_ATTRIBUTES
				: undefined;
		for (let i = start; i < start + count; i++) {
			const name = T._attrNames[i];
			// DTD declarations can constrain the spelling, not only presence.
			if (S._xmlAttributeDeclarations !== null) {
				const declarations = S._xmlAttributeDeclarations.get(tagNameOf(node));
				if (declarations !== undefined && declarations.has(name)) continue;
			}
			const colon = name.indexOf(":");
			const binding =
				colon === -1 ? undefined : scope.get(name.slice(0, colon));
			if (
				(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
				binding !== undefined &&
				!name.startsWith("xmlns:") &&
				SVG_EDITOR_NAMESPACES.has(xmlAttributeValue(binding))
			) {
				removedAttributes.add(i);
			}
			let value = xmlAttributeValue(i);
			if (
				name === "style" &&
				T._attrNameStarts[i] !== -1 &&
				XML_STYLED_NAMESPACES.has(namespace) &&
				rendersNow() &&
				value.trim() !== ""
			) {
				value = minifyStyleAttribute(value);
				if (S._xmlRenderedStyles === null) S._xmlRenderedStyles = new Map();
				S._xmlRenderedStyles.set(i, value);
			}
			if (
				svg &&
				(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 &&
				SVG_COLOR_ATTRIBUTES.has(name) &&
				isSvgColor(value)
			) {
				if (S._xmlColorAttributes === null) S._xmlColorAttributes = new Set();
				S._xmlColorAttributes.add(i);
			}
			const kind =
				numeric === undefined
					? undefined
					: numeric[name] || SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
			if (
				kind !== undefined &&
				(S._minifyOptions &
					(kind === "path"
						? MINIFY_SHORTEN_SVG_PATH_DATA
						: MINIFY_SHORTEN_SVG_NUMBERS)) !==
					0
			) {
				const shortened = shortenSvgNumericValue(value, kind);
				if (shortened !== null && shortened !== value) {
					if (S._xmlShortenedNumbers === null) {
						S._xmlShortenedNumbers = new Map();
					}
					S._xmlShortenedNumbers.set(i, shortened);
				}
			}
			if (
				(svg &&
					(name === "class" || name === "style" || name === "id") &&
					(name !== "id" || value === "") &&
					isRemovableEmptyAttribute("svg", name, value, true)) ||
				(svg &&
					(S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) !== 0 &&
					value === "" &&
					colon === -1 &&
					!SVG_EMPTY_MEANINGFUL_ATTRIBUTES.has(name) &&
					!/^(?:aria-|data-|on)/.test(name) &&
					!/^(?:animate|set$|discard$)/.test(svgLocalName(node)))
			) {
				// An empty value is invalid or no value at all, as an absent one reads.
				removedAttributes.add(i);
			}
		}
	}
	/**
	 * Unlink removed children and merge newly adjacent text before namespace analysis.
	 * @returns {void}
	 */
	const removeChildren = () => {
		for (let node = 1; node <= T._nodeCount; node++) {
			if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
				continue;
			}
			let previous = 0;
			let child = T._firstChildren[node];
			while (child !== 0) {
				const next = T._nextSiblings[child];
				const type = T._types[child];
				const removed =
					removedNodes.has(child) ||
					// `xml:space` lays out text content only; whitespace directly in a
					// container never renders, so it goes under `preserve` too.
					(type === NodeType.Text &&
						whitespaceContainers.has(node) &&
						/^[\t\n\r ]*$/.test(dataOf(child))) ||
					(type === NodeType.Comment &&
						!keepComment(
							dataOf(child),
							S._input.slice(T._starts[child], T._ends[child]),
							T._starts[child]
						));
				if (
					!removed &&
					type === NodeType.Text &&
					previous !== 0 &&
					T._types[previous] === NodeType.Text
				) {
					T._strings[previous] += T._strings[child];
					T._ends[previous] = T._ends[child];
				} else if (!removed) {
					previous = child;
					child = next;
					continue;
				}
				removedNodes.add(child);
				if (previous === 0) T._firstChildren[node] = next;
				else T._nextSiblings[previous] = next;
				child = next;
			}
			T._lastChildren[node] = previous;
		}
	};
	removeChildren();
	for (let index = emptyContainers.length - 1; index >= 0; index--) {
		const node = emptyContainers[index];
		let child = T._firstChildren[node];
		while (child !== 0 && removedNodes.has(child)) {
			child = T._nextSiblings[child];
		}
		if (child !== 0) continue;
		const start = T._attrStarts[node];
		let attribute = start;
		const declarations =
			S._xmlAttributeDeclarations === null
				? undefined
				: S._xmlAttributeDeclarations.get(tagNameOf(node));
		while (attribute < start + T._attrCounts[node]) {
			const name = T._attrNames[attribute];
			if (
				!removedAttributes.has(attribute) &&
				((declarations !== undefined && declarations.has(name)) ||
					(name !== "xmlns" && !name.startsWith("xmlns:")))
			) {
				break;
			}
			attribute++;
		}
		if (attribute === start + T._attrCounts[node]) removedNodes.add(node);
	}
	if (emptyContainers.length !== 0) removeChildren();
	if ((S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) !== 0) {
		/** @type {Set<number>} */
		const used = new Set();
		/**
		 * Keep the declaration supplying a prefix in this scope.
		 * @param {Map<string, number>} scope active namespace declarations
		 * @param {string} prefix referenced prefix
		 * @returns {void}
		 */
		const use = (scope, prefix) => {
			const binding = scope.get(prefix);
			if (binding !== undefined) used.add(binding);
		};
		/**
		 * Preserve prefixes that application data could read as qualified names.
		 * @param {Map<string, number>} scope active namespace declarations
		 * @param {string} value decoded content
		 * @returns {void}
		 */
		const useValue = (scope, value) => {
			const prefixes =
				/([A-Za-z_\u0080-\uFFFF][A-Za-z0-9_.\u0080-\uFFFF-]*)(:)?/g;
			let match;
			while ((match = prefixes.exec(value)) !== null) {
				if (match[2] !== undefined) use(scope, match[1]);
			}
		};
		for (let node = 1; node <= T._nodeCount; node++) {
			const parent = T._parents[node];
			if (removedNodes.has(node) || removedNodes.has(parent)) continue;
			const scope = scopes.get(node) || scopes.get(parent);
			if (scope === undefined) continue;
			if (T._types[node] !== NodeType.Element) {
				const data = dataOf(node);
				const css = T._types[node] === NodeType.Text && isXmlStylesheet(node);
				useValue(
					scope,
					css && rendersNow() && data.trim() !== "" ? renderedSheet(data) : data
				);
				continue;
			}
			const name = tagNameOf(node);
			const colon = name.indexOf(":");
			if (colon !== -1) use(scope, name.slice(0, colon));
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				const name = T._attrNames[i];
				if (
					removedAttributes.has(i) ||
					name === "xmlns" ||
					name.startsWith("xmlns:")
				) {
					continue;
				}
				const colon = name.indexOf(":");
				if (colon !== -1) use(scope, name.slice(0, colon));
				useValue(
					scope,
					S._xmlRenderedStyles !== null && S._xmlRenderedStyles.has(i)
						? /** @type {string} */ (S._xmlRenderedStyles.get(i))
						: xmlAttributeValue(i)
				);
			}
		}
		for (let node = 1; node <= T._nodeCount; node++) {
			if (!svgContexts.has(node) || removedNodes.has(node)) continue;
			const declarations =
				S._xmlAttributeDeclarations === null
					? undefined
					: S._xmlAttributeDeclarations.get(tagNameOf(node));
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				if (
					T._attrNames[i].startsWith("xmlns:") &&
					!used.has(i) &&
					(declarations === undefined || !declarations.has(T._attrNames[i]))
				) {
					removedAttributes.add(i);
				}
			}
		}
	}
};

/**
 * Whether an element holds nothing but whitespace and comments.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when no element, character data or meaningful text is inside
 */
const isEmptyXmlElement = (node) => {
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (
			type !== NodeType.Comment &&
			(type !== NodeType.Text || !/^[\t\n\r ]*$/.test(dataOf(child)))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Index symbol IDs for structural rewrites, declining documents with observable dependencies.
 * @param {boolean} definitions include resource definitions within defs
 * @param {boolean} symbols include symbol definitions outside defs
 * @param {boolean=} tolerant accept animations and repeated IDs, for the passes that
 * keep what an animation can change and drop a repeat no reference resolves to
 * @returns {Map<HtmlNodeRef, string> | null} symbol IDs, or null when structure must stay
 */
const svgStructureSymbols = (definitions, symbols, tolerant = false) => {
	/** @type {Map<HtmlNodeRef, string>} */
	const keys = new Map();
	/** @type {Set<string>} */
	const ids = new Set();
	// WHY: `xml:space` lays out text, so it declines only a document with text where
	// it renders; whitespace in a container or a shape renders nothing either way.
	let preserved = false;
	let textual = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) continue;
		const type = T._types[node];
		if (
			type === NodeType.Doctype ||
			(type === NodeType.ProcessingInstruction &&
				S._piTargets.get(node) === "xml-stylesheet")
		) {
			return null;
		}
		if (type === NodeType.Text && !textual) {
			const parent = T._parents[node];
			textual =
				T._types[parent] === NodeType.Element &&
				!(
					xmlElementIsStyled(parent, true) &&
					(SVG_WHITESPACE_CONTAINERS.has(svgLocalName(parent)) ||
						SVG_GEOMETRY_ELEMENTS.has(svgLocalName(parent)))
				);
		}
		if (type !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			(localName === "style" && !isEmptyXmlElement(node)) ||
			localName === "script" ||
			localName === "link" ||
			localName === "handler" ||
			(!tolerant && (localName.startsWith("animate") || localName === "set")) ||
			localName === "discard"
		) {
			return null;
		}
		let key = "";
		const start = T._attrStarts[node];
		for (let i = start; i < start + T._attrCounts[node]; i++) {
			if (S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)) {
				continue;
			}
			const name = T._attrNames[i];
			if (
				asciiLowercase(name).startsWith("on") ||
				name === "xml:base" ||
				(name === "pointer-events" &&
					(xmlAttributeValue(i) === "bounding-box" ||
						!svgContextFreePresentation(name, xmlAttributeValue(i)))) ||
				(name === "style" &&
					hasSvgStyleProperty(xmlAttributeValue(i), "pointer-events"))
			) {
				return null;
			}
			if (name === "xml:space" && xmlAttributeValue(i) !== "default") {
				preserved = true;
			}
			if (name !== "id" && name !== "xml:id") continue;
			const value = xmlAttributeValue(i);
			if (value === "") continue;
			if (ids.has(value)) {
				if (tolerant) continue;
				return null;
			}
			ids.add(value);
			if (key === "" || name === "id") key = value;
		}
		if (
			((symbols && localName === "symbol") ||
				(definitions &&
					SVG_DEFINITION_ELEMENTS.has(localName) &&
					svgLocalName(T._parents[node]) === "defs")) &&
			key !== "" &&
			xmlElementIsStyled(node, true)
		) {
			keys.set(node, definitions ? `${localName} ${key}` : key);
		}
	}
	return preserved && textual ? null : keys;
};

/**
 * Whether an element is in the SVG namespace but no SVG specification defines it,
 * so neither it nor its content renders.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true for an unknown SVG element
 */
const svgElementIsUnknown = (node) =>
	xmlElementIsStyled(node, true) && !SVG_ELEMENTS.has(svgLocalName(node));

/**
 * Replace an attribute and its already-decoded XML cache together.
 * @param {number} attribute attribute index
 * @param {string} value decoded replacement value
 * @returns {void}
 */
const writeSvgAttribute = (attribute, value) => {
	// A namespace declaration changes what every lookup below it answers.
	if (
		T._attrNames[attribute].startsWith("xmlns") &&
		xmlAttributeValue(attribute) !== value
	) {
		xmlForeignCache.clear();
		xmlNamespaceCache.clear();
	}
	T._attrValues[attribute] = value;
	T._attrFlags[attribute] &= ~ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
	setXmlAttributeValue(attribute, value);
};

/**
 * Read the attributes structural cleanup can safely reason about.
 * @param {HtmlNodeRef} node the element
 * @returns {Map<string, number>} live attribute indices by name
 */
const svgAttributes = (node) => {
	/** @type {Mutable<Map<string, number>>} */
	const attributes = new Map();
	const start = T._attrStarts[node];
	for (let i = start; i < start + T._attrCounts[node]; i++) {
		if (S._xmlRemovedAttributes === null || !S._xmlRemovedAttributes.has(i)) {
			attributes.set(T._attrNames[i], i);
		}
	}
	return attributes;
};

/**
 * Read a number's final spelling before structural comparison.
 * @param {number} attribute the attribute index
 * @returns {string} the value the XML printer will use
 */
const svgAttributeValue = (attribute) =>
	S._xmlShortenedNumbers !== null && S._xmlShortenedNumbers.has(attribute)
		? /** @type {string} */ (S._xmlShortenedNumbers.get(attribute))
		: xmlAttributeValue(attribute);

/**
 * Replace a structural rewrite's attribute list with decoded final values.
 * @param {HtmlNodeRef} node the element
 * @param {Map<string, string>} values attribute names and decoded values
 * @returns {void}
 */
const writeSvgAttributes = (node, values) => {
	for (const name of values.keys()) {
		if (name.startsWith("xmlns")) {
			xmlForeignCache.clear();
			xmlNamespaceCache.clear();
			break;
		}
	}
	const start = T._attrCount + 1;
	for (const [name, value] of values) {
		const index = makeAttr(name, value, 0, 0, -1, -1);
		writeSvgAttribute(index, value);
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 &&
			SVG_COLOR_ATTRIBUTES.has(name) &&
			isSvgColor(value)
		) {
			if (S._xmlColorAttributes === null) S._xmlColorAttributes = new Set();
			S._xmlColorAttributes.add(index);
		}
	}
	T._attrStarts[node] = start;
	T._attrCounts[node] = values.size;
};

/**
 * Validate one presentation declaration as its attribute would read it.
 * @param {string} name the property
 * @param {string} value its value, trimmed
 * @returns {string | null} the value to write, shortened where numbers are, or null
 */
const svgPresentationValue = (name, value) => {
	// A lone paint server reads the same from either place; a fallback or escape stays.
	if (
		(name === "fill" || name === "stroke") &&
		/^url\((?:"[^"\\\n]*"|'[^'\\\n]*'|[^"'()\\\t\n\f\r ]*)\)$/i.test(value)
	) {
		return value;
	}
	if (
		!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
		!/^[^:;!{}]+$/.test(value)
	) {
		return null;
	}
	const kind = SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
	if (SVG_COLOR_ATTRIBUTES.has(name)) {
		if (
			!isSvgColor(value) &&
			(name === "color" || !/^(?:none|currentColor)$/.test(value))
		) {
			return null;
		}
	} else if (kind !== undefined) {
		const compact = shortenSvgNumericValue(value, kind);
		const number = Number.parseFloat(value);
		if (
			compact === null ||
			!Number.isFinite(number) ||
			/[eE][+-]?\d/.test(value) ||
			((name === "stroke-width" || name === "font-size") && number < 0) ||
			(name === "stroke-miterlimit" && number < 1) ||
			((name === "letter-spacing" || name === "word-spacing") &&
				value.endsWith("%")) ||
			// CSS reads a bare number only for the stroke lengths; an attribute reads
			// one everywhere, so the move would turn an ignored declaration on.
			(kind === "length" &&
				name !== "stroke-width" &&
				name !== "stroke-dashoffset" &&
				number !== 0 &&
				/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value))
		) {
			return null;
		}
		if ((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0) return compact;
	} else if (!svgContextFreePresentation(name, value)) {
		return null;
	}
	return value;
};

/**
 * Read a complete list of independent presentation declarations without CSS recovery.
 * @param {string} style the authored declaration list
 * @returns {Map<string, string> | null} validated last declarations, or null
 */
const svgPresentationStyle = (style) => {
	const parts = style.trim().replace(/;\s*$/, "").split(";");
	/** @type {Mutable<Map<string, string>>} */
	const values = new Map();
	/** @type {Mutable<Set<string>>} */
	const important = new Set();
	for (const part of parts) {
		const match =
			/^\s*([a-z-]+)\s*:\s*([^:;!{}]+?)\s*(!\s*important\s*)?$/i.exec(part);
		if (match === null) return null;
		const name = match[1];
		const value = svgPresentationValue(name, match[2]);
		if (value === null) return null;
		// Without stylesheets or animations importance only ranks a block's own values.
		if (match[3] !== undefined) important.add(name);
		else if (important.has(name)) continue;
		values.set(name, value);
	}
	return values;
};

/**
 * Split a style into the presentation declarations an attribute can carry and the rest.
 * A declaration moves only when no other one in the style touches its property family,
 * since the attribute ranks below what stays; ones CSS drops for lack of a colon go.
 * @param {string} style the authored declaration list
 * @returns {{ moved: Map<string, string>, rest: string, length: number } | null} the split and the compacted style's length, or null where nothing moves
 */
const splitSvgPresentationStyle = (style) => {
	const text = stripSvgCssComments(style);
	const parts = text === null ? null : splitSvgCss(text, ";");
	if (parts === null) return null;
	/** @type {Mutable<[string, string][]>} */
	const declarations = [];
	let dropped = false;
	for (const part of parts) {
		const colon = part.indexOf(":");
		if (colon === -1) {
			if (!/^[\t\n\f\r ]*$/.test(part)) dropped = true;
			continue;
		}
		// A name's escapes read as the characters they stand for.
		const name = trimCss(part.slice(0, colon)).replace(
			/\\(?:([0-9a-fA-F]{1,6})[\t\n\f\r ]?|([^\n\r\f0-9a-fA-F]))/g,
			/**
			 * @param {string} match the escape
			 * @param {string | undefined} hex its hexadecimal code point
			 * @param {string} char the character it escapes, where no code point is given
			 * @returns {string} what it stands for
			 */
			(match, hex, char) =>
				hex === undefined ? char : cssCodePoint(Number.parseInt(hex, 16))
		);
		if (!/^-?-?[a-zA-Z][a-zA-Z0-9-]*$/.test(name)) return null;
		declarations.push([name, trimCss(part.slice(colon + 1))]);
	}
	// `all` resets every property, a moved one too, from the style that outranks it.
	if (declarations.some(([name]) => asciiLowercase(name) === "all")) {
		return null;
	}
	/** @type {Map<string, string>} */
	const moved = new Map();
	/** @type {string[]} */
	const rest = [];
	for (const [name, value] of declarations) {
		const family = asciiLowercase(name).split("-", 1)[0];
		const written =
			declarations.filter(
				([other]) => asciiLowercase(other).split("-", 1)[0] === family
			).length === 1
				? svgPresentationValue(
						name,
						value.replace(/[\t\n\f\r ]*![\t\n\f\r ]*important$/i, "")
					)
				: null;
		if (written === null) rest.push(`${name}:${value}`);
		else moved.set(name, written);
	}
	const length = parts
		.map(trimCss)
		.filter((part) => part !== "")
		.join(";").length;
	return moved.size === 0 && !dropped
		? null
		: { moved, rest: rest.join(";"), length };
};

/**
 * Reuse unidentified leaf paths while preserving the types of ID-bearing targets.
 * A new use context must not change contextual paint.
 * @returns {void}
 */
const reuseSvgPaths = () => {
	/** @type {Map<string, string>} */
	const definitions = new Map();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			T._firstChildren[node] !== 0 ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		if (
			[...attributes.keys()].some(
				(name) =>
					name !== "id" &&
					name !== "d" &&
					name !== "pathLength" &&
					name !== "xmlns" &&
					!name.startsWith("xmlns:") &&
					!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					!SVG_COLOR_ATTRIBUTES.has(name) &&
					SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name] === undefined
			)
		) {
			continue;
		}
		if (
			["fill", "stroke"].some((name) => {
				const attribute = attributes.get(name);
				return (
					attribute === undefined ||
					!svgContextFreePresentation(name, svgAttributeValue(attribute))
				);
			})
		) {
			continue;
		}
		if (
			[...attributes].some(([name, index]) => {
				const value = svgAttributeValue(index);
				const kind =
					name === "pathLength"
						? "number"
						: SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name];
				return (
					/^(?:inherit|unset|revert(?:-layer)?)$|var\(/i.test(
						trimSvgValue(value)
					) ||
					(kind !== undefined && shortenSvgNumericValue(value, kind) === null)
				);
			})
		) {
			continue;
		}
		const data = attributes.get("d");
		if (
			data === undefined ||
			shortenSvgPath(xmlAttributeValue(data)) === null
		) {
			continue;
		}
		const key = [...attributes]
			.filter(([name]) => name !== "id")
			.map(
				([name, index]) =>
					`${name.length}:${name}${
						svgAttributeValue(index).length
					}:${svgAttributeValue(index)}`
			)
			.sort()
			.join(";");
		const reference = definitions.get(key);
		if (
			reference !== undefined &&
			!attributes.has("id") &&
			svgAttributeValue(data).length > reference.length + 3
		) {
			const name = tagNameOf(node);
			T._strings[node] = `${name.slice(0, name.indexOf(":") + 1)}use`;
			for (const [name, index] of attributes) {
				if (
					name !== "id" &&
					name !== "d" &&
					name !== "xmlns" &&
					!name.startsWith("xmlns:")
				) {
					S._xmlRemovedAttributes.add(index);
				}
			}
			T._attrNames[data] = "href";
			writeSvgAttribute(data, `#${reference}`);
			if (S._xmlShortenedNumbers !== null) {
				S._xmlShortenedNumbers.delete(data);
			}
		} else {
			const id = attributes.get("id");
			if (
				id !== undefined &&
				!definitions.has(key) &&
				/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(xmlAttributeValue(id))
			) {
				definitions.set(key, xmlAttributeValue(id));
			}
		}
	}
};

/**
 * Read a path any disjoint neighbor with the same attributes may merge with.
 * Anti-aliasing can blend a pixel both share differently once merged, so this is opt-in.
 * @param {HtmlNodeRef} node the candidate
 * @returns {{ attribute: number, data: string, key: string, boxes: number[][] } | null} a candidate
 */
const svgMergeableShape = (node) => {
	if (
		T._types[node] !== NodeType.Element ||
		svgLocalName(node) !== "path" ||
		T._firstChildren[node] !== 0 ||
		!xmlElementIsStyled(node, true) ||
		S._svgIdAncestors.has(node)
	) {
		return null;
	}
	const attributes = svgAttributes(node);
	const attribute = attributes.get("d");
	if (attribute === undefined) return null;
	let strokeWidth = "1";
	let miterLimit = "4";
	let stroked = false;
	for (const [name, index] of attributes) {
		const value = svgAttributeValue(index);
		// Bounding-box units, dash phases and markers see each path alone, and a
		// non-scaling stroke's width is in viewport units the boxes cannot know.
		if (
			name === "style" ||
			name === "vector-effect" ||
			name === "pathLength" ||
			name === "clip-path" ||
			name === "mask" ||
			name === "filter" ||
			name.startsWith("marker") ||
			name.startsWith("stroke-dash") ||
			name.includes(":") ||
			value.includes("url(")
		) {
			return null;
		}
		if (name === "stroke") stroked = value.trim() !== "none";
		else if (name === "stroke-width") strokeWidth = value;
		else if (name === "stroke-miterlimit") miterLimit = value;
	}
	// An inherited stroke is the same for every sibling, so the widest case holds.
	if (!attributes.has("stroke")) stroked = true;
	const data = svgAttributeValue(attribute);
	/** @type {(number[] | null)[]} */
	const subpaths = [];
	const bounds = svgPathBounds(data, subpaths);
	const pad = stroked
		? (Number(strokeWidth) / 2) * Math.max(Number(miterLimit), Math.SQRT2)
		: 0;
	if (bounds === null || !(pad >= 0)) return null;
	let butt = !stroked;
	if (!butt) {
		butt = true;
		for (
			let element = node;
			T._types[element] === NodeType.Element;
			element = T._parents[element]
		) {
			const own = svgAttributes(element);
			const cap = own.get("stroke-linecap");
			if (
				own.has("style") ||
				(cap !== undefined && svgAttributeValue(cap).trim() !== "butt")
			) {
				butt = false;
				break;
			}
		}
	}
	// A later path's first move is relative to the earlier one's end once joined.
	let joined = data;
	const move = /^[\t\n\r ]*m/.exec(data);
	if (move !== null) {
		const number = /[\t\n\r ,]*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
		// The bounds parsed, so the move holds its pair.
		number.lastIndex = move[0].length;
		number.exec(data);
		number.exec(data);
		const pair = number.lastIndex;
		const rest = data.slice(pair);
		// Pairs after the move were relative lines, and stay so after `l`.
		joined = `M${data.slice(move[0].length, pair)}${
			/^[\t\n\r ,]*[+.\d-]/.test(rest) ? "l" : ""
		}${rest}`;
	}
	const key = `shape:${[...attributes]
		.filter(([name]) => name !== "d")
		.map(([name, index]) => `${name}=${svgAttributeValue(index)}`)
		.sort()
		.join(";")}`;
	return {
		attribute,
		data: joined,
		key,
		boxes: subpaths
			.filter((box) => box !== null || !butt)
			.map((box) => {
				// A lone point paints a cap unless caps are butt.
				const [left, top, right, bottom] = box === null ? bounds : box;
				return [left - pad, top - pad, right + pad, bottom + pad];
			})
	};
};

/**
 * Read a marker-free, explicitly painted straight path for disjoint merging.
 * @param {HtmlNodeRef} node the candidate
 * @returns {{ attribute: number, data: string, key: string, boxes: number[][] } | null} a candidate
 */
const svgMergeableLine = (node) => {
	if (
		T._types[node] !== NodeType.Element ||
		svgLocalName(node) !== "path" ||
		T._firstChildren[node] !== 0 ||
		!xmlElementIsStyled(node, true)
	) {
		return null;
	}
	const attributes = svgAttributes(node);
	for (const name of attributes.keys()) {
		if (
			name !== "d" &&
			name !== "fill" &&
			name !== "stroke" &&
			name !== "stroke-width" &&
			name !== "stroke-dasharray" &&
			name !== "shape-rendering" &&
			name !== "marker-start" &&
			name !== "marker-mid" &&
			name !== "marker-end"
		) {
			return null;
		}
	}
	for (const name of [
		"fill",
		"stroke-dasharray",
		"marker-start",
		"marker-mid",
		"marker-end"
	]) {
		const attribute = attributes.get(name);
		if (attribute === undefined || xmlAttributeValue(attribute) !== "none") {
			return null;
		}
	}
	const rendering = attributes.get("shape-rendering");
	if (
		rendering === undefined ||
		xmlAttributeValue(rendering) !== "crispEdges"
	) {
		return null;
	}
	const stroke = attributes.get("stroke");
	const width = attributes.get("stroke-width");
	const attribute = attributes.get("d");
	if (
		stroke === undefined ||
		width === undefined ||
		attribute === undefined ||
		!isSvgColor(xmlAttributeValue(stroke))
	) {
		return null;
	}
	const weight = exactSvgPathCoordinate(
		shortenSvgNumber(xmlAttributeValue(width))
	);
	if (weight === null || weight <= 0) return null;
	const data = xmlAttributeValue(attribute);
	const match =
		/^M[\t\n\r ]*([-+.\d]+)[,\t\n\r ]+([-+.\d]+)[\t\n\r ]*L[\t\n\r ]*([-+.\d]+)[,\t\n\r ]+([-+.\d]+)[\t\n\r ]*$/.exec(
			data
		);
	if (match === null) return null;
	const coordinates = match
		.slice(1)
		.map((value) => exactSvgPathCoordinate(shortenSvgNumber(value)));
	if (coordinates.includes(null)) return null;
	const [x, y, endX, endY] = /** @type {number[]} */ (coordinates);
	if (x !== endX && y !== endY) return null;
	const key = [...attributes]
		.filter(([name]) => name !== "d")
		.map(([name, index]) => `${name}=${svgAttributeValue(index)}`)
		.sort()
		.join(";");
	return {
		attribute,
		data,
		key,
		boxes: [
			[
				Math.min(x, endX) - 2 * weight,
				Math.min(y, endY) - 2 * weight,
				Math.max(x, endX) + 2 * weight,
				Math.max(y, endY) + 2 * weight
			]
		]
	};
};

/**
 * Refuse inherited compositing and externally referenced contexts before merging.
 * @param {HtmlNodeRef} node the paths' parent
 * @returns {boolean} whether ancestors can change compositing
 */
const svgMergeHasCompositing = (node) => {
	for (
		let parent = node;
		T._types[parent] === NodeType.Element;
		parent = T._parents[parent]
	) {
		for (const name of svgAttributes(parent).keys()) {
			if (
				name !== "xmlns" &&
				!name.startsWith("xmlns:") &&
				name !== "width" &&
				name !== "height" &&
				name !== "viewBox" &&
				name !== "preserveAspectRatio" &&
				name !== "stroke-linecap" &&
				name !== "stroke-linejoin" &&
				name !== "shape-rendering"
			) {
				return true;
			}
		}
	}
	return false;
};

/**
 * Join adjacent relative horizontal or vertical lines running the same way, as
 * long as every point on the way is a bounded eighth that float32 holds exactly.
 * @param {string} data compact path data
 * @returns {string} the data with each such run as one line, or unchanged
 */
const joinSvgPathRuns = (data) => {
	const number =
		/[\t\n\f\r ]*,?[\t\n\f\r ]*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\f\r ]*,?[\t\n\f\r ]*([01])/y;
	/** @type {[string, string[]][]} */
	const segments = [];
	/**
	 * @param {number | null} origin the coordinate a relative value starts from
	 * @param {string} value the written value
	 * @param {boolean} relative whether it is an offset
	 * @returns {number | null} the exact coordinate it reaches, or null when unknown
	 */
	const reach = (origin, value, relative) => {
		const exact = exactSvgPathCoordinate(value);
		if (exact === null || (relative && origin === null)) return null;
		const point = relative ? /** @type {number} */ (origin) + exact : exact;
		return Math.abs(point) <= 1000000 ? point : null;
	};
	/** @type {number | null} */
	let x = 0;
	/** @type {number | null} */
	let y = 0;
	/** @type {number | null} */
	let startX = 0;
	/** @type {number | null} */
	let startY = 0;
	// The x or y the last segment started from, while it is a joinable line.
	/** @type {number | null} */
	let lineOrigin = null;
	let joined = false;
	let position = 0;
	// The shortener's output: each letter starts a segment, with no space before it.
	while (position < data.length) {
		let letter = data.charAt(position++);
		let upper = letter.toUpperCase();
		const arity = Number(SVG_PATH_ARGUMENTS[upper]);
		if (arity === 0) {
			segments.push([letter, []]);
			x = startX;
			y = startY;
			lineOrigin = null;
			continue;
		}
		do {
			/** @type {string[]} */
			const values = [];
			for (let index = 0; index < arity; index++) {
				const pattern =
					upper === "A" && (index === 3 || index === 4) ? flag : number;
				pattern.lastIndex = position;
				values.push(/** @type {RegExpExecArray} */ (pattern.exec(data))[1]);
				position = pattern.lastIndex;
			}
			const relative = letter !== upper;
			const previous = segments[segments.length - 1];
			if (
				(letter === "h" || letter === "v") &&
				previous !== undefined &&
				previous[0] === letter &&
				lineOrigin !== null
			) {
				const first = Number(previous[1][0]);
				const second = Number(values[0]);
				const end = reach(letter === "h" ? x : y, values[0], true);
				const sum = exactSvgPathCoordinate(String(first + second));
				if (
					end !== null &&
					sum !== null &&
					first * second > 0 &&
					reach(lineOrigin, String(first + second), true) === end
				) {
					previous[1][0] = String(first + second);
					if (letter === "h") x = end;
					else y = end;
					joined = true;
					while (isXmlWhitespace(data.charCodeAt(position))) position++;
					continue;
				}
			}
			lineOrigin = letter === "h" ? x : letter === "v" ? y : null;
			segments.push([letter, values]);
			if (upper === "H") {
				x = reach(x, values[0], relative);
			} else if (upper === "V") {
				y = reach(y, values[0], relative);
			} else {
				x = reach(x, values[arity - 2], relative);
				y = reach(y, values[arity - 1], relative);
			}
			// Only the first pair moves; the pairs after it are lines.
			if (upper === "M") {
				startX = x;
				startY = y;
				letter = relative ? "l" : "L";
				upper = "L";
			}
			while (isXmlWhitespace(data.charCodeAt(position))) position++;
		} while (position < data.length && !/[a-zA-Z]/.test(data.charAt(position)));
	}
	return joined
		? segments.map(([letter, values]) => letter + values.join(" ")).join("")
		: data;
};

/**
 * Join same-way line runs in every path no marker can mark, where a vertex
 * that goes leaves the drawing, its dashes and its length alike.
 * @returns {void}
 */
const joinSvgDocumentPathRuns = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Mutable<number[]>} */
	const data = [];
	for (let node = 1; node <= T._nodeCount; node++) {
		if (T._types[node] !== NodeType.Element || removedNodes.has(node)) {
			continue;
		}
		if (svgLocalName(node) === "marker") return;
		const attributes = svgAttributes(node);
		for (const [name, index] of attributes) {
			if (
				name.startsWith("marker") ||
				// An escape can spell either name some other way.
				(name === "style" &&
					/marker|\bd\s*:|\\/i.test(xmlAttributeValue(index)))
			) {
				return;
			}
		}
		const d = attributes.get("d");
		if (
			d !== undefined &&
			svgLocalName(node) === "path" &&
			xmlElementIsStyled(node, true)
		) {
			data.push(d);
		}
	}
	for (const index of data) {
		const shortened = shortenSvgPath(svgAttributeValue(index));
		if (shortened === null) continue;
		const joined = joinSvgPathRuns(shortened);
		if (joined === shortened) continue;
		// A joined number is never longer than the two it replaces.
		const compact = /** @type {string} */ (shortenSvgPath(joined));
		writeSvgAttribute(index, compact);
		// The printer reads a path's spelling from here once one is there.
		if (S._xmlShortenedNumbers !== null) {
			S._xmlShortenedNumbers.set(index, compact);
		}
	}
};

/**
 * Bound a merge candidate's boxes, keeping each comparison and merge cheap: one box for
 * straight lines, which cannot interleave, and for more than 64 subpaths.
 * @param {number[][]} boxes the subpath boxes
 * @returns {number[][]} them, or the one box around them
 */
const boundSvgBoxes = (boxes) => {
	if (
		(S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0 &&
		boxes.length <= 64
	) {
		return boxes;
	}
	/** @type {Mutable<number[]>} */
	const union = [Infinity, Infinity, -Infinity, -Infinity];
	for (const box of boxes) {
		if (box[0] < union[0]) union[0] = box[0];
		if (box[1] < union[1]) union[1] = box[1];
		if (box[2] > union[2]) union[2] = box[2];
		if (box[3] > union[3]) union[3] = box[3];
	}
	return [union];
};

/**
 * Merge only disjoint straight paths with explicit paint, dash and marker values.
 * @returns {void}
 */
const mergeSvgPaths = () => {
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			S._xmlRemovedNodes.has(node) ||
			!xmlElementIsStyled(node, true) ||
			svgMergeHasCompositing(node)
		) {
			continue;
		}
		let previous = 0;
		/** @type {ReturnType<typeof svgMergeableLine>} */
		let candidate = null;
		for (let child = T._firstChildren[node]; child !== 0;) {
			const next = T._nextSiblings[child];
			const current =
				((S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0
					? svgMergeableShape(child)
					: null) || svgMergeableLine(child);
			if (current !== null) current.boxes = boundSvgBoxes(current.boxes);
			if (
				candidate !== null &&
				current !== null &&
				candidate.key === current.key &&
				candidate.boxes.every((one) =>
					current.boxes.every(
						(other) =>
							one[2] < other[0] ||
							other[2] < one[0] ||
							one[3] < other[1] ||
							other[3] < one[1]
					)
				)
			) {
				const data = candidate.data + current.data;
				writeSvgAttribute(candidate.attribute, data);
				if (S._xmlShortenedNumbers === null) {
					S._xmlShortenedNumbers = new Map();
				}
				S._xmlShortenedNumbers.set(
					candidate.attribute,
					((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
						shortenSvgPath(data)) ||
						data
				);
				candidate.data = data;
				for (const box of current.boxes) candidate.boxes.push(box);
				candidate.boxes = boundSvgBoxes(candidate.boxes);
				S._xmlRemovedNodes.add(child);
				T._nextSiblings[previous] = next;
				if (T._lastChildren[node] === child) {
					T._lastChildren[node] = previous;
				}
			} else {
				candidate = current;
				previous = child;
			}
			child = next;
		}
	}
};

/**
 * Decline unnamed definitions containing IDs, text or unknown application data.
 * @param {HtmlNodeRef} node the definition
 * @returns {boolean} whether the entire subtree is unused graphics
 */
const isUnusedSvgDefinition = (node) => {
	if (S._svgIdAncestors.has(node)) return false;
	/** @type {Mutable<number[]>} */
	const pending = [node];
	while (pending.length !== 0) {
		const current = /** @type {number} */ (pending.pop());
		const type = T._types[current];
		if (type === NodeType.Element) {
			if (
				[...svgAttributes(current).keys()].some(
					(name) =>
						name !== "xmlns" &&
						!SVG_COLOR_ATTRIBUTES.has(name) &&
						!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
						SVG_PRESENTATION_NUMERIC_ATTRIBUTES[name] === undefined &&
						(SVG_NUMERIC_ATTRIBUTES[svgLocalName(current)] === undefined ||
							SVG_NUMERIC_ATTRIBUTES[svgLocalName(current)][name] === undefined)
				) ||
				tagNameOf(current).includes(":") ||
				!SVG_UNUSED_DEFINITION_CONTENT.has(svgLocalName(current)) ||
				!xmlElementIsStyled(current, true)
			) {
				return false;
			}
			for (
				let child = T._firstChildren[current];
				child !== 0;
				child = T._nextSiblings[child]
			) {
				pending.push(child);
			}
		} else if (
			type !== NodeType.Text ||
			!/^[\t\n\r ]*$/.test(dataOf(current))
		) {
			return false;
		}
	}
	return true;
};

/**
 * Unwrap a group whose attributes have all been removed or moved to its child.
 * @param {HtmlNodeRef} node the group
 * @returns {void}
 */
const unwrapSvgGroup = (node) => {
	/** @type {MutablyBorrowed<Set<number>>} */
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const parent = T._parents[node];
	// Only an attribute-free group has no compositing, coordinate or namespace effect.
	let previous = 0;
	for (
		let sibling = T._firstChildren[parent];
		sibling !== node;
		sibling = T._nextSiblings[sibling]
	) {
		previous = sibling;
	}
	const next = T._nextSiblings[node];
	const first = T._firstChildren[node];
	const last = T._lastChildren[node];
	if (previous === 0) T._firstChildren[parent] = first || next;
	else T._nextSiblings[previous] = first || next;
	if (last !== 0) T._nextSiblings[last] = next;
	if (T._lastChildren[parent] === node) {
		T._lastChildren[parent] = last || previous;
	}
	for (
		let child = first;
		child !== next && child !== 0;
		child = T._nextSiblings[child]
	) {
		T._parents[child] = parent;
	}
	removed.add(node);
};

/**
 * Drop containers that structural rewrites made empty, when empty cleanup is enabled.
 * @returns {void}
 */
const dropEmptySvgContainers = () => {
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			removed.has(node) ||
			T._firstChildren[node] !== 0 ||
			!SVG_EMPTY_CONTAINERS.has(svgLocalName(node)) ||
			!xmlElementIsStyled(node, true) ||
			!SVG_WHITESPACE_CONTAINERS.has(svgLocalName(T._parents[node])) ||
			!xmlElementIsStyled(T._parents[node], true) ||
			isSvgSwitchLink(T._parents[node])
		) {
			continue;
		}
		if (
			[...svgAttributes(node).keys()].some(
				(name) => name !== "xmlns" && !name.startsWith("xmlns:")
			)
		) {
			continue;
		}
		unwrapSvgGroup(node);
	}
};

/**
 * Exclude inherited values whose meaning depends on a font, color or cascade context.
 * @param {string} name presentation attribute name
 * @param {string} value decoded attribute spelling
 * @param {boolean=} moving whether removing an ancestor rather than a duplicate
 * @returns {boolean} whether the value is context-free
 */
const svgContextFreePresentation = (name, value, moving = false) => {
	// Moving hit-testing properties to a group can make its bounding box a new target.
	if (moving && (name === "pointer-events" || name === "visibility")) {
		return false;
	}
	if (SVG_COLOR_ATTRIBUTES.has(name)) {
		return (
			(!moving || name !== "color") &&
			(isSvgColor(value) ||
				((name === "fill" || name === "stroke") && value === "none"))
		);
	}
	const kind = SVG_STRUCTURAL_PRESENTATION_VALUES[name];
	return (
		kind !== undefined &&
		(kind === "number"
			? /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) &&
				Number.isFinite(Number(value)) &&
				(name !== "stroke-width" || Number(value) >= 0) &&
				(name !== "stroke-miterlimit" || Number(value) >= 1)
			: kind.split(" ").includes(value))
	);
};

/**
 * Whether Blink parses every number of a value, which it reads as float32 with at most 38 exponent digits of ten.
 * One number it refuses drops the whole transform list, so joining lists must not pull in such a number.
 * @param {string} value decoded SVG value
 * @returns {boolean} whether each number has a bounded exponent and a finite float32 value
 */
const svgNumbersParse = (value) => {
	const number = /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?(\d+))?/g;
	let match;
	while ((match = number.exec(value)) !== null) {
		if (
			(match[1] !== undefined && Number(match[1]) > 38) ||
			!(Number(match[0]) < 3.4e38)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Bound the points an SVG path can reach, from its endpoints and control points.
 * An arc counts the circle its radii and chord allow around its start, so the bound is never too small.
 * @param {string} data the path data
 * @param {(number[] | null)[]=} boxes receives each subpath's bounds, or null for one that never leaves its start
 * @returns {number[] | null} `minX minY maxX maxY`, or null when the data does not parse
 */
const svgPathBounds = (data, boxes) => {
	const number = /[\t\n\r ,]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\r ,]*([01])/y;
	const command = /[\t\n\r ]*([MmLlHhVvCcSsQqTtAaZz])/y;
	const bounds = [Infinity, Infinity, -Infinity, -Infinity];
	/**
	 * @param {number} x a reached x
	 * @param {number} y a reached y
	 * @returns {void}
	 */
	const reach = (x, y) => {
		bounds[0] = Math.min(bounds[0], x);
		bounds[1] = Math.min(bounds[1], y);
		bounds[2] = Math.max(bounds[2], x);
		bounds[3] = Math.max(bounds[3], y);
		subpath[0] = Math.min(subpath[0], x);
		subpath[1] = Math.min(subpath[1], y);
		subpath[2] = Math.max(subpath[2], x);
		subpath[3] = Math.max(subpath[3], y);
	};
	let subpath = [Infinity, Infinity, -Infinity, -Infinity];
	/**
	 * Hand the subpath read so far to `boxes`, a single point as null.
	 * @returns {void}
	 */
	const flush = () => {
		if (boxes !== undefined && subpath[0] !== Infinity) {
			boxes.push(
				subpath[0] === subpath[2] && subpath[1] === subpath[3] ? null : subpath
			);
		}
		subpath = [Infinity, Infinity, -Infinity, -Infinity];
	};
	let position = 0;
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	// The last control point a smooth curve reflects; the point itself when none.
	let controlX = 0;
	let controlY = 0;
	let letter = "";
	/**
	 * @returns {number | null} the next number, or null where none is
	 */
	const read = () => {
		number.lastIndex = position;
		const match = number.exec(data);
		if (match === null) return null;
		position = number.lastIndex;
		return Number(match[1]);
	};
	for (;;) {
		command.lastIndex = position;
		const match = command.exec(data);
		if (match !== null) {
			letter = match[1];
			position = command.lastIndex;
		} else if (/^[\t\n\r ]*$/.test(data.slice(position))) {
			break;
		} else if (letter === "" || letter === "z" || letter === "Z") {
			return null;
		}
		const relative = letter === letter.toLowerCase();
		const upper = letter.toUpperCase();
		const baseX = relative ? x : 0;
		const baseY = relative ? y : 0;
		if (upper === "Z") {
			x = startX;
			y = startY;
			controlX = x;
			controlY = y;
			continue;
		}
		/** @type {number[]} */
		const values = [];
		const count =
			upper === "H" || upper === "V"
				? 1
				: upper === "M" || upper === "L" || upper === "T"
					? 2
					: upper === "S" || upper === "Q"
						? 4
						: upper === "C"
							? 6
							: 7;
		for (let index = 0; index < count; index++) {
			if (upper === "A" && (index === 3 || index === 4)) {
				flag.lastIndex = position;
				const bit = flag.exec(data);
				if (bit === null) return null;
				position = flag.lastIndex;
				values.push(Number(bit[1]));
				continue;
			}
			const value = read();
			if (value === null || !Number.isFinite(value)) return null;
			values.push(value);
		}
		let nextX = x;
		let nextY = y;
		if (upper === "H") {
			nextX = baseX + values[0];
		} else if (upper === "V") {
			nextY = baseY + values[0];
		} else {
			nextX = baseX + values[count - 2];
			nextY = baseY + values[count - 1];
		}
		let nextControlX = nextX;
		let nextControlY = nextY;
		if (upper === "C" || upper === "Q") {
			for (let index = 0; index < count - 2; index += 2) {
				reach(baseX + values[index], baseY + values[index + 1]);
			}
			nextControlX = baseX + values[count - 4];
			nextControlY = baseY + values[count - 3];
		} else if (upper === "S" || upper === "T") {
			// A reflected control point, then, for `S`, the second one written.
			const reflectedX = 2 * x - controlX;
			const reflectedY = 2 * y - controlY;
			reach(reflectedX, reflectedY);
			if (upper === "S") {
				reach(baseX + values[0], baseY + values[1]);
				nextControlX = baseX + values[0];
				nextControlY = baseY + values[1];
			} else {
				nextControlX = reflectedX;
				nextControlY = reflectedY;
			}
		} else if (upper === "A") {
			// Radii too small to reach the end grow until they do, so bound the grown ellipse.
			const turn = (values[2] * Math.PI) / 180;
			const halfX =
				(Math.cos(turn) * (x - nextX) + Math.sin(turn) * (y - nextY)) / 2;
			const halfY =
				(Math.cos(turn) * (y - nextY) - Math.sin(turn) * (x - nextX)) / 2;
			const rx = Math.abs(values[0]);
			const ry = Math.abs(values[1]);
			const growth =
				rx > 0 && ry > 0
					? Math.sqrt(Math.max(1, (halfX / rx) ** 2 + (halfY / ry) ** 2))
					: 1;
			const radius = Math.max(
				2 * growth * Math.max(rx, ry),
				Math.hypot(nextX - x, nextY - y)
			);
			reach(x - radius, y - radius);
			reach(x + radius, y + radius);
		}
		// A move reaches only its target; the point it leaves is not drawn.
		if (upper === "M") flush();
		else reach(x, y);
		reach(nextX, nextY);
		x = nextX;
		y = nextY;
		controlX = nextControlX;
		controlY = nextControlY;
		if (upper === "M") {
			startX = x;
			startY = y;
			// Pairs after a move are lines.
			letter = relative ? "l" : "L";
		}
	}
	flush();
	return bounds[0] === Infinity ? null : bounds;
};

/**
 * Read path data as absolute segments: `M`, `L`, `C`, `Q`, `A` and `Z` with their arguments.
 * `H` and `V` become lines and a smooth curve takes its reflected control explicitly.
 * @param {string} data the path data
 * @param {boolean=} float whether to sum relative points in float32, as Blink does
 * @returns {(string | number)[][] | null} the segments, or null where the data does not parse
 */
const parseSvgPathSegments = (data, float = false) => {
	// A sum, in float32 where a renderer would sum there.
	/** @type {(a: number, b: number) => number} */
	const sum = float
		? (a, b) => Math.fround(Math.fround(a) + Math.fround(b))
		: (a, b) => a + b;
	// One comma at most between arguments, and none right after a command letter.
	const number =
		/[\t\n\f\r ]*,?[\t\n\f\r ]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const first = /[\t\n\f\r ]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;
	const flag = /[\t\n\f\r ]*,?[\t\n\f\r ]*([01])/y;
	const command = /[\t\n\f\r ]*([MmLlHhVvCcSsQqTtAaZz])/y;
	/** @type {(string | number)[][]} */
	const segments = [];
	let position = 0;
	let letter = "";
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let controlX = 0;
	let controlY = 0;
	let previous = "";
	for (;;) {
		command.lastIndex = position;
		const match = command.exec(data);
		if (match !== null) {
			letter = match[1];
			position = command.lastIndex;
		} else if (/^[\t\n\f\r ]*$/.test(data.slice(position))) {
			break;
		} else if (letter === "" || letter === "z" || letter === "Z") {
			return null;
		}
		const upper = letter.toUpperCase();
		const relative = letter !== upper;
		if (upper === "Z") {
			segments.push(["Z"]);
			x = startX;
			y = startY;
			previous = "Z";
			continue;
		}
		const count =
			upper === "H" || upper === "V"
				? 1
				: upper === "M" || upper === "L" || upper === "T"
					? 2
					: upper === "S" || upper === "Q"
						? 4
						: upper === "C"
							? 6
							: 7;
		/** @type {number[]} */
		const values = [];
		for (let index = 0; index < count; index++) {
			const pattern =
				upper === "A" && (index === 3 || index === 4)
					? flag
					: index === 0 && match !== null
						? first
						: number;
			pattern.lastIndex = position;
			const found = pattern.exec(data);
			if (found === null) return null;
			position = pattern.lastIndex;
			values.push(Number(found[1]));
		}
		if (values.some((one) => !Number.isFinite(one))) return null;
		const fromX = x;
		const fromY = y;
		/**
		 * @param {number} index an x argument's index
		 * @returns {number[]} the absolute point it starts
		 */
		const point = (index) =>
			relative
				? [sum(fromX, values[index]), sum(fromY, values[index + 1])]
				: [sum(0, values[index]), sum(0, values[index + 1])];
		const reflects = previous === "C" || previous === "Q";
		if (upper === "M" || upper === "L" || upper === "T") {
			const [px, py] = point(0);
			if (upper === "T") {
				const cx = previous === "Q" ? sum(2 * x, -controlX) : x;
				const cy = previous === "Q" ? sum(2 * y, -controlY) : y;
				segments.push(["Q", cx, cy, px, py]);
				controlX = cx;
				controlY = cy;
			} else {
				segments.push([upper, px, py]);
			}
			if (upper === "M") {
				startX = px;
				startY = py;
				// Pairs after a move are lines.
				letter = relative ? "l" : "L";
			}
			x = px;
			y = py;
		} else if (upper === "H" || upper === "V") {
			const px = upper === "H" ? sum(relative ? x : 0, values[0]) : x;
			const py = upper === "V" ? sum(relative ? y : 0, values[0]) : y;
			segments.push(["L", px, py]);
			x = px;
			y = py;
		} else if (upper === "C" || upper === "S") {
			const [c1x, c1y] =
				upper === "C"
					? point(0)
					: previous === "C" && reflects
						? [sum(2 * x, -controlX), sum(2 * y, -controlY)]
						: [x, y];
			const [c2x, c2y] = point(upper === "C" ? 2 : 0);
			const [px, py] = point(upper === "C" ? 4 : 2);
			segments.push(["C", c1x, c1y, c2x, c2y, px, py]);
			controlX = c2x;
			controlY = c2y;
			x = px;
			y = py;
		} else if (upper === "Q") {
			const [cx, cy] = point(0);
			const [px, py] = point(2);
			segments.push(["Q", cx, cy, px, py]);
			controlX = cx;
			controlY = cy;
			x = px;
			y = py;
		} else {
			const [px, py] = point(5);
			segments.push([
				"A",
				values[0],
				values[1],
				values[2],
				values[3],
				values[4],
				px,
				py
			]);
			x = px;
			y = py;
		}
		previous =
			upper === "S" ? "C" : upper === "T" ? "Q" : upper === "M" ? "M" : upper;
	}
	return segments.length === 0 || segments[0][0] !== "M" ? null : segments;
};

/**
 * Map absolute path segments through a matrix; an arc's ellipse maps to the one its axes span.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number[]} matrix `a b c d e f`
 * @returns {(string | number)[][]} the mapped segments
 */
const transformSvgPathSegments = (segments, matrix) => {
	const [a, b, c, d, e, f] = matrix;
	const determinant = a * d - b * c;
	/**
	 * @param {number} px an x
	 * @param {number} py its y
	 * @returns {number[]} the mapped point
	 */
	const map = (px, py) => [a * px + c * py + e, b * px + d * py + f];
	/** @type {(string | number)[][]} */
	const mapped = [];
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	for (const segment of segments) {
		const letter = /** @type {string} */ (segment[0]);
		const values = /** @type {number[]} */ (segment.slice(1));
		const fromX = x;
		const fromY = y;
		if (letter === "Z") {
			x = startX;
			y = startY;
		} else {
			x = values[values.length - 2];
			y = values[values.length - 1];
			if (letter === "M") {
				startX = x;
				startY = y;
			}
		}
		if (letter === "A") {
			const [, , rotation, large, sweep, px, py] = values;
			const [mx, my] = map(px, py);
			const turn = (rotation * Math.PI) / 180;
			// Radii too small to reach the end grow until they do; zero ones draw a line.
			const halfX =
				(Math.cos(turn) * (fromX - px) + Math.sin(turn) * (fromY - py)) / 2;
			const halfY =
				(Math.cos(turn) * (fromY - py) - Math.sin(turn) * (fromX - px)) / 2;
			const growth = Math.sqrt(
				Math.max(1, (halfX / values[0]) ** 2 + (halfY / values[1]) ** 2)
			);
			const rx = Math.abs(values[0]) * growth;
			const ry = Math.abs(values[1]) * growth;
			if (!(rx > 0 && ry > 0)) {
				mapped.push(["L", mx, my]);
				continue;
			}
			// The ellipse's axes map to the columns p r, q s; their singular values are the radii.
			const p = rx * (a * Math.cos(turn) + c * Math.sin(turn));
			const r = rx * (b * Math.cos(turn) + d * Math.sin(turn));
			const q = ry * (c * Math.cos(turn) - a * Math.sin(turn));
			const t = ry * (d * Math.cos(turn) - b * Math.sin(turn));
			const even = Math.hypot((p + t) / 2, (r - q) / 2);
			const odd = Math.hypot((p - t) / 2, (r + q) / 2);
			const radiusX = even + odd;
			const radiusY = Math.abs(even - odd);
			const angle =
				((Math.atan2(r - q, p + t) + Math.atan2(r + q, p - t)) * 90) / Math.PI;
			mapped.push([
				"A",
				radiusX,
				radiusY,
				Math.abs(radiusX - radiusY) < 1e-9 ? 0 : angle,
				large,
				determinant < 0 ? 1 - sweep : sweep,
				mx,
				my
			]);
			continue;
		}
		/** @type {(string | number)[]} */
		const next = [letter];
		for (let index = 0; index < values.length; index += 2) {
			next.push(...map(values[index], values[index + 1]));
		}
		mapped.push(next);
	}
	return mapped;
};

/**
 * Write absolute path segments, each absolute or relative, whichever is shorter.
 * Points round where they land, so error never accumulates; with places -1, none round and all stay absolute.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number} places decimal places, or -1 for exact
 * @returns {string} path data
 */
const writeSvgPathSegments = (segments, places) => {
	/**
	 * @param {number} value a number
	 * @returns {number} it rounded to the places
	 */
	const round = (value) =>
		places === -1 ? value : Number(value.toFixed(places)) || 0;
	/**
	 * @param {number[]} numbers arguments
	 * @returns {string} them shortened, separated only where a sign or second dot does not
	 */
	const pack = (numbers) => {
		let packed = "";
		for (const number of numbers) {
			const spelling = shortenSvgNumber(String(number));
			packed +=
				packed === "" ||
				spelling[0] === "-" ||
				(spelling[0] === "." && /\.\d*$/.test(packed))
					? spelling
					: ` ${spelling}`;
		}
		return packed;
	};
	// Rounded points can each be half a unit off, so a reflection one unit off is kept.
	const unit = places === -1 ? 0 : 1.000001 * 10 ** -places;
	let output = "";
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let previous = "";
	let controlX = 0;
	let controlY = 0;
	for (const segment of segments) {
		const letter = /** @type {string} */ (segment[0]);
		if (letter === "Z") {
			previous = "Z";
			output += "z";
			x = startX;
			y = startY;
			continue;
		}
		const first = letter === "A" ? 5 : 0;
		const values = /** @type {number[]} */ (segment.slice(1)).map(
			(value, index) =>
				letter === "A" && index > 1 && index < 5 ? value : round(value)
		);
		let spelled = letter;
		let points = values;
		const impliedX = previous === letter ? 2 * x - controlX : x;
		const impliedY = previous === letter ? 2 * y - controlY : y;
		previous = letter;
		controlX = values[values.length - 4];
		controlY = values[values.length - 3];
		// A control that reflects the previous one is implied by a smooth curve.
		if (
			(letter === "C" || letter === "Q") &&
			// A quadratic's reflection compounds through `T` runs, so it must match as written;
			// a cubic's second control is spelled out, so a unit off stays a unit off.
			Math.abs(values[0] - impliedX) <= (letter === "Q" ? unit / 2 : unit) &&
			Math.abs(values[1] - impliedY) <= (letter === "Q" ? unit / 2 : unit)
		) {
			spelled = letter === "C" ? "S" : "T";
			points = values.slice(2);
			// A quadratic's next reflection starts from the control its output implies.
			if (letter === "Q") {
				controlX = impliedX;
				controlY = impliedY;
			}
		}
		const endX = values[values.length - 2];
		const endY = values[values.length - 1];
		if (letter === "L" && (endX === x || endY === y)) {
			spelled = endY === y ? "H" : "V";
			points = [endY === y ? endX : endY];
		}
		const absolute = `${spelled}${pack(points)}`;
		const fromX = x;
		const fromY = y;
		const relative =
			places === -1
				? null
				: `${spelled.toLowerCase()}${pack(
						points.map((value, index) =>
							index < first
								? value
								: round(
										value -
											(spelled === "V" ||
											(spelled !== "H" && (index - first) % 2 !== 0)
												? fromY
												: fromX)
									)
						)
					)}`;
		output +=
			relative !== null && relative.length <= absolute.length
				? relative
				: absolute;
		x = endX;
		y = endY;
		if (letter === "M") {
			startX = x;
			startY = y;
		}
	}
	return output;
};

/**
 * Whether an element is still in the document, neither it nor an ancestor removed.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true while it is kept
 */
const svgNodeIsKept = (node) => {
	// Path data shortening ran removeXmlData first, so the set exists.
	const removed = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		if (removed.has(current)) return false;
	}
	return true;
};

/**
 * Whether an element or an ancestor has an ID, which a `use` can clone it under with other paint.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when one has a nonempty ID
 */
const svgHasNamedAncestor = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		const attributes = svgAttributes(current);
		for (const name of ["id", "xml:id"]) {
			const index = attributes.get(name);
			if (index !== undefined && svgAttributeValue(index) !== "") return true;
		}
	}
	return false;
};

/**
 * Whether the document keeps a `marker` element, whose vertices a path's segments place.
 * @returns {boolean} true when one is kept
 */
const svgHasMarkers = () => {
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			svgLocalName(node) === "marker" &&
			svgNodeIsKept(node)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Whether no filter, mask or clip on an element or its ancestors can size itself to the
 * element's bounding box, nor a style that may set one.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when nothing on the way up measures the box
 */
const svgBoxIsUnmeasured = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		for (const name of svgAttributes(current).keys()) {
			if (
				name === "style" ||
				name === "filter" ||
				name === "mask" ||
				name === "clip-path"
			) {
				return false;
			}
		}
	}
	return true;
};

/**
 * Drop what a path's subpaths draw twice: a line back to the start before `z`, a move nothing
 * draws from and, unpainted by a stroke, zero-length segments, `z` and a last line back to the start.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {boolean} fillOnly whether only the fill renders, which closes each subpath itself
 * @param {boolean} unmeasured whether nothing reads the path's bounding box, so a lone line, which fills nothing, may go
 * @returns {(string | number)[][]} the segments left
 */
const closeSvgPathSegments = (segments, fillOnly, unmeasured) => {
	/** @type {(string | number)[][]} */
	const kept = [];
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let subpath = 0;
	let pending = false;
	/**
	 * @returns {boolean} whether the last kept segment is a line ending at the subpath start
	 */
	const returns = () => {
		const last = kept[kept.length - 1];
		return (
			kept.length - 1 > subpath &&
			last[0] === "L" &&
			(last[1] === startX && last[2] === startY
				? true
				: fillOnly && unmeasured && kept.length - 2 === subpath)
		);
	};
	for (let index = 0; index < segments.length; index++) {
		const segment = segments[index];
		const letter = segment[0];
		if (letter === "M") {
			pending = false;
			if (fillOnly) while (returns()) kept.pop();
			// A move nothing draws from renders nothing, even with a stroke's caps.
			if (
				kept.length - 1 === subpath &&
				kept.length > 0 &&
				kept[subpath][0] === "M"
			) {
				kept.pop();
			}
			subpath = kept.length;
			kept.push(segment);
			x = startX = /** @type {number} */ (segment[1]);
			y = startY = /** @type {number} */ (segment[2]);
			continue;
		}
		if (letter === "Z") {
			if (!fillOnly) {
				if (returns()) kept.pop();
				kept.push(segment);
			} else {
				// What follows starts a subpath at the start, which a move then says.
				pending = true;
			}
			x = startX;
			y = startY;
			continue;
		}
		if (pending) {
			pending = false;
			while (returns()) kept.pop();
			subpath = kept.length;
			kept.push(["M", startX, startY]);
		}
		const endX = /** @type {number} */ (segment[segment.length - 2]);
		const endY = /** @type {number} */ (segment[segment.length - 1]);
		const fromX = x;
		const fromY = y;
		if (
			fillOnly &&
			segment.every(
				(value, at) =>
					at === 0 ||
					(letter === "A" && at < 6) ||
					value === ((at - (letter === "A" ? 6 : 1)) % 2 === 0 ? fromX : fromY)
			)
		) {
			continue;
		}
		kept.push(segment);
		x = endX;
		y = endY;
	}
	if (fillOnly) while (returns()) kept.pop();
	return kept;
};

/**
 * Rewrite a path's `d` as already shortened data, its other attributes kept in order.
 * @param {HtmlNodeRef} node the path
 * @param {Map<string, number>} attributes its attributes, by name
 * @param {string} shortened the shortened data
 * @returns {void}
 */
const replaceSvgPathData = (node, attributes, shortened) => {
	/** @type {Mutable<Map<string, string>>} */
	const values = new Map();
	for (const [name, index] of attributes) {
		values.set(name, name === "d" ? shortened : svgAttributeValue(index));
	}
	writeSvgPathAttributes(node, values);
};

/**
 * Write a path's attributes, its `d` already shortened.
 * @param {HtmlNodeRef} node the path
 * @param {Map<string, string>} values the attribute values, by name, `d` among them
 * @returns {void}
 */
const writeSvgPathAttributes = (node, values) => {
	if (S._xmlShortenedNumbers === null) S._xmlShortenedNumbers = new Map();
	writeSvgAttributes(node, values);
	const written = svgAttributes(node).get("d");
	if (written !== undefined) {
		S._xmlShortenedNumbers.set(
			written,
			/** @type {string} */ (values.get("d"))
		);
	}
};

/**
 * Whether a renderer summing relative points in float32 reaches other points than exact sums.
 * Absolute rewrites of such data would move them.
 * @param {string} data the path data
 * @returns {boolean} true when any point differs
 */
const svgPathDrifts = (data) => {
	const exact = /** @type {(string | number)[][]} */ (
		parseSvgPathSegments(data)
	);
	const summed = /** @type {(string | number)[][]} */ (
		parseSvgPathSegments(data, true)
	);
	return exact.some((segment, index) =>
		segment.some(
			(value, at) =>
				at > 0 &&
				Math.fround(/** @type {number} */ (value)) !== summed[index][at]
		)
	);
};

/**
 * Drop the closing segments each path draws twice, where no marker, stroke dash or reference
 * measures the segments.
 * @returns {void}
 */
const closeSvgPaths = () => {
	if (svgHasMarkers()) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			S._svgIdAncestors.has(node) ||
			!svgNodeIsKept(node) ||
			svgHasNamedAncestor(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (
			d === undefined ||
			[...attributes.keys()].some(
				(name) => name.startsWith("marker") || name === "pathLength"
			)
		) {
			continue;
		}
		const stroke = svgInheritedValue(node, "stroke");
		const pointer = svgInheritedValue(node, "pointer-events");
		const fill = svgInheritedValue(node, "fill");
		if (stroke === null || pointer === null || fill === null) continue;
		// A box paint measures the path, which a dropped move can shrink.
		if (/url\(/i.test(stroke + fill)) continue;
		const fillOnly =
			(stroke === "" || asciiLowercase(stroke.trim()) === "none") &&
			/^(?:|auto|visiblepainted|visiblefill|painted|fill|none)$/.test(
				asciiLowercase(pointer.trim())
			);
		const value = svgAttributeValue(d);
		const segments = parseSvgPathSegments(value);
		if (segments === null) continue;
		// Written absolute, the points must be the ones the renderer summed.
		if (S._svgPrecision === -1 && svgPathDrifts(value)) continue;
		const closed = closeSvgPathSegments(
			segments,
			fillOnly,
			svgBoxIsUnmeasured(node)
		);
		if (
			closed.length === segments.length &&
			closed.every((segment, index) => segment === segments[index])
		) {
			continue;
		}
		const data = writeSvgPathSegments(closed, S._svgPrecision);
		const shortened = shortenSvgPath(data);
		const original = shortenSvgPath(value);
		if (
			shortened === null ||
			(original !== null && shortened.length >= original.length)
		) {
			continue;
		}
		replaceSvgPathData(node, attributes, shortened);
	}
};

// A cubic's squared distance to a point, or to another cubic, is a polynomial of degree
// six at most; Markov's inequality bounds its second derivative by 3600 times its peak,
// so between these steps it can exceed its sampled peak by a factor of 1 / SVG_CUBIC_SLACK.
const SVG_CUBIC_STEPS = 128;
const SVG_CUBIC_SLACK = 1 - 450 / SVG_CUBIC_STEPS ** 2;

/**
 * Points on a cubic curve at `SVG_CUBIC_STEPS` even steps of its parameter, ends left out.
 * @param {number} fromX the curve's start x
 * @param {number} fromY its start y
 * @param {number[]} curve the controls and end, `x1 y1 x2 y2 x3 y3`
 * @returns {number[]} the points' x and y in turn
 */
const svgCubicSamples = (fromX, fromY, curve) => {
	const [x1, y1, x2, y2, x3, y3] = curve;
	/** @type {number[]} */
	const points = [];
	for (let step = 1; step < SVG_CUBIC_STEPS; step++) {
		const t = step / SVG_CUBIC_STEPS;
		const u = 1 - t;
		points.push(
			u * u * u * fromX +
				3 * u * u * t * x1 +
				3 * u * t * t * x2 +
				t * t * t * x3,
			u * u * u * fromY +
				3 * u * u * t * y1 +
				3 * u * t * t * y2 +
				t * t * t * y3
		);
	}
	return points;
};

/**
 * A cubic curve as the quadratic it stays within an error of, as written at some places, or as it is.
 * The quadratic's control is where both of the cubic's controls point, met halfway.
 * @param {number} fromX the curve's start x
 * @param {number} fromY its start y
 * @param {(string | number)[]} segment the absolute cubic segment
 * @param {number} error how far the quadratic may stray
 * @param {(value: number) => number} round how the writer rounds a coordinate
 * @returns {(string | number)[]} a quadratic segment, or the cubic one
 */
const quadraticSvgCurve = (fromX, fromY, segment, error, round) => {
	const curve = /** @type {number[]} */ (segment.slice(1));
	const [x1, y1, x2, y2, x3, y3] = curve;
	const qx = (3 * x1 - fromX + 3 * x2 - x3) / 4;
	const qy = (3 * y1 - fromY + 3 * y2 - y3) / 4;
	// Checked as written: every point of the printed quadratic against the cubic.
	// A loose fit checks the unrounded quadratic at three points, as svgo does.
	const [sx, sy, cx, cy, ex, ey] = [fromX, fromY, qx, qy, x3, y3].map(
		S._looseSvgArcs ? Number : round
	);
	const samples = svgCubicSamples(fromX, fromY, curve);
	// The squared gap between the curves peaks below its samples over the slack.
	const limit = S._looseSvgArcs ? error : error * Math.sqrt(SVG_CUBIC_SLACK);
	for (
		let step = S._looseSvgArcs ? SVG_CUBIC_STEPS / 4 : 1;
		step < SVG_CUBIC_STEPS;
		step += S._looseSvgArcs ? SVG_CUBIC_STEPS / 4 : 1
	) {
		const t = step / SVG_CUBIC_STEPS;
		const u = 1 - t;
		const px = u * u * sx + 2 * u * t * cx + t * t * ex;
		const py = u * u * sy + 2 * u * t * cy + t * t * ey;
		if (
			Math.hypot(px - samples[2 * step - 2], py - samples[2 * step - 1]) > limit
		) {
			return segment;
		}
	}
	return ["Q", qx, qy, x3, y3];
};

/**
 * The center of the circle of a radius through two points, on the side an arc's flags pick.
 * A radius too short to span them grows to half their distance.
 * @param {number} fromX the first point's x
 * @param {number} fromY its y
 * @param {number} toX the second point's x
 * @param {number} toY its y
 * @param {number} radius the radius
 * @param {(string | number)[]} segment the arc segment, its flags at 4 and 5
 * @returns {number[]} the center's x and y, and the radius used
 */
const svgArcCenter = (fromX, fromY, toX, toY, radius, segment) => {
	const half = Math.hypot(toX - fromX, toY - fromY) / 2;
	const r = Math.max(radius, half);
	const along = Math.sqrt(Math.max(0, r * r - half * half));
	const ux = (toX - fromX) / (2 * half);
	const uy = (toY - fromY) / (2 * half);
	const side = (segment[4] === 1) === (segment[5] === 1) ? -1 : 1;
	return [
		(fromX + toX) / 2 - side * along * uy,
		(fromY + toY) / 2 + side * along * ux,
		r
	];
};

/**
 * Whether points lie within a tolerance of a circle and run along it the way a sweep turns.
 * Cubic samples at `SVG_CUBIC_STEPS` are held to less, so the curves between them stay within it.
 * @param {number} cx the center's x
 * @param {number} cy its y
 * @param {number} r the radius
 * @param {number} tolerance how far a point may lie off the circle
 * @param {number} sweep 1 for increasing angles, 0 for decreasing
 * @param {number[]} points x and y in turn, in the order the path visits them
 * @returns {boolean} true when every point does
 */
const svgPointsRunOnCircle = (cx, cy, r, tolerance, sweep, points) => {
	// WHY: an error e at a sample bounds the polynomial d^2 - r^2 by e (2r + e); over the
	// curve that grows by 1 / SVG_CUBIC_SLACK at most, and |e| (2r - |e|) stays under it.
	const limit = S._looseSvgArcs
		? tolerance
		: (SVG_CUBIC_SLACK * tolerance * (2 * r - tolerance)) / (2 * r + tolerance);
	let previous = Number.NaN;
	for (let index = 0; index < points.length; index += 2) {
		const dx = points[index] - cx;
		const dy = points[index + 1] - cy;
		if (Math.abs(Math.hypot(dx, dy) - r) > limit) return false;
		const angle = Math.atan2(dy, dx);
		if (!Number.isNaN(previous)) {
			let step = angle - previous;
			if (step > Math.PI) step -= 2 * Math.PI;
			if (step < -Math.PI) step += 2 * Math.PI;
			if ((sweep === 1 ? step : -step) < -1e-9) return false;
		}
		previous = angle;
	}
	return true;
};

/**
 * The shortest-spelled radius a small circular arc may take, its ends fixed, while its middle
 * and, for a stroke of some width, its edges at the ends move within a budget.
 * A coarser radius counts only where none coarser still fits it, so another pass keeps it.
 * @param {number} radius the arc's radius, at least half its chord
 * @param {number} chord the distance between its ends
 * @param {number} budget how far the arc may move
 * @param {number} width the stroke's width, 0 for none
 * @returns {number} the radius to write
 */
const coarseSvgArcRadius = (radius, chord, budget, width) => {
	const half = chord / 2;
	/**
	 * @param {number} from a radius
	 * @returns {number | undefined} the coarsest radius within the budget of it, if any is shorter
	 */
	const coarser = (from) => {
		const spelled = String(from).replace(/^0\./, ".").length;
		// The arcs share their ends and their side, so they part most at the middle.
		const sagitta = from - Math.sqrt(from * from - half * half);
		const turn = Math.asin(Math.min(1, half / from));
		for (let digits = 0; digits < 6; digits++) {
			const candidate = Number(from.toFixed(digits));
			if (
				!(candidate >= half) ||
				String(candidate).replace(/^0\./, ".").length >= spelled
			) {
				continue;
			}
			const moved =
				Math.abs(
					candidate - Math.sqrt(candidate * candidate - half * half) - sagitta
				) +
				width * Math.abs(Math.asin(Math.min(1, half / candidate)) - turn);
			if (moved <= budget) return candidate;
		}
		return undefined;
	};
	const coarse = coarser(radius);
	return coarse === undefined || coarser(coarse) !== undefined
		? radius
		: coarse;
};

/**
 * Replace cubic curves that stay within a precision of one circle by arcs of it, joining
 * neighbors on the same circle while their sweep stays under a turn.
 * Every arc is checked as written, its ends rounded, and stays the curves it replaced if none fits.
 * @param {(string | number)[][]} segments the absolute segments
 * @param {number} places decimal places the fit may be off by, two and a half units of
 * @param {boolean} fillOnly whether no stroke paints the path, so a flat arc may draw a line
 * @param {number} strokeWidth the stroke's width where known, else -1, so a lone flat arc may draw a line too
 * @returns {{ segments: (string | number)[][], changed: boolean }} the segments and whether any changed
 */
const fitSvgPathArcs = (segments, places, fillOnly, strokeWidth) => {
	const error = 2.5 * 10 ** -places;
	/**
	 * @param {number} value a coordinate
	 * @returns {number} it as the writer rounds it
	 */
	const round = (value) => Number(value.toFixed(places)) || 0;
	/** @type {(string | number)[][]} */
	const fitted = [];
	let changed = false;
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	/** @type {{ cx: number, cy: number, r: number, sweep: number, angle: number, fromX: number, fromY: number, samples: number[], tolerance: number, segment: (string | number)[], index: number, sources: (string | number)[][] } | null} */
	let arc = null;
	/**
	 * Spell the open arc's radius as coarsely as its samples allow between its written ends,
	 * or put back what it replaced.
	 * @returns {void}
	 */
	const settle = () => {
		if (arc === null) return;
		const { segment, samples, tolerance, sweep, sources } = arc;
		const sourceX = arc.fromX;
		const sourceY = arc.fromY;
		// A loose fit measures against the source's ends, before rounding moves them.
		const at = S._looseSvgArcs ? Number : round;
		const fromX = at(arc.fromX);
		const fromY = at(arc.fromY);
		const toX = at(/** @type {number} */ (segment[6]));
		const toY = at(/** @type {number} */ (segment[7]));
		let kept = false;
		for (let digits = 0; digits <= places + 2 && !kept; digits++) {
			const radius = Number(arc.r.toFixed(digits));
			if (!(radius > 0) || Math.abs(radius - arc.r) > arc.r / 2) continue;
			const [cx, cy, r] = svgArcCenter(fromX, fromY, toX, toY, radius, segment);
			if (
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [
					fromX,
					fromY,
					...samples,
					toX,
					toY
				]) &&
				// The source ends, which rounding moved off the written ones.
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [sourceX, sourceY]) &&
				svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, [
					/** @type {number} */ (segment[6]),
					/** @type {number} */ (segment[7])
				])
			) {
				segment[1] = segment[2] = radius;
				kept = true;
			}
		}
		// Else a loose fit writes the circle's radius at the precision unchecked, as svgo does.
		if (!kept && S._looseSvgArcs && Number(arc.r.toFixed(places)) > 0) {
			segment[1] = segment[2] = Number(arc.r.toFixed(places));
			kept = true;
		}
		if (kept) {
			changed = true;
			// A fill-only arc no rounder than its chord draws as the line a second pass would write.
			const chord = Math.hypot(toX - fromX, toY - fromY);
			if (
				fillOnly &&
				chord > 0 &&
				[fromX, fromY, ...samples, toX, toY].every(
					(value, index, points) =>
						index % 2 === 1 ||
						Math.abs(
							(toX - fromX) * (points[index + 1] - fromY) -
								(toY - fromY) * (value - fromX)
						) /
							chord <=
							error * SVG_CUBIC_SLACK
				)
			) {
				fitted[arc.index] = ["L", segment[6], segment[7]];
			}
		} else {
			fitted.splice(arc.index, 1, ...sources);
		}
		arc = null;
	};
	for (let index = 0; index < segments.length; index++) {
		const segment = segments[index];
		const letter = segment[0];
		const fromX = x;
		const fromY = y;
		if (letter === "Z") {
			x = startX;
			y = startY;
		} else {
			x = /** @type {number} */ (segment[segment.length - 2]);
			y = /** @type {number} */ (segment[segment.length - 1]);
			if (letter === "M") {
				startX = x;
				startY = y;
			}
		}
		if (
			letter === "A" &&
			segment[1] === segment[2] &&
			/** @type {number} */ (segment[1]) > 0
		) {
			settle();
			const [cx, cy, r] = svgArcCenter(
				fromX,
				fromY,
				x,
				y,
				/** @type {number} */ (segment[1]),
				segment
			);
			const start = Math.atan2(fromY - cy, fromX - cx);
			let turn = Math.atan2(y - cy, x - cx) - start;
			if (segment[5] === 1 && turn < 0) turn += 2 * Math.PI;
			if (segment[5] === 0 && turn > 0) turn -= 2 * Math.PI;
			/** @type {number[]} */
			const samples = [];
			const chord = Math.hypot(x - fromX, y - fromY);
			// WHY: a stroke's edges and caps turn with the arc, by at most half its turn at
			// the ends, so they move by up to the width times that; an arc alone in its
			// subpath has no join for the turn to reshape, and may flatten within the rest.
			const next = segments[index + 1];
			const lone =
				strokeWidth >= 0 &&
				fitted.length > 0 &&
				fitted[fitted.length - 1][0] === "M" &&
				(next === undefined || next[0] === "M");
			const budget = fillOnly
				? error
				: lone
					? error - (strokeWidth * Math.abs(turn)) / 2
					: -1;
			let flat = budget >= 0 && chord > 0;
			for (let step = 1; step < 16; step++) {
				const px = cx + r * Math.cos(start + (step / 16) * turn);
				const py = cy + r * Math.sin(start + (step / 16) * turn);
				samples.push(px, py);
				flat =
					flat &&
					Math.abs((x - fromX) * (py - fromY) - (y - fromY) * (px - fromX)) /
						chord <=
						budget;
			}
			if (flat) {
				changed = true;
				fitted.push(["L", x, y]);
				continue;
			}
			const radius =
				segment[4] === 0 && (fillOnly || lone) && chord > 0 && r === segment[1]
					? coarseSvgArcRadius(
							r,
							chord,
							Math.min(error, 0.005 * r),
							fillOnly ? 0 : strokeWidth
						)
					: segment[1];
			if (segment[3] === 0 && radius === segment[1]) {
				fitted.push(segment);
			} else {
				changed = true;
				fitted.push(["A", radius, radius, 0, segment[4], segment[5], x, y]);
			}
			continue;
		}
		if (letter !== "C") {
			settle();
			fitted.push(segment);
			continue;
		}
		const curve = /** @type {number[]} */ (segment.slice(1));
		const [x1, y1, x2, y2, x3, y3] = curve;
		const dense = svgCubicSamples(fromX, fromY, curve);
		// The middle sample, at half the parameter.
		const mx = dense[SVG_CUBIC_STEPS - 2];
		const my = dense[SVG_CUBIC_STEPS - 1];
		// A loose fit keeps svgo's quarter points alone.
		const samples = S._looseSvgArcs
			? [
					dense[SVG_CUBIC_STEPS / 2 - 2],
					dense[SVG_CUBIC_STEPS / 2 - 1],
					mx,
					my,
					dense[(SVG_CUBIC_STEPS * 3) / 2 - 2],
					dense[(SVG_CUBIC_STEPS * 3) / 2 - 1]
				]
			: dense;
		// The circle through the ends and the middle, where their chords' bisectors cross.
		const ax = mx - fromX;
		const ay = my - fromY;
		const bx = x3 - fromX;
		const by = y3 - fromY;
		const twice = 2 * (ax * by - ay * bx);
		const turn = twice > 0 ? 1 : -1;
		const sweep = turn > 0 ? 1 : 0;
		// The control polygon turns one way, so the curve is convex and cannot weave.
		const convex =
			Math.abs(twice) > 1e-12 &&
			((x1 - fromX) * (y2 - y1) - (y1 - fromY) * (x2 - x1)) * turn >= 0 &&
			((x2 - x1) * (y3 - y2) - (y2 - y1) * (x3 - x2)) * turn >= 0;
		const a2 = ax * ax + ay * ay;
		const b2 = bx * bx + by * by;
		const cx = convex ? fromX + (by * a2 - ay * b2) / twice : 0;
		const cy = convex ? fromY + (ax * b2 - bx * a2) / twice : 0;
		const r = Math.hypot(fromX - cx, fromY - cy);
		const tolerance = Math.min(error, 0.005 * r);
		const run = [fromX, fromY, ...samples, x3, y3];
		if (
			!convex ||
			!(r < 1e15) ||
			!svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, run)
		) {
			settle();
			const quadratic = quadraticSvgCurve(fromX, fromY, segment, error, round);
			changed = changed || quadratic !== segment;
			fitted.push(quadratic);
			continue;
		}
		/**
		 * @param {number} ux one radius's x
		 * @param {number} uy its y
		 * @param {number} vx another radius's x
		 * @param {number} vy its y
		 * @returns {number} the angle between them, under a half turn
		 */
		const between = (ux, uy, vx, vy) =>
			Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy));
		// Each half turns less than a half turn, so the middle splits the sweep.
		const angle =
			between(fromX - cx, fromY - cy, mx - cx, my - cy) +
			between(mx - cx, my - cy, x3 - cx, y3 - cy);
		if (
			arc !== null &&
			arc.sweep === sweep &&
			arc.angle + angle < 2 * Math.PI - 0.01
		) {
			// The whole joined run, in order, must stay on one circle the way it turns.
			const joined = [arc.fromX, arc.fromY, ...arc.samples, ...run];
			// A short arc pins its circle loosely, so the new curve's circle may fit both instead.
			const center = svgPointsRunOnCircle(
				arc.cx,
				arc.cy,
				arc.r,
				arc.tolerance,
				sweep,
				joined
			)
				? arc
				: svgPointsRunOnCircle(cx, cy, r, tolerance, sweep, joined)
					? { cx, cy, r, tolerance }
					: null;
			if (center !== null) {
				arc.cx = center.cx;
				arc.cy = center.cy;
				arc.r = center.r;
				arc.tolerance = center.tolerance;
				arc.angle += angle;
				arc.samples.push(fromX, fromY, ...samples);
				arc.sources.push(segment);
				arc.segment[4] = arc.angle > Math.PI ? 1 : 0;
				arc.segment[6] = x3;
				arc.segment[7] = y3;
				continue;
			}
		}
		settle();
		/** @type {(string | number)[]} */
		const written = ["A", r, r, 0, angle > Math.PI ? 1 : 0, sweep, x3, y3];
		arc = {
			cx,
			cy,
			r,
			sweep,
			angle,
			fromX,
			fromY,
			samples,
			tolerance,
			segment: written,
			index: fitted.length,
			sources: [segment]
		};
		fitted.push(written);
	}
	settle();
	return { segments: fitted, changed };
};

/**
 * Whether a marker can reach a path's vertices through it or an ancestor.
 * @param {HtmlNodeRef} node the path
 * @returns {boolean} true when a marker property or a style that may set one is on the way
 */
const svgMarkerReaches = (node) => {
	for (
		let current = node;
		T._types[current] === NodeType.Element;
		current = T._parents[current]
	) {
		for (const [name, index] of svgAttributes(current)) {
			if (
				name.startsWith("marker") ||
				(name === "style" && /marker|\\/i.test(svgAttributeValue(index)))
			) {
				return true;
			}
		}
	}
	return false;
};

/**
 * Write each path's cubic curves that fit a circle within the precision as arcs, where shorter.
 * Off where a `marker` element exists, since joined arcs leave out the vertices between them.
 * @returns {void}
 */
const convertSvgCurvesToArcs = () => {
	if (svgHasMarkers()) return;
	const places = S._svgPrecision === -1 ? 3 : S._svgPrecision;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			!svgNodeIsKept(node) ||
			svgMarkerReaches(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (d === undefined) continue;
		// The source spelling, before rounding moved its points.
		const value = xmlAttributeValue(d);
		const segments = parseSvgPathSegments(value);
		if (
			segments === null ||
			segments.every((one) => !(one[0] === "C" || one[0] === "A"))
		) {
			continue;
		}
		const stroke = svgInheritedValue(node, "stroke");
		const width = svgInheritedValue(node, "stroke-width");
		const written = width === null ? "" : width.trim().replace(/px$/, "");
		// A non-scaling stroke's width is in other units than the path, and a box paint
		// or effect can measure the bulge a flat arc loses.
		const strokeWidth =
			width === null ||
			stroke === null ||
			!svgPlainPaint(stroke) ||
			attributes.has("vector-effect") ||
			!svgBoxIsUnmeasured(node)
				? -1
				: written === ""
					? 1
					: /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(written)
						? Number(written)
						: -1;
		const fitted = fitSvgPathArcs(
			segments,
			places,
			stroke !== null && (stroke.trim() === "" || stroke.trim() === "none"),
			strokeWidth
		);
		if (!fitted.changed || !svgBakedPathKeepsArcs(fitted.segments, places)) {
			continue;
		}
		const precision = S._svgPrecision;
		S._svgPrecision = places;
		/** @type {string | null} */
		let shortened;
		/** @type {string | null} */
		let original;
		try {
			shortened = shortenSvgPath(writeSvgPathSegments(fitted.segments, places));
			original = shortenSvgPath(value);
		} finally {
			S._svgPrecision = precision;
		}
		if (
			shortened === null ||
			(original !== null && shortened.length >= original.length)
		) {
			continue;
		}
		replaceSvgPathData(node, attributes, shortened);
	}
};

/**
 * Whether a paint is a plain color, `none` or initial, which no user space lays out.
 * @param {string} value the inherited paint, `""` for the initial one
 * @returns {boolean} true when it is
 */
const svgPlainPaint = (value) => {
	const text = value.trim();
	return (
		text === "" ||
		/^(?:none|currentcolor|transparent)$/i.test(text) ||
		isSvgColor(text)
	);
};

/**
 * Whether baked segments write as the same drawing: every point finite, and every arc
 * keeping a nonzero radius and an end apart from its start once rounded.
 * @param {(string | number)[][]} segments the mapped absolute segments
 * @param {number} places decimal places they are written at
 * @returns {boolean} true when they do
 */
const svgBakedPathKeepsArcs = (segments, places) => {
	/**
	 * @param {string | number} value a number
	 * @returns {number} it rounded as the writer rounds it
	 */
	const round = (value) =>
		Number(/** @type {number} */ (value).toFixed(places));
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	for (const segment of segments) {
		if (
			segment.some(
				(value, index) =>
					index > 0 && !Number.isFinite(/** @type {number} */ (value))
			)
		) {
			return false;
		}
		if (segment[0] === "Z") {
			x = startX;
			y = startY;
			continue;
		}
		const endX = round(segment[segment.length - 2]);
		const endY = round(segment[segment.length - 1]);
		if (
			segment[0] === "A" &&
			(round(segment[1]) === 0 ||
				round(segment[2]) === 0 ||
				(endX === x && endY === y))
		) {
			return false;
		}
		x = endX;
		y = endY;
		if (segment[0] === "M") {
			startX = x;
			startY = y;
		}
	}
	return true;
};

/**
 * Bake each plain path's `transform` into its points, scaling a stroke the transform scaled.
 * Rounded to the precision, so it is lossy; a marker, clip, mask, filter or `url()` paint keeps the transform.
 * @returns {void}
 */
const applySvgPathTransforms = () => {
	const places = S._svgPrecision === -1 ? 3 : S._svgPrecision;
	if (svgHasMarkers()) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			svgLocalName(node) !== "path" ||
			T._firstChildren[node] !== 0 ||
			!xmlElementIsStyled(node, true) ||
			!svgNodeIsKept(node) ||
			svgHasNamedAncestor(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const transform = attributes.get("transform");
		const d = attributes.get("d");
		if (
			transform === undefined ||
			d === undefined ||
			[...attributes].some(
				([name, index]) =>
					name === "style" ||
					name === "clip-path" ||
					name === "mask" ||
					name === "filter" ||
					name === "transform-origin" ||
					name === "transform-box" ||
					name === "pathLength" ||
					// Only a plain value is known not to lean on the parent's.
					(name === "vector-effect" &&
						!/^(?:none|non-scaling-stroke)$/.test(
							svgAttributeValue(index).trim()
						)) ||
					name.startsWith("marker") ||
					name.includes(":") ||
					svgAttributeValue(index).includes("url(")
			) ||
			shortenSvgTransform(svgAttributeValue(transform)) === null
		) {
			continue;
		}
		const fill = svgInheritedValue(node, "fill");
		const stroke = svgInheritedValue(node, "stroke");
		// A paint server lays out in the path's user space, which the transform sets;
		// a value spelled otherwise, an escape or a variable, may be one.
		if (
			fill === null ||
			stroke === null ||
			!svgPlainPaint(fill) ||
			!svgPlainPaint(stroke)
		) {
			continue;
		}
		const matrix = composeSvgTransform(svgAttributeValue(transform));
		// The source spelling, before rounding moved its points.
		const segments = parseSvgPathSegments(xmlAttributeValue(d));
		if (
			matrix === null ||
			segments === null ||
			// A singular transform draws nothing, which baked points would.
			!(Math.abs(matrix[0] * matrix[3] - matrix[1] * matrix[2]) > 1e-12)
		) {
			continue;
		}
		const mapped = transformSvgPathSegments(segments, matrix);
		if (!svgBakedPathKeepsArcs(mapped, places)) continue;
		const [a, b, c, dd] = matrix;
		const scale = Math.sqrt(Math.abs(a * dd - b * c));
		const uniform =
			Math.abs(Math.hypot(a, b) - Math.hypot(c, dd)) < 1e-9 &&
			Math.abs(a * c + b * dd) < 1e-9;
		/** @type {Map<string, string>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			if (name !== "transform") values.set(name, svgAttributeValue(index));
		}
		const effect = attributes.get("vector-effect");
		const nonScaling =
			effect !== undefined &&
			svgAttributeValue(effect).trim() === "non-scaling-stroke";
		if (stroke !== "" && stroke.trim() !== "none" && !nonScaling) {
			if (!uniform) continue;
			// A stroke the transform widened is widened in the attributes instead.
			let scaled = true;
			for (const [name, initial] of [
				["stroke-width", "1"],
				["stroke-dasharray", ""],
				["stroke-dashoffset", ""]
			]) {
				const inherited = svgInheritedValue(node, name);
				if (inherited === null) {
					scaled = false;
					break;
				}
				const written = inherited === "" ? initial : inherited.trim();
				if (written === "" || written === "none") continue;
				const numbers = written.split(/[\t\n\r ,]+/);
				if (
					numbers.some(
						(one) =>
							!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:px)?$/.test(
								one
							)
					)
				) {
					scaled = false;
					break;
				}
				const widened = numbers.map(
					(one) => Number(one.replace(/px$/, "")) * scale
				);
				// An overflowed width has no attribute spelling.
				if (!widened.every(Number.isFinite)) {
					scaled = false;
					break;
				}
				values.set(
					name,
					widened
						.map((one) =>
							shortenSvgNumber(
								roundSvgDecimal(String(Number(one.toFixed(places))), places)
							)
						)
						.join(" ")
				);
			}
			if (!scaled) continue;
		}
		const data = writeSvgPathSegments(mapped, places);
		const precision = S._svgPrecision;
		S._svgPrecision = places;
		// Written at these places, rounding keeps every point, and the arc check above
		// keeps each arc's ends apart, so the data always shortens.
		const shortened = /** @type {string} */ (shortenSvgPath(data));
		S._svgPrecision = precision;
		values.set("d", shortened);
		writeSvgPathAttributes(node, values);
	}
};

/**
 * Remove unnamed paths whose bounds, stroke included, lie wholly outside the root `viewBox`.
 * A path under a transform, filter, marker or style keeps its place, since its painted area is unknown.
 * @returns {void}
 */
const removeOffCanvasSvgPaths = () => {
	// The optional removals ran first, so the set exists.
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let root = 0;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			T._types[T._parents[node]] === NodeType.Document
		) {
			root = node;
			break;
		}
	}
	if (root === 0 || svgLocalName(root) !== "svg") return;
	const rootAttributes = svgAttributes(root);
	const viewBox = rootAttributes.get("viewBox");
	const box =
		viewBox === undefined
			? null
			: shortenSvgNumericValue(svgAttributeValue(viewBox), "viewBox");
	if (
		box === null ||
		rootAttributes.has("overflow") ||
		rootAttributes.has("style") ||
		rootAttributes.has("transform") ||
		rootAttributes.has("filter")
	) {
		return;
	}
	const [left, top, width, height] = box.split(" ").map(Number);
	if (!(width > 0 && height > 0)) return;
	let removed = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			svgLocalName(node) !== "path" ||
			!xmlElementIsStyled(node, true) ||
			S._svgIdAncestors.has(node)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const d = attributes.get("d");
		if (d === undefined || attributes.has("style")) continue;
		let stroke = "none";
		let strokeWidth = "1";
		let miterLimit = "4";
		let seen = 0;
		let plain = true;
		for (let element = node; element !== root; element = T._parents[element]) {
			if (
				T._types[element] !== NodeType.Element ||
				(element !== node && svgLocalName(element) !== "g")
			) {
				plain = false;
				break;
			}
			const own = element === node ? attributes : svgAttributes(element);
			for (const [name, index] of own) {
				if (
					name === "transform" ||
					name === "filter" ||
					name === "style" ||
					name.startsWith("marker")
				) {
					plain = false;
				}
				const value = svgAttributeValue(index);
				if (name === "stroke" && (seen & 1) === 0) {
					stroke = value;
					seen |= 1;
				} else if (name === "stroke-width" && (seen & 2) === 0) {
					strokeWidth = value;
					seen |= 2;
				} else if (name === "stroke-miterlimit" && (seen & 4) === 0) {
					miterLimit = value;
					seen |= 4;
				}
			}
			if (!plain) break;
		}
		if (!plain || rootAttributes.has("stroke-width")) continue;
		const bounds = svgPathBounds(svgAttributeValue(d));
		if (bounds === null) continue;
		// A miter reaches its limit times half the width; a square cap stays within that.
		const pad =
			stroke.trim() === "none"
				? 0
				: (Number(strokeWidth) / 2) * Math.max(Number(miterLimit), Math.SQRT2);
		if (!(pad >= 0)) continue;
		if (
			bounds[2] + pad < left ||
			bounds[0] - pad > left + width ||
			bounds[3] + pad < top ||
			bounds[1] - pad > top + height
		) {
			removedNodes.add(node);
			removed = true;
		}
	}
	if (removed) spliceRemovedXmlNodes();
};

/**
 * Hoist identical context-free values shared by every graphics child of an unnamed group.
 * @returns {void}
 */
const hoistSvgGroupAttributes = () => {
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			svgLocalName(node) !== "g" ||
			S._svgIdAncestors.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		// A style outranks the attributes written here; other group attributes inherit nothing.
		if (
			[...attributes].some(
				([name, index]) =>
					name === "style" ||
					(SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
						!svgContextFreePresentation(name, svgAttributeValue(index), true))
			)
		) {
			continue;
		}
		/** @type {Map<string, number>[]} */
		const children = [];
		/** @type {HtmlNodeRef[]} */
		const childNodes = [];
		let transformable = true;
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (
				T._types[child] !== NodeType.Element ||
				!xmlElementIsStyled(child, true) ||
				// An unknown element draws nothing, so what it inherits shows nowhere.
				(!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(child)) &&
					!svgElementIsUnknown(child))
			) {
				children.length = 0;
				break;
			}
			const childAttributes = svgAttributes(child);
			if (childAttributes.has("style")) {
				children.length = 0;
				break;
			}
			if (
				!SVG_TRANSFORM_FOLD_TARGETS.has(svgLocalName(child)) ||
				childAttributes.has("transform-origin") ||
				childAttributes.has("transform-box")
			) {
				transformable = false;
			}
			children.push(childAttributes);
			childNodes.push(child);
		}
		if (children.length < 2) continue;
		const values = new Map(
			[...attributes].map(([name, index]) => [name, svgAttributeValue(index)])
		);
		let changed = false;
		for (const [name, index] of children[0]) {
			const value = svgAttributeValue(index);
			if (
				!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
				// Every child sets the color, so only the group's own reads would see it:
				// a `drop-shadow()` filter's default color and its text decorations.
				(name === "color"
					? !isSvgColor(value) ||
						attributes.has("filter") ||
						attributes.has("text-decoration")
					: !svgContextFreePresentation(name, value, true)) ||
				// A filter's `FillPaint` and `StrokePaint` read the group's own paint.
				(attributes.has("filter") && (name === "fill" || name === "stroke")) ||
				children.some((child) => {
					const attribute = child.get(name);
					return (
						attribute === undefined || svgAttributeValue(attribute) !== value
					);
				})
			) {
				continue;
			}
			values.set(name, value);
			for (const child of children) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(
					/** @type {number} */ (child.get(name))
				);
			}
			changed = true;
		}
		const shared = children[0].get("transform");
		const transform = attributes.get("transform");
		// Clips, masks and filters on the group would live in the moved user space.
		if (
			transformable &&
			shared !== undefined &&
			[...attributes.keys()].every(
				(name) =>
					name === "transform" ||
					name === "opacity" ||
					SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name)
			) &&
			children.every((child) => {
				const own = child.get("transform");
				return (
					own !== undefined &&
					svgAttributeValue(own) === svgAttributeValue(shared)
				);
			}) &&
			shortenSvgTransform(svgAttributeValue(shared)) !== null &&
			svgNumbersParse(svgAttributeValue(shared)) &&
			(transform === undefined ||
				(shortenSvgTransform(svgAttributeValue(transform)) !== null &&
					svgNumbersParse(svgAttributeValue(transform)))) &&
			// A descendant's `transform: inherit` reads the transform this would move.
			childNodes.every((child) => !svgSubtreeReads(child, "transform"))
		) {
			const joined =
				transform === undefined
					? svgAttributeValue(shared)
					: `${svgAttributeValue(transform)} ${svgAttributeValue(shared)}`;
			values.set(
				"transform",
				((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
					shortenSvgNumericValue(joined, "transform")) ||
					joined
			);
			for (const child of children) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(
					/** @type {number} */ (child.get("transform"))
				);
			}
			changed = true;
		}
		if (changed) writeSvgAttributes(node, values);
	}
};

/**
 * Move inherited presentation attributes to a group's sole graphics child.
 * @returns {void}
 */
const moveSvgGroupAttributes = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = T._nodeCount; node > 0; node--) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			svgLocalName(node) !== "g" ||
			S._svgIdAncestors.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		if (
			!SVG_WHITESPACE_CONTAINERS.has(svgLocalName(T._parents[node])) ||
			// A clip path ignores the group, but not the child it would become.
			svgLocalName(T._parents[node]) === "clipPath" ||
			!xmlElementIsStyled(T._parents[node], true) ||
			isSvgSwitchLink(T._parents[node])
		) {
			continue;
		}
		const child = T._firstChildren[node];
		if (
			child === 0 ||
			T._nextSiblings[child] !== 0 ||
			T._types[child] !== NodeType.Element ||
			!xmlElementIsStyled(child, true) ||
			!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(child))
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		if (
			[...attributes].some(
				([name, index]) =>
					!SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) ||
					!svgContextFreePresentation(name, svgAttributeValue(index), true)
			)
		) {
			continue;
		}
		const children = svgAttributes(child);
		if (
			[...attributes.keys()].some(
				(name) =>
					children.has(name) &&
					!svgContextFreePresentation(
						name,
						svgAttributeValue(/** @type {number} */ (children.get(name)))
					)
			)
		) {
			continue;
		}
		if (
			children.has("style") ||
			[...children].some(
				([name, index]) =>
					SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					/(?:^|[^a-z-])(?:inherit|unset|revert|var)(?:$|[^a-z-])/.test(
						svgAttributeValue(index)
					)
			)
		) {
			continue;
		}
		for (const [name, index] of attributes) {
			if (!children.has(name)) children.set(name, index);
		}
		const start = T._attrCount + 1;
		for (const [name, original] of children) {
			const value = svgAttributeValue(original);
			const index = makeAttr(name, value, 0, 0, -1, -1);
			writeSvgAttribute(index, value);
			if (
				S._xmlColorAttributes !== null &&
				S._xmlColorAttributes.has(original)
			) {
				S._xmlColorAttributes.add(index);
			}
		}
		T._attrStarts[child] = start;
		T._attrCounts[child] = children.size;
		for (const index of attributes.values()) removedAttributes.add(index);
		unwrapSvgGroup(node);
	}
};

/**
 * Recognize a defs wrapper whose children do not render outside that wrapper.
 * @param {HtmlNodeRef} node the wrapper
 * @returns {boolean} whether all children are definitions or insignificant content
 */
const hasOnlySvgDefinitions = (node) => {
	let hasDefinition = false;
	for (
		let child = T._firstChildren[node];
		child !== 0;
		child = T._nextSiblings[child]
	) {
		const type = T._types[child];
		if (type === NodeType.Comment) continue;
		if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(child))) continue;
		if (type !== NodeType.Element || !xmlElementIsStyled(child, true)) {
			return false;
		}
		const name = svgLocalName(child);
		if (
			name !== "defs" &&
			name !== "filter" &&
			!SVG_DEFINITION_ELEMENTS.has(name)
		) {
			return false;
		}
		hasDefinition = true;
	}
	return hasDefinition;
};

/**
 * Drop the declarations of prefixes that only removed content used.
 * Namespace pruning runs before the passes that remove more, so they call this after.
 * @param {MutablyBorrowed<Set<string>>} prefixes prefixes the removed content wrote
 * @returns {void}
 */
const pruneRemovedSvgPrefixes = (prefixes) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {MutablyBorrowed<Set<number>>} */
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	if (
		(S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) === 0 ||
		prefixes.size === 0
	) {
		return;
	}
	/** @type {Mutable<number[]>} */
	const declarations = [];
	for (let node = 1; node <= T._nodeCount && prefixes.size !== 0; node++) {
		let removed = false;
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (removedNodes.has(current)) removed = true;
		}
		if (removed) continue;
		if (T._types[node] !== NodeType.Element) {
			for (const prefix of prefixes) {
				if (dataOf(node).includes(`${prefix}:`)) prefixes.delete(prefix);
			}
			continue;
		}
		for (const prefix of prefixes) {
			if (tagNameOf(node).startsWith(`${prefix}:`)) prefixes.delete(prefix);
		}
		for (const [name, index] of svgAttributes(node)) {
			if (name.startsWith("xmlns:")) {
				declarations.push(index);
				continue;
			}
			for (const prefix of prefixes) {
				if (
					name.startsWith(`${prefix}:`) ||
					xmlAttributeValue(index).includes(`${prefix}:`)
				) {
					prefixes.delete(prefix);
				}
			}
		}
	}
	for (const index of declarations) {
		if (prefixes.has(T._attrNames[index].slice(6))) {
			removedAttributes.add(index);
		}
	}
};

/**
 * Read the color a gradient's sole stop paints, declining opacity and context.
 * @param {HtmlNodeRef} stop the stop element
 * @returns {string | null} its stop color, or null when not a plain color
 */
const svgSolidStopColor = (stop) => {
	let color = "#000";
	let opacity = "1";
	for (const [name, index] of svgAttributes(stop)) {
		const value = trimSvgValue(xmlAttributeValue(index));
		if (name === "stop-color") color = value;
		else if (name === "stop-opacity") opacity = value;
		else if (name !== "offset" && name !== "style") return null;
	}
	const style = svgAttributes(stop).get("style");
	if (style !== undefined) {
		for (const part of xmlAttributeValue(style)
			.replace(/;\s*$/, "")
			.split(";")) {
			const match = /^\s*(stop-color|stop-opacity)\s*:\s*([^:;!]+?)\s*$/.exec(
				part
			);
			if (match === null) return null;
			if (match[1] === "stop-color") color = match[2];
			else opacity = match[2];
		}
	}
	return opacity === "1" && isSvgColor(color) ? color : null;
};

/**
 * Paint with the color of each gradient whose single stop makes it solid.
 * Objects without area paint no fill, so only strokes need user-space units.
 * @returns {void}
 */
const convertSvgOneStopGradients = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	/** @type {Mutable<Map<string, { node: HtmlNodeRef, color: string, stroke: boolean | undefined, source: string }>>} */
	const gradients = new Map();
	for (let node = 1; node <= T._nodeCount; node++) {
		const name = T._types[node] === NodeType.Element ? svgLocalName(node) : "";
		if (
			(name !== "linearGradient" && name !== "radialGradient") ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		const id = attributes.get("id");
		if (id === undefined || attributes.has("xml:id")) continue;
		const href = attributes.get("href") || attributes.get("xlink:href");
		if (attributes.has("href") && attributes.has("xlink:href")) continue;
		let stop = 0;
		let other = false;
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			const type = T._types[child];
			if (type === NodeType.Comment) continue;
			if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(child))) {
				continue;
			}
			if (
				stop !== 0 ||
				type !== NodeType.Element ||
				tagNameOf(child) !== "stop" ||
				T._firstChildren[child] !== 0 ||
				!xmlElementIsStyled(child, true)
			) {
				other = true;
				break;
			}
			stop = child;
		}
		// A singular transform paints nothing; an inheriting gradient takes its source's.
		if (
			other ||
			(stop === 0) === (href === undefined) ||
			attributes.has("gradientTransform")
		) {
			continue;
		}
		const color = stop === 0 ? "" : svgSolidStopColor(stop);
		if (color === null) continue;
		const units = attributes.get("gradientUnits");
		gradients.set(xmlAttributeValue(id), {
			node,
			color,
			stroke:
				units === undefined
					? undefined
					: trimSvgValue(xmlAttributeValue(units)) === "userSpaceOnUse",
			source: href === undefined ? "" : xmlAttributeValue(href)
		});
	}
	// A stopless gradient inherits the stops and units of the one it names.
	for (const [id, gradient] of gradients) {
		if (gradient.source === "") continue;
		const source = gradients.get(gradient.source.slice(1));
		if (
			gradient.source.charAt(0) !== "#" ||
			source === undefined ||
			source.source !== ""
		) {
			gradients.delete(id);
			continue;
		}
		gradient.color = source.color;
		if (gradient.stroke === undefined) gradient.stroke = source.stroke;
	}
	if (gradients.size === 0) return;
	/**
	 * @param {string} name attribute name
	 * @param {string} value attribute value
	 * @returns {string} the value with every convertible reference painted
	 */
	const rewrite = (name, value) => {
		if (name === "fill" || name === "stroke") {
			const match = /^\s*url\(\s*(["']?)#([^\s"'()]+)\1\s*\)\s*$/.exec(value);
			const id = match === null ? null : svgFragmentId(match[2]);
			const gradient = id === null ? undefined : gradients.get(id);
			return gradient !== undefined && (name === "fill" || gradient.stroke)
				? gradient.color
				: value;
		}
		if (name !== "style") return value;
		return value.replace(
			/(^|;)(\s*(fill|stroke)\s*:\s*)url\(\s*(["']?)#([^\s"'()]+)\4\s*\)(?=\s*(?:;|$))/g,
			/**
			 * @param {string} match the whole declaration
			 * @param {string} before the separator before it
			 * @param {string} property the property and its colon
			 * @param {string} kind `fill` or `stroke`
			 * @param {string} quote the quote around the fragment, if any
			 * @param {string} fragment the fragment
			 * @returns {string} the declaration, painted where its gradient is solid
			 */
			(match, before, property, kind, quote, fragment) => {
				const id = svgFragmentId(fragment);
				const gradient = id === null ? undefined : gradients.get(id);
				return gradient !== undefined && (kind === "fill" || gradient.stroke)
					? `${before}${property}${gradient.color}`
					: match;
			}
		);
	};
	/**
	 * Chromium rasterizes filtered solid paint unlike the same gradient paint.
	 * @param {HtmlNodeRef} node the painted element
	 * @returns {boolean} whether it or an ancestor applies a filter
	 */
	const filtered = (node) => {
		for (let current = node; current !== 0; current = T._parents[current]) {
			if (T._types[current] !== NodeType.Element) continue;
			const attributes = svgAttributes(current);
			const style = attributes.get("style");
			if (
				attributes.has("filter") ||
				(style !== undefined &&
					asciiLowercase(xmlAttributeValue(style)).includes("filter"))
			) {
				return true;
			}
		}
		return false;
	};
	const reference = /#([^\s"'()#;,]+)/g;
	/** @type {Map<HtmlNodeRef, [string, string]>} */
	const inheriting = new Map();
	for (const [id, gradient] of gradients) {
		if (gradient.source !== "") {
			inheriting.set(gradient.node, [id, gradient.source.slice(1)]);
		}
	}
	for (let pass = 0; pass < 2; pass++) {
		for (let node = 1; node <= T._nodeCount; node++) {
			if (T._types[node] !== NodeType.Element) continue;
			const start = T._attrStarts[node];
			for (let i = start; i < start + T._attrCounts[node]; i++) {
				const value = xmlAttributeValue(i);
				if (!value.includes("#")) continue;
				const name = T._attrNames[i];
				if (
					pass === 0 &&
					(name === "href" || name === "xlink:href") &&
					inheriting.has(node)
				) {
					continue;
				}
				const rewritten = filtered(node) ? value : rewrite(name, value);
				if (pass === 0) {
					// Any other spelling of a reference keeps its gradient.
					reference.lastIndex = 0;
					let match;
					while ((match = reference.exec(rewritten)) !== null) {
						const id = svgFragmentId(match[1]);
						if (id === null) return;
						gradients.delete(id);
					}
				} else if (rewritten !== value) {
					writeSvgAttribute(i, rewritten);
					if (T._attrNames[i] !== "style") {
						if ((S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0) {
							if (S._xmlColorAttributes === null) {
								S._xmlColorAttributes = new Set();
							}
							S._xmlColorAttributes.add(i);
						}
					} else if (
						S._xmlRenderedStyles !== null &&
						S._xmlRenderedStyles.has(i)
					) {
						S._xmlRenderedStyles.set(i, minifyStyleAttribute(rewritten));
					}
				}
			}
		}
		if (pass === 0) {
			// A kept gradient still reads the stops of the one it names.
			for (const [id, source] of inheriting.values()) {
				if (!gradients.has(id)) gradients.delete(source);
			}
		}
	}
	/** @type {Set<string>} */
	const prefixes = new Set();
	for (const gradient of gradients.values()) {
		removedNodes.add(gradient.node);
		for (const name of svgAttributes(gradient.node).keys()) {
			if (name.includes(":") && !name.startsWith("xml")) {
				prefixes.add(name.slice(0, name.indexOf(":")));
			}
		}
	}
	pruneRemovedSvgPrefixes(prefixes);
};

/**
 * Drop stroke details from a leaf shape no stroke reaches, and fill details under `fill="none"`.
 * Without an ID on the way up, no use can lend it paint; `stroke` stays for path reuse
 * and stroke widths still size markers, which circles, ellipses and rectangles never take.
 * @param {HtmlNodeRef} node the shape
 * @param {Map<string, number>} attributes its live attributes, updated in place
 * @returns {void}
 */
const dropUnpaintedSvgDetails = (node, attributes) => {
	if (
		!SVG_GROUP_ATTRIBUTE_TARGETS.has(svgLocalName(node)) ||
		T._firstChildren[node] !== 0
	) {
		return;
	}
	let stroked = false;
	let strokedAbove = false;
	let pointerEvents = false;
	for (let current = node; current !== 0; current = T._parents[current]) {
		if (T._types[current] !== NodeType.Element) continue;
		const own = current === node ? attributes : svgAttributes(current);
		const stroke = own.get("stroke");
		const style = own.get("style");
		if (
			own.has("id") ||
			own.has("xml:id") ||
			(style !== undefined && /stroke|pointer/i.test(xmlAttributeValue(style)))
		) {
			return;
		}
		if (
			stroke !== undefined &&
			trimSvgValue(xmlAttributeValue(stroke)) !== "none"
		) {
			stroked = true;
			if (current !== node) strokedAbove = true;
		}
		if (own.has("pointer-events")) pointerEvents = true;
	}
	const width = attributes.get("stroke-width");
	const localName = svgLocalName(node);
	const unmarked =
		localName === "circle" || localName === "ellipse" || localName === "rect";
	if (
		stroked &&
		!pointerEvents &&
		width !== undefined &&
		unmarked &&
		/^(?:0+(?:\.0*)?|\.0+)(?:px|%)?$/.test(
			trimSvgValue(xmlAttributeValue(width))
		)
	) {
		// A zero width paints and hit-tests no stroke, and these shapes take no markers.
		/** @type {Mutable<Map<string, string>>} */
		const values = new Map();
		for (const [name, index] of attributes) {
			if (name === "stroke" || name.startsWith("stroke-")) {
				/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
			} else {
				values.set(name, svgAttributeValue(index));
			}
		}
		if (strokedAbove) {
			values.set("stroke", "none");
			writeSvgAttributes(node, values);
		}
		attributes.clear();
		for (const [name, index] of svgAttributes(node)) {
			attributes.set(name, index);
		}
		stroked = false;
	}
	const fill = attributes.get("fill");
	const unfilled =
		fill !== undefined &&
		!pointerEvents &&
		trimSvgValue(xmlAttributeValue(fill)) === "none";
	for (const [name, index] of attributes) {
		if (
			// Hit-testing a stroke reads its caps, joins and dashes, painted or not.
			(!stroked &&
				!pointerEvents &&
				(unmarked || name !== "stroke-width") &&
				name.startsWith("stroke-")) ||
			(unfilled && (name === "fill-rule" || name === "fill-opacity"))
		) {
			/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(index);
			attributes.delete(name);
		}
	}
};

/**
 * Recheck every shape once moved group paint can leave its own details unpainted.
 * @returns {void}
 */
const dropUnpaintedSvgShapeDetails = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] === NodeType.Element &&
			!removedNodes.has(node) &&
			xmlElementIsStyled(node, true)
		) {
			dropUnpaintedSvgDetails(node, svgAttributes(node));
		}
	}
};

/**
 * Drop inherited presentation values that restate the initial value no ancestor overrides.
 * Without an ID on the way up, no use can lend the element another value.
 * @returns {void}
 */
const dropInitialSvgValues = () => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	const removedAttributes = /** @type {Set<number>} */ (
		S._xmlRemovedAttributes
	);
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			removedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const attributes = svgAttributes(node);
		/** @type {Mutable<[string, number][]>} */
		const initial = [];
		for (const [name, index] of attributes) {
			const values = SVG_INHERITED_INITIAL_VALUES[name];
			if (
				values !== undefined &&
				` ${values} `.includes(` ${trimSvgValue(svgAttributeValue(index))} `)
			) {
				initial.push([name, index]);
			}
		}
		if (initial.length === 0) continue;
		let lent = false;
		for (
			let current = node;
			T._types[current] === NodeType.Element && !lent;
			current = T._parents[current]
		) {
			const own = svgAttributes(current);
			const style = own.get("style");
			// The family's shorthand, such as `font` or `marker`, sets it too.
			lent =
				own.has("id") ||
				own.has("xml:id") ||
				(style !== undefined &&
					initial.some(([name]) =>
						asciiLowercase(xmlAttributeValue(style)).includes(
							name.split("-", 1)[0]
						)
					)) ||
				(current !== node &&
					initial.some(
						([name]) => own.has(name) || own.has(name.split("-", 1)[0])
					));
		}
		if (lent) continue;
		for (const [, index] of initial) removedAttributes.add(index);
	}
};

/**
 * Find a descendant that could read a non-inherited value through `inherit`.
 * @param {HtmlNodeRef} node the ancestor
 * @param {string} name the presentation attribute
 * @returns {boolean} whether a descendant writes `inherit` or may style that property
 */
const svgSubtreeReads = (node, name) => {
	/** @type {Mutable<number[]>} */
	const pending = [T._firstChildren[node]];
	while (pending.length !== 0) {
		for (
			let child = /** @type {number} */ (pending.pop());
			child !== 0;
			child = T._nextSiblings[child]
		) {
			if (T._types[child] !== NodeType.Element) continue;
			const attributes = svgAttributes(child);
			const value = attributes.get(name);
			const style = attributes.get("style");
			const text =
				style === undefined ? "" : asciiLowercase(xmlAttributeValue(style));
			// `all` sets every property, and an escape can spell any name.
			if (
				(value !== undefined &&
					/inherit|unset|revert/i.test(xmlAttributeValue(value))) ||
				text.includes(name) ||
				text.includes("all") ||
				text.includes("\\")
			) {
				return true;
			}
			pending.push(T._firstChildren[child]);
		}
	}
	return false;
};

/**
 * Move a group's transform onto its only child, before the child's own.
 * The child's user space, where its clip, mask and filter live, stays the same.
 * @param {HtmlNodeRef} node the group, whose only attribute is the transform
 * @param {number} transform the group's transform attribute
 * @returns {void}
 */
const foldSvgGroupTransform = (node, transform) => {
	const removedNodes = /** @type {Set<HtmlNodeRef>} */ (S._xmlRemovedNodes);
	let child = 0;
	for (
		let current = T._firstChildren[node];
		current !== 0;
		current = T._nextSiblings[current]
	) {
		const type = T._types[current];
		if (type === NodeType.Comment || removedNodes.has(current)) continue;
		if (type === NodeType.Text && /^[\t\n\r ]*$/.test(dataOf(current))) {
			continue;
		}
		if (child !== 0 || type !== NodeType.Element) return;
		child = current;
	}
	if (
		child === 0 ||
		!SVG_TRANSFORM_FOLD_TARGETS.has(svgLocalName(child)) ||
		!xmlElementIsStyled(child, true)
	) {
		return;
	}
	const attributes = svgAttributes(child);
	const style = attributes.get("style");
	// An origin or box would apply to the group's part of the transform too.
	if (
		attributes.has("transform-origin") ||
		attributes.has("transform-box") ||
		(style !== undefined &&
			asciiLowercase(xmlAttributeValue(style)).includes("transform"))
	) {
		return;
	}
	const own = attributes.get("transform");
	// A number Blink refuses would drop the joined list, the other half included.
	if (
		!svgNumbersParse(svgAttributeValue(transform)) ||
		(own !== undefined && !svgNumbersParse(svgAttributeValue(own)))
	) {
		return;
	}
	const joined =
		own === undefined
			? svgAttributeValue(transform)
			: `${svgAttributeValue(transform)} ${svgAttributeValue(own)}`;
	// Shortened as one list, as the next pass would, so adjacent functions merge.
	const value =
		((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
			shortenSvgNumericValue(joined, "transform")) ||
		joined;
	/** @type {Map<string, string>} */
	const values = new Map();
	for (const [name, index] of attributes) {
		values.set(name, name === "transform" ? value : svgAttributeValue(index));
	}
	if (own === undefined) values.set("transform", value);
	writeSvgAttributes(child, values);
	/** @type {Set<number>} */ (S._xmlRemovedAttributes).add(transform);
};

/**
 * Remove unobservable wrappers and exactly redundant presentation spelling.
 * @param {boolean=} keepGroups defer group removal until shared values have been hoisted
 * @returns {void}
 */
const cleanupSvgStructure = (keepGroups = false) => {
	if (S._xmlRemovedNodes === null) S._xmlRemovedNodes = new Set();
	if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
	/** @type {boolean | undefined} */
	let hasFilter;
	/** @type {Set<string>} */
	const unwrapped = new Set();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			S._xmlRemovedNodes.has(node) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const parent = T._parents[node];
		const parentName = tagNameOf(parent);
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		const parentLocalName = parentName.slice(parentName.indexOf(":") + 1);
		const background = svgAttributes(node).get("enable-background");
		const backgroundStyle = svgAttributes(node).get("style");
		if (
			(background !== undefined ||
				(backgroundStyle !== undefined &&
					/enable-background/i.test(xmlAttributeValue(backgroundStyle)))) &&
			hasFilter === undefined
		) {
			hasFilter = false;
			for (let other = 1; other <= T._nodeCount; other++) {
				if (
					T._types[other] === NodeType.Element &&
					svgLocalName(other) === "filter"
				) {
					hasFilter = true;
					break;
				}
			}
		}
		if (
			backgroundStyle !== undefined &&
			hasFilter === false &&
			/enable-background/i.test(xmlAttributeValue(backgroundStyle))
		) {
			const declarations = xmlAttributeValue(backgroundStyle)
				.split(";")
				.filter(
					(declaration) =>
						!/^[\t\n\r ]*enable-background[\t\n\r ]*:[^!]*$/i.test(declaration)
				)
				.join(";")
				.replace(/^[\t\n\r ;]+|[\t\n\r ;]+$/g, "");
			if (declarations === "") {
				S._xmlRemovedAttributes.add(backgroundStyle);
			} else {
				writeSvgAttribute(backgroundStyle, declarations);
				if (S._xmlRenderedStyles !== null) {
					S._xmlRenderedStyles.set(
						backgroundStyle,
						minifyStyleAttribute(declarations)
					);
				}
			}
		}
		if (background !== undefined) {
			const attributes = svgAttributes(node);
			const width = attributes.get("width");
			const height = attributes.get("height");
			const match = /^new\s+0\s+0\s+(\S+)\s+(\S+)$/.exec(
				trimSvgValue(xmlAttributeValue(background))
			);
			const viewBox = attributes.get("viewBox");
			// The size, or on an `svg` without one the `viewBox` it came from.
			const whole =
				match !== null &&
				(width !== undefined && height !== undefined
					? match[1] === trimSvgValue(xmlAttributeValue(width)) &&
						match[2] === trimSvgValue(xmlAttributeValue(height))
					: localName === "svg" &&
						width === undefined &&
						height === undefined &&
						viewBox !== undefined &&
						trimSvgValue(xmlAttributeValue(viewBox))
							.split(/[\t\n\r ,]+/)
							.map(Number)
							.join(" ") === `0 0 ${Number(match[1])} ${Number(match[2])}`);
			// Only filters' BackgroundImage reads it, and no browser implements that.
			if (!hasFilter || (whole && localName === "svg")) {
				S._xmlRemovedAttributes.add(background);
			} else if (whole && (localName === "mask" || localName === "pattern")) {
				writeSvgAttribute(background, "new");
			}
		}
		if (
			T._types[parent] !== NodeType.Document &&
			(!SVG_WHITESPACE_CONTAINERS.has(parentLocalName) ||
				!xmlElementIsStyled(parent, true) ||
				isSvgSwitchLink(parent))
		) {
			continue;
		}
		// A paint server, mask, marker or symbol without an ID never renders.
		if (
			(parentLocalName === "defs" || SVG_DEFINITION_ELEMENTS.has(localName)) &&
			isUnusedSvgDefinition(node)
		) {
			S._xmlRemovedNodes.add(node);
			continue;
		}
		let attributes = svgAttributes(node);
		const style = attributes.get("style");
		if (style !== undefined) {
			let declarations = svgPresentationStyle(xmlAttributeValue(style));
			let rest = "";
			let length = xmlAttributeValue(style).length;
			if (declarations === null) {
				const split = splitSvgPresentationStyle(xmlAttributeValue(style));
				if (split !== null) {
					declarations = split.moved;
					rest = split.rest;
					length = split.length;
				}
			}
			let saving = 9 + length - (rest === "" ? 0 : rest.length + 9);
			if (declarations !== null) {
				for (const [name, value] of declarations) {
					saving -= name.length + value.length + 4;
					const existing = attributes.get(name);
					if (existing !== undefined) {
						saving += name.length + svgAttributeValue(existing).length + 4;
					}
				}
			}
			if (declarations !== null && saving > 0) {
				const values = new Map(
					[...attributes]
						.filter(([name]) => name !== "style")
						.map(([name, index]) => [name, svgAttributeValue(index)])
				);
				for (const [name, value] of declarations) values.set(name, value);
				if (rest !== "") values.set("style", rest);
				writeSvgAttributes(node, values);
				attributes = svgAttributes(node);
			}
		}
		// A use clone inherits from the use, so only inherited values need no IDs.
		for (const name of (SVG_SHAPE_ZERO_ATTRIBUTES[localName] || "").split(
			" "
		)) {
			const attribute = attributes.get(name);
			if (
				attribute !== undefined &&
				svgAttributeValue(attribute).charAt(0) !== "-" &&
				SVG_ZERO_NUMBER.test(svgAttributeValue(attribute))
			) {
				S._xmlRemovedAttributes.add(attribute);
				attributes.delete(name);
			}
		}
		if (localName === "rect" && !attributes.has("style")) {
			const rx = attributes.get("rx");
			const ry = attributes.get("ry");
			if (rx !== undefined && ry !== undefined) {
				const x = shortenSvgNumericValue(svgAttributeValue(rx), "number");
				const y = shortenSvgNumericValue(svgAttributeValue(ry), "number");
				if (
					x !== null &&
					x === y &&
					/^(?:[0-9]+|[0-9]*\.[0-9]+)$/.test(x) &&
					Number(x) > 0 &&
					Number(x) <= 1000000
				) {
					// An omitted ry takes rx before each axis clamps to its own size.
					S._xmlRemovedAttributes.add(ry);
					attributes.delete("ry");
				}
			}
		}
		for (const [name, attribute] of attributes) {
			const value = svgAttributeValue(attribute);
			if (
				SVG_LOCAL_DEFAULTS[name] === value ||
				(name === "preserveAspectRatio" &&
					value === "xMidYMid meet" &&
					SVG_ASPECT_RATIO_ELEMENTS.has(localName)) ||
				// Browsers render every SVG version alike.
				(name === "version" && localName === "svg") ||
				// SVG 2 dropped `viewTarget`, which no browser read.
				(name === "viewTarget" && localName === "view") ||
				// An inherited property inherits without saying so.
				(SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
					asciiLowercase(trimSvgValue(value)) === "inherit") ||
				(localName === "g" &&
					SVG_GROUP_INERT_ATTRIBUTES.has(name) &&
					!svgSubtreeReads(node, name))
			) {
				S._xmlRemovedAttributes.add(attribute);
				attributes.delete(name);
			} else if (
				!S._svgIdAncestors.has(node) &&
				SVG_INHERITED_CLEANUP_ATTRIBUTES.has(name) &&
				svgContextFreePresentation(name, value) &&
				(parentLocalName === "g" ||
					parentLocalName === "svg" ||
					parentLocalName === "symbol")
			) {
				const inherited = svgAttributes(parent).get(name);
				if (
					inherited !== undefined &&
					value === svgAttributeValue(inherited) &&
					!svgAttributes(parent).has("style")
				) {
					S._xmlRemovedAttributes.add(attribute);
					attributes.delete(name);
				}
			}
		}
		dropUnpaintedSvgDetails(node, attributes);
		if ((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0) {
			dropIdentitySvgTransforms(node, localName, attributes);
		}
		if (
			(localName === "text" || localName === "tspan") &&
			attributes.size === 0 &&
			T._firstChildren[node] === 0
		) {
			S._xmlRemovedNodes.add(node);
		}
		if (
			!keepGroups &&
			localName === "defs" &&
			attributes.size === 0 &&
			hasOnlySvgDefinitions(node)
		) {
			unwrapSvgGroup(node);
			continue;
		}
		// A clip path ignores the groups and links inside it, but not their children.
		if (parentLocalName === "clipPath") continue;
		const transform = attributes.get("transform");
		if (
			!keepGroups &&
			localName === "g" &&
			transform !== undefined &&
			attributes.size === 1 &&
			!S._svgIdAncestors.has(node)
		) {
			foldSvgGroupTransform(node, transform);
			attributes = svgAttributes(node);
		}
		// A link without an address is a group too, unless links nest, which hides
		// the inner one, or a switch above makes it one.
		if (
			keepGroups ||
			(localName !== "g" && localName !== "a") ||
			attributes.size !== 0 ||
			(localName === "a" &&
				(hasSvgAncestor(node, "a") ||
					hasSvgAncestor(node, "switch") ||
					svgSubtreeHas(node, "a")))
		) {
			continue;
		}
		if (name !== localName) unwrapped.add(name.slice(0, name.indexOf(":")));
		unwrapSvgGroup(node);
	}
	pruneRemovedSvgPrefixes(unwrapped);
	spliceRemovedXmlNodes();
};

/**
 * Sort runs of symbol definitions without changing IDs, drawing order or references.
 * @param {Map<HtmlNodeRef, string>} keys symbol IDs
 * @returns {void}
 */
const sortSvgSymbols = (keys) => {
	if (keys.size < 2) return;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) continue;
		if (T._types[node] !== NodeType.Element) continue;
		const name = tagNameOf(node);
		const localName = name.slice(name.indexOf(":") + 1);
		if (
			(localName !== "svg" && localName !== "defs") ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		/** @type {Mutable<HtmlNodeRef[]>} */
		const children = [];
		for (
			let child = T._firstChildren[node];
			child !== 0;
			child = T._nextSiblings[child]
		) {
			children.push(child);
		}
		let changed = false;
		let position = 0;
		while (position < children.length) {
			/** @type {Mutable<number[]>} */
			const slots = [];
			/** @type {Mutable<HtmlNodeRef[]>} */
			const definitions = [];
			while (position < children.length) {
				const child = children[position];
				if (keys.has(child)) {
					slots.push(position);
					definitions.push(child);
				} else if (
					!(
						T._types[child] === NodeType.Text &&
						/^[\t\n\r ]*$/.test(dataOf(child))
					) &&
					(T._types[child] !== NodeType.Comment ||
						keepComment(
							dataOf(child),
							S._input.slice(T._starts[child], T._ends[child]),
							T._starts[child]
						))
				) {
					break;
				}
				position++;
			}
			definitions.sort((left, right) => {
				const leftId = /** @type {string} */ (keys.get(left));
				const rightId = /** @type {string} */ (keys.get(right));
				return leftId < rightId ? -1 : 1;
			});
			for (let i = 0; i < definitions.length; i++) {
				if (children[slots[i]] !== definitions[i]) changed = true;
				children[slots[i]] = definitions[i];
			}
			position++;
		}
		if (!changed) continue;
		T._firstChildren[node] = children[0];
		T._lastChildren[node] = children[children.length - 1];
		for (let i = 0; i < children.length; i++) {
			T._nextSiblings[children[i]] =
				i + 1 < children.length ? children[i + 1] : 0;
		}
	}
};

/**
 * Write a square-cornered rectangle as the path its outline runs, from its top left clockwise,
 * where shorter. Only exact eighths, whose sums every engine reads exactly, are added.
 * @param {HtmlNodeRef} node the rectangle
 * @param {string} prefix its tag's namespace prefix, with the colon
 * @returns {void}
 */
const convertSvgRect = (node, prefix) => {
	const attributes = svgAttributes(node);
	/** @type {Record<string, string>} */
	const values = { x: "0", y: "0" };
	for (const [name, index] of attributes) {
		if (name === "rx" || name === "ry" || name === "style" || name === "d") {
			return;
		}
		if (name !== "x" && name !== "y" && name !== "width" && name !== "height") {
			continue;
		}
		const value = shortenSvgNumericValue(svgAttributeValue(index), "number");
		if (
			value === null ||
			!/^-?(?:\d+|\d*\.(?:125|25|375|5|625|75|875))$/.test(value) ||
			Math.abs(Number(value)) > 1000000
		) {
			return;
		}
		values[name] = value;
	}
	const width = Number(values.width);
	const height = Number(values.height);
	if (!(width > 0 && height > 0)) return;
	const x = Number(values.x);
	const y = Number(values.y);
	const path = /** @type {string} */ (
		shortenSvgPath(
			`M${values.x} ${values.y}H${x + width}V${y + height}H${values.x}z`
		)
	);
	let previous = 4;
	for (const name of ["x", "y", "width", "height"]) {
		const index = attributes.get(name);
		if (index !== undefined) {
			previous += name.length + svgAttributeValue(index).length + 4;
		}
	}
	if (path.length + 9 >= previous) return;
	// Browsers can rasterize a stroked rectangle and its equivalent path differently.
	const stroke = svgInheritedValue(node, "stroke");
	if (stroke === null || (stroke !== "" && asciiLowercase(stroke) !== "none")) {
		return;
	}
	T._strings[node] = `${prefix}path`;
	/** @type {Map<string, string>} */
	const written = new Map([["d", path]]);
	for (const [name, index] of attributes) {
		if (name !== "x" && name !== "y" && name !== "width" && name !== "height") {
			written.set(name, svgAttributeValue(index));
		}
	}
	writeSvgPathAttributes(node, written);
};

/**
 * Convert leaf line, point-list and square-cornered rectangle shapes without changing
 * coordinates or vertices.
 * @returns {void}
 */
const convertSvgShapes = () => {
	// A path takes markers, which a rectangle never shows.
	const markers = svgHasMarkers();
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			T._types[node] !== NodeType.Element ||
			(S._xmlRemovedNodes !== null && S._xmlRemovedNodes.has(node)) ||
			T._firstChildren[node] !== 0
		) {
			continue;
		}
		const name = tagNameOf(node);
		const colon = name.indexOf(":");
		const localName = name.slice(colon + 1);
		if (
			(localName !== "ellipse" &&
				localName !== "line" &&
				localName !== "polyline" &&
				localName !== "polygon" &&
				(localName !== "rect" || markers)) ||
			!xmlElementIsStyled(node, true)
		) {
			continue;
		}
		const start = T._attrStarts[node];
		const end = start + T._attrCounts[node];
		if (localName === "ellipse") {
			// Live attributes, so a radius an earlier removal took stays gone.
			const radii = svgAttributes(node);
			const rx = radii.get("rx") || 0;
			const ry = radii.get("ry") || 0;
			if (
				rx === 0 ||
				ry === 0 ||
				findAttr(start, end - start, "r") !== 0 ||
				findAttr(start, end - start, "style") !== 0
			) {
				continue;
			}
			// An `auto` radius takes the other one (SVG 2), so the ellipse is a circle of it.
			const autoX = /^auto$/i.test(xmlAttributeValue(rx).trim());
			const autoY = /^auto$/i.test(xmlAttributeValue(ry).trim());
			const kept = autoX ? ry : rx;
			const x = shortenSvgNumericValue(xmlAttributeValue(kept), "length");
			const y =
				autoX || autoY
					? x
					: shortenSvgNumericValue(xmlAttributeValue(ry), "length");
			if (
				x === null ||
				x !== y ||
				!/^(?:[0-9]+|[0-9]*\.[0-9]+)(?:px)?$/.test(x) ||
				Number.parseFloat(x) <= 0 ||
				Number.parseFloat(x) > 1000000
			) {
				continue;
			}
			T._strings[node] = `${name.slice(0, colon + 1)}circle`;
			T._attrNames[kept] = "r";
			if (S._xmlRemovedAttributes === null) {
				S._xmlRemovedAttributes = new Set();
			}
			S._xmlRemovedAttributes.add(kept === rx ? ry : rx);
			continue;
		}
		if (localName === "rect") {
			convertSvgRect(node, name.slice(0, colon + 1));
			continue;
		}
		/** @type {number[]} */
		const attributes = [];
		const coordinates = localName === "line" ? ["0", "0", "0", "0"] : [];
		let supported = true;
		for (let i = start; i < end; i++) {
			// A coordinate cleanup already dropped as zero is the zero it omits.
			if (S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)) {
				continue;
			}
			const attribute = T._attrNames[i];
			if (attribute === "d" || attribute === "style") {
				supported = false;
				break;
			}
			const coordinate = /^[xy][12]$/.test(attribute)
				? (attribute.charAt(1) === "2" ? 2 : 0) +
					(attribute.charAt(0) === "y" ? 1 : 0)
				: -1;
			if (localName === "line" ? coordinate === -1 : attribute !== "points") {
				continue;
			}
			const value = xmlAttributeValue(i);
			const compact = shortenSvgNumericValue(
				value,
				localName === "line" ? "number" : "points"
			);
			if (compact === null) {
				supported = false;
				break;
			}
			const numbers = compact.trim().split(/[,\t\n\r ]+/);
			// Line and path bounds can round differently; lines accept exact eighths.
			if (
				numbers.some((number) => {
					const magnitude = Math.abs(Number(number));
					return (
						/[eE%a-z]/i.test(number) ||
						magnitude > 1000000 ||
						(magnitude < 0.000001 && !SVG_ZERO_NUMBER.test(number)) ||
						(localName === "line" &&
							!/^-?(?:\d+|\d*\.(?:125|25|375|5|625|75|875))$/.test(
								shortenSvgNumber(number)
							))
					);
				})
			) {
				supported = false;
				break;
			}
			attributes.push(i);
			if (localName === "line") coordinates[coordinate] = compact;
			else for (const number of numbers) coordinates.push(number);
		}
		if (!supported || attributes.length === 0 || coordinates.length < 4) {
			continue;
		}
		const path =
			localName === "line"
				? `M${coordinates[0]} ${coordinates[1]}L${coordinates[2]} ${coordinates[3]}`
				: `M${coordinates.join(" ")}${localName === "polygon" ? "z" : ""}`;
		const compact = /** @type {string} */ (shortenSvgPath(path));
		let previousLength = localName.length;
		for (const attribute of attributes) {
			previousLength +=
				T._attrNames[attribute].length +
				xmlAttributeValue(attribute).length +
				4;
		}
		if (compact.length + 9 >= previousLength) continue;
		T._strings[node] = `${name.slice(0, colon + 1)}path`;
		if (S._xmlShortenedNumbers === null) S._xmlShortenedNumbers = new Map();
		if (S._xmlRemovedAttributes === null) S._xmlRemovedAttributes = new Set();
		T._attrNames[attributes[0]] = "d";
		T._attrValues[attributes[0]] = compact;
		T._attrFlags[attributes[0]] &= ~ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
		S._xmlShortenedNumbers.set(attributes[0], compact);
		for (let index = 1; index < attributes.length; index++) {
			S._xmlRemovedAttributes.add(attributes[index]);
		}
	}
};

/**
 * Whether a text node is the whole CSS body of an SVG or XHTML style element.
 * @param {HtmlNodeRef} node the text node, inside an element
 * @returns {boolean} true when the text is a stylesheet to render
 */
const isXmlStylesheet = (node) => {
	if (
		S._renderEmbeddedSource === undefined &&
		S._deferEmbeddedSource === undefined &&
		S._embeddedAnswers === undefined
	) {
		return false;
	}
	const parent = T._parents[node];
	const name = tagNameOf(parent);
	if (name !== "style" && !name.endsWith(":style")) return false;
	const start = T._attrStarts[parent];
	for (let i = start; i < start + T._attrCounts[parent]; i++) {
		if (T._attrNames[i] !== "type") continue;
		const type = asciiLowercase(stripAsciiWhitespace(xmlAttributeValue(i)));
		if (type !== "" && type !== "text/css") return false;
	}
	return (
		T._firstChildren[parent] === node &&
		T._nextSiblings[node] === 0 &&
		xmlElementIsStyled(parent)
	);
};

// What may follow `script` in a tag name that is one (§13.2.5.28 / .31).
const SCRIPT_NAME_END_REGEXP = /^[\t\n\f\r />]$/;

/**
 * Whether a script body read to its end leaves the tokenizer double-escaped
 * (§13.2.5.20 on): `<!--` opens an escaped run, `<script` in one doubles it,
 * `</script` ends the doubling and `-->` both. A `</script>` after a double one
 * only ends the doubling, so it does not close the script.
 * @param {string} text the body
 * @returns {boolean} true when the body ends double-escaped
 */
const staysDoubleEscaped = (text) => {
	let escaped = false;
	let double = false;
	let dashes = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text.charCodeAt(i);
		if (!escaped) {
			if (c === CC_LESS_THAN && text.startsWith("<!--", i)) {
				escaped = true;
				dashes = 2;
				i += 3;
			}
			continue;
		}
		if (c === CC_HYPHEN_MINUS) {
			dashes++;
			continue;
		}
		if (c === CC_GREATER_THAN && dashes >= 2) {
			escaped = false;
			double = false;
		} else if (c === CC_LESS_THAN) {
			const closing = text.charCodeAt(i + 1) === CC_SOLIDUS;
			const at = i + (closing ? 2 : 1);
			if (
				closing === double &&
				rangeAsciiCaseInsensitiveMatch(text, at, at + 6, "script") &&
				SCRIPT_NAME_END_REGEXP.test(text.charAt(at + 6))
			) {
				double = !closing;
			}
		}
		dashes = 0;
	}
	return double;
};

/**
 * Whether a reader with scripting off, for whom a `noscript` holds markup, reads
 * a `</noscript>` printed after its text as the end tag, not as part of a tag,
 * comment or raw text element the text leaves open.
 * @param {string} text the text a `noscript` read as raw text holds
 * @returns {boolean} true when the end tag still closes the element
 */
const noscriptTextCloses = (text) => {
	let closes = false;
	tokenize(`${text}</noscript>`, 0, {
		closeTag: (_input, start, end) => {
			if (start === text.length) closes = true;
			return end;
		}
	});
	return closes;
};

/**
 * Whether no end tag printed after `node` can close it: an HTML `<plaintext>`,
 * whose state the tokenizer never leaves, a `<script>` the input ran out in
 * double-escaped, or a raw text `<noscript>` the input ran out in whose text a
 * reader with scripting off leaves open.
 * @param {HtmlNodeRef} node an element
 * @returns {boolean} true when everything after its start tag is its text
 */
const textRunsToEnd = (node) => {
	if (namespaceOf(node) !== NS_HTML) return false;
	const name = tagNameOf(node);
	if (name === "plaintext") return true;
	if (name !== "script" && (name !== "noscript" || !S._scripting)) {
		return false;
	}
	const text = T._firstChildren[node];
	return (
		text !== 0 &&
		T._ends[text] === S._input.length &&
		(name === "script"
			? staysDoubleEscaped(T._strings[text])
			: !noscriptTextCloses(T._strings[text]))
	);
};

/**
 * The element `textRunsToEnd` holds for, and its ancestors: an end tag
 * printed for any of them would come after its start tag and read as text.
 * @returns {Set<HtmlNodeRef> | null} those elements, or null for none
 */
const findPlaintextHolders = () => {
	if (
		!/<plaintext/i.test(S._input) &&
		!(S._input.includes("<!--") && /<script/i.test(S._input)) &&
		!(S._scripting && NOSCRIPT_START_TAG_REGEXP.test(S._input))
	) {
		return null;
	}
	const types = T._types;
	const strings = T._strings;
	const element = NodeType.Element;
	for (let i = 1; i <= T._nodeCount; i++) {
		// The names `textRunsToEnd` can hold for, read before the call.
		const name = strings[i];
		if (
			(name === "script" || name === "plaintext" || name === "noscript") &&
			types[i] === element &&
			textRunsToEnd(i)
		) {
			// Every element the input left open closes after it too, the table a
			// fostered one was written in among them.
			const holders = new Set(S._open);
			for (let node = i; node !== 0; node = T._parents[node]) {
				holders.add(node);
				// An empty element the parser implied, a `<body>` at the end of the
				// input, prints nothing that could follow it.
				for (let n = T._nextSiblings[node]; n !== 0; n = T._nextSiblings[n]) {
					if (
						T._types[n] !== NodeType.Element ||
						hasSourceTag(n) ||
						attributeCountOf(n) !== 0 ||
						T._firstChildren[n] !== 0
					) {
						S._plaintextTrails = true;
					}
				}
			}
			return holders;
		}
	}
	return null;
};

/**
 * Whether an `<input>` is the one §13.2.6.4.9 keeps rather than fosters: every
 * other one takes the "anything else" arc out of the table.
 * @param {Borrowed<HtmlPath>} path the accessor
 * @param {HtmlNodeRef} node the `<input>`
 * @returns {boolean} true when the table would keep it
 */
/**
 * Whether a `</form>` written in front of the form about to be inserted would
 * take something with it: §13.2.6.4.7 generates implied end tags before removing
 * the form, and the source's own end tag ran with nothing of the sort open.
 * @returns {boolean} true when one is open between here and the enclosing form
 */
const formResetWouldPop = () => {
	// §13.2.6.4.7 removes the form from the stack rather than popping to it, so the
	// enclosing one is in the tree and not on the stack - the walk is up the tree.
	let popped = false;
	// Read from "in body", where the stack holds at least `<html>`; `> 0` still
	// ends the walk at the root, and on an empty stack before it starts.
	for (let n = S._open[S._open.length - 1]; n > 0; n = T._parents[n]) {
		if (T._types[n] !== NodeType.Element || namespaceOf(n) !== NS_HTML) {
			continue;
		}
		const name = tagNameOf(n);
		if (name === "form") return popped;
		if (IMPLIED.has(name)) popped = true;
	}
	return false;
};

/**
 * Whether an entry of this name sits below the marker a §13.2.4.3 scan stopped
 * at. The marker is what hides it, and the marker is there because an element
 * the source left open put it there - so the tree is a shape only that element
 * staying open reproduces.
 * @param {number} from index the scan stopped at
 * @param {string} name the tag name it was looking for
 * @returns {boolean} true when the marker is hiding one
 */
const afeNameBelowMarker = (from, name) => {
	for (let i = from - 1; i >= 0; i--) {
		const e = S._afe[i];
		if (e === AFE_MARKER) continue;
		if (namespaceOf(e) === NS_HTML && tagNameOf(e) === name) return true;
	}
	return false;
};

/**
 * Decide every fostered run before the walk starts and forget the ones that stay
 * put: a holder whose run moves cannot print in pieces, and that costs its whole
 * subtree the streamed path - a price only the runs that actually move should
 * pay. With none left the walk runs exactly as it does for a document that never
 * fostered anything.
 * @param {Borrowed<HtmlPath>} path the accessor
 * @returns {void}
 */
const settleFosteredRuns = (path) => {
	const log = /** @type {HtmlNodeRef[]} */ (S._fosteredLog);
	// Nothing is built for a document whose runs all stay put, which is most of
	// them: one pass says whether any node would be moved at all.
	let moves = false;
	for (let i = 1; i < log.length; i += 2) {
		const verdict = fosterRunReplays(path, log[i], 0);
		if (verdict === 2 || verdict === 3) {
			moves = true;
			break;
		}
	}
	if (!moves) return;
	/** @type {Mutable<Map<HtmlNodeRef, HtmlNodeRef[]>>} */
	const runs = new Map();
	for (let i = 0; i < log.length; i += 2) {
		const run = runs.get(log[i]);
		if (run === undefined) runs.set(log[i], [log[i + 1]]);
		else run.push(log[i + 1]);
	}
	S._fosteredRuns = runs;
	S._fosterMoves = new Map();
	/** @type {Mutable<Map<HtmlNodeRef, HtmlNodeRef>>} */
	const nodes = new Map();
	/** @type {Mutable<Set<HtmlNodeRef>>} */
	const holders = new Set();
	for (let i = 0; i < log.length; i += 2) {
		if (!fosterRunMoves(path, log[i])) continue;
		// The adoption agency can move a node after it is fostered, so the holder
		// that skips the run is read from the tree, not from where it went in.
		holders.add(parentOf(log[i + 1]));
		nodes.set(log[i + 1], log[i]);
	}
	for (const table of runs.keys()) {
		if (!fosterRunMoves(path, table)) runs.delete(table);
	}
	S._fosteredNodes = nodes;
	S._fosterHolders = holders;
};

// Stands in for what the print chooses the bytes of: a raw-text body it
// rewrites whole, or an attribute value it respells.
const DIGEST_OPAQUE = "\u0003";

/**
 * The tree as a string, for the one check the printer cannot make from the tree
 * alone: whether what it printed parses back to what it printed from. Read in
 * the form the print is licensed to leave - comments gone, a run of text
 * collapsed and joined, the elements and attributes the options drop dropped,
 * every value the printer respells standing in for itself - so an equal digest
 * says the print moved nothing, not that it changed nothing. What a repair does
 * move (a node under another parent, an attribute a bad quote swallowed)
 * reshapes the tree, and that is what parts the two.
 * @param {HtmlNodeRef} root the node whose children are read
 * @param {Set<string>=} printedComments the comments the printed tree held, when a comment outside them is one the print never saw and so must keep
 * @returns {string} a rendering equal for equal trees
 */
const digest = (root, printedComments) => {
	/** @type {Mutable<string[]>} */
	const out = [];
	// A stack rather than recursion: a document nests as deeply as its source says
	// it does, and the tree this reads is the one the printer just walked.
	// The root is a document, which a parse always gives an `<html>`.
	/** @type {Mutable<number[]>} */
	const stack = [firstChild(root), 0];
	// A run of text siblings reads as one string: dropping the comment or the
	// empty element between two of them is what joins them in the output.
	let pendingText = "";
	let pendingDepth = 0;
	const flushText = () => {
		const text = stripAsciiWhitespace(pendingText);
		pendingText = "";
		if (text !== "") out.push(`${pendingDepth}\u0001t\u0001${text}`);
	};
	while (stack.length !== 0) {
		const depth = /** @type {number} */ (stack.pop());
		const node = /** @type {HtmlNodeRef} */ (stack.pop());
		// The sibling goes on first, so this node's own subtree drains before it.
		const next = nextSibling(node);
		if (next !== 0) stack.push(next, depth);
		const type = A.type(node);
		if (type === NodeType.Comment) {
			// Not flushed: a comment minifying drops leaves the text around it one run.
			if (printedComments === undefined || printedComments.has(dataOf(node))) {
				continue;
			}
			flushText();
			out.push(`${depth}\u0001c\u0001${dataOf(node)}`);
			continue;
		}
		if (type === NodeType.Text) {
			if (depth !== pendingDepth) flushText();
			pendingDepth = depth;
			const parent = parentOf(node);
			if (parent !== 0 && LITERAL_TEXT_PARENTS.has(tagNameOf(parent))) {
				// Text an edit put beside text reads back as one with it.
				if (!pendingText.endsWith(DIGEST_OPAQUE)) {
					pendingText += DIGEST_OPAQUE;
				}
			} else {
				pendingText += collapseWhitespaceRuns(dataOf(node));
			}
			continue;
		}
		if (type === NodeType.Element) {
			// Same as a comment: an element the print drops joins what surrounds it.
			if (
				isRemovableEmptyElement(A, node) ||
				(S._absorbed !== null && S._absorbed.has(node))
			) {
				continue;
			}
			flushText();
			const elementName = tagNameOf(node);
			const html = namespaceOf(node) === NS_HTML;
			out.push(`${depth}\u0001e\u0001${namespaceOf(node)}\u0001${elementName}`);
			// Per element, as in `minifyOpenTag`: every attribute of one tag gets the
			// same answer out of these tables.
			const markers =
				html && S._removeRedundantAttributes !== "none"
					? REDUNDANT_TYPE_ATTRIBUTES[elementName]
					: undefined;
			const defaults =
				html && S._removeRedundantAttributes === "all"
					? REDUNDANT_DEFAULT_ATTRIBUTES[elementName]
					: undefined;
			/** @type {string[]} */
			const attributes = [];
			for (const a of attributeList(node)) {
				if (
					html &&
					(((markers !== undefined || defaults !== undefined) &&
						isRedundantAttribute(
							markers,
							defaults,
							elementName,
							a.name,
							a.value
						)) ||
						isRemovableEmptyAttribute(elementName, a.name, a.value))
				) {
					continue;
				}
				const name = a.serializedName || a.name;
				// A handler joins the two the printer rewrites wholesale: a renderer's
				// answer is other text for the same behavior, so comparing it says nothing.
				if (
					REWRITABLE_ATTRIBUTES.has(a.name) ||
					a.name === "srcdoc" ||
					isEventHandlerAttribute(elementName, a.name)
				) {
					attributes.push(`${name}=${DIGEST_OPAQUE}`);
					continue;
				}
				// The value as the DOM holds it, since another quote and another escape
				// spell the same attribute, with a boolean named by itself as the bare
				// presence the printer writes back.
				const value = decodeEntities(a.value, true);
				attributes.push(
					`${name}=${
						html &&
						value.length === a.name.length &&
						isBooleanAttribute(elementName, a.name) &&
						asciiLowercase(value) === a.name
							? ""
							: value
					}`
				);
			}
			attributes.sort();
			out.push(attributes.join("\u0002"));
			const content = templateContentOf(node);
			const inner = firstChild(content !== 0 ? content : node);
			if (inner !== 0) stack.push(inner, depth + 1);
			continue;
		}
		// The XML declaration is no instruction, and minifying may drop it.
		if (
			type === NodeType.ProcessingInstruction &&
			S._piTargets.get(node) === "xml"
		) {
			continue;
		}
		flushText();
		out.push(`${depth}\u0001${type}\u0001${dataOf(node)}`);
	}
	flushText();
	return out.join("\n");
};

/**
 * The source a print falls back to, its attributes respelled where that reads
 * back as the same tree: the source is the one text known to parse to its own.
 * @param {string} input the source
 * @param {HtmlParseOptions} options how the print's output is read back
 * @returns {string} the source, respelled, or as written
 */
const respelledSource = (input, options) => {
	// Every comment counts: one a `noscript` opens with scripting off holds markup
	// the other reading takes for tags, and a respelled value would end it.
	/** @type {Set<string>} */
	const noComments = new Set();
	const scriptingOff = { ...options, scripting: false };
	const saidOff = digest(
		parseHtmlUnchecked(input, afterBom(input), scriptingOff),
		noComments
	);
	// Parsed last, so the tree the respelling reads is the one the print read.
	const said = digest(
		parseHtmlUnchecked(input, afterBom(input), options),
		noComments
	);
	const respelled = respellAttributes(0, input.length);
	if (respelled === input) return input;
	return digest(
		parseHtmlUnchecked(respelled, afterBom(respelled), scriptingOff),
		noComments
	) === saidOff &&
		digest(
			parseHtmlUnchecked(respelled, afterBom(respelled), options),
			noComments
		) === said
		? respelled
		: input;
};

/**
 * @param {number} type a `NodeType`
 * @returns {boolean} whether the run has `exit` visitors for it
 */
const exitVisited = (type) => {
	const bucket = S._walkVisitors[type];
	return bucket !== undefined && bucket.exit.length !== 0;
};
// Nodes that must pile up under the deepest entered element before a flush
// earns its walk setup. Closing an entered element always flushes, so this only
// bounds how much an un-entered subtree holds - a few KB of columns.
const FLUSH_BATCH = 4096;
// WHY: below this many nodes a document is walked once at EOF instead.
// Recycling only pays once the columns are big enough that not growing them
// beats the per-token sync, and a page never reaching that must not carry the
// cost. Chosen so the streamed cap below stays under
// `SHRINK_CAPACITY`, keeping the columns reusable by the next parse.
const STREAM_MIN_NODES = 49152;

/**
 * Whether completed subtrees may be visited and recycled at this point in the
 * parse. An empty active-formatting-elements list is the load-bearing check:
 * the adoption agency only moves elements drawn from `open` / `afe` and the
 * direct children of an element that is still open, and table markers live in
 * `afe` too, so with `afe` empty neither it nor foster parenting can reach a
 * node that was already flushed. The rest keep node ids that outlive the open
 * stack out of the recycled range - template contents, pending table text, the
 * `<selectedcontent>` post-pass, the form pointer - and `MODE_IN_BODY` covers
 * the head, which "after head" reopens to insert into.
 * @returns {boolean} true when flushing is safe
 */
const canFlush = () =>
	!S._streamHalted &&
	S._afe.length === 0 &&
	S._templateModes.length === 0 &&
	S._pendingTableChars === null &&
	!S._sawSelectedContent &&
	S.mode === MODE_IN_BODY &&
	S._open.length !== 0 &&
	(S._form === 0 || S._open.includes(S._form));

/**
 * Whether a printing walk still descends into a node it was told not to: a
 * print writes what a `skipChildren()` node holds all the same, with no visitor
 * firing below it until its own `exit`. A holder printing from source is not
 * descended into either way.
 * @param {HtmlNodeRef} node the node whose `enter` said not to descend
 * @returns {boolean} true when the walk goes on below it
 */
const printsSkipped = (node) => {
	if (
		S._writer === undefined ||
		((T._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
			/** @type {Set<HtmlNodeRef>} */ (S._fosterVerbatim).has(node))
	) {
		return false;
	}
	S._printSkipped = node;
	S._skippedVisitors = S._walkVisitors;
	S._walkVisitors = EMPTY_VISITORS;
	return true;
};

/**
 * Depth-first walk of a whole run of `container`'s children, from `first` up to
 * (not including) `stop` (0 = to the end). One loop for the entire run instead
 * of a call per child - sibling-heavy markup flushes hundreds at a time.
 * @param {HtmlNodeRef} container parent the run hangs off
 * @param {HtmlNodeRef} first first child of the run
 * @param {HtmlNodeRef} stop child to stop before (0 = end of the run)
 */
const walkRun = (container, first, stop) => {
	const tree = S;
	const columns = T;
	let node = first;
	// The last node the walk did not descend into, which exits next.
	let leaf = 0;
	descend: for (;;) {
		const entered = enterNode(node);
		if (tree._edited) {
			throw /** @type {EditContext} */ (tree._editContext).unwind(
				node,
				false,
				entered
			);
		}
		const descending = entered || printsSkipped(node);
		if (!entered) leaf = node;
		// Printing tracks the open path so a node can emit its own pieces; the
		// streamed walk-only runs never print, so they never pay for it.
		if (tree._writer !== undefined) {
			openStreamed(node, tree._printDepth, descending);
		}
		if (descending) {
			// The first node inside: a template's content before its children,
			// and nothing inside a leaf.
			const ty = columns._types[node];
			const inner =
				ty === NodeType.Element
					? (columns._flags[node] & FLAG_HAS_TEMPLATE) !== 0
						? columns._contentEnds[node]
						: columns._firstChildren[node]
					: ty === NodeType.Document || ty === NodeType.DocumentFragment
						? columns._firstChildren[node]
						: 0;
			if (inner !== 0) {
				node = inner;
				tree._printDepth++;
				continue;
			}
		}
		for (;;) {
			if (node === tree._printSkipped) {
				tree._walkVisitors = tree._skippedVisitors;
				tree._skippedVisitors = EMPTY_VISITORS;
				tree._printSkipped = 0;
			}
			exitNode(node, node !== leaf);
			const parent = columns._parents[node];
			// Whether `node` is its parent's `templateContentOf`, read inline.
			const fromContent =
				(columns._flags[parent] & FLAG_HAS_TEMPLATE) !== 0 &&
				columns._contentEnds[parent] === node;
			// Back at the run's own level: step to the next sibling, or stop.
			if (parent === container && !fromContent) {
				const next = columns._nextSiblings[node];
				if (next === 0 || next === stop) return;
				node = next;
				continue descend;
			}
			// Out of a template's content fragment there is nothing left: every
			// insertion into a `<template>` goes to its content, so it has no
			// children of its own.
			if (!fromContent) {
				const next = columns._nextSiblings[node];
				if (next !== 0) {
					node = next;
					continue descend;
				}
			}
			node = parent;
			tree._printDepth--;
		}
	}
};

/**
 * Rewind the node allocator to `to`, never past the deepest open element. Every
 * still-open element is live and its id must survive, so a flush that empties a
 * parent may not reclaim ids a deeper open element already took.
 * @param {number} to id to rewind to
 */
const streamRewind = (to) => {
	const top = S._open.length !== 0 ? S._open[S._open.length - 1] : 0;
	if (to >= top && to < T._nodeCount) {
		if (T._nodeCount > T._nodeHighWater) T._nodeHighWater = T._nodeCount;
		T._nodeCount = to;
	}
};

/**
 * Visit and recycle `parent`'s completed children - everything before
 * `openChild`, the child still on the open stack (0 = none, i.e. `parent` is
 * the deepest open element). A trailing text node is held back:
 * `appendTo` merges following text into the last child, so flushing it early
 * would split one text node in two.
 * @param {HtmlNodeRef} parent open element to flush under
 * @param {HtmlElement} openChild still-open child to stop before (0 = none)
 * @param {boolean} visit false to recycle without visiting (under `skipChildren`)
 * @param {boolean} hold true while `parent` can still receive text, so a
 * trailing text node stays put; false once it is closing (nothing follows)
 */
const streamFlush = (parent, openChild, visit, hold) => {
	S._cursorEpoch = (S._cursorEpoch + 1) | 0;
	const container = effParent(parent);
	const first = T._firstChildren[container];
	if (first === 0 || first === openChild) return;
	// Where the run ends: before the still-open child, and before a trailing text
	// node while `parent` can still receive text (`appendTo` merges into the last
	// child, so flushing it early would split one text node in two).
	let child = openChild;
	if (hold && openChild === 0) {
		const lastChild = T._lastChildren[container];
		if (lastChild !== 0 && T._types[lastChild] === NodeType.Text) {
			child = lastChild;
		}
	}
	if (first === child) return;
	if (visit) walkRun(container, first, child);
	T._firstChildren[container] = child;
	if (child === 0) T._lastChildren[container] = 0;
	// Ids are bump-allocated in tree order, so the visited run and its
	// descendants fill `[parent + 1, _nodeCount]` whenever nothing below
	// `parent` is still open - rewind the allocator over them.
	if (child === 0 && container === parent) streamRewind(parent);
};

/**
 * Detach a closed element from its parent, releasing its id when it was the
 * parent's last remaining child. Earlier siblings are always flushed before an
 * element is entered, so it is the first child left.
 * @param {HtmlElement} el closed element
 */
const streamDetach = (el) => {
	const parent = T._parents[el];
	const next = T._nextSiblings[el];
	if (parent !== 0) {
		T._firstChildren[parent] = next;
		if (next === 0) T._lastChildren[parent] = 0;
	}
	T._nextSiblings[el] = 0;
	T._parents[el] = 0;
	if (next === 0 && T._nodeCount === el) streamRewind(el - 1);
};

/**
 * Bring the streamed walk up to date with the tree built so far: `exit` the
 * elements that closed, `enter` the ones that opened, and flush the completed
 * subtrees in between. Called once per token but does nothing unless
 * `canFlush()` holds, so an unsafe stretch (incorrectly nested formatting elements,
 * tables, templates) simply buffers and the next catch-up sees the final tree.
 */
/**
 * Index up to which `_entered` still matches the open stack. Pushes and pops
 * only ever diverge in a suffix; a mid-stack `open.splice` sets `_openSpliced`
 * and forces the full scan.
 * @returns {number} length of the common prefix
 */
const enteredPrefix = () => {
	if (S._openSpliced) {
		S._openSpliced = false;
		let i = 0;
		while (
			i < S._entered.length &&
			i < S._open.length &&
			S._entered[i] === S._open[i]
		) {
			i++;
		}
		return i;
	}
	let i =
		S._entered.length < S._open.length ? S._entered.length : S._open.length;
	while (i > 0 && S._entered[i - 1] !== S._open[i - 1]) i--;
	return i;
};

/**
 * Settle a copy run's text edits inside an element the walk just exited.
 * @param {HtmlNodeRef} el the element
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const settleTextEdits = (el) => {
	if (S._textEdits !== undefined) {
		S._textEdits.settle(S._ordinals[el], endOf(el));
	}
};

/**
 * Brings the walk in step with the open stack: exits the elements closed since,
 * enters the ones opened, and flushes their finished children.
 * @returns {void}
 */
const streamSync = () => {
	// The tree under the walk grows and is recycled from here on.
	S._cursorEpoch = (S._cursorEpoch + 1) | 0;
	const entered = S._entered.length;
	const last = entered !== 0 ? S._entered[entered - 1] : 0;
	// Still nothing to do: the entered prefix matches the open stack and too
	// little has piled up under it to be worth a flush.
	if (
		!S._openSpliced &&
		S._open.length >= entered &&
		(entered === 0 || S._open[entered - 1] === last) &&
		T._nodeCount - last < FLUSH_BATCH
	) {
		return;
	}
	if (!canFlush()) return;
	// The first catch-up enters the open stack whole, which describes the tree only
	// while each element is the one below's child: a `</form>` before streaming
	// began can have taken the form out from under what it still holds open.
	if (S._entered.length === 0) {
		for (let k = 1; k < S._open.length; k++) {
			if (T._parents[S._open[k]] !== S._open[k - 1]) {
				S._streamHalted = true;
				return;
			}
		}
	}

	let i = enteredPrefix();
	// Close: everything entered below the divergence has finished. A descendant
	// of a `skipChildren()` element was tracked without being entered, so it does
	// not exit either - only the skipped element itself does.
	for (let k = S._entered.length - 1; k >= i; k--) {
		const el = S._entered[k];
		const belowSkip = S._skipFrom !== -1 && k > S._skipFrom;
		streamFlush(el, 0, S._skipFrom === -1 || k < S._skipFrom, false);
		if (!belowSkip) exitNode(el, true);
		settleTextEdits(el);
		if (S._skipFrom === k) S._skipFrom = -1;
		streamDetach(el);
	}
	S._entered.length = i;
	// Open: enter the elements now needed, flushing each level's finished
	// children before descending past them.
	for (; i < S._open.length; i++) {
		const el = S._open[i];
		const suppressed = S._skipFrom !== -1;
		streamFlush(T._parents[el], el, !suppressed, false);
		// Entered first, so its own `enter` reads it as still open.
		S._entered.push(el);
		if (!suppressed && !enterNode(el)) S._skipFrom = i;
	}
	// Finally the current insertion point's own finished children.
	streamFlush(S._open[S._open.length - 1], 0, S._skipFrom === -1, true);
};

/**
 * Finish a streamed walk at EOF: close everything still open (their never-
 * entered descendants are walked as completed children), then the root.
 * @param {HtmlNodeRef} root document / fragment root
 */
const streamFinish = (root) => {
	for (let k = S._entered.length - 1; k >= 0; k--) {
		const el = S._entered[k];
		const belowSkip = S._skipFrom !== -1 && k > S._skipFrom;
		streamFlush(el, 0, S._skipFrom === -1 || k < S._skipFrom, false);
		if (!belowSkip) exitNode(el, true);
		settleTextEdits(el);
		if (S._skipFrom === k) S._skipFrom = -1;
		streamDetach(el);
	}
	S._entered.length = 0;
	streamFlush(root, 0, true, false);
	exitNode(root, true);
};

/**
 * Where a document starts once its byte order mark is read as the decoder reads
 * it (HTML §13.2.3.1): as the encoding's mark, not as text.
 * @param {string} input source text
 * @returns {number} 1 past a leading BOM, else 0
 */
const afterBom = (input) => (input.charCodeAt(0) === 0xfeff ? 1 : 0);

/** @typedef {{ kind: "comment" | "doctype", start: number, end: number, key: string }} PreambleToken */

/**
 * Read only document-leading comments and a doctype, whose surrounding ASCII
 * whitespace the initial insertion modes discard.
 * @param {string} input serialized document
 * @returns {{ tokens: PreambleToken[], end: number, boundary: string } | undefined} unambiguous preamble
 */
const documentPreamble = (input) => {
	/** @type {PreambleToken[]} */
	const tokens = [];
	/** @type {number[]} */
	const errors = [];
	let last = 0;
	let end = input.length;
	let boundary = "eof";
	let valid = true;
	/**
	 * @param {PreambleToken} token preamble token
	 * @returns {number} where tokenization continues
	 */
	const append = (token) => {
		if (!isAllAsciiWhitespace(input.slice(last, token.start))) {
			valid = false;
			return input.length;
		}
		tokens.push(token);
		last = token.end;
		return token.end;
	};
	tokenize(input, 0, {
		comment: (_input, start, stop, dataStart, dataEnd) => {
			const source = input.slice(start, stop);
			if (
				source.startsWith("<![CDATA[") ||
				!source.endsWith(">") ||
				(source.startsWith("<!--") &&
					!source.endsWith("-->") &&
					!source.endsWith("--!>"))
			) {
				valid = false;
				return input.length;
			}
			return append({
				kind: "comment",
				start,
				end: stop,
				key: input.slice(dataStart, dataEnd).replace(/\r\n?/g, "\n")
			});
		},
		doctype: (
			_input,
			start,
			stop,
			nameStart,
			nameEnd,
			publicStart,
			publicEnd,
			systemStart,
			systemEnd,
			forceQuirks
		) => {
			if (forceQuirks) valid = false;
			return append({
				kind: "doctype",
				start,
				end: stop,
				key: JSON.stringify([
					asciiLowercase(input.slice(nameStart, nameEnd)),
					publicStart === -1 ? null : input.slice(publicStart, publicEnd),
					systemStart === -1 ? null : input.slice(systemStart, systemEnd)
				])
			});
		},
		text: (_input, start, stop) => {
			while (start < stop && isAsciiWhitespace(input.charCodeAt(start))) {
				start++;
			}
			if (start === stop) return stop;
			end = start;
			boundary = "text";
			return input.length;
		},
		openTag: (_input, start, _stop, nameStart, nameEnd) => {
			end = start;
			boundary = asciiLowercase(input.slice(nameStart, nameEnd));
			return input.length;
		},
		closeTag: () => {
			valid = false;
			return input.length;
		},
		parseError: (_input, _code, start) => {
			errors.push(start);
		}
	});
	if (
		!valid ||
		tokens.length === 0 ||
		!isAllAsciiWhitespace(input.slice(last, end)) ||
		errors.some(
			(at) =>
				at < end &&
				tokens.every(
					(token) =>
						!(token.kind === "comment" && at >= token.start && at < token.end)
				)
		)
	) {
		return;
	}
	return { tokens, end, boundary };
};

/**
 * Restore authored, parser-ignored document trivia without moving printed
 * tokens or changing any text inside the document element.
 * @param {string} source authored document
 * @param {string} printed serialized document
 * @returns {string} serialization with its original preamble gaps
 */
const preserveDocumentPreamble = (source, printed) => {
	const before = documentPreamble(source);
	if (before === undefined) return printed;
	const after = documentPreamble(printed);
	if (
		after === undefined ||
		before.boundary !== after.boundary ||
		before.tokens.length !== after.tokens.length
	) {
		return printed;
	}
	let out = "";
	let last = 0;
	for (let i = 0; i < before.tokens.length; i++) {
		const original = before.tokens[i];
		const current = after.tokens[i];
		if (original.kind !== current.kind || original.key !== current.key) {
			return printed;
		}
		out +=
			(i === 0 ? "" : source.slice(last, original.start)) +
			printed.slice(current.start, current.end);
		last = original.end;
	}
	return out + source.slice(last, before.end) + printed.slice(after.end);
};

/** @typedef {{ html: [number, number], first: [number, number], body: [number, number], closeBody: [number, number], closeHtml: [number, number], head: boolean }} DocumentShell */

/**
 * Locate one complete explicit HTML shell without duplicate or recovered tags.
 * @param {string} input serialized document
 * @returns {DocumentShell | undefined} its source-proven shell
 */
const documentShell = (input) => {
	/** @type {Map<string, [number, number]>} */
	const tags = new Map();
	let valid = true;
	/**
	 * @param {boolean} closing whether this is an end tag
	 * @param {number} start token start
	 * @param {number} end token end
	 * @param {number} nameStart name start
	 * @param {number} nameEnd name end
	 * @param {boolean=} selfClosing whether the token ends in a solidus
	 * @returns {number} token end
	 */
	const record = (closing, start, end, nameStart, nameEnd, selfClosing) => {
		const name = asciiLowercase(input.slice(nameStart, nameEnd));
		if (name !== "html" && name !== "head" && name !== "body") return end;
		const key = `${closing ? "/" : ""}${name}`;
		if (
			tags.has(key) ||
			selfClosing ||
			(closing && !/^[\t\n\r\f ]*>$/.test(input.slice(nameEnd, end)))
		) {
			valid = false;
		}
		tags.set(key, [start, end]);
		return end;
	};
	tokenize(input, 0, {
		scripting: true,
		openTag: (_input, ...ranges) => record(false, ...ranges),
		closeTag: (_input, ...ranges) => record(true, ...ranges),
		comment: (_input, start, end) => {
			if (input.startsWith("<![CDATA[", start)) valid = false;
			return end;
		},
		doctype: (_input, _start, end) => {
			if (tags.has("html")) valid = false;
			return end;
		},
		parseError: () => {
			valid = false;
		}
	});
	const html = tags.get("html");
	const head = tags.get("head");
	const closeHead = tags.get("/head");
	const body = tags.get("body");
	const closeBody = tags.get("/body");
	const closeHtml = tags.get("/html");
	if (
		!valid ||
		html === undefined ||
		body === undefined ||
		closeBody === undefined ||
		closeHtml === undefined ||
		(head === undefined) !== (closeHead === undefined) ||
		html[1] > (head === undefined ? body[0] : head[0]) ||
		(head !== undefined &&
			closeHead !== undefined &&
			(head[1] > closeHead[0] || closeHead[1] > body[0])) ||
		body[1] > closeBody[0] ||
		closeBody[1] > closeHtml[0]
	) {
		return;
	}
	return {
		html,
		first: head || body,
		body,
		closeBody,
		closeHtml,
		head: head !== undefined
	};
};

/**
 * Restore authored shell gaps only when their redistributed trailing body text
 * is exactly the same after HTML newline preprocessing.
 * @param {string} source authored document
 * @param {string} printed serialized document
 * @returns {string} serialization with equivalent shell whitespace
 */
const preserveDocumentShell = (source, printed) => {
	const before = documentShell(source);
	if (before === undefined) return printed;
	const after = documentShell(printed);
	if (after === undefined || before.head !== after.head) return printed;
	const leading = source.slice(before.html[1], before.first[0]);
	const printedLeading = printed.slice(after.html[1], after.first[0]);
	const between = source.slice(before.closeBody[1], before.closeHtml[0]);
	const printedBetween = printed.slice(after.closeBody[1], after.closeHtml[0]);
	const trailing = source.slice(before.closeHtml[1]);
	const printedTrailing = printed.slice(after.closeHtml[1]);
	if (
		![
			leading,
			printedLeading,
			between,
			printedBetween,
			trailing,
			printedTrailing
		].every(isAllAsciiWhitespace)
	) {
		return printed;
	}
	let start = before.closeBody[0];
	while (
		start > before.body[1] &&
		isAsciiWhitespace(source.charCodeAt(start - 1))
	) {
		start--;
	}
	let printedStart = after.closeBody[0];
	while (
		printedStart > after.body[1] &&
		isAsciiWhitespace(printed.charCodeAt(printedStart - 1))
	) {
		printedStart--;
	}
	const inside = source.slice(start, before.closeBody[0]);
	const printedInside = printed.slice(printedStart, after.closeBody[0]);
	if (
		(inside + between + trailing).replace(/\r\n?/g, "\n") !==
		(printedInside + printedBetween + printedTrailing).replace(/\r\n?/g, "\n")
	) {
		return printed;
	}
	return (
		printed.slice(0, after.html[1]) +
		leading +
		printed.slice(after.first[0], printedStart) +
		inside +
		printed.slice(...after.closeBody) +
		between +
		printed.slice(...after.closeHtml) +
		trailing
	);
};

/**
 * The encoding a document declares where a browser looks before reading it: a
 * byte order mark, or the first `<meta>` naming an encoding in 1024 bytes.
 * @param {string} input document source
 * @returns {"utf8" | "other" | undefined} UTF-8, another encoding, or undefined when it declares none
 */
const declaredEncoding = (input) => {
	if (input.charCodeAt(0) === 0xfeff) return "utf8";
	const declared = prescan(input, false);
	if (declared === null || declared === undefined) return;
	return UTF8_LABEL_REGEXP.test(declared) ? "utf8" : "other";
};

/**
 * The encoding label the first `<meta>` naming one in a document's first 1024
 * bytes names (see `prescan`).
 * @param {string} input the document's bytes, one character per byte
 * @returns {string | undefined} the label, or undefined when it names none
 */
const declaredCharset = (input) => prescan(input, false, true) || undefined;

/**
 * Whether a document declares itself UTF-8 (see `declaredEncoding`).
 * @param {string} input document source
 * @returns {boolean} true when the document's own declaration makes it UTF-8
 */
const declaresUtf8 = (input) => declaredEncoding(input) === "utf8";

/**
 * The HTML `SourceProcessor` grammar: build the document AST (WHATWG tree
 * construction) and walk it, firing `enter` / `exit` in source order. The root
 * document / fragment node is visited too (with a `null` parent). When `writer`
 * is given the same walk also prints: each node's printer builds its text into
 * `writer` as the node finishes (post-order), and the root's text is taken as the
 * result - one parse, no re-tokenization.
 * @param {string | SyntaxTree} given source text, or a tree `tree: true` kept
 * @param {CompiledVisitorMap} visitors compiled visitor map
 * @param {PrintContext | undefined} writer the print context to build output into, or undefined (walk only)
 * @param {HtmlProcessOptions} options process options
 * @returns {SyntaxTree | undefined} the kept tree, where `tree: true` asked for one
 */
const runGrammar = (given, visitors, writer, options) => {
	const kept = typeof given === "string" ? null : given;
	const keptParser = kept === null ? null : kept._parser;
	if (kept !== null && keptParser === null) {
		throw new Error("html syntax: process was given a released tree");
	}
	if (kept !== null && spentTrees.has(kept)) {
		throw new Error("html syntax: process was given a tree a print consumed");
	}
	if (kept !== null && activeTrees.has(kept)) {
		throw new Error(
			"html syntax: process was given a tree a run of it is still reading"
		);
	}
	const keeping = kept === null && options.tree === true;
	// A kept tree is read through `S` and `T` for the run, as `readParsedTree` lends one.
	if (kept !== null) {
		swapTrees(/** @type {SyntaxParser} */ (keptParser), kept);
		activeTrees.add(kept);
	}
	// Set once the options are read: a print refused before it reads nothing.
	let started = false;
	// From here the tree is the run's, which `finally` gives back whatever throws.
	try {
		const input = kept === null ? /** @type {string} */ (given) : S._input;
		const readAs = `${options.xml === true}:${options.fragmentContext || ""}`;
		if (kept !== null && readAs !== S._keptReadAs) {
			throw new Error(
				"html syntax: a kept tree prints only with the `xml` and `fragmentContext` it was kept with"
			);
		}
		S._keeping = keeping;
		S._walkVisitors = visitors;
		S._elementExits = exitVisited(NodeType.Element);
		S._writer = writer;
		S._walkStopped = false;
		// Set here, not in `printer`: a tag streams out before the first `printer`
		// call, so these must be known from the start of the walk.
		const redundant =
			writer === undefined
				? undefined
				: writer.options.removeRedundantAttributes;
		S._removeRedundantAttributes =
			redundant === true
				? "smart"
				: redundant === false || redundant === undefined
					? "none"
					: redundant;
		// Undefined leaves the answer to the print's own first bytes.
		S._declaresUtf8 =
			S._removeRedundantAttributes === "none" ||
			options.fragmentContext !== undefined
				? false
				: declaresUtf8(input) || undefined;
		S._heldCharsets = null;
		S._heldCharsetTexts.length = 0;
		S._heldTagNode = 0;
		S._charsetMarkInfix = undefined;
		S._markedCharsets.length = 0;
		S._minifyOptions = 0;
		if (writer !== undefined && writer.options.removeEmptyAttributes === true) {
			S._minifyOptions |= MINIFY_REMOVE_EMPTY_ATTRIBUTES;
		}
		if (writer !== undefined && writer.options.removeEmptyElements === true) {
			S._minifyOptions |= MINIFY_REMOVE_EMPTY_ELEMENTS;
		}
		S._transforms = transformsFrom(
			writer === undefined ? undefined : writer.options.transforms
		);
		S._commentsKept = keptComments(S._transforms.comments);
		S._commentInput = input;
		S._commentLocs = undefined;
		// With the rest, not in `printer`: a tag streams out before the first
		// `printer` call, and both the optional-end-tag tests and
		// `removeEmptyElements` ask what this tier does with a whitespace node.
		const collapse =
			writer === undefined ? undefined : writer.options.collapseWhitespace;
		S._collapseWhitespace =
			collapse === true
				? "conservative"
				: collapse === false || collapse === undefined
					? "none"
					: collapse;
		if (writer !== undefined && writer.options.mode === "minify") {
			S._minifyOptions |= MINIFY_MODE;
		}
		S._renderEmbeddedSource =
			writer === undefined ? undefined : writer.options.renderEmbeddedSource;
		S._deferEmbeddedSource =
			writer === undefined ? undefined : writer.options.deferEmbeddedSource;
		S._embeddedAnswers =
			writer === undefined ? undefined : writer.options.embeddedAnswers;
		if (writer === undefined || writer.options.deferSrcdoc !== false) {
			S._minifyOptions |= MINIFY_DEFER_SRCDOC;
		}
		if (writer !== undefined && writer.options.sortAttributes === true) {
			S._minifyOptions |= MINIFY_SORT_ATTRIBUTES;
		}
		if (writer !== undefined && writer.options.sortTokenLists === true) {
			S._minifyOptions |= MINIFY_SORT_TOKEN_LISTS;
		}
		S._xmlQuote =
			writer !== undefined && writer.options.xmlQuote === "'" ? "'" : '"';
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			writer.options.removeSvgMetadata === true
		) {
			S._minifyOptions |= MINIFY_REMOVE_SVG_METADATA;
		}
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			options.xml === true &&
			writer.options.removeSvgEditorData === true
		) {
			S._minifyOptions |= MINIFY_REMOVE_SVG_EDITOR_DATA;
		}
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			options.xml === true &&
			writer.options.removeUnusedSvgNamespaces === true
		) {
			S._minifyOptions |= MINIFY_REMOVE_UNUSED_SVG_NAMESPACES;
		}
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			writer.options.shortenSvgNumbers === true
		) {
			S._minifyOptions |= MINIFY_SHORTEN_SVG_NUMBERS;
		}
		S._svgPrecision =
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			typeof writer.options.svgPrecision === "number" &&
			Number.isInteger(writer.options.svgPrecision) &&
			writer.options.svgPrecision >= 0 &&
			writer.options.svgPrecision <= 15
				? writer.options.svgPrecision
				: -1;
		S._svgAnglePrecision =
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			typeof writer.options.svgAnglePrecision === "number" &&
			Number.isInteger(writer.options.svgAnglePrecision) &&
			writer.options.svgAnglePrecision >= 0 &&
			writer.options.svgAnglePrecision <= 15
				? writer.options.svgAnglePrecision
				: -1;
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			options.xml === true &&
			writer.options.shortenSvgColors === true
		) {
			S._minifyOptions |= MINIFY_SHORTEN_SVG_COLORS;
		}
		if (
			writer !== undefined &&
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			writer.options.shortenSvgPathData === true
		) {
			S._minifyOptions |= MINIFY_SHORTEN_SVG_PATH_DATA;
		}
		if (writer !== undefined && writer.options.mergeStyles === true) {
			S._minifyOptions |= MINIFY_MERGE_STYLES;
		}
		if (writer !== undefined && writer.options.mergeScripts === true) {
			S._minifyOptions |= MINIFY_MERGE_SCRIPTS;
		}
		// Node ids are per-parse, so a set kept from the last one would name this
		// one's nodes. Dropped rather than cleared: most documents never fill it.
		S._absorbed = null;
		// Counted from the parse this call is about to run, so it cannot be kept.
		S._attributeRanks = null;
		const implied =
			writer === undefined ? false : writer.options.removeImpliedTags;
		S._removeImpliedTags =
			implied === undefined || implied === "smart"
				? "smart"
				: implied === false
					? "none"
					: "all";
		// Printing holds every node's text until its parent prints, so only
		// walk-only passes stream; the printing path builds the tree and walks it.
		S._streamEligible = writer === undefined && !keeping;
		S._streaming = false;
		S._printDepth = 0;
		// A print is read as the browsers it is for read it, scripting on: what a
		// `noscript` holds is then text, kept as written for either reader.
		const parseOptions =
			writer === undefined && !keeping
				? options
				: { ...options, scripting: true };
		started = true;
		const start = afterBom(input);
		// Written back first, since the mark is what names the encoding as UTF-8.
		if (writer !== undefined && start === 1) writer.emitStreamed("\uFEFF");
		let root = 0;
		if (kept === null) {
			// A walk-only parse walks as it parses, so an edit unwinds out of it.
			walkEditable(() => {
				root = parseHtmlUnchecked(input, start, parseOptions);
			});
		} else {
			root = S._doc;
			// A kept tree is built: its run's visitors may edit it from the start.
			S._treeBuilt = true;
			S._keptWalkOnly = writer === undefined;
		}
		if (keeping) {
			S._keptReadAs = readAs;
			// The kept parse state outlives the run, so it holds none of its callers.
			S._walkVisitors = EMPTY_VISITORS;
			S._elementExits = false;
			S._parsedHeld = true;
			return /** @type {SyntaxTree} */ (takeTree());
		}
		if (kept !== null && writer === undefined) {
			walkEditable(() =>
				walkRun(T._parents[root], root, T._nextSiblings[root])
			);
		}
		if (writer !== undefined) {
			const opted = writer.options;
			const optional =
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				!S._xmlVerbatim &&
				(opted.removeSvgScripts === true ||
					opted.removeSvgTitles === true ||
					opted.removeSvgDescriptions === true ||
					opted.removeSvgRasterImages === true ||
					opted.removeSvgXlink === true ||
					opted.removeSvgDimensions === true ||
					opted.removeSvgViewBox === true ||
					opted.removeXmlDoctype === true ||
					opted.cleanupSvgIds === true ||
					opted.removeHiddenSvgElements === true ||
					opted.removeOffCanvasSvgPaths === true ||
					opted.removeUnknownSvgElements === true ||
					(opted.removeUnknownSvgAttributes !== undefined &&
						opted.removeUnknownSvgAttributes !== false) ||
					opted.removeDeprecatedSvgAttributes !== undefined ||
					opted.collapseSvgAttributeWhitespace === true ||
					opted.removeSvgAttributes !== undefined ||
					opted.removeSvgElements !== undefined ||
					opted.inlineSvgStyles === true);
			if (
				(S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 ||
				(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 ||
				opted.cleanupSvgStructure === true ||
				opted.applySvgTransforms === true ||
				optional
			) {
				collectSvgIdAncestors();
			}
			if (optional) removeOptionalSvgContent(opted, root);
			// Before anything asks whether a stylesheet could depend on structure.
			if (optional && opted.inlineSvgStyles === true) {
				inlineSvgStyles(
					(opted.inlineSvgStylePseudoClasses || []).map((name) =>
						asciiLowercase(name.replace(/^:/, ""))
					)
				);
			}
			if (
				((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
					(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0) &&
				hasSvgGeometryDependency()
			) {
				S._minifyOptions &= ~MINIFY_SHORTEN_SVG_NUMBERS;
				S._minifyOptions &= ~MINIFY_SHORTEN_SVG_COLORS;
			}
			if (
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
				hasSvgGeometryDependency("d")
			) {
				S._minifyOptions &= ~MINIFY_SHORTEN_SVG_PATH_DATA;
			}
			// An attribute selector can match an editor attribute.
			if (
				(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 &&
				hasSvgGeometryDependency()
			) {
				S._minifyOptions &= ~MINIFY_REMOVE_SVG_EDITOR_DATA;
			}
			if (
				(S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 &&
				!hasSvgGeometryDependency("transform")
			) {
				S._minifyOptions |= MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS;
			} else {
				S._minifyOptions &= ~MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS;
			}
			if (
				(S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
				writer.options.convertSvgTransforms === true
			) {
				S._minifyOptions |= MINIFY_CONVERT_SVG_TRANSFORMS;
			} else {
				S._minifyOptions &= ~MINIFY_CONVERT_SVG_TRANSFORMS;
			}
			if (
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				((S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 ||
					(S._minifyOptions & MINIFY_REMOVE_SVG_EDITOR_DATA) !== 0 ||
					(S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) !== 0 ||
					(S._minifyOptions & MINIFY_REMOVE_UNUSED_SVG_NAMESPACES) !== 0 ||
					(S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
					(S._minifyOptions & MINIFY_SHORTEN_SVG_COLORS) !== 0 ||
					(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 ||
					(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0 ||
					S._collapseWhitespace !== "none" ||
					optional) &&
				!S._xmlVerbatim
			) {
				// First, since a namespace it trims can make an element SVG for the rest.
				if (optional && opted.collapseSvgAttributeWhitespace === true) {
					collapseSvgAttributeWhitespace();
				}
				removeXmlData();
			}
			// Before IDs, which an unknown element may hold the only reference to.
			if (
				optional &&
				opted.removeUnknownSvgElements === true &&
				svgStructureSymbols(false, false, true) !== null
			) {
				removeUnknownSvgElements();
			}
			if (
				optional &&
				opted.removeUnknownSvgAttributes !== undefined &&
				opted.removeUnknownSvgAttributes !== false &&
				svgStructureSymbols(false, false, true) !== null
			) {
				removeUnknownSvgAttributes(
					opted.removeUnknownSvgAttributes === "unsafe"
				);
			}
			if (
				optional &&
				opted.removeDeprecatedSvgAttributes !== undefined &&
				opted.removeDeprecatedSvgAttributes !== false &&
				svgStructureSymbols(false, false, true) !== null
			) {
				removeDeprecatedSvgAttributes(
					opted.removeDeprecatedSvgAttributes === "unsafe"
				);
			}
			// After metadata goes, which can hold the links a dependency check declines.
			const independent =
				optional &&
				(opted.cleanupSvgIds === true ||
					opted.removeHiddenSvgElements === true) &&
				svgStructureSymbols(false, false, true) !== null;
			const cleanIds = independent && opted.cleanupSvgIds === true;
			const hidden = independent && opted.removeHiddenSvgElements === true;
			// IDs go first so hidden content they kept can go, until neither finds more.
			if (independent) {
				settleSvgCleanup(() => {
					if (cleanIds) cleanupSvgIds();
					if (hidden) removeHiddenSvgElements();
				});
			}
			// Animations and stylesheets can read the transform, so they keep it.
			// Before closing, which writes `d` rounded, so the bake reads it exact.
			if (
				opted.applySvgTransforms === true &&
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				!S._xmlVerbatim &&
				!hasSvgGeometryDependency("transform") &&
				svgStructureSymbols(false, false) !== null
			) {
				applySvgPathTransforms();
			}
			// Animations and stylesheets can read `d`, so they keep the curves.
			// Before closing too, so the fit reads exact data.
			if (
				(opted.convertSvgCurvesToArcs === true ||
					opted.convertSvgCurvesToArcs === "loose") &&
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				!S._xmlVerbatim &&
				svgStructureSymbols(false, false) !== null
			) {
				S._looseSvgArcs = opted.convertSvgCurvesToArcs === "loose";
				convertSvgCurvesToArcs();
			}
			// First where the removals and merges can see what goes.
			const closing =
				(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				!S._xmlVerbatim &&
				svgStructureSymbols(false, false) !== null;
			if (closing) {
				collectSvgIdAncestors();
				closeSvgPaths();
			}
			// Animations can move a path into view, so they keep the whole document.
			if (
				optional &&
				opted.removeOffCanvasSvgPaths === true &&
				svgStructureSymbols(false, false) !== null
			) {
				removeOffCanvasSvgPaths();
			}
			if (
				options.xml === true &&
				(S._minifyOptions & MINIFY_MODE) !== 0 &&
				!S._xmlVerbatim &&
				(writer.options.sortSvgSymbols === true ||
					writer.options.convertSvgShapes === true ||
					writer.options.cleanupSvgStructure === true ||
					writer.options.mergeSvgPaths === true ||
					writer.options.mergeDisjointSvgPaths === true ||
					writer.options.reuseSvgPaths === true ||
					writer.options.sortSvgDefinitions === true)
			) {
				if (writer.options.mergeDisjointSvgPaths === true) {
					S._minifyOptions |= MINIFY_MERGE_DISJOINT_SVG_PATHS;
				} else {
					S._minifyOptions &= ~MINIFY_MERGE_DISJOINT_SVG_PATHS;
				}
				const symbols = svgStructureSymbols(
					writer.options.sortSvgDefinitions === true,
					writer.options.sortSvgSymbols === true
				);
				if (symbols !== null) {
					if (writer.options.cleanupSvgStructure === true) {
						cleanupSvgStructure(true);
						convertSvgOneStopGradients();
						hoistSvgGroupAttributes();
						cleanupSvgStructure();
						moveSvgGroupAttributes();
						// Before reuse, so paths that join alike compare alike.
						if ((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) {
							joinSvgDocumentPathRuns();
						}
					}
					if (writer.options.reuseSvgPaths === true) reuseSvgPaths();
					if (
						writer.options.mergeSvgPaths === true ||
						(S._minifyOptions & MINIFY_MERGE_DISJOINT_SVG_PATHS) !== 0
					) {
						mergeSvgPaths();
					}
					if (writer.options.cleanupSvgStructure === true) {
						moveSvgGroupAttributes();
						// Each can leave work for another, as the next pass would find it.
						settleSvgCleanup(() => {
							dropUnpaintedSvgShapeDetails();
							if (cleanIds) cleanupSvgIds();
							if (hidden) removeHiddenSvgElements();
							// After reuse, which needs paint it compares spelled out.
							dropInitialSvgValues();
							cleanupSvgStructure();
							moveSvgGroupAttributes();
							// An unwrapped group can leave children that now share a value.
							hoistSvgGroupAttributes();
						});
					}
					if ((S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0) {
						dropEmptySvgContainers();
					}
					if (writer.options.convertSvgShapes === true) {
						convertSvgShapes();
						// A converted polyline's points can join as a path's lines do.
						if (
							writer.options.cleanupSvgStructure === true &&
							(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0
						) {
							joinSvgDocumentPathRuns();
						}
					}
					if (
						writer.options.sortSvgSymbols === true ||
						writer.options.sortSvgDefinitions === true
					) {
						sortSvgSymbols(
							cleanIds
								? /** @type {Map<HtmlNodeRef, string>} */ (
										svgStructureSymbols(
											writer.options.sortSvgDefinitions === true,
											writer.options.sortSvgSymbols === true
										)
									)
								: symbols
						);
					}
				}
			}
			// Again last, since shapes, merges and joins write paths of their own.
			if (closing) closeSvgPaths();
			if (!S._xmlMode) S._plaintextHolders = findPlaintextHolders();
			if (S._fosteredLog !== null) settleFosteredRuns(A);
			// Checked, not trusted: a shape no tags reach, foster parenting's repair, and
			// a fragment whose context (foreign, `select`, raw text) no body reads alike.
			const verify =
				S._printFromSource ||
				S._fosteredLog !== null ||
				(S._fragment !== 0 &&
					(namespaceOf(S._fragment) !== NS_HTML ||
						tagNameOf(S._fragment) === "select" ||
						getContentModeForTag(tagNameOf(S._fragment), true) !== STATE_DATA));
			walkEditable(() =>
				walkRun(T._parents[root], root, T._nextSiblings[root])
			);
			// What the print's start never answered, its end does.
			if (S._heldCharsets !== null) {
				settleUtf8(prescanUtf8(writer.emittedStart(1024), false) === true);
			}
			// The root is a document, which prints in pieces: everything it holds has
			// been emitted already, unless a skipped walk composed it whole.
			if (S._printOpen[0] === 0) emitOpening(writer.get(root));
			writer.dropStore();
			// An entity expanded into markup that no reference could be rebuilt from,
			// or a node the source wrote before a `<plaintext>` the tree puts after it.
			// Or a document whose mode the reader decides: no one print reads alike.
			if (
				S._xmlVerbatim ||
				S._plaintextTrails ||
				((S._minifyOptions & MINIFY_MODE) !== 0 && S._quirksDisputed)
			) {
				if (S._edited) {
					throw new Error(
						`${
							S._xmlMode ? "xml" : "html"
						} syntax: this document prints as written, which would drop the edits a visitor made`
					);
				}
				writer.replaceAll(input);
			}
			// Print, then read the output back: the source always parses to its own
			// tree, so it stands in when the printed form does not. Digested after the
			// walk, which is what settles the elements the print left out.
			const ignoresNoscriptEnd =
				noscriptEndIgnored(input) || noscriptHoldsMarkup();
			const edited = S._edited;
			const beautifyHtml = !S._xmlMode && writer.options.mode === "beautify";
			const cdataSource = beautifyHtml ? sourceCdataDocument() : undefined;
			const preservePreamble =
				beautifyHtml &&
				!edited &&
				!verify &&
				S._fragment === 0 &&
				!S._plaintextTrails &&
				!ignoresNoscriptEnd &&
				cdataSource === undefined;
			const preserveShell = preservePreamble && !S._nestedFormPrinted;
			if (verify || S._nestedFormPrinted || ignoresNoscriptEnd || edited) {
				const printedDigest = digest(root);
				const printedComments = ignoresNoscriptEnd ? commentData() : undefined;
				// A deferred body prints as a marker, which reads back as text where
				// its node stood - put it back, or the whole document is handed back.
				const printed =
					S._deferEmbeddedSource === undefined ||
					S._deferEmbeddedSource.length === 0
						? writer.result()
						: declineDeferredWrites(writer.result(), S._deferEmbeddedSource);
				// Both are keyed by node id, which the next parse hands out afresh.
				S._emptyElements.clear();
				S._absorbed = null;
				S._attrRuns = null;
				S._edited = false;
				// The printed form is ours: its errors are not the source's.
				const verifyOptions = { ...parseOptions, parseError: undefined };
				// The print reads a `noscript` as text, which a browser with scripting off
				// reads as markup, so a `</noscript>` the tree ignored can still close one.
				const scriptingOff = { ...verifyOptions, scripting: false };
				if (
					digest(
						parseHtmlUnchecked(printed, afterBom(printed), verifyOptions)
					) !== printedDigest ||
					(ignoresNoscriptEnd &&
						digest(
							parseHtmlUnchecked(printed, afterBom(printed), scriptingOff),
							printedComments
						) !==
							digest(
								parseHtmlUnchecked(input, afterBom(input), scriptingOff),
								printedComments
							))
				) {
					// An edited tree has no source to stand in for it.
					if (edited) {
						throw new Error(
							`${
								S._xmlMode ? "xml" : "html"
							} syntax: the tree the visitors edited prints as markup that reads back as another, as a <tr> moved out of a table does`
						);
					}
					writer.replaceAll(
						(S._minifyOptions & MINIFY_MODE) !== 0
							? respelledSource(input, verifyOptions)
							: input
					);
				}
			}
			if (beautifyHtml) {
				const { formatMarkup } = require("./syntax-layout");

				const serialized =
					cdataSource === undefined ? writer.result() : cdataSource;
				const shell = preserveShell
					? preserveDocumentShell(input, serialized)
					: serialized;

				writer.replaceAll(
					formatMarkup(
						preservePreamble ? preserveDocumentPreamble(input, shell) : shell,
						writer.options
					)
				);
			}
		}
	} catch (err) {
		if (err !== WALK_STOPPED) throw err;
	} finally {
		S._walkStopped = false;
		if (S._editContext !== undefined) S._editContext.reset();
		S._edited = false;
		S._exiting = false;
		S._treeBuilt = false;
		S._keptWalkOnly = false;
		S._attrRuns = null;
		S._attrOwners = null;
		S._staleTags = null;
		S._formerSpans = null;
		if (S._walkHalted !== null) {
			resumeVisitors(S._walkHalted);
			S._walkHalted = null;
		}
		// Each held write keeps its offered source - a `<style>`, a `<script>`, a
		// whole `srcdoc` document - and a closure over it, so both go with the parse.
		S._renderEmbeddedSource = undefined;
		S._deferEmbeddedSource = undefined;
		S._embeddedAnswers = undefined;
		S._removeImpliedTags = "smart";
		S._transforms = DEFAULT_TRANSFORMS;
		S._commentInput = "";
		S._commentLocs = undefined;
		S._minifyOptions &= ~MINIFY_MODE;
		S._xmlRemovedNodes = null;
		S._svgIdAncestors.clear();
		S._xmlRemovedAttributes = null;
		S._xmlRenderedStyles = null;
		S._xmlShortenedNumbers = null;
		S._xmlColorAttributes = null;
		// Keyed by this parse's interned names, so it must not outlive it.
		S._attributeRanks = null;
		S._renderedSheets = null;
		S._plaintextHolders = null;
		S._plaintextTrails = false;
		S._nestedFormPrinted = false;
		if (S._emptyElements.size !== 0) S._emptyElements.clear();
		S._streamEligible = false;
		S._streaming = false;
		S._docSkipped = false;
		S._heldCharsets = null;
		S._heldCharsetTexts.length = 0;
		S._heldTagNode = 0;
		S._heldTagDropped = "";
		S._heldTagKept = "";
		S._charsetMarkInfix = undefined;
		S._markedCharsets.length = 0;
		// Held across the walk, so they outlive it the way the visitors do.
		if (S._printOpen.length !== 0) S._printOpen.length = 0;
		if (S._printClose.length !== 0) S._printClose.length = 0;
		S._printPendingNames.length = 0;
		if (S._printPendingSlot.length !== 0) S._printPendingSlot.length = 0;
		if (S._printCloseIfOpened.length !== 0) S._printCloseIfOpened.length = 0;
		S._materializedPendingSlot = -1;
		// The tree outlives the call, so drop the caller's visitors and print
		// context here - they used to fall away with `grammar`.
		S._walkVisitors = EMPTY_VISITORS;
		S._skippedVisitors = EMPTY_VISITORS;
		S._printSkipped = 0;
		S._writer = undefined;
		S._keeping = false;
		// The walk consumed the tree: release the side arrays' heap references so
		// the reused columns don't pin this parse's strings until the next parse.
		// A kept tree a walk read is still its caller's.
		if (kept === null || (writer !== undefined && started)) releaseColumns();
		if (kept !== null) {
			activeTrees.delete(kept);
			swapTrees(/** @type {SyntaxParser} */ (keptParser), kept);
			// A print changes the tree and reads its own output back into it.
			if (writer !== undefined && started) spentTrees.add(kept);
		}
	}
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
};

/**
 * The HTML `SourceProcessor` grammar (see `runGrammar`).
 * @param {string | KeptTree} input source text, or a tree `tree: true` kept
 * @param {CompiledVisitorMap} visitors compiled visitor map
 * @param {PrintContext | undefined} writer the print context to build output into, or undefined (walk only)
 * @param {HtmlProcessOptions} options process options
 * @param {Borrowed<HtmlPath>=} path the processor's own path, handed to the visitors
 * @returns {SyntaxTree | undefined} the kept tree, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path = A) => {
	if (S._grammarDepth === 0) {
		if (S._directParsing) refuseDuringRun("process");
		returnLent();
		S._parsedHeld = false;
	}
	// WHY: the tree, its parse state and the walk's live on `S`, so a run a
	// visitor starts (mid-parse, too, from a streamed walk or the document's
	// `enter`) parks the outer tree in a spare and takes it back on the way out.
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

// The URL parser's cleanup: after C0 controls and spaces are trimmed from both
// ends, a tab or newline anywhere is removed. U+00A0 and C1 are part of the URL.
const IGNORE_CHARS_REGEXP = /[\t\n\r]/g;

/**
 * Parse a `src`-like URL attribute value: trim C0 controls and spaces from
 * both ends (offsets preserved for source rewriting), then strip tabs and
 * newlines. Throws when nothing remains.
 * @param {string} input attribute value
 * @returns {ParsedSource[]} parsed src
 */
const parseSrc = (input) => {
	const len = input.length;
	if (len === 0) throw new Error("Must be non-empty");

	let start = 0;
	let end = len;

	while (start < end) {
		const code = input.charCodeAt(start);
		if (code > 32) break;
		start++;
	}

	if (start === end) throw new Error("Must be non-empty");

	while (end > start) {
		const code = input.charCodeAt(end - 1);
		if (code > 32) break;
		end--;
	}

	let value = input.slice(start, end);

	if (IGNORE_CHARS_REGEXP.test(value)) {
		value = value.replace(IGNORE_CHARS_REGEXP, "");
		if (value.length === 0) throw new Error("Must be non-empty");
	}

	return [[value, start, end]];
};

/**
 * Extracts the `icon-uri` value of an `msapplication-task` meta content
 * (`name=...;action-uri=...;icon-uri=...`) - the other parts are page URLs, not assets.
 * @param {string} input input
 * @returns {ParsedSource[]} parsed icon-uri
 */
const parseMsapplicationTask = (input) => {
	const len = input.length;
	let pos = 0;
	while (pos < len) {
		let sep = input.indexOf(";", pos);
		if (sep === -1) sep = len;
		const eq = input.indexOf("=", pos);
		if (eq !== -1 && eq < sep) {
			const key = input.slice(pos, eq).trim().toLowerCase();
			if (key === "icon-uri") {
				let start = eq + 1;
				let end = sep;
				while (start < end && isAsciiWhitespace(input.charCodeAt(start))) {
					start++;
				}
				while (end > start && isAsciiWhitespace(input.charCodeAt(end - 1))) {
					end--;
				}
				if (start === end) return [];
				return [[input.slice(start, end), start, end]];
			}
		}
		pos = sep + 1;
	}
	return [];
};

/**
 * Extracts `url(...)` references from a CSS value (an SVG presentation
 * attribute). Reuses webpack's CSS lexer so quoting/escaping match the CSS
 * spec; returns the `parseSrc` shape so the shared emit path maps and rewrites
 * the spans. Unquoted `url(path)` rewrites the content span; quoted
 * `url("path")` rewrites the inner string span (quotes preserved).
 * @param {string} input attribute value (a CSS component-value list)
 * @returns {ParsedSource[]} url references
 */
const parseCssUrls = (input) => {
	const {
		TokenType,
		Tokenizer: CssTokenizer,
		asciiCaseInsensitiveMatch
	} = cssParser();
	const ts = new CssTokenizer(input);
	/** @type {ParsedSource[]} */
	const result = [];
	for (;;) {
		const t = ts.consume();
		if (t.type === TokenType.EOF) break;
		if (t.type === TokenType.Url) {
			if (t.contentEnd > t.contentStart) {
				result.push([
					input.slice(t.contentStart, t.contentEnd),
					t.contentStart,
					t.contentEnd
				]);
			}
		} else if (
			t.type === TokenType.Function &&
			asciiCaseInsensitiveMatch(input.slice(t.start, t.end - 1), "url")
		) {
			let s = ts.consume();
			while (s.type === TokenType.Whitespace) s = ts.consume();
			if (s.type === TokenType.String) {
				const quote = input.charCodeAt(s.start);
				const innerStart = s.start + 1;
				// Drop the closing quote, unless the string is unterminated at EOF.
				const innerEnd =
					input.charCodeAt(s.end - 1) === quote ? s.end - 1 : s.end;
				if (innerEnd > innerStart) {
					result.push([
						input.slice(innerStart, innerEnd),
						innerStart,
						innerEnd
					]);
				}
			}
		}
	}
	return result;
};

/**
 * Puts a list's items back, in place, as they were kept.
 * @template T
 * @param {T[]} list the list
 * @param {T[]} items what it held
 * @returns {void}
 */
const refill = (list, items) => {
	list.length = 0;
	for (const item of items) list.push(item);
};

/**
 * The parse state a fragment's parse resets, kept to put back after it: the
 * walk and the printer read some of it once the document is parsed.
 * @returns {() => void} puts the state back
 */
const keepParseState = () => {
	const kept = {
		_doc: S._doc,
		mode: S.mode,
		_originalMode: S._originalMode,
		_form: S._form,
		framesetOk: S.framesetOk,
		_quirks: S._quirks,
		_quirksDisputed: S._quirksDisputed,
		_srcdocDocument: S._srcdocDocument,
		_fragment: S._fragment,
		_fragmentRawText: S._fragmentRawText,
		fosterParenting: S.fosterParenting,
		_fosteredLog: S._fosteredLog,
		_fosterMoves: S._fosterMoves,
		_fosterOpenTail: S._fosterOpenTail,
		_fosterSpanEnd: S._fosterSpanEnd,
		_printFromSource: S._printFromSource,
		pendAttrStart: S.pendAttrStart,
		pendAttrDropped: S.pendAttrDropped,
		_pendingTableChars: S._pendingTableChars,
		swallowNextNewline: S.swallowNextNewline,
		eofInTag: S.eofInTag,
		_sawSelectedContent: S._sawSelectedContent,
		tokenEnd: S.tokenEnd,
		_sourceShellEnds: S._sourceShellEnds,
		_scripting: S._scripting,
		_xmlMode: S._xmlMode,
		skipText: S.skipText,
		_skipComments: S._skipComments,
		_skipDoctype: S._skipDoctype,
		inputHasNul: S.inputHasNul,
		_parseError: S._parseError,
		_xmlEntities: S._xmlEntities,
		_xmlAttributeDeclarations: S._xmlAttributeDeclarations,
		_xmlEntityRangeStart: S._xmlEntityRangeStart,
		_xmlMarkupEntities: S._xmlMarkupEntities,
		_xmlExpansionBudget: S._xmlExpansionBudget,
		_skipFrom: S._skipFrom,
		_streaming: S._streaming,
		_streamEligible: S._streamEligible,
		_streamHalted: S._streamHalted,
		_docSkipped: S._docSkipped,
		_openStackChanged: S._openStackChanged,
		_openSpliced: S._openSpliced,
		_leftBodyAt: S._leftBodyAt
	};
	const shared = {
		head: S.head,
		source: S._input,
		inputHasCr: S.inputHasCr,
		xmlMode: S._xmlMode,
		xmlVerbatim: S._xmlVerbatim,
		fosteredRuns: S._fosteredRuns,
		fosteredNodes: S._fosteredNodes,
		fosterHolders: S._fosterHolders,
		fosterVerbatim: S._fosterVerbatim
	};
	const openKept = [...S._open];
	const afeKept = [...S._afe];
	const modesKept = [...S._templateModes];
	const enteredKept = [...S._entered];
	const entitiesKept = [...S._xmlEntityStack];
	const place = {
		parent: S._sharedPlace.parent,
		beforeNode: S._sharedPlace.beforeNode
	};
	return () => {
		S._doc = kept._doc;
		S.mode = kept.mode;
		S._originalMode = kept._originalMode;
		S._form = kept._form;
		S.framesetOk = kept.framesetOk;
		S._quirks = kept._quirks;
		S._quirksDisputed = kept._quirksDisputed;
		S._srcdocDocument = kept._srcdocDocument;
		S._fragment = kept._fragment;
		S._fragmentRawText = kept._fragmentRawText;
		S.fosterParenting = kept.fosterParenting;
		S._fosteredLog = kept._fosteredLog;
		S._fosterMoves = kept._fosterMoves;
		S._fosterOpenTail = kept._fosterOpenTail;
		S._fosterSpanEnd = kept._fosterSpanEnd;
		S._printFromSource = kept._printFromSource;
		S.pendAttrStart = kept.pendAttrStart;
		S.pendAttrDropped = kept.pendAttrDropped;
		S._pendingTableChars = kept._pendingTableChars;
		S.swallowNextNewline = kept.swallowNextNewline;
		S.eofInTag = kept.eofInTag;
		S._sawSelectedContent = kept._sawSelectedContent;
		S.tokenEnd = kept.tokenEnd;
		S._sourceShellEnds = kept._sourceShellEnds;
		S._scripting = kept._scripting;
		S._xmlMode = kept._xmlMode;
		S.skipText = kept.skipText;
		S._skipComments = kept._skipComments;
		S._skipDoctype = kept._skipDoctype;
		S.inputHasNul = kept.inputHasNul;
		S._parseError = kept._parseError;
		S._xmlEntities = kept._xmlEntities;
		S._xmlAttributeDeclarations = kept._xmlAttributeDeclarations;
		S._xmlEntityRangeStart = kept._xmlEntityRangeStart;
		S._xmlMarkupEntities = kept._xmlMarkupEntities;
		S._xmlExpansionBudget = kept._xmlExpansionBudget;
		S._skipFrom = kept._skipFrom;
		S._streaming = kept._streaming;
		S._streamEligible = kept._streamEligible;
		S._streamHalted = kept._streamHalted;
		S._docSkipped = kept._docSkipped;
		S._openStackChanged = kept._openStackChanged;
		S._openSpliced = kept._openSpliced;
		S._leftBodyAt = kept._leftBodyAt;
		S.head = shared.head;
		S._input = shared.source;
		S.inputHasCr = shared.inputHasCr;
		S._xmlMode = shared.xmlMode;
		S._xmlVerbatim = shared.xmlVerbatim;
		S._fosteredRuns = shared.fosteredRuns;
		S._fosteredNodes = shared.fosteredNodes;
		S._fosterHolders = shared.fosterHolders;
		S._fosterVerbatim = shared.fosterVerbatim;
		refill(S._open, openKept);
		refill(S._afe, afeKept);
		refill(S._templateModes, modesKept);
		refill(S._entered, enteredKept);
		refill(S._xmlEntityStack, entitiesKept);
		S._sharedPlace.parent = place.parent;
		S._sharedPlace.beforeNode = place.beforeNode;
	};
};

/**
 * Parses text into the tree as the content of an element named `context`, or
 * of a document for `""`: the text joins the input, where its nodes read.
 * @param {string} context the element's name, as `fragmentContext` takes it
 * @param {string} text the markup
 * @returns {HtmlNodeRef[]} the nodes it parsed to, not yet in the tree
 */
const parseFragment = (context, text) => {
	const base = S._input.length;
	// XML has no fragment parse: the text is an element's content instead.
	const source = S._input + (S._xmlMode ? `<_>${text}</_>` : text);
	const restore = keepParseState();
	S._appending = true;
	S._streamEligible = false;
	let root;
	try {
		root = parseHtmlUnchecked(
			source,
			base,
			S._xmlMode
				? { xml: true }
				: context === ""
					? { scripting: S._scripting }
					: { fragmentContext: context, scripting: S._scripting }
		);
	} finally {
		S._appending = false;
		restore();
	}
	S._input = source;
	S._locConverter = undefined;
	if (!S.inputHasCr && text.includes("\r")) S.inputHasCr = true;
	S._cursorEpoch = (S._cursorEpoch + 1) | 0;
	// A fragment's nodes are its `<html>`'s children; an XML one's, its wrapper's.
	const holder = context === "" && !S._xmlMode ? root : T._firstChildren[root];
	/** @type {HtmlNodeRef[]} */
	const nodes = [];
	for (let c = T._firstChildren[holder]; c !== 0;) {
		const next = T._nextSiblings[c];
		T._parents[c] = 0;
		T._nextSiblings[c] = 0;
		nodes.push(c);
		c = next;
	}
	return nodes;
};

/**
 * Walks on after the first edit unwound the walk, from where it left off.
 * @param {() => void} walk the walk
 * @returns {void}
 */
const walkEditable = (walk) => {
	try {
		walk();
	} catch (error) {
		if (S._editContext === undefined || !S._editContext.isUnwind(error)) {
			throw error;
		}
		S._editContext.resume();
	}
};
/** @type {SyntaxParser[]} parked parsers for runs nested one deeper each, made on first use */
const spareTrees = [];
/** @type {SyntaxTree[]} the node columns parked beside each of `spareTrees` */
const spareColumns = [];

/** @type {WeakSet<SyntaxTree>} kept trees a print consumed, which only a release may still take */
const spentTrees = new WeakSet();

/**
 * Start a direct parse: refused during a run, it gives a lent tree back and
 * marks `T` as holding the tree this parse builds.
 * @param {string} name the entry that was called
 * @returns {void}
 */
const beginParse = (name) => {
	// WHY: its ids are read through `A`, which reads the tree a run is walking,
	// so a parse there would overwrite it; `process` gives a nested run its own.
	if (S._grammarDepth !== 0 || S._directParsing) refuseDuringRun(name);
	returnLent();
	S._parsedHeld = true;
};

/**
 * Take the last direct parse's tree out of `T`, so a later parse leaves it
 * alone; the caller releases it once read.
 * @returns {SyntaxTree | null} the tree, null where there is none to take
 */
const takeParsedTree = () => {
	if (S._grammarDepth !== 0 || S._directParsing) {
		refuseDuringRun("takeParsedTree");
	}
	returnLent();
	return takeTree();
};

/**
 * Give `SyntaxParser` the callbacks its tokenizer calls, which run tree
 * construction (§13.2.6) and the XML tree builder: parsing, not parse state.
 * @returns {void}
 */
const installTreeConstruction = () => {
	const proto = SyntaxParser.prototype;
	/**
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the tag
	 * @param {number} nameStart offset of the tag name
	 * @param {number} nameEnd offset past the tag name
	 * @param {boolean} selfClosing whether the tag ends in `/>`
	 * @returns {number} next position
	 */
	proto.onOpenTag = function onOpenTag(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		selfClosing
	) {
		return handleStartTagToken(
			input,
			start,
			end,
			nameStart,
			nameEnd,
			selfClosing
		);
	};

	/**
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the tag
	 * @param {number} nameStart offset of the tag name
	 * @param {number} nameEnd offset past the tag name
	 * @returns {number} next position
	 */
	proto.onCloseTag = function onCloseTag(
		input,
		start,
		end,
		nameStart,
		nameEnd
	) {
		return handleEndTagToken(input, start, end, nameStart, nameEnd);
	};

	/**
	 * @param {string} input input string
	 * @param {number} start offset of the text
	 * @param {number} end offset past the text
	 */
	proto.onText = function onText(input, start, end) {
		handleTextToken(input, start, end);
	};

	/**
	 * @param {string} input input string
	 * @param {number} nameStart offset of the attribute name
	 * @param {number} nameEnd offset past the attribute name
	 * @param {number} valueStart offset of the value, -1 without one
	 * @param {number} valueEnd offset past the value, -1 without one
	 * @param {number} quoteType the value's `QUOTE_*` quote
	 * @param {number} next offset the tokenizer reads on from by default
	 * @returns {number} next position
	 */
	proto.onAttribute = function onAttribute(
		input,
		nameStart,
		nameEnd,
		valueStart,
		valueEnd,
		quoteType,
		next
	) {
		return handleAttributeToken(
			input,
			nameStart,
			nameEnd,
			valueStart,
			valueEnd,
			quoteType
		);
	};

	/**
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the comment
	 * @param {number} dataStart offset of the comment's data
	 * @param {number} dataEnd offset past the comment's data
	 * @returns {number} next position
	 */
	proto.onComment = function onComment(input, start, end, dataStart, dataEnd) {
		return handleCommentToken(input, start, end, dataStart, dataEnd);
	};

	/**
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the DOCTYPE
	 * @param {number} nameStart offset of the name, -1 when missing
	 * @param {number} nameEnd offset past the name, -1 when missing
	 * @param {number} publicStart offset of the public identifier, -1 when missing
	 * @param {number} publicEnd offset past the public identifier, -1 when missing
	 * @param {number} systemStart offset of the system identifier, -1 when missing
	 * @param {number} systemEnd offset past the system identifier, -1 when missing
	 * @param {boolean} forceQuirks the token's force-quirks flag
	 * @returns {number} next position
	 */
	proto.onDoctype = function onDoctype(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		publicStart,
		publicEnd,
		systemStart,
		systemEnd,
		forceQuirks
	) {
		return handleDoctypeToken(
			input,
			start,
			end,
			nameStart,
			nameEnd,
			publicStart,
			publicEnd,
			systemStart,
			systemEnd,
			forceQuirks
		);
	};

	/**
	 * @param {string} input input string
	 * @param {string} code WHATWG parse-error code (kebab-case)
	 * @param {number} start string offset where the error starts
	 * @param {number} end string offset where the error ends
	 * @param {ParseErrorSeverity} severity error severity
	 */
	proto.onParseError = function onParseError(
		input,
		code,
		start,
		end,
		severity
	) {
		reportParseError(input, code, start, end, severity);
	};

	/**
	 * @returns {boolean} true in foreign content
	 */
	proto.isForeign = function isForeign() {
		return currentNodeIsForeign();
	};

	/**
	 * @param {string} name lowercased tag name
	 * @returns {boolean} true to stay in the data state
	 */
	proto.vetoesContentMode = function vetoesContentMode(name) {
		return isContentModeVetoed(name);
	};

	/**
	 * Handles an XML start tag, after its attributes.
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the tag
	 * @param {number} nameStart offset of the tag name
	 * @param {number} nameEnd offset past the tag name
	 * @param {boolean} selfClosing whether the tag ends in `/>`
	 */
	proto.onXmlOpenTag = function onXmlOpenTag(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		selfClosing
	) {
		handleXmlStartTagToken(input, start, end, nameStart, nameEnd, selfClosing);
	};

	/**
	 * Handles an XML end tag.
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the tag
	 * @param {number} nameStart offset of the tag name
	 * @param {number} nameEnd offset past the tag name
	 */
	proto.onXmlCloseTag = function onXmlCloseTag(
		input,
		start,
		end,
		nameStart,
		nameEnd
	) {
		handleXmlEndTagToken(input, start, end, nameStart, nameEnd);
	};

	/**
	 * Handles a run of XML character data.
	 * @param {string} input input string
	 * @param {number} start offset of the text
	 * @param {number} end offset past the text
	 */
	proto.onXmlText = function onXmlText(input, start, end) {
		handleXmlTextToken(input, start, end);
	};

	/**
	 * Handles an attribute of the XML start tag being read.
	 * @param {string} input input string
	 * @param {number} nameStart offset of the attribute name
	 * @param {number} nameEnd offset past the attribute name
	 * @param {number} valueStart offset of the value, -1 without one
	 * @param {number} valueEnd offset past the value, -1 without one
	 * @param {number} quoteType the value's `QUOTE_*` quote
	 */
	proto.onXmlAttribute = function onXmlAttribute(
		input,
		nameStart,
		nameEnd,
		valueStart,
		valueEnd,
		quoteType
	) {
		handleXmlAttributeToken(
			input,
			nameStart,
			nameEnd,
			valueStart,
			valueEnd,
			quoteType
		);
	};

	/**
	 * Handles an XML comment, CDATA section or processing instruction.
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the comment
	 * @param {number} dataStart offset of the comment's data
	 * @param {number} dataEnd offset past the comment's data
	 */
	proto.onXmlComment = function onXmlComment(
		input,
		start,
		end,
		dataStart,
		dataEnd
	) {
		handleXmlCommentToken(input, start, end, dataStart, dataEnd);
	};

	/**
	 * Handles an XML document type declaration.
	 * @param {string} input input string
	 * @param {number} start offset of the `<`
	 * @param {number} end offset past the DOCTYPE
	 * @param {number} nameStart offset of the name, -1 when missing
	 * @param {number} nameEnd offset past the name, -1 when missing
	 * @param {number} publicStart offset of the public identifier, -1 when missing
	 * @param {number} publicEnd offset past the public identifier, -1 when missing
	 * @param {number} systemStart offset of the system identifier, -1 when missing
	 * @param {number} systemEnd offset past the system identifier, -1 when missing
	 * @param {boolean} forceQuirks always false in XML
	 * @param {number} subsetStart offset of the internal subset, -1 without one
	 * @param {number} subsetEnd offset past the internal subset, -1 without one
	 */
	proto.onXmlDoctype = function onXmlDoctype(
		input,
		start,
		end,
		nameStart,
		nameEnd,
		publicStart,
		publicEnd,
		systemStart,
		systemEnd,
		forceQuirks,
		subsetStart,
		subsetEnd
	) {
		handleXmlDoctypeToken(
			input,
			start,
			end,
			nameStart,
			nameEnd,
			publicStart,
			publicEnd,
			systemStart,
			systemEnd,
			forceQuirks,
			subsetStart,
			subsetEnd
		);
	};
};

installTreeConstruction();

/**
 * Give the walk's edits the parse their new text goes through.
 * @returns {CompiledAs<void, undefined>} nothing; compiled code skips it
 */
const installEditParsing = () => {
	editedTree.parseFragment = parseFragment;
};

installEditParsing();

module.exports.A = A;
module.exports.EMBEDDED_STYLESHEET = EMBEDDED_STYLESHEET;
module.exports.FLAG_FOSTER_REGION = FLAG_FOSTER_REGION;
module.exports.FOREIGN_ELEMENT = FOREIGN_ELEMENT;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.Namespace = Namespace;
module.exports.NodeType = NodeType;
module.exports.Parser = SyntaxParser;
module.exports.Part = Part;
module.exports.Quote = Quote;
module.exports.asciiLowercase = asciiLowercase;
module.exports.attributeList = attributeList;
module.exports.baseTag = baseTag;
module.exports.buildHeadTags = buildHeadTags;
module.exports.collapseWhitespaceRuns = collapseWhitespaceRuns;
module.exports.declaredCharset = declaredCharset;
module.exports.declaredEncoding = declaredEncoding;
module.exports.declaresUtf8 = declaresUtf8;
module.exports.decodeEntities = decodeEntities;
module.exports.decodeXmlAttribute = decodeXmlAttribute;
module.exports.decodeXmlEntities = decodeXmlEntities;
module.exports.escapeAttribute = escapeAttribute;
module.exports.escapeText = escapeText;
module.exports.escapeXmlAttribute = escapeXmlAttribute;
module.exports.escapeXmlText = escapeXmlText;
module.exports.grammar = grammar;
module.exports.isAllAsciiWhitespace = isAllAsciiWhitespace;
module.exports.isAsciiAlphanumeric = isAsciiAlphanumeric;
module.exports.isAsciiWhitespace = isAsciiWhitespace;
module.exports.isXmlWellFormedText = isXmlWellFormedText;
module.exports.keepTemplateOpenersEscaped = keepTemplateOpenersEscaped;
module.exports.metaTag = metaTag;
module.exports.namespaceOf = namespaceOf;
module.exports.parseCssUrls = parseCssUrls;
module.exports.parseHtml = parseHtml;
module.exports.parseMsapplicationTask = parseMsapplicationTask;
module.exports.parseSrc = parseSrc;
module.exports.parseSrcset = parseSrcset;
module.exports.pickTransforms = pickTransforms;
module.exports.readParsedTree = readParsedTree;
module.exports.sheetClosing = sheetClosing;
module.exports.startsWithAsciiWhitespace = startsWithAsciiWhitespace;
module.exports.stripAsciiWhitespace = stripAsciiWhitespace;
module.exports.takeParsedTree = takeParsedTree;
module.exports.tokenize = tokenize;
module.exports.tokenizeXml = tokenizeXml;
module.exports.xmlCharacterData = xmlCharacterData;
