/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

// cspell:ignore apos notpre noncharacter noncharacters DFFF FFFE CCLS ALNUM
// cspell:ignore definitionurl malignmark mglyph selectedcontent megamorphic attributeless rowspan imagesizes novalidate maxlength mtext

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
	SVG_ATTR_ADJUST,
	SVG_SPECIAL,
	SVG_TAG_ADJUST,
	TABLE_CONTEXT,
	TABLE_SCOPE_STOP,
	TBODY_GROUP,
	TBODY_IGNORED_ENDS,
	TBODY_TRIGGER_STARTS,
	TD_TH,
	TD_TH_TR,
	TEMPLATE_START_TAG_MODES: TEMPLATE_START_TAG_MODE_NAMES,
	VOID,
	VOID_FORMATTING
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
	SyntaxParser,
	SyntaxTree,
	T,
	TOKEN_EOF,
	UTF8_LABEL_REGEXP,
	WALK_STOPPED,
	XML_ENTITY_DEPTH_LIMIT,
	activeTrees,
	asciiLowercase,
	attrValueDecoded,
	attrValueOf,
	attributeCountOf,
	attributeList,
	collapseWhitespaceRuns,
	cssParser,
	dataOf,
	declineDeferredWrites,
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
	exitNode,
	findAttr,
	firstChild,
	fosterRunMoves,
	fosterRunReplays,
	getCompressionPlugin,
	hasSourceTag,
	isAllAsciiWhitespace,
	isBooleanAttribute,
	isEventHandlerAttribute,
	isHtmlTemplateEl,
	isRedundantAttribute,
	isRemovableEmptyAttribute,
	isRemovableEmptyElement,
	isWordSpan,
	isXmlChar,
	isXmlWellFormedText,
	keepTemplateOpenersEscaped,
	namespaceOf,
	nextSibling,
	openStreamed,
	parentOf,
	parseSrcset,
	parseSteps,
	prescan,
	prescanUtf8,
	readParsedTree,
	refuseDuringRun,
	releaseColumns,
	respellAttributes,
	returnLent,
	setXmlAttributeValue,
	settleUtf8,
	sheetClosing,
	sourceCdataDocument,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	swapTrees,
	swapVisitorPath,
	tagNameOf,
	takeTree,
	templateContentOf,
	transformsFrom,
	writeSvgAttribute,
	xmlAttributeValue,
	xmlCharacterData
} = require("./syntax-core");
const {
	MINIFY_DEFER_SRCDOC,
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
	rangeAsciiCaseInsensitiveMatch,
	skipXmlWhitespace,
	tokenize,
	tokenizeXml,
	xmlNameEnd
} = require("./syntax-tokenizer");

/** @import { SyntaxPath } from "./syntax-core.js" */
/** @import { HtmlTransformOptions, PrintContext, CompiledVisitorMap } from "./syntax-printer.js" */
/* eslint-disable webpack/prefer-import-tag -- HtmlProcessOptions is re-exported by this module. */
/** @typedef {import("./syntax-tokenizer").ParseErrorSeverity} ParseErrorSeverity */
/** @typedef {import("./syntax-tokenizer").HtmlTokenCallbacks} HtmlTokenCallbacks */
/** @typedef {import("./syntax-printer").HtmlProcessOptions} HtmlProcessOptions */
/* eslint-enable webpack/prefer-import-tag */
/** @typedef {GenericVisitorFn<HtmlPath>} VisitorFn */
/** @import { OutputHtmlOptions } from "../../declarations/WebpackOptions.js" */
/** @import { VisitorFn as GenericVisitorFn, TypedNodePath, VisitorBucket, EditContext, KeptTree } from "../util/SourceProcessor.js" */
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
/** @typedef {{ type: typeof TOKEN_START_TAG, name: string, attrs: AttributeRun, selfClosing: boolean, pos: TagPos, swallowNewline?: boolean }} StartTagToken */
/** @typedef {{ type: typeof TOKEN_END_TAG, name: string, pos: TagPos }} EndTagToken */
/** @typedef {{ type: typeof TOKEN_EOF }} EofToken */
/** @typedef {{ type: typeof TOKEN_PROCESSING_INSTRUCTION, name: string, data: string, start: number, end: number }} ProcessingInstructionToken the target rides in `name`, as the doctype's does */
/**
 * Internal token passed through the tree-construction insertion modes.
 * @typedef {CharToken | CommentToken | DoctypeToken | StartTagToken | EndTagToken | EofToken | ProcessingInstructionToken} Token
 */
