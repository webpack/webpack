/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const {
	A,
	FLAG_FOSTER_REGION,
	FOREIGN_ELEMENT,
	Field,
	Flag,
	Namespace,
	NodeType,
	Part,
	SyntaxParser,
	asciiLowercase,
	attributeList,
	collapseWhitespaceRuns,
	cssParser,
	declaredEncoding,
	declaresUtf8,
	decodeEntities,
	decodeXmlAttribute,
	decodeXmlEntities,
	escapeAttribute,
	escapeXmlAttribute,
	escapeXmlText,
	grammar,
	isAllAsciiWhitespace,
	isXmlWellFormedText,
	keepTemplateOpenersEscaped,
	namespaceOf,
	parseHtml,
	parseSrcset,
	pickTransforms,
	prescan,
	readParsedTree,
	sheetClosing,
	startsWithAsciiWhitespace,
	stripAsciiWhitespace,
	takeParsedTree,
	xmlCharacterData
} = require("./syntax-core");
const {
	CC_AMPERSAND,
	CC_CR,
	CC_GREATER_THAN,
	CC_LESS_THAN,
	CC_LF,
	CC_NO_BREAK_SPACE,
	Quote,
	isAsciiAlphanumeric,
	isAsciiWhitespace,
	tokenize,
	tokenizeXml
} = require("./syntax-tokenizer");

/** @import { S, SyntaxPath, T, TOKEN_CHAR, TOKEN_COMMENT, TOKEN_DOCTYPE, TOKEN_END_TAG, TOKEN_EOF, TOKEN_PROCESSING_INSTRUCTION, TOKEN_START_TAG, buildNameInternTable } from "./syntax-core.js" */
/* eslint-disable webpack/prefer-import-tag -- HtmlProcessOptions is re-exported by this module. */
/** @typedef {import("./syntax-tokenizer").ParseErrorSeverity} ParseErrorSeverity */
/** @typedef {import("./syntax-tokenizer").HtmlTokenCallbacks} HtmlTokenCallbacks */
/** @typedef {import("./syntax-printer").HtmlProcessOptions} HtmlProcessOptions */
/* eslint-enable webpack/prefer-import-tag */
/** @typedef {GenericVisitorFn<HtmlPath>} VisitorFn */
/** @import { OutputHtmlOptions } from "../../declarations/WebpackOptions.js" */
/** @import { VisitorFn as GenericVisitorFn, TypedNodePath, VisitorBucket } from "../util/SourceProcessor.js" */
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
 * @typedef {(source: string, info: { type: string, hostType: string, as?: string }) => string | undefined} EmbeddedSourceRenderer
 */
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

/**
 * The encoding label the first `<meta>` naming one in a document's first 1024
 * bytes names (see `prescan`).
 * @param {string} input the document's bytes, one character per byte
 * @returns {string | undefined} the label, or undefined when it names none
 */
const declaredCharset = (input) => prescan(input, false, true) || undefined;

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