/**
 * The tree builder reuses a single mutable token (with a reused `pos`) instead
 * of allocating one object per tokenizer callback. All fields are always
 * present so the shape never changes - keeping the `process`/insertion-mode
 * `t.*` reads monomorphic - and fields irrelevant to the current `type` carry
 * stale values that those handlers never read. Tokens that must outlive the
 * current callback (buffered table characters, synthesized re-dispatches) are
 * copied into fresh plain objects instead.
 * @typedef {{ type: number, name: string, data: string, attrs: AttributeRun, selfClosing: boolean, start: number, end: number, publicId: (string | null), systemId: (string | null), publicStart: number, publicEnd: number, systemStart: number, systemEnd: number, forceQuirks: boolean, swallowNewline: boolean, pos: TagPos }} MutableToken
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
	const nameStart = new Int32Array(cap);
	nameStart.set(T._attrNameStarts);
	T._attrNameStarts = nameStart;
	const nameEnd = new Int32Array(cap);
	nameEnd.set(T._attrNameEnds);
	T._attrNameEnds = nameEnd;
	const valStart = new Int32Array(cap);
	valStart.set(T._attrValueStarts);
	T._attrValueStarts = valStart;
	const valEnd = new Int32Array(cap);
	valEnd.set(T._attrValueEnds);
	T._attrValueEnds = valEnd;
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
	const ty = new Uint8Array(cap);
	ty.set(T._types);
	T._types = ty;
	const fl = new Uint8Array(cap);
	fl.set(T._flags);
	T._flags = fl;
	const st = new Int32Array(cap);
	st.set(T._starts);
	T._starts = st;
	const en = new Int32Array(cap);
	en.set(T._ends);
	T._ends = en;
	const tagEnd = new Int32Array(cap);
	tagEnd.set(T._tagEnds);
	T._tagEnds = tagEnd;
	const nameEnd = new Int32Array(cap);
	nameEnd.set(T._nameEnds);
	T._nameEnds = nameEnd;
	const cEnd = new Int32Array(cap);
	cEnd.set(T._contentEnds);
	T._contentEnds = cEnd;
	const parent = new Int32Array(cap);
	parent.set(T._parents);
	T._parents = parent;
	const first = new Int32Array(cap);
	first.set(T._firstChildren);
	T._firstChildren = first;
	const last = new Int32Array(cap);
	last.set(T._lastChildren);
	T._lastChildren = last;
	const next = new Int32Array(cap);
	next.set(T._nextSiblings);
	T._nextSiblings = next;
	const aStart = new Int32Array(cap);
	aStart.set(T._attrStarts);
	T._attrStarts = aStart;
	const aCount = new Int32Array(cap);
	aCount.set(T._attrCounts);
	T._attrCounts = aCount;
	// Keep the string column filled to capacity so per-node writes are in-place
	// packed stores, not length-growing appends re-paying the regrowth cascade.
	for (let i = T._strings.length; i < cap; i++) T._strings.push("");
	T._nodeCapacity = cap;
	if (S._ordinals.length < cap) {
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
 * @param {AttributeRun} run attributes of the repeated tag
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
 * @param {Token} t current token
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
 * @param {AttributeRun} run the tag's attributes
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
	const hashes = new Int32Array(size);
	/** @type {(string | undefined)[]} */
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
 * @param {NameInternTable} table intern table
 * @returns {void}
 */
const dropSourceBackedNames = (table) => {
	const slots = table.sourceBacked;
	if (slots.length === 0) return;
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
 * @param {NameInternTable} table intern table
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
/** @type {Map<string, number>} */
const TAG_KINDS = new Map();
for (const name of TAG_NAME_INTERN.values) {
	if (name !== undefined) TAG_KINDS.set(name, 0);
}
for (const [kind, names] of /** @type {[number, Set<string>][]} */ ([
	[KIND_NO_END_TAG, NO_END_TAG],
	[KIND_HTML_SCOPE, HTML_SCOPE],
	[KIND_HEAD_ELEMENT, HEAD_ELEMENTS],
	[KIND_BLOCK_START, BLOCK_START],
	[KIND_BLOCK_END, BLOCK_END],
	[KIND_HEADING, HEADING],
	[KIND_FORMATTING, FORMATTING],
	[KIND_APPLET_MARQUEE_OBJECT, APPLET_MARQUEE_OBJECT],
	[KIND_VOID_FORMATTING, VOID_FORMATTING],
	[KIND_PARAM_SOURCE_TRACK, PARAM_SOURCE_TRACK],
	[KIND_IGNORED_BODY_TABLE_START, IGNORED_BODY_TABLE_STARTS],
	[KIND_IMPLIED, IMPLIED]
])) {
	for (const name of names) {
		TAG_KINDS.set(name, (TAG_KINDS.get(name) || 0) | kind);
	}
}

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
 * @param {AttributeRun} attrs the element's attributes
 * @param {TagPos | null | undefined} pos source position, absent for synthesized elements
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
 * @param {AttributeRun} run the tag's attributes
 * @param {number} ns namespace flag of the tag
 * @returns {AttributeRun} the same run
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
	return run;
};

/**
 * Only `definitionurl` is rewritten (in place - the run is consumed only by
 * this tag's element); the camelCase name serializes as itself.
 * @param {AttributeRun} run the tag's attributes
 * @returns {AttributeRun} the same run
 */
const adjustMathmlAttrs = (run) => {
	for (let i = run.start; i < run.start + run.count; i++) {
		if (T._attrNames[i] === "definitionurl") {
			T._attrNames[i] = "definitionURL";
		}
	}
	return run;
};

/**
 * @returns {boolean} whether the parser is parsing template contents
 */
const parsingTemplateContents = () =>
	S._open.some(isHtmlTemplateEl) ||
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
 * @param {{ start: number, count: number }} attrs the tag's attribute run, updated in place
 * @param {Map<string, XmlAttributeDeclaration>} declarations the element's declared attributes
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
 * @param {InsertionPlace} place where the node goes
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
 * @param {CommentToken | ProcessingInstructionToken} t comment or processing instruction token
 * @param {InsertionPlace=} place explicit insertion place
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
 * @param {AttributeRun} attrs the element's attributes
 * @param {TagPos | null} pos source position, `null` for a synthesized element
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
 * @param {AttributeRun} attrs the element's attributes
 * @param {TagPos | null} pos source position, `null` for a synthesized element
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
	const ps = tree._openPs;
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
 * @param {string | Set<string>} target a single tag name (the common case) or a set of names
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
const insertMarker = () => S._afe.push(AFE_MARKER);
const clearAfeToMarker = () => {
	while (S._afe.length) {
		if (S._afe.pop() === AFE_MARKER) break;
	}
};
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
 * @param {Set<string>} set tag names to pop through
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
 * @param {CharToken} t character token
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
 * @param {Token} t the token being processed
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
 * @param {Token} t a token that is no DOCTYPE where one was expected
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
 * @param {Token} t token to process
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
		ac &&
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
 * @param {Token} t token to process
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
 * @param {Token} t token to process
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
 * @param {Token} t token to process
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
		let attrs = t.attrs;
		if (ns === NS_SVG) {
			name = adjustSvgTag(name);
		}
		if (ns === NS_MATHML) {
			attrs = adjustMathmlAttrs(attrs);
		}
		attrs = adjustForeignAttrs(attrs, ns);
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
 * @param {TagPos | null} pos source position of that end tag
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
 * @param {Token} t token to process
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
			if (!S._open.some(isHtmlTemplateEl)) {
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
 * @param {CharToken} t character token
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
 * @param {StartTagToken} t start tag token
 * @returns {void}
 */
const startTagInBody = (t) => {
	const name = t.name;
	const kind = tagKind(name);
	if (name === "html") {
		treeError("non-html-root", t);
		if (S._open.some(isHtmlTemplateEl)) {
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
			S._open.some(isHtmlTemplateEl)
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
		const attrs = adjustForeignAttrs(adjustMathmlAttrs(t.attrs), NS_MATHML);
		insertForeignElement("math", NS_MATHML, attrs, t.pos);
		if (t.selfClosing) {
			popOpen();
			S.selfClosingAcknowledged = true;
		}
		return;
	}
	if (name === "svg") {
		reconstructAfe();
		const attrs = adjustForeignAttrs(t.attrs, NS_SVG);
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
 * @param {EndTagToken} t end tag token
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
 * @param {StartTagToken} t start tag token
 * @returns {void}
 */
const genericRawtext = (t) => {
	insertHtmlElement(t.name, t.attrs, t.pos);
	S._originalMode = S.mode;
	S.mode = MODE_TEXT;
};
/**
 * Generic RCDATA, as `genericRawtext` for the elements whose text is decoded.
 * @param {StartTagToken} t start tag token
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
		const pending = /** @type {{ list: CharToken[], hasNonWs: boolean }} */ (
			S._pendingTableChars
		);
		pending.list.push(tc);
		if (!isAllAsciiWhitespace(tc.data)) pending.hasNonWs = true;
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

const clearStackToTableContext = () => {
	while (S._open.length) {
		const c = cur();
		if (namespaceOf(c) === NS_HTML && CLEAR_TABLE.has(tagNameOf(c))) {
			break;
		}
		popOpen();
	}
};
const clearStackToTableBodyContext = () => {
	while (S._open.length) {
		const c = cur();
		if (namespaceOf(c) === NS_HTML && CLEAR_TABLE_BODY.has(tagNameOf(c))) {
			break;
		}
		popOpen();
	}
};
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
	if (!S._open.some(isHtmlTemplateEl)) {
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
 * @param {CharToken} t character token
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
 * @param {Token} t a token after the document's end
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
				(top && namespaceOf(top) === NS_HTML && tagNameOf(top) === "plaintext");
			// The PLAINTEXT state never ends, and the insertion mode a `<plaintext>` was
			// opened in (a table's, a cell's, a caption's) stays the mode around it.
			const noDecode =
				top &&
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
	if (dup) {
		tree.pendAttrDropped = true;
	} else {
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
	const { fragmentContext, skip = EMPTY_SKIP } = options;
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
	/** @type {HtmlElement[]} */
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
	/** @type {Set<string>} */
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
 * @param {HtmlPath} path the accessor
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
 * @param {HtmlPath} path the accessor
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
	/** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */
	const runs = new Map();
	for (let i = 0; i < log.length; i += 2) {
		const run = runs.get(log[i]);
		if (run === undefined) runs.set(log[i], [log[i + 1]]);
		else run.push(log[i + 1]);
	}
	S._fosteredRuns = runs;
	S._fosterMoves = new Map();
	/** @type {Map<HtmlNodeRef, HtmlNodeRef>} */
	const nodes = new Map();
	/** @type {Set<HtmlNodeRef>} */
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
	/** @type {string[]} */
	const out = [];
	// A stack rather than recursion: a document nests as deeply as its source says
	// it does, and the tree this reads is the one the printer just walked.
	// The root is a document, which a parse always gives an `<html>`.
	/** @type {number[]} */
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
							a.value,
							node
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
		if (S._textEdits !== undefined) {
			S._textEdits.settle(S._ordinals[el], endOf(el));
		}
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
		if (S._textEdits !== undefined) {
			S._textEdits.settle(S._ordinals[el], endOf(el));
		}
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
			if ((S._minifyOptions & MINIFY_MODE) !== 0) {
				getCompressionPlugin().compressTree(writer, options, root);
			}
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
 * @param {HtmlPath=} path the processor's own path, handed to the visitors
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
 * @returns {void}
 */
const installEditParsing = () => {
	editedTree.parseFragment = parseFragment;
};

installEditParsing();

/**
 * Lend the compression plugin the steps that build tree nodes.
 * @returns {void}
 */
const installParseSteps = () => {
	parseSteps.makeAttr = makeAttr;
	parseSteps.mkEl = mkEl;
	parseSteps.makeTextNode = makeTextNode;
	parseSteps.appendChild = appendChild;
};

installParseSteps();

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
