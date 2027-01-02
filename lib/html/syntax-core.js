/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

const {
	CSS_TYPE,
	HTML_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");
const LocConverter = require("../util/LocConverter");
const { SourceProcessor } = require("../util/SourceProcessor");
const { EMBEDDED_STYLESHEET } = require("../util/dataURL");
const {
	haltVisitors,
	haltVisitorsAgain,
	resumeVisitors
} = require("../util/haltVisitors");
const { TextDecoder } = require("../util/nodeApi");
const {
	BLOCK_LEVEL_ELEMENTS,
	BLOCK_START,
	BODY_START_KEPT_BEFORE,
	BOOLEAN_ATTRIBUTES,
	CAPTION_TABLE_STARTS,
	EVENT_HANDLER_ATTRIBUTES,
	FOREIGN_ATTR_NS,
	FOREIGN_BREAKOUT,
	FORMATTING,
	FOSTER_KEPT,
	HEADING,
	HEAD_ELEMENTS,
	HEAD_VOID_ELEMENTS,
	HTML_SCOPE,
	IMPLIED,
	IN_HEAD_NOSCRIPT_PASSTHROUGH,
	LEADING_NEWLINE_ELEMENTS,
	LITERAL_TEXT_PARENTS,
	OPTIONAL_END_TAG_AT_END,
	OPTIONAL_END_TAG_FOLLOWERS,
	OPTIONAL_END_TAG_UNLESS_TRAILING_NODE,
	P_ENDS_ON_PARENT_END_TAG,
	RAW_TEXT_ELEMENTS,
	SCOPE_ENDED_BY,
	SHELL_ELEMENTS,
	SPECIAL,
	TRANSPARENT_IMPLIED_ELEMENTS,
	VOID
} = require("./data");
const {
	CC_AMPERSAND,
	CC_APOSTROPHE,
	CC_ASTERISK,
	CC_COMMERCIAL_AT,
	CC_CR,
	CC_EQUALS,
	CC_FF,
	CC_GREATER_THAN,
	CC_HYPHEN_MINUS,
	CC_LEFT_CURLY_BRACKET,
	CC_LEFT_PARENTHESIS,
	CC_LEFT_SQUARE_BRACKET,
	CC_LESS_THAN,
	CC_LF,
	CC_LOW_LINE,
	CC_NO_BREAK_SPACE,
	CC_NUMBER_SIGN,
	CC_QUESTION_MARK,
	CC_QUOTATION_MARK,
	CC_REVERSE_SOLIDUS,
	CC_RIGHT_CURLY_BRACKET,
	CC_RIGHT_PARENTHESIS,
	CC_RIGHT_SQUARE_BRACKET,
	CC_SEMICOLON,
	CC_SOLIDUS,
	CC_SPACE,
	CC_TAB,
	HTML_ENTITIES,
	MAX_ENTITY_NAME_LEN,
	QUOTE_NONE,
	STATE_DATA,
	STATE_PLAINTEXT,
	STATE_RAWTEXT,
	STATE_RCDATA,
	STATE_SCRIPT_DATA,
	Tokenizer,
	getContentModeForTag,
	isAsciiAlpha,
	isAsciiAlphanumeric,
	isAsciiDigit,
	isAsciiHexDigit,
	isAsciiWhitespace,
	isXmlWhitespace,
	rangeAsciiCaseInsensitiveMatch,
	tokenize
} = require("./syntax-tokenizer");

// Bits of `SyntaxParser#_minifyOptions`: the print's minifier options (see
// `HtmlProcessOptions`), resolved once per run. A set bit means the option is on.

// Whether this run is minifying, for the tests that run before `printer` does and
// have to predict what it will drop.
const MINIFY_MODE = 1 << 0;
const MINIFY_DEFER_SRCDOC = 1 << 1;
// The two reorderings, off unless asked for: neither changes what anything
// matches, but both change what a script reading `element.attributes` or
// `className` back sees.
const MINIFY_SORT_ATTRIBUTES = 1 << 2;
const MINIFY_SORT_TOKEN_LISTS = 1 << 3;
// Whether an empty `class` / `id` / `style` / `dir` may go, off unless asked
// for: a presence selector reads it.
const MINIFY_REMOVE_EMPTY_ATTRIBUTES = 1 << 4;
// Whether a childless, attribute-less element may go, off unless asked for: CSS
// can give one a size or a `::before`, and this cannot see the stylesheet.
const MINIFY_REMOVE_EMPTY_ELEMENTS = 1 << 5;
const MINIFY_REMOVE_SVG_METADATA = 1 << 6;
const MINIFY_REMOVE_SVG_EDITOR_DATA = 1 << 7;
const MINIFY_REMOVE_UNUSED_SVG_NAMESPACES = 1 << 8;
const MINIFY_SHORTEN_SVG_NUMBERS = 1 << 9;
const MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS = 1 << 10;
// Whether a transform list may be recomposed within the precision.
const MINIFY_CONVERT_SVG_TRANSFORMS = 1 << 11;
// Whether disjoint paths of any shape may merge, at a shared pixel's cost.
const MINIFY_MERGE_DISJOINT_SVG_PATHS = 1 << 12;
const MINIFY_SHORTEN_SVG_COLORS = 1 << 13;
const MINIFY_SHORTEN_SVG_PATH_DATA = 1 << 14;
// Whether a run of adjacent `<style>` elements prints as one, off unless asked
// for: it removes elements, which `document.styleSheets` and a `:nth-child`
// selector read.
const MINIFY_MERGE_STYLES = 1 << 15;
// Print a run of adjacent bare `<script>` elements as one.
const MINIFY_MERGE_SCRIPTS = 1 << 16;
// Offer the markup inside a hidden conditional comment to the renderer.
const MINIFY_CONDITIONAL_COMMENTS = 1 << 17;

/** @import syntaxParser from "../css/syntax-parser.js" */
/** @import { AttributeRun, TagPos, CharToken, DecodedEntitiesWithMap, DeferredEmbeddedSource, EmbeddedSourceRenderer, HtmlAttribute, HtmlDocument, HtmlDocumentFragment, HtmlElement, HtmlNodeRef, HtmlParseOptions, HtmlPath, HtmlProcessOptions, InsertionPlace, MutableToken, ParsedSource, VisitorFn, XmlAttributeDeclaration } from "./syntax-parser.js" */
/** @import { HtmlLayout, HtmlTransformOptions, PrintContext, CompiledVisitorMap } from "./syntax-printer.js" */
/** @import { EditContext, KeptTree, NodeVisits, OpenedRun } from "../util/SourceProcessor.js" */
/** @import { OutputHtmlOptions } from "../../declarations/WebpackOptions.js" */
/** @import { HtmlEditedTree } from "./syntax-editor.js" */

const { deferredWrite, declineDeferredWrites } = SourceProcessor;

// A `style=""` holds a block's contents, not a stylesheet. It is still CSS, so
// it is offered as CSS - with `as` saying which production it is, the same
// vocabulary `module.parser.css.as` uses.
const BLOCK_CONTENTS = "block-contents";
// An `onclick=""` is that shape one language over: JavaScript, but a function
// body - the production the `return` cancelling an event is written in.
const EVENT_HANDLER = "event-handler";
// An `<svg>` subtree is SVG, but an element of the HTML document holding it
// rather than a standalone `.svg`, which may be read without a namespace.
const FOREIGN_ELEMENT = "foreign-element";

// cspell:ignore apos notpre noncharacter noncharacters DFFF FFFE CCLS ALNUM

// WHATWG numeric-character-reference-end remap for 0x80-0x9F: these C1 control
// code points decode to the matching Windows-1252 glyph, with a parse error,
// rather than to the control character itself.
const NUMERIC_C1_REMAP = {
	0x80: "\u20AC",
	0x82: "\u201A",
	0x83: "\u0192",
	0x84: "\u201E",
	0x85: "\u2026",
	0x86: "\u2020",
	0x87: "\u2021",
	0x88: "\u02C6",
	0x89: "\u2030",
	0x8a: "\u0160",
	0x8b: "\u2039",
	0x8c: "\u0152",
	0x8e: "\u017D",
	0x91: "\u2018",
	0x92: "\u2019",
	0x93: "\u201C",
	0x94: "\u201D",
	0x95: "\u2022",
	0x96: "\u2013",
	0x97: "\u2014",
	0x98: "\u02DC",
	0x99: "\u2122",
	0x9a: "\u0161",
	0x9b: "\u203A",
	0x9c: "\u0153",
	0x9e: "\u017E",
	0x9f: "\u0178"
};

/**
 * @param {number} code numeric character reference code point
 * @returns {string} decoded character per WHATWG remap rules
 */
const decodeNumericReference = (code) => {
	// WHY: numeric-character-reference-end-state maps 0x00, anything above
	// 0x10FFFF and the surrogates to U+FFFD, 0x80-0x9F through the table above,
	// and everything else - noncharacters and C0 controls included - to itself.
	// Its parse-error classes are not raised here: the scanner has already run.
	if (code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) {
		return "\uFFFD";
	}
	if (code >= 0x80 && code <= 0x9f) {
		const remapped = /** @type {Record<number, string>} */ (NUMERIC_C1_REMAP)[
			code
		];
		if (remapped !== undefined) return remapped;
	}
	return String.fromCodePoint(code);
};

/**
 * Decode a single matched character reference.
 * @param {string} match the matched reference text
 * @param {number} nextCharCode char code following the match in the source (NaN at the end)
 * @param {boolean=} isAttribute true when the match came from an attribute value
 * @returns {string} decoded text, or `match` itself when it stays literal
 */
// The last named reference `decodeNamedReference` found in the table.
let lastEntityName = "";
let lastEntityValue = "";

/**
 * Decode a named character reference spanning `[start, end)` of `str` (the
 * `&` at `start`, the optional `;` included). Slices the name once; WHATWG
 * longest-prefix and consumed-as-part-of-an-attribute semantics as before.
 * @param {string} str the raw string
 * @param {number} start offset of the reference's `&`
 * @param {number} end offset just past the reference (past the `;` if present)
 * @param {number} nextCharCode char code following the reference (NaN at the end)
 * @param {boolean=} isAttribute true when the reference came from an attribute value
 * @returns {string | undefined} decoded text, or `undefined` when it stays literal
 */
const decodeNamedReference = (str, start, end, nextCharCode, isAttribute) => {
	// Mirrors the old `match.slice(1)`: the name keeps its trailing `;`.
	const name = str.slice(start + 1, end);
	const matchEndsWithSemi = name.charCodeAt(name.length - 1) === 0x3b;

	// Attribute-context guard: a match not ending in `;` whose next source
	// character is `=` or alphanumeric is flushed literally rather than decoded.
	// The greedy scan absorbed the alphanumerics, so only `=` can reach here.
	if (isAttribute && !matchEndsWithSemi && nextCharCode === 0x3d /* = */) {
		return undefined;
	}

	// Fast path: the scan usually captures exactly one entity (`&amp;`,
	// `&lt;`, `&nbsp;`, ...), so the whole `name` is the match.
	if (name.length <= MAX_ENTITY_NAME_LEN) {
		// Text repeats a few references (`&amp;`, `&nbsp;`): comparing the last one
		// found skips the table's keyed lookup, which internalizes a fresh slice.
		if (name === lastEntityName) return lastEntityValue;
		const full = HTML_ENTITIES[name];
		if (full !== undefined) {
			// V8 copies a slice under 13 characters, so a short one pins no source.
			if (name.length < 13) {
				lastEntityName = name;
				lastEntityValue = full;
			}
			return full;
		}
	}

	// Capping the longest-prefix search at MAX_ENTITY_NAME_LEN keeps `&` plus
	// thousands of alphanumerics linear-time; nothing past it can match, so it
	// rides along in `name.slice(i)`. The full length was handled just above.
	const searchLen =
		name.length > MAX_ENTITY_NAME_LEN ? MAX_ENTITY_NAME_LEN : name.length - 1;
	for (let i = searchLen; i > 0; i--) {
		const prefix = name.slice(0, i);
		if (HTML_ENTITIES[prefix] !== undefined) {
			// Attribute-context longest-prefix guard: if the matched
			// prefix doesn't end with `;` and the leftover starts with
			// an alphanumeric character, leave literal per WHATWG.
			if (
				isAttribute &&
				i < name.length &&
				prefix.charCodeAt(prefix.length - 1) !== 0x3b
			) {
				return undefined;
			}
			return HTML_ENTITIES[prefix] + name.slice(i);
		}
	}
	return undefined;
};

/**
 * Decode HTML character references in a string. Handles all numeric
 * references (with WHATWG remap of 0x00, surrogates, out-of-range, and the
 * C1 Windows-1252 table) and the full WHATWG named character references
 * table. Unknown or malformed references are left as literal text.
 *
 * When `isAttribute` is `true`, applies the WHATWG
 * "consumed-as-part-of-an-attribute" rule: a named reference without a
 * trailing `;` whose next character is `=` or ASCII alphanumeric is left
 * undecoded, so e.g. `&amp=foo` stays literal in an attribute value but
 * decodes to `&=foo` in text.
 *
 * With `withMap` the result also carries a boundary map from the decoded
 * string back to raw offsets, so spans computed on the decoded text (e.g.
 * srcset candidate URLs) can be translated to source ranges. `map[i]` is the
 * raw offset of decoded boundary `i` (`0..text.length`); boundaries inside a
 * reference's decoded text map to the reference start. `map` is `undefined`
 * when nothing was decoded (then `text === str`).
 * @overload
 * @param {string} str the raw string from the token slice
 * @param {boolean=} isAttribute true if `str` came from an attribute value
 * @returns {string} decoded string
 */
/**
 * @overload
 * @param {string} str the raw string from the token slice
 * @param {boolean | undefined} isAttribute true if `str` came from an attribute value
 * @param {true} withMap also build the decoded-to-raw boundary map
 * @returns {DecodedEntitiesWithMap} decoded text and offset map
 */
/**
 * @param {string} str the raw string from the token slice
 * @param {boolean=} isAttribute true if `str` came from an attribute value
 * @param {boolean=} withMap also build the decoded-to-raw boundary map
 * @returns {string | DecodedEntitiesWithMap} decoded string (with map when `withMap`)
 */
function decodeEntities(str, isAttribute, withMap) {
	// WHY: a hand-rolled scan of the three reference forms - `&#x<hex>+`,
	// `&#<dec>+`, `&<alpha><alnum>*`, kept apart so `&#65b` does not eat the `b`
	// as hex. Entity-dense text then pays no regex machinery and no per-match
	// object, and a string whose references all stay literal is returned as it
	// came. Map bookkeeping is gated on `withMap` at the rare per-reference
	// points, so the dominant no-map mode pays nothing for sharing this code.
	let amp = str.indexOf("&");
	if (amp === -1) return withMap ? { text: str, map: undefined } : str;
	const length = str.length;
	let out = "";
	let last = 0;
	/** @type {number[] | undefined} */
	let map;
	do {
		// `end` stays 0 where the `&` starts no well-formed reference. A numeric
		// reference accumulates during the digit scan, saturating above the
		// code-point range since every overflow decodes alike, so it needs no slice.
		let end = 0;
		let code = -1;
		// Past the end reads as NUL, which no reference form takes.
		let cc = amp + 1 < length ? str.charCodeAt(amp + 1) : 0;
		if (cc === 0x23 /* # */) {
			cc = amp + 2 < length ? str.charCodeAt(amp + 2) : 0;
			let p;
			if (cc === 0x78 /* x */ || cc === 0x58 /* X */) {
				code = 0;
				p = amp + 3;
				while (p < length && isAsciiHexDigit((cc = str.charCodeAt(p)))) {
					code = code * 16 + (cc <= 0x39 ? cc - 0x30 : (cc | 0x20) - 0x57);
					if (code > 0x10ffff) code = 0x110000;
					p++;
				}
				if (p > amp + 3) end = p;
			} else {
				code = 0;
				p = amp + 2;
				while (p < length && isAsciiDigit((cc = str.charCodeAt(p)))) {
					code = code * 10 + (cc - 0x30);
					if (code > 0x10ffff) code = 0x110000;
					p++;
				}
				if (p > amp + 2) end = p;
			}
		} else if (isAsciiAlpha(cc)) {
			code = -1;
			let p = amp + 2;
			while (p < length && isAsciiAlphanumeric(str.charCodeAt(p))) p++;
			end = p;
		}
		if (end !== 0) {
			if (end < length && str.charCodeAt(end) === 0x3b /* ; */) end++;
			// Numeric references always decode; named ones may stay literal.
			const decoded =
				code >= 0
					? decodeNumericReference(code)
					: decodeNamedReference(
							str,
							amp,
							end,
							end < length ? str.charCodeAt(end) : 0,
							isAttribute
						);
			if (decoded !== undefined) {
				if (withMap) map = mapReference(map, last, amp, decoded.length);
				out += str.slice(last, amp);
				out += decoded;
				last = end;
			}
			amp = str.indexOf("&", end);
		} else {
			amp = str.indexOf("&", amp + 1);
		}
	} while (amp !== -1);
	if (last === 0) return withMap ? { text: str, map: undefined } : str;
	const text = out + str.slice(last);
	return withMap
		? finishMap(text, /** @type {number[]} */ (map), last, length)
		: text;
}

// Map-mode bookkeeping for `decodeEntities`, kept out of the scanner body so
// the dominant no-map mode stays small enough to inline.
/**
 * @param {number[] | undefined} map boundary map so far
 * @param {number} last raw offset the literal run starts at
 * @param {number} amp raw offset of the decoded reference
 * @param {number} decodedLength length of the decoded text
 * @returns {number[]} the map, with the literal run's and reference's boundaries appended
 */
const mapReference = (map, last, amp, decodedLength) => {
	if (map === undefined) map = [];
	for (let r = last; r < amp; r++) map.push(r);
	for (let i = 0; i < decodedLength; i++) map.push(amp);
	return map;
};

/**
 * @param {string} text decoded text
 * @param {number[]} map boundary map so far
 * @param {number} last raw offset of the trailing literal run
 * @param {number} rawLength raw string length
 * @returns {DecodedEntitiesWithMap} the finished result
 */
const finishMap = (text, map, last, rawLength) => {
	for (let r = last; r < rawLength; r++) map.push(r);
	map.push(rawLength);
	return { text, map };
};

// A template engine's delimiters: `<%` (EJS, ERB, lodash), `<?` (PHP), the
// `<!--#` of server-side includes, and `{{`, `{%` and `${` (Mustache, Jinja).
// Each delimiter's first character, so overlapping ones are counted too.
const TEMPLATE_OPENER_REGEXP = /<(?=%|\?|!--#)|\{(?=[{%])|\$(?=\{)/g;

/**
 * How many template delimiters a value spells.
 * @param {string} value the value
 * @returns {number} the count
 */
const templateOpenerCount = (value) => {
	if (!value.includes("<") && !value.includes("{")) return 0;
	const found = value.match(TEMPLATE_OPENER_REGEXP);
	return found === null ? 0 : found.length;
};

/** @type {Record<string, string>} */
const TEMPLATE_OPENER_ESCAPES = { "<": "&lt;", "{": "&#123;", $: "&#36;" };

const TEMPLATE_OPENER_START_REGEXP = /<(?=%|\?|!--#)|\{(?=[{%])|\$(?=\{)/g;

/**
 * Where each template delimiter of a value starts, overlapping ones included.
 * @param {string} value the value
 * @returns {number[]} the offsets
 */
const templateOpenerStarts = (value) => {
	/** @type {number[]} */
	const starts = [];
	TEMPLATE_OPENER_START_REGEXP.lastIndex = 0;
	while (TEMPLATE_OPENER_START_REGEXP.exec(value) !== null) {
		starts.push(TEMPLATE_OPENER_START_REGEXP.lastIndex - 1);
	}
	return starts;
};

/**
 * @param {string} c a character of a template delimiter
 * @returns {string} the reference that spells it
 */
const escapeOpenerChar = (c) =>
	TEMPLATE_OPENER_ESCAPES[c] || `&#${c.charCodeAt(0)};`;

/**
 * Escape the template delimiters of a value written back that its source kept
 * escaped: in place, the characters it spelled as references, when both have
 * the delimiters in one order; else the first character of every one.
 * @param {string} text the value as written back
 * @param {string} source the value as the source spelled it
 * @param {boolean} isAttribute whether the source is an attribute value
 * @param {boolean=} dropsText whether the text written may leave out source text
 * @returns {string} the value with no more bare delimiters than its source
 */
const keepTemplateOpenersEscaped = (
	text,
	source,
	isAttribute,
	dropsText = false
) => {
	const written = templateOpenerStarts(text);
	if (written.length === 0) return text;
	const literal = templateOpenerStarts(source).length;
	if (written.length <= literal && !(dropsText && source.includes("&"))) {
		return text;
	}
	const { text: decoded, map } = decodeEntities(source, isAttribute, true);
	const kept = map === undefined ? [] : templateOpenerStarts(decoded);
	// With text left out, a bare delimiter may be an escaped one: unpaired.
	if (written.length <= literal && kept.length <= literal) return text;
	/** @type {Set<number>} */
	const escape = new Set();
	/**
	 * @param {string} value a value
	 * @param {number} at where a delimiter starts in it
	 * @returns {number} the delimiter's length
	 */
	const openerLength = (value, at) => (value.startsWith("<!--#", at) ? 5 : 2);
	// Paired in order, and only where each pair is the same delimiter.
	const paired =
		map !== undefined &&
		kept.length === written.length &&
		kept.every(
			(at, i) =>
				decoded.slice(at, at + openerLength(decoded, at)) ===
				text.slice(written[i], written[i] + openerLength(decoded, at))
		);
	if (paired) {
		for (let i = 0; i < kept.length; i++) {
			const length = openerLength(decoded, kept[i]);
			for (let o = 0; o < length; o++) {
				const at = kept[i] + o;
				if (source.slice(map[at], map[at + 1]) !== decoded[at]) {
					escape.add(written[i] + o);
				}
			}
		}
	} else {
		for (const start of written) escape.add(start);
	}
	let out = "";
	let last = 0;
	for (const at of [...escape].sort((x, y) => x - y)) {
		out += text.slice(last, at) + escapeOpenerChar(text[at]);
		last = at + 1;
	}
	return out + text.slice(last);
};

// Every character `escapeAttribute` has a case for.
const ATTRIBUTE_ESCAPE_STOP_REGEXP = /[\n\r"$&'<{\u00A0]/g;

/**
 * Escape a string per the WHATWG "escape a string" algorithm
 * (https://html.spec.whatwg.org/multipage/parsing.html#escapingString) in
 * attribute mode: `&`, U+00A0 and whichever quote delimits the value \u2014 the
 * other one stands literal, which is what makes `alt='say "hi"'` legal. CR/LF
 * are additionally encoded as numeric references so the result stays
 * single-line (usable in a `data:` URI). Single pass, returns the input
 * unchanged when nothing needs escaping.
 * @param {string} s string to escape
 * @param {number=} delimiter the quote the value is written in, `"` by default
 * @param {boolean=} minimal leave an `&` no reference can start after it bare,
 * and U+00A0 and a newline literal, as `_escapeTextContent` does for a text
 * node, but escape a template delimiter (`<%`, `<?`, `<!--#`, `{{`, `{%`, `${`)
 * the source escaped
 * @returns {string} HTML attribute-safe string
 */
const escapeAttribute = (s, delimiter, minimal) => {
	const quote = delimiter === CC_APOSTROPHE ? CC_APOSTROPHE : CC_QUOTATION_MARK;
	// fast path: native indexOf scans beat any per-character loop
	if (
		!s.includes("&") &&
		!s.includes(quote === CC_APOSTROPHE ? "'" : '"') &&
		(minimal === true
			? !S._escapeTemplateOpeners || templateOpenerCount(s) === 0
			: !s.includes("\u00A0") && !s.includes("\n")) &&
		!s.includes("\r")
	) {
		return s;
	}
	let out = "";
	let last = 0;
	for (let i = 0; i < s.length; i++) {
		// Straight to the next character the switch has a case for.
		ATTRIBUTE_ESCAPE_STOP_REGEXP.lastIndex = i;
		if (!ATTRIBUTE_ESCAPE_STOP_REGEXP.test(s)) break;
		i = ATTRIBUTE_ESCAPE_STOP_REGEXP.lastIndex - 1;
		let rep;
		switch (s.charCodeAt(i)) {
			case CC_AMPERSAND: {
				// §13.2.5.41: a `&` the parser cannot continue into a reference is
				// data - asked of the table, since `&c` names none. The minifier
				// writes it bare; generated markup escapes it.
				if (minimal === true && !startsCharacterReference(s, i, true, true)) {
					continue;
				}
				rep = "&amp;";
				break;
			}
			// Only the delimiter is escaped, so the compare costs a quote, not a
			// character: everything ordinary still falls straight through.
			case CC_QUOTATION_MARK:
				if (quote !== CC_QUOTATION_MARK) continue;
				rep = "&quot;";
				break;
			case CC_APOSTROPHE:
				if (quote !== CC_APOSTROPHE) continue;
				rep = "&#39;";
				break;
			case CC_NO_BREAK_SPACE:
				// WHY: the minifier keeps it literal, so that a value's own spelling
				// does not decide the output: a source writing the character and one
				// writing `&nbsp;` are the same attribute and print as one. Generated
				// markup still escapes it, matching `escapeText` against
				// `_escapeTextContent` on the text side. Both spellings are the same
				// DOM, and the literal is the shorter of the two.
				if (minimal === true) continue;
				rep = "&nbsp;";
				break;
			case CC_LESS_THAN: {
				// Inert to HTML, but a template engine the page goes through next
				// would run a delimiter (`<%`, `<?`, `<!--#`) the source kept escaped.
				const next = s.charCodeAt(i + 1);
				if (
					minimal !== true ||
					!S._escapeTemplateOpeners ||
					(next !== 0x25 &&
						next !== CC_QUESTION_MARK &&
						!s.startsWith("!--#", i + 1))
				) {
					continue;
				}
				rep = "&lt;";
				break;
			}
			case 0x24:
			case CC_LEFT_CURLY_BRACKET: {
				// The same for a `{{`, `{%` or `${` the source kept escaped.
				const c = s.charCodeAt(i);
				const next = s.charCodeAt(i + 1);
				if (
					minimal !== true ||
					!S._escapeTemplateOpeners ||
					!(
						next === CC_LEFT_CURLY_BRACKET ||
						(c === CC_LEFT_CURLY_BRACKET && next === 0x25)
					)
				) {
					continue;
				}
				rep = c === CC_LEFT_CURLY_BRACKET ? "&#123;" : "&#36;";
				break;
			}
			case CC_LF:
				// A quoted value holds a newline as it is; the minifier writes it so.
				if (minimal === true) continue;
				rep = "&#10;";
				break;
			case CC_CR:
				// The input stream turns a raw one into a newline (§13.2.3.5).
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

// cspell:ignore definitionurl malignmark mglyph selectedcontent megamorphic attributeless rowspan imagesizes novalidate maxlength mtext

// WHATWG HTML tree construction (https://html.spec.whatwg.org/multipage/parsing.html#tree-construction)
// on top of tokenize. Scripting is always disabled (webpack is a build tool).

// Namespaces (mirrors swc_html_ast::Namespace)
const NS_HTML = 0;
const NS_MATHML = 1;
const NS_SVG = 2;
// XML elements do not participate in HTML, MathML or SVG tree construction.
// The fourth value fits in the existing two-bit namespace field.
const NS_XML = 3;

/**
 * An element's namespace (Infra §8): its MathML or SVG `Flag` bit, neither for HTML.
 * @type {{ HTML: 0, MathML: 1, SVG: 2, XML: 3 }}
 */
const Namespace = {
	HTML: NS_HTML,
	MathML: NS_MATHML,
	SVG: NS_SVG,
	XML: NS_XML
};

/**
 * AST node `type` discriminators. Numeric for the same reason as the CSS
 * `NodeType`: compact integer `===` dispatch on the tree-construction and
 * visitor-walk hot paths.
 * @type {{ Document: 1, DocumentFragment: 2, Element: 3, Text: 4, Comment: 5, Doctype: 6, ProcessingInstruction: 7, Attribute: 8 }}
 */
const NodeType = {
	Document: 1,
	DocumentFragment: 2,
	Element: 3,
	Text: 4,
	Comment: 5,
	Doctype: 6,
	ProcessingInstruction: 7,
	// An element's attribute, as the DOM's `Attr`: read through the path with a
	// negative id (`Field.attributes`), never visited by the walk.
	Attribute: 8
};

/**
 * The parts of a node read with `field`, `fieldCount` and `fieldNamed`, named
 * as the DOM names them. A single-node field reads as a list of at most one.
 * @type {{ attributes: 1, content: 2, childNodes: 3 }}
 */
const Field = {
	// An element's attributes, a list of `Attribute` nodes.
	attributes: 1,
	// A `<template>`'s content fragment, a single node.
	content: 2,
	// A document's, fragment's or element's children, as the walk visits them.
	childNodes: 3
};

// WHY: struct-of-arrays AST backend. One node is one integer id
// (`HtmlNodeRef`) into the parallel columns below, so there is no per-node
// object and no per-parent children array: shape lives in the four link
// columns, and the only heap references are the payload and attribute side
// arrays. The columns belong to the tree (`S`) and are reused across its
// parses - grown, and shrunk on release only past `SHRINK_CAPACITY` - so a
// steady-state parse allocates almost nothing per node, at the price of a tree
// being valid only until its next parse. Id 0 is reserved so the links can use it as
// null.

// Released columns all share these: growth replaces a column before any write.
const EMPTY_U8 = new Uint8Array(0);
const EMPTY_I32 = new Int32Array(0);

const NS_MASK = 3;
const FLAG_SELF_CLOSING = 4;
const ATTRIBUTE_VALUE_NORMALIZED_BY_DTD = 2;

/**
 * The bits of a node's flags column read with `flag`; an element's namespace is
 * its MathML or SVG bit, neither set for HTML or XML.
 * @type {{ mathml: 1, svg: 2, selfClosing: 4 }}
 */
const Flag = {
	mathml: NS_MATHML,
	svg: NS_SVG,
	selfClosing: FLAG_SELF_CLOSING
};

/**
 * The parts of a node read with `rangeOf` and `textOf`.
 * @type {{ name: 1, value: 2, content: 3, startTag: 4, endTag: 5, publicId: 6, systemId: 7 }}
 */
const Part = {
	// An element's, attribute's, doctype's or processing instruction's name.
	name: 1,
	// An attribute's value, inside its quotes; a text's, comment's or PI's data.
	value: 2,
	// An element's content, between its start and end tags.
	content: 3,
	// An element's start tag, `<` to `>`.
	startTag: 4,
	// An element's end tag, when the source wrote one.
	endTag: 5,
	// A doctype's public identifier, inside its quotes.
	publicId: 6,
	// A doctype's system identifier, inside its quotes.
	systemId: 7
};
// A `<template>` element: `_contentEnds` holds its content-fragment ref
// instead of a raw-text body-end offset (the two never coexist on one node).
const FLAG_HAS_TEMPLATE = 8;
// A `<template shadowrootmode>` kept where it was written, and its host: the
// engine takes it out of the tree, so nothing may move it away from that host.
const FLAG_SHADOW_ROOT = 16;
// The element whose content prints from source, and everything still open around
// it. A flag, not a lookup: the walk asks this of every node.
const FLAG_FOSTER_REGION = 128;

/** @type {(el: HtmlNodeRef) => string} */
const tagNameOf = (el) => T._strings[el];
/** @type {(n: HtmlNodeRef) => string} a text's, comment's or processing instruction's data */
const dataOf = (n) => T._strings[n];

/**
 * @param {HtmlNodeRef} n node
 * @returns {HtmlNodeRef} its first child (0 = none)
 */
const firstChild = (n) => T._firstChildren[n];

/**
 * The cursor slot for `n`'s children, claimed afresh when it holds another
 * node's or an earlier epoch's reads.
 * @param {HtmlNodeRef} n node
 * @returns {number} the slot
 */
const cursorSlot = (n) => {
	const slot = n & (CURSOR_SLOTS - 1);
	if (
		S._cursorEpochs[slot] !== S._cursorEpoch ||
		S._cursorParents[slot] !== n
	) {
		S._cursorEpochs[slot] = S._cursorEpoch;
		S._cursorParents[slot] = n;
		S._cursorIndexes[slot] = 0;
		S._cursorChildren[slot] = T._firstChildren[n];
		S._cursorCounts[slot] = -1;
	}
	return slot;
};
/**
 * @param {HtmlNodeRef} n node
 * @returns {HtmlNodeRef} its next sibling (0 = none)
 */
const nextSibling = (n) => T._nextSiblings[n];
/**
 * @param {HtmlNodeRef} n node
 * @returns {HtmlNodeRef} its parent (0 = none; a `<template>`'s content links to its fragment)
 */
const parentOf = (n) => T._parents[n];
// A `<template>`'s content-fragment ref (in the shared `_contentEnds` slot),
// or 0 when `el` is not a template - the tree builder's spec "template contents".
/** @type {(el: HtmlNodeRef) => HtmlDocumentFragment} */
const templateContentOf = (el) =>
	(T._flags[el] & FLAG_HAS_TEMPLATE) !== 0 ? T._contentEnds[el] : 0;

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
 * The namespace an element is in, as a `Namespace` value.
 * @param {HtmlNodeRef} el element
 * @returns {number} its namespace
 * @experimental exposed as `webpack.html.syntax.parser.namespaceOf`; unstable API
 */
const namespaceOf = (el) => T._flags[el] & NS_MASK;

/**
 * Whether a span reads as HTML vocabulary rather than as another language's
 * text: an attribute name or list token starts with an ASCII letter, `_` or
 * `-`, and no delimiter a template engine wraps a statement in appears in it.
 * @param {string} text the string holding the span
 * @param {number} start first index
 * @param {number} end index after the last
 * @returns {boolean} true when the span is a word
 */
const isWordSpan = (text, start, end) => {
	const first = text.charCodeAt(start);
	if (
		!(first >= 0x61 && first <= 0x7a) &&
		!(first >= 0x41 && first <= 0x5a) &&
		first !== 0x5f &&
		first !== 0x2d
	) {
		return false;
	}
	for (let i = start + 1; i < end; i++) {
		const c = text.charCodeAt(i);
		if (c === 0x7b || c === 0x7d || c === 0x3c || c === 0x3e) return false;
	}
	return true;
};

/** @type {(i: number) => string} */
const attrValueOf = (i) => {
	const v = T._attrValues[i];
	return v !== null
		? v
		: S._input.slice(T._attrValueStarts[i], T._attrValueEnds[i]);
};

/**
 * Source text with its line ends as the input stream hands them to the
 * tokenizer (§13.2.3.5): a CR, with a LF after it or alone, is a LF.
 * @param {string} text the text as written
 * @returns {string} it with every line end a LF
 */
const normalizeLineEnds = (text) =>
	S.inputHasCr && text.includes("\r") ? text.replace(/\r\n?/g, "\n") : text;

/**
 * An attribute's value as the element is handed it. The tree construction
 * matches values the tokenizer has already resolved references in, so how one
 * is spelled must not decide which branch a token takes.
 * @param {number} i the attribute
 * @returns {string} the value with its character references resolved
 */
const attrValueDecoded = (i) =>
	S._xmlMode
		? xmlAttributeValue(i)
		: decodeEntities(normalizeLineEnds(attrValueOf(i)), true);

/**
 * Where an attribute ends: past its value's closing quote, or its name when
 * it has no value.
 * @param {number} i the attribute
 * @returns {number} its end offset
 */
const attrEnd = (i) => {
	const valueStart = T._attrValueStarts[i];
	if (valueStart === -1) return T._attrNameEnds[i];
	const valueEnd = T._attrValueEnds[i];
	const quote = S._input.charCodeAt(valueStart - 1);
	return quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE
		? valueEnd + 1
		: valueEnd;
};

/**
 * Where the end tag the source wrote for an element starts, read back off its
 * range: an element's end spans the end tag naming it, so that tag is the
 * last thing in it.
 * @param {HtmlNodeRef} n element
 * @returns {number} the offset of its end tag's `<`, -1 when the source left it out
 */
const endTagStart = (n) => {
	const end = T._ends[n];
	if (end === 0 || S._input.charCodeAt(end - 1) !== 62) return -1;
	let i = end - 2;
	for (;;) {
		// Past the start, `charCodeAt` reads NaN, which ends the walk too.
		const c = S._input.charCodeAt(i);
		if (c !== 0x20 && c !== 0x09 && c !== 0x0a && c !== 0x0c && c !== 0x0d) {
			break;
		}
		i--;
	}
	const name = tagNameOf(n);
	const nameEnd = i + 1;
	const nameStart = nameEnd - name.length;
	return nameStart >= 2 &&
		S._input.charCodeAt(nameStart - 1) === 47 &&
		S._input.charCodeAt(nameStart - 2) === 60 &&
		(S._xmlMode
			? S._input.slice(nameStart, nameEnd) === name
			: name.includes("\uFFFD")
				? // the tokenizer read a U+0000 in the name as U+FFFD
					asciiLowercase(
						S._input.slice(nameStart, nameEnd).replace(/\0/g, "\uFFFD")
					) === name
				: rangeAsciiCaseInsensitiveMatch(S._input, nameStart, nameEnd, name))
		? nameStart - 2
		: -1;
};

/**
 * Whether the source spells an element's name exactly as the tree holds it, as
 * nearly every tag does: one builtin call, where a fold loops over the name.
 * @param {HtmlNodeRef} n element
 * @returns {boolean} true when it does
 */
const spellsStoredName = (n) => {
	const nameStart = T._starts[n] + 1;
	const stored = T._strings[n];
	return (
		stored.length === T._nameEnds[n] - nameStart &&
		S._input.startsWith(stored, nameStart)
	);
};

/**
 * Whether the source wrote this element's start tag: a parser-inserted one
 * borrows another token's offsets, so its written name does not match.
 * @param {HtmlNodeRef} n element
 * @returns {boolean} whether its start tag is in the source
 */
const hasSourceTag = (n) => {
	// The source spelling the stored name exactly is a yes without a fold. Else
	// fold in place, no slice; an adjusted foreign name (`foreignObject`) carries
	// upper case the fold cannot match, so a miss falls back to the old compare.
	if (spellsStoredName(n)) return true;
	const start = T._starts[n];
	const nameEnd = T._nameEnds[n];
	const stored = T._strings[n];
	return (
		rangeAsciiCaseInsensitiveMatch(S._input, start + 1, nameEnd, stored) ||
		S._input
			.slice(start + 1, nameEnd)
			.replace(/\0/g, "\uFFFD")
			.toLowerCase() === stored.toLowerCase()
	);
};

/**
 * @param {HtmlNodeRef} n element
 * @returns {string} its start tag as written, `""` when the parser inserted it
 */
const openTagOf = (n) =>
	hasSourceTag(n) ? S._input.slice(T._starts[n], T._tagEnds[n]) : "";

// The end tags and attribute openings printed so far, by name: a document writes
// the same few over and over. Both stop growing at `AFFIX_LIMIT` names.
/** @type {Map<string, string>} */
const endTags = new Map();
/** @type {Map<string, string>} */
const attributeOpenings = new Map();
const AFFIX_LIMIT = 512;

/**
 * @param {Map<string, string>} known the spellings kept
 * @param {string} name the name
 * @param {string} text its spelling
 * @returns {string} the spelling
 */
const keepAffix = (known, name, text) => {
	// V8 copies a slice under 13 characters, so a short one pins no source.
	if (name.length < 13 && known.size < AFFIX_LIMIT) known.set(name, text);
	return text;
};

/**
 * @param {string} name an element's name
 * @returns {string} its end tag
 */
const endTagFor = (name) => {
	const known = endTags.get(name);
	return known === undefined ? keepAffix(endTags, name, `</${name}>`) : known;
};

/**
 * @param {string} name an attribute's name
 * @returns {string} what a start tag writes ahead of its value, from the space before the name to the `=`
 */
const attributeOpening = (name) => {
	const known = attributeOpenings.get(name);
	return known === undefined
		? keepAffix(attributeOpenings, name, ` ${name}=`)
		: known;
};

/**
 * Generated from the start tag's own name (exact source casing, so foreign
 * camelCase holds), since an omitted optional end tag serializes the same.
 * @param {HtmlNodeRef} n element
 * @returns {string} its end tag, `""` when the parser inserted it
 */
const closeTagOf = (n) => {
	if (S._staleTags !== null) settleTag(n);
	const nameEnd = T._nameEnds[n];
	return nameEnd === 0 ? "" : `</${S._input.slice(T._starts[n] + 1, nameEnd)}>`;
};

// Scalar position reads for the parser, printer and plugins, which must not
// allocate the arrays the path's `range`, `loc` and `rangeOf` return.
/** @type {(n: HtmlNodeRef) => number} where a node or attribute starts */
const startOf = (n) => (n < 0 ? T._attrNameStarts[-n] : T._starts[n]);
/** @type {(n: HtmlNodeRef) => number} where a node or attribute ends */
const endOf = (n) => (n < 0 ? attrEnd(-n) : T._ends[n]);
/** @type {(n: HtmlNodeRef) => number} where an element's tag name ends (0 for a parser-inserted tag) */
const nameEndOf = (n) => T._nameEnds[n];
/** @type {(n: HtmlNodeRef) => number} where an element's opening tag ends */
const contentStartOf = (n) => T._tagEnds[n];

/** @type {(n: HtmlNodeRef) => number} how many attributes an element has */
const attributeCountOf = (n) => {
	const ids = S._attrRuns === null ? undefined : S._attrRuns.get(n);
	return ids === undefined ? T._attrCounts[n] : ids.length;
};

/** @type {(i: number, n: HtmlNodeRef) => number} an element's i-th attribute id */
const attributeAt = (i, n) => {
	const ids = S._attrRuns === null ? undefined : S._attrRuns.get(n);
	return ids === undefined ? T._attrStarts[n] + i : ids[i];
};

/** @type {(name: string, n: HtmlNodeRef) => number} an element's attribute id by name (0 = none) */
const findAttribute = (name, n) => {
	if (S._attrRuns === null) {
		return findAttr(T._attrStarts[n], T._attrCounts[n], name);
	}
	for (const id of attributeIds(n)) if (T._attrNames[id] === name) return id;
	return 0;
};

/** @type {(i: number) => string} an attribute's name */
const attrNameOf = (i) => T._attrNames[i];

/**
 * An element's attributes as objects, raw values and offsets included: what
 * the printer reads where it compares or reorders them.
 * @param {HtmlNodeRef} n element
 * @returns {HtmlAttribute[]} its attributes
 * @experimental exposed as `webpack.html.syntax.parser.attributeList`; unstable API
 */
const attributeList = (n) => {
	/** @type {HtmlAttribute[]} */
	const out = [];
	const ids = S._attrRuns === null ? undefined : S._attrRuns.get(n);
	const start = T._attrStarts[n];
	const count = ids === undefined ? T._attrCounts[n] : ids.length;
	for (let k = 0; k < count; k++) {
		const i = ids === undefined ? start + k : ids[k];
		out.push({
			name: T._attrNames[i],
			value: attrValueOf(i),
			serializedName: attrSerializedName(i),
			nameStart: T._attrNameStarts[i],
			nameEnd: T._attrNameEnds[i],
			valueStart: T._attrValueStarts[i],
			valueEnd: T._attrValueEnds[i]
		});
	}
	return out;
};

// Linear name lookup in a run - attribute lists are short, a loop beats a Map.
/** @type {(start: number, count: number, name: string) => number} */
const findAttr = (start, count, name) => {
	for (let i = start; i < start + count; i++) {
		if (T._attrNames[i] === name) return i;
	}
	return 0;
};

// Derived html5lib serializer name: a `FOREIGN_ATTR_NS`-adjusted attribute is
// flagged and keyed by its name, a camelCase-adjusted one carries an uppercase
// letter and serializes as itself, and everything else is the plain name.
/** @type {(i: number) => string | undefined} */
const attrSerializedName = (i) => {
	if ((T._attrFlags[i] & 1) !== 0) return FOREIGN_ATTR_NS[T._attrNames[i]];
	const name = T._attrNames[i];
	return /[A-Z]/.test(name) ? name : undefined;
};

// WHY: the columns grow to the largest document parsed and are shrunk on
// release above this capacity, so one pathological file cannot pin tens of MB
// for the process lifetime. Strictly above: `growNodeColumns` clamps a doubling
// to exactly this capacity, so releasing at it re-allocates every column again.
const SHRINK_CAPACITY = 65536;

/**
 * Only growth during a parse copies old entries. The initial reservation
 * starts with an empty tree even when a smaller buffer survived the last run.
 * @param {Int32Array} previous old column
 * @param {number} capacity new capacity
 * @param {boolean=} initial whether the tree is empty
 * @returns {typeof EMPTY_I32} the resized column
 */
const growIntColumn = (previous, capacity, initial) => {
	const column = new Int32Array(capacity);
	if (!initial) column.set(previous);
	return column;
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
	T._attrNameStarts = growIntColumn(T._attrNameStarts, cap, exact);
	T._attrNameEnds = growIntColumn(T._attrNameEnds, cap, exact);
	T._attrValueStarts = growIntColumn(T._attrValueStarts, cap, exact);
	T._attrValueEnds = growIntColumn(T._attrValueEnds, cap, exact);
	const fl = new Uint8Array(cap);
	if (!exact) fl.set(T._attrFlags);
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
		if (cap > SHRINK_CAPACITY) {
			// Past it, only what the nodes per character so far predict is reserved,
			// an eighth over: the release frees the columns either way.
			cap =
				need <= SHRINK_CAPACITY
					? SHRINK_CAPACITY
					: S.tokenEnd <= 0
						? cap
						: Math.min(
								cap,
								Math.ceil(
									need * Math.max(1, S._input.length / S.tokenEnd) * 1.125
								)
							);
		}
	}
	const ty = new Uint8Array(cap);
	if (!exact) ty.set(T._types);
	T._types = ty;
	const fl = new Uint8Array(cap);
	if (!exact) fl.set(T._flags);
	T._flags = fl;
	T._starts = growIntColumn(T._starts, cap, exact);
	T._ends = growIntColumn(T._ends, cap, exact);
	T._tagEnds = growIntColumn(T._tagEnds, cap, exact);
	T._nameEnds = growIntColumn(T._nameEnds, cap, exact);
	T._contentEnds = growIntColumn(T._contentEnds, cap, exact);
	T._parents = growIntColumn(T._parents, cap, exact);
	T._firstChildren = growIntColumn(T._firstChildren, cap, exact);
	T._lastChildren = growIntColumn(T._lastChildren, cap, exact);
	T._nextSiblings = growIntColumn(T._nextSiblings, cap, exact);
	T._attrStarts = growIntColumn(T._attrStarts, cap, exact);
	T._attrCounts = growIntColumn(T._attrCounts, cap, exact);
	// Fill once so per-node writes never grow the backing store.
	const filled = T._strings.length;
	T._strings.length = cap;
	T._strings.fill("", filled);
	T._nodeCapacity = cap;
	if (S._ordinalCount !== 0 && S._ordinals.length < cap) {
		S._ordinals = growIntColumn(S._ordinals, cap);
	}
};

// How many `<` stand between two looks at whether a document is dense.
const SPARSE_MARKUP_LIMIT = 512;

/** @type {(type: number, start: number, end: number) => HtmlNodeRef} */
// Leave type-specific columns to their constructors. Elements initialize
// their tag and attribute ranges, comments their link to the next comment.
const makeNode = (type, start, end) => {
	const columns = T;
	const i = ++columns._nodeCount;
	if (i >= columns._nodeCapacity) growNodeColumns(i + 1);
	if (S._ordinalCount !== 0) S._ordinals[i] = ++S._ordinalCount;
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
	// Comments have no element content span. Link them in allocation order
	// in that slot, so a plugin can visit just the comments, even in templates.
	// A walk that recycles ids never needs these links.
	if (S._sourceTree) {
		if (S._lastComment === 0) S._firstComment = i;
		else T._contentEnds[S._lastComment] = i;
		T._contentEnds[i] = 0;
		S._lastComment = i;
	}
	T._strings[i] = data;
	return i;
};

/**
 * Clear references and counts once between parses. A direct parse keeps its
 * tree until the next one starts. A processor releases it as the walk ends.
 * @param {boolean} release whether to discard oversized buffers
 */
const resetColumns = (release) => {
	S._ordinalCount = 0;
	S._firstComment = 0;
	S._lastComment = 0;
	if (S._xmlAttributeValues.length !== 0) S._xmlAttributeValues.length = 0;
	S._leadingWhitespace = undefined;
	// Overwrite the used prefix in place. On release,
	// discard oversized arrays along with their typed columns.
	if (release && T._strings.length > SHRINK_CAPACITY) {
		T._strings.length = 0;
	} else if (T._nodeCount !== 0 || T._nodeHighWater !== 0) {
		const written =
			T._nodeCount > T._nodeHighWater ? T._nodeCount : T._nodeHighWater;
		const usedNodes = Math.min(written, T._strings.length - 1);
		T._strings.fill("", 0, usedNodes + 1);
	}
	if (release && T._attrNames.length > SHRINK_CAPACITY) {
		T._attrNames.length = 0;
		T._attrValues.length = 0;
	} else if (T._attrCount !== 0) {
		const usedAttrs = Math.min(T._attrCount, T._attrNames.length - 1);
		T._attrNames.fill("", 0, usedAttrs + 1);
		T._attrValues.fill(null, 0, usedAttrs + 1);
	}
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

/**
 * Reserve columns for a new tree. Appended fragments grow the existing
 * columns on demand and never scan the original document to size them.
 * @param {string} input input document
 * @param {boolean} skipText whether to omit text nodes
 */
const prepareColumns = (input, skipText) => {
	if (T._nodeCount !== 0 || T._attrCount !== 0) resetColumns(false);
	// WHY: pre-size the columns from the input length. A document past
	// `SHRINK_CAPACITY` re-enters with released columns, and the doubling
	// cascade would re-allocate and copy every one of them several times per
	// parse. The densest realistic HTML runs about 12 bytes per node and 50 per
	// attribute, so `len/12` and `len/48` reach the final capacity in one
	// allocation, a sparser document over-allocates scratch the release frees,
	// and doubling stays as the net under a short estimate. `skip.text`, which
	// `HtmlParser` uses, drops roughly half the nodes and so estimates `len/24`;
	// attributes are untouched by it.
	let nodeEstimate = (input.length / (skipText ? 24 : 12)) | 0;
	let attrEstimate = (input.length / 48) | 0;
	// A long inline script, comment or SVG path has very few markup delimiters, so
	// estimating columns from its byte length wastes memory. Probe only until the
	// document proves dense; `indexOf` skips the long spans natively.
	if (
		nodeEstimate > (T._nodeCapacity || 4096) ||
		attrEstimate > (T._attrCapacity || 4096)
	) {
		let markupCount = 0;
		let searchFrom = 0;
		let sparse = true;
		for (;;) {
			const next = input.indexOf("<", searchFrom);
			if (next < 0) break;
			markupCount++;
			searchFrom = next + 1;
			// A `<` opens one tag or comment and one text after it at most: dense
			// once two nodes for each, at the rate so far, fill half the estimate.
			if (
				markupCount % SPARSE_MARKUP_LIMIT === 0 &&
				(markupCount / searchFrom) * input.length * 4 > nodeEstimate
			) {
				sparse = false;
				break;
			}
		}
		if (sparse) {
			nodeEstimate = Math.min(nodeEstimate, markupCount * 2 + 16);
			attrEstimate = Math.min(attrEstimate, markupCount * 8 + 16);
		}
	}
	if (S._streamEligible && nodeEstimate > STREAM_CAPACITY) {
		// Streaming recycles node ids, so a document past the threshold peaks at
		// the activation point plus a batch of headroom rather than at the whole
		// estimate. Attributes are not recycled, so their estimate stands.
		nodeEstimate = STREAM_CAPACITY;
	}
	if (nodeEstimate > T._nodeCapacity) {
		growNodeColumns(nodeEstimate, true);
	}
	if (attrEstimate > T._attrCapacity) {
		growAttrColumns(attrEstimate, true);
	}
};

// Drop the references a completed walk no longer needs.
const releaseColumns = () => {
	resetColumns(true);
	// The foreign-content cache holds the parse's input and types column too.
	xmlForeignCache.clear();
	xmlNamespaceCache.clear();
	xmlForeignCacheTree = undefined;
	xmlForeignCacheInput = undefined;
	// The printer's sort buffers grew to the widest tag and longest token list
	// this document held; dropping them keeps one page off the module forever.
	if (S._sortOrderScratch.length !== 0) S._sortOrderScratch.length = 0;
	if (S._droppedTextScratch.length !== 0) S._droppedTextScratch.length = 0;
	if (S._sortKeyScratch.length !== 0) S._sortKeyScratch.length = 0;
	if (S._tokenSpanStarts.length !== 0) S._tokenSpanStarts.length = 0;
	if (S._tokenSpanEnds.length !== 0) S._tokenSpanEnds.length = 0;
	if (S._tokenSpanKeys.length !== 0) S._tokenSpanKeys.length = 0;
	S._input = "";
	S._locConverter = undefined;
	// An XML document's declared entities and attribute defaults are its text.
	S._xmlEntities = null;
	S._xmlAttributeDeclarations = null;
	S._xmlMarkupEntities = null;
	// The last token's text is a slice of the input, which it would keep alive.
	S._tok.name = "";
	S._tok.data = "";
	S._tok.publicId = null;
	S._tok.systemId = null;
	if (T._nodeCapacity > SHRINK_CAPACITY) {
		T._nodeCapacity = 0;
		T._types = EMPTY_U8;
		T._flags = EMPTY_U8;
		T._starts = EMPTY_I32;
		T._ends = EMPTY_I32;
		T._tagEnds = EMPTY_I32;
		T._nameEnds = EMPTY_I32;
		T._contentEnds = EMPTY_I32;
		T._parents = EMPTY_I32;
		T._firstChildren = EMPTY_I32;
		T._lastChildren = EMPTY_I32;
		T._nextSiblings = EMPTY_I32;
		T._attrStarts = EMPTY_I32;
		T._attrCounts = EMPTY_I32;
		S._ordinals = EMPTY_I32;
	}
	if (T._attrCapacity > SHRINK_CAPACITY) {
		T._attrCapacity = 0;
		T._attrNameStarts = EMPTY_I32;
		T._attrNameEnds = EMPTY_I32;
		T._attrValueStarts = EMPTY_I32;
		T._attrValueEnds = EMPTY_I32;
		T._attrFlags = EMPTY_U8;
	}
};
const TOKEN_EOF = 6;

/**
 * Hoisted so the many `open.some(...)` "is there an open HTML `<template>`?"
 * checks reuse one predicate instead of allocating an arrow per call.
 * @param {HtmlElement} e element to test
 * @returns {boolean} true for an HTML `<template>` element
 */
const isHtmlTemplateEl = (e) =>
	tagNameOf(e) === "template" && namespaceOf(e) === NS_HTML;

/**
 * @param {string} s text to test
 * @returns {boolean} true when the text starts with HTML whitespace
 */
const startsWithAsciiWhitespace = (s) =>
	s !== "" && isAsciiWhitespace(s.charCodeAt(0));

/**
 * @param {string} s text to test
 * @returns {boolean} true when the text is HTML whitespace only
 */
const isAllAsciiWhitespace = (s) => {
	for (let i = 0; i < s.length; i++) {
		const c = s.charCodeAt(i);
		// Spaces and line feeds, which most of it is, are told without a call.
		if (c !== CC_SPACE && c !== CC_LF && !isAsciiWhitespace(c)) return false;
	}
	return true;
};

// A whitespace run the printer can shorten: two of them in a row, or a lone one
// that is not already a space.
const COLLAPSIBLE_WHITESPACE_REGEXP = /[\t\n\f\r]|[ ][ ]/;

/**
 * Collapse every run of HTML whitespace to one space - never remove one:
 * `a <b>c</b>` and `a<b>c</b>` render differently.
 * @param {string} s text data
 * @returns {string} the collapsed text
 */
const collapseWhitespaceRuns = (s) => {
	// Most text collapses to itself, and one scan answers that before the walk
	// below reaches its first run.
	if (!COLLAPSIBLE_WHITESPACE_REGEXP.test(s)) return s;
	let out = "";
	let last = 0;
	let run = -1;
	for (let i = 0; i <= s.length; i++) {
		const c = i === s.length ? 0 : s.charCodeAt(i);
		const isAsciiWhitespace =
			c === 0x09 || c === 0x0a || c === 0x0c || c === 0x0d || c === 0x20;
		if (isAsciiWhitespace) {
			if (run === -1) run = i;
			continue;
		}
		// A one-character run is already a single space unless it is a tab or a
		// newline, which still print shorter as one.
		if (run !== -1 && (i - run > 1 || s.charCodeAt(run) !== 0x20)) {
			out += `${s.slice(last, run)} `;
			last = i;
		}
		run = -1;
	}
	// The test above found a run this rewrote, so `out` is never empty here.
	return out + s.slice(last);
};

const SHELL_END_HTML = 1;
const SHELL_END_HEAD = 2;
const SHELL_END_BODY = 4;

/**
 * @param {number} code Unicode code point
 * @returns {boolean} whether XML 1.0 permits the character
 */
const isXmlChar = (code) =>
	code === CC_TAB ||
	code === CC_LF ||
	code === CC_CR ||
	(code >= 0x20 && code <= 0xd7ff) ||
	(code >= 0xe000 && code <= 0xfffd) ||
	(code >= 0x10000 && code <= 0x10ffff);
// An `&` opening no well-formed reference (§4.1, a `Name` per §2.3), which a
// strict parser refuses. One class per part, surrogates read per code unit, so
// a long name never backtracks; the decoder kept it as text, so it is escaped.
const XML_BARE_AMPERSAND_REGEXP =
	/&(?!(?:#(?:x[\da-fA-F]+|\d+)|[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u2070-\u218F\u2C00-\u2FEF\u3001-\uDB7F\uF900-\uFDCF\uFDF0-\uFFFD\u200C-\u200D][-.0-9:A-Z_a-z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u203F\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uDFFF\uF900-\uFDCF\uFDF0-\uFFFD\u200C-\u200D]*);)/;
// WHY: §3.3.3 normalizes each literal whitespace character of an attribute value
// to a space after §2.11 has folded CRLF, so a CRLF is one space; replacement
// text of an entity is already folded, so there each character counts alone.
const XML_ATTRIBUTE_LINE_END_REGEXP = /\r\n?|[\t\n]/g;
// What `decodeXmlAttribute` and `escapeXmlAttribute` act on, so a value
// holding none of it is returned as is
const XML_ATTRIBUTE_DECODED_REGEXP = /[&\t\n\r]/;
const XML_TEXT_ESCAPED_REGEXP = /[&<>\r]/;
const XML_ATTRIBUTE_DOUBLE_QUOTED_REGEXP = /[&<"\t\n\r]/;
const XML_ATTRIBUTE_SINGLE_QUOTED_REGEXP = /[&<'\t\n\r]/;
const XML_WHITESPACE_REGEXP = /[\t\n\r]/g;
// Entities an entity may name before the rest is left as written.
const XML_ENTITY_DEPTH_LIMIT = 16;

const XML_VALUE_PAGE_BITS = 6;

/**
 * Whether a code unit ends the name of an entity reference, which is read as
 * leniently as one is declared: a delimiter of the markup around a reference,
 * or white space as a regular expression's `\s` has it.
 * @param {number} cc code unit
 * @returns {boolean} true when the name of a reference cannot hold it
 */
const endsXmlReferenceName = (cc) =>
	cc > CC_GREATER_THAN
		? cc >= CC_NO_BREAK_SPACE &&
			(cc === CC_NO_BREAK_SPACE ||
				cc === 0x1680 ||
				(cc >= 0x2000 && cc <= 0x200a) ||
				cc === 0x2028 ||
				cc === 0x2029 ||
				cc === 0x202f ||
				cc === 0x205f ||
				cc === 0x3000 ||
				cc === 0xfeff)
		: cc === CC_SEMICOLON ||
			cc === CC_AMPERSAND ||
			cc === CC_NUMBER_SIGN ||
			cc === CC_LESS_THAN ||
			cc === CC_GREATER_THAN ||
			cc === CC_QUOTATION_MARK ||
			cc === CC_APOSTROPHE ||
			cc === CC_EQUALS ||
			cc === CC_SOLIDUS ||
			cc === 0x25 /* % */ ||
			cc === CC_SPACE ||
			(cc >= CC_TAB && cc <= CC_CR);

/**
 * What a predefined entity (§4.6) stands for. It is matched where it is written,
 * so the commonest references cost no name string and no lookup by one.
 * @param {string} value text
 * @param {number} start offset of the name of a reference
 * @param {number} end offset past the name
 * @returns {string | undefined} the character, undefined for any other name
 */
const xmlPredefinedEntity = (value, start, end) => {
	switch (end - start) {
		case 2:
			if (value.charCodeAt(start + 1) === 0x74 /* t */) {
				const first = value.charCodeAt(start);
				if (first === 0x6c /* l */) return "<";
				if (first === 0x67 /* g */) return ">";
			}
			return undefined;
		case 3:
			return value.startsWith("amp", start) ? "&" : undefined;
		case 4:
			if (value.startsWith("quot", start)) return '"';
			return value.startsWith("apos", start) ? "'" : undefined;
		default:
			return undefined;
	}
};

/**
 * The memo of what entities decode to that a reference may use: only one
 * outside any other entity, read while the parse runs.
 * @param {boolean} attribute whether the reference is in an attribute value
 * @returns {Map<string, { text: string, cost: number }> | null} that memo, null when none applies
 */
const xmlEntityMemo = (attribute) => {
	if (!S._xmlEntityMemoOpen || S._xmlEntityStack.length !== 0) return null;
	if (attribute) {
		if (S._xmlAttributeEntityMemo === null) {
			S._xmlAttributeEntityMemo = new Map();
		}
		return S._xmlAttributeEntityMemo;
	}
	if (S._xmlTextEntityMemo === null) S._xmlTextEntityMemo = new Map();
	return S._xmlTextEntityMemo;
};

/**
 * Resolve character and entity references (§4.4): the five predefined names,
 * and the internal general entities the document's DTD declared. Which other
 * names resolve is up to that DTD.
 * @param {string} value source text, its line ends already folded
 * @param {boolean} attribute whether `value` is (part of) an attribute value
 * @returns {string} decoded text
 */
const decodeXmlReferences = (value, attribute) => {
	// WHY: a scan of the three reference forms, as `decodeEntities` reads HTML's,
	// so a reference pays no regex machinery, match object or callback. A text
	// whose references all stay as written is returned as it came.
	const len = value.length;
	let out = "";
	let last = 0;
	for (
		let amp = value.indexOf("&");
		amp !== -1;
		amp = value.indexOf("&", amp + 1)
	) {
		// A character reference accumulates during the digit scan, saturating
		// above the code point range, where every value decodes alike.
		let code = -1;
		let start = amp + 1;
		let end = start;
		// Past the end reads as NUL, which no reference form takes.
		let cc = end < len ? value.charCodeAt(end) : 0;
		if (cc !== CC_NUMBER_SIGN) {
			while (end < len && !endsXmlReferenceName(value.charCodeAt(end))) {
				end++;
			}
		} else if (end + 1 < len && value.charCodeAt(end + 1) === 0x78 /* x */) {
			start = end += 2;
			code = 0;
			while (end < len && isAsciiHexDigit((cc = value.charCodeAt(end)))) {
				code = code * 16 + (cc <= 0x39 ? cc - 0x30 : (cc | 0x20) - 0x57);
				if (code > 0x10ffff) code = 0x110000;
				end++;
			}
		} else {
			start = ++end;
			code = 0;
			while (end < len && isAsciiDigit((cc = value.charCodeAt(end)))) {
				code = code * 10 + (cc - 0x30);
				if (code > 0x10ffff) code = 0x110000;
				end++;
			}
		}
		// Without digits or a name, or without its `;`, the `&` opens no reference.
		if (
			end === start ||
			end === len ||
			value.charCodeAt(end) !== CC_SEMICOLON
		) {
			continue;
		}
		/** @type {string | undefined} */
		let decoded;
		if (code !== -1) {
			decoded = isXmlChar(code) ? String.fromCodePoint(code) : "\uFFFD";
		} else {
			decoded = xmlPredefinedEntity(value, start, end);
			if (decoded === undefined) {
				const name = value.slice(start, end);
				const memo = xmlEntityMemo(attribute);
				const known = memo === null ? undefined : memo.get(name);
				if (known !== undefined && S._xmlExpansionBudget >= known.cost) {
					S._xmlExpansionBudget -= known.cost;
					decoded = known.text;
				} else {
					const replacement =
						S._xmlEntities === null ? undefined : S._xmlEntities.get(name);
					// An undeclared or recursive entity, or one past the limits, stays as written.
					if (
						replacement === undefined ||
						S._xmlEntityStack.length >= XML_ENTITY_DEPTH_LIMIT ||
						S._xmlEntityStack.includes(name) ||
						S._xmlExpansionBudget < replacement.length
					) {
						continue;
					}
					const budget = S._xmlExpansionBudget;
					S._xmlExpansionBudget -= replacement.length;
					S._xmlEntityStack.push(name);
					const text = attribute
						? replacement.replace(XML_WHITESPACE_REGEXP, " ")
						: replacement;
					decoded = text.includes("&")
						? decodeXmlReferences(text, attribute)
						: text;
					S._xmlEntityStack.pop();
					if (memo !== null) {
						memo.set(name, {
							text: decoded,
							cost: budget - S._xmlExpansionBudget
						});
					}
				}
			}
		}
		out += value.slice(last, amp);
		out += decoded;
		last = end + 1;
		amp = end;
	}
	return last === 0 ? value : out + value.slice(last);
};

/**
 * An attribute value as §3.3.3 normalizes a CDATA one: literal whitespace
 * becomes a space, then references are resolved.
 * @param {string} value the value as written
 * @returns {string} normalized value
 */
const decodeXmlAttribute = (value) => {
	// Most values hold nothing to normalize or resolve.
	if (XML_ATTRIBUTE_DECODED_REGEXP.test(value)) {
		const spaced = value.replace(XML_ATTRIBUTE_LINE_END_REGEXP, " ");
		return spaced.includes("&") ? decodeXmlReferences(spaced, true) : spaced;
	}
	return value;
};

/**
 * @param {number} i attribute index
 * @param {string} value its normalized XML value
 * @returns {void}
 */
const setXmlAttributeValue = (i, value) => {
	const page = i >> XML_VALUE_PAGE_BITS;
	// The page list grows by appending, so it stays packed whichever id comes first.
	while (S._xmlAttributeValues.length <= page) {
		S._xmlAttributeValues.push(undefined);
	}
	let values = S._xmlAttributeValues[page];
	if (values === undefined) {
		// An id not set yet reads as `undefined`, which is what a hole reads as.
		values = /** @type {(string | undefined)[]} */ (
			// eslint-disable-next-line unicorn/no-new-array
			new Array(1 << XML_VALUE_PAGE_BITS)
		);
		S._xmlAttributeValues[page] = values;
	}
	values[i & ((1 << XML_VALUE_PAGE_BITS) - 1)] = value;
};

/**
 * @param {number} i attribute index
 * @returns {string} its normalized XML value, without spending the expansion budget again
 */
const xmlAttributeValue = (i) => {
	const page = i >> XML_VALUE_PAGE_BITS;
	const values =
		page < S._xmlAttributeValues.length
			? S._xmlAttributeValues[page]
			: undefined;
	const known =
		values === undefined
			? undefined
			: values[i & ((1 << XML_VALUE_PAGE_BITS) - 1)];
	if (known !== undefined) return known;
	const raw = attrValueOf(i);
	// Nothing to normalize or resolve reads the same every time, so is not stored.
	if (!XML_ATTRIBUTE_DECODED_REGEXP.test(raw)) return raw;
	const value = decodeXmlAttribute(raw);
	setXmlAttributeValue(i, value);
	return value;
};

/**
 * Escape text for XML content (§2.4): `&`, `<` and `>`, and a CR, which §2.11
 * would otherwise read back as a LF. Only a `]]>` needs its `>` escaped, but a
 * bare one costs gzip what it saves raw where the text also spells `&lt;`.
 * @param {string} data decoded text
 * @param {boolean=} escapeGreaterThan whether every `>` needs a reference, rather than only the one ending `]]>` (default true)
 * @returns {string} the text as character data
 */
const escapeXmlText = (data, escapeGreaterThan = true) => {
	// Most text holds nothing to escape: one scan then spares four replacements.
	if (!XML_TEXT_ESCAPED_REGEXP.test(data)) return data;
	const escaped = data.replace(/&/g, "&amp;").replace(/</g, "&lt;");
	return (
		escapeGreaterThan
			? escaped.replace(/>/g, "&gt;")
			: escaped.replace(/]]>/g, "]]&gt;")
	).replace(/\r/g, "&#13;");
};

/**
 * Whether XML text or an attribute value, as written in its source, may be
 * written back unchanged: no `<` and every `&` opening a reference (§4.1).
 * @example
 * isXmlWellFormedText("a &amp; b"); // true
 * isXmlWellFormedText("&undeclared;"); // true: a reference, declared or not
 * isXmlWellFormedText("a & b"); // false: a strict parser refuses the bare `&`
 * @param {string} raw the text or attribute value as written
 * @returns {boolean} true when it is well-formed as written
 */
const isXmlWellFormedText = (raw) =>
	!raw.includes("<") && !XML_BARE_AMPERSAND_REGEXP.test(raw);

/**
 * Escape an attribute value for XML (§3.1): `&`, `<` and the delimiter, plus the
 * whitespace §3.3.3 would otherwise normalize to a space.
 * @param {string} value decoded value
 * @param {string} quote the delimiter it is written between
 * @returns {string} the value as written between `quote`s
 */
const escapeXmlAttribute = (value, quote) => {
	// Most values hold nothing to escape: one scan then spares six replacements.
	const escaped =
		quote === '"'
			? XML_ATTRIBUTE_DOUBLE_QUOTED_REGEXP
			: XML_ATTRIBUTE_SINGLE_QUOTED_REGEXP;
	if (!escaped.test(value)) {
		return value;
	}
	let out = value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
	out =
		quote === '"' ? out.replace(/"/g, "&quot;") : out.replace(/'/g, "&apos;");
	return out
		.replace(/\t/g, "&#9;")
		.replace(/\n/g, "&#10;")
		.replace(/\r/g, "&#13;");
};

/**
 * Whether the `&` at `i` would be consumed as a character reference when the
 * text is read back (§13.2.5.72): only before `#` and a digit, `#x` and a hex
 * digit, or a name the table holds.
 * Every other `&` the tokenizer flushes as literal text, so `R&D` needs no
 * escape - and neither does the `&` in a query string.
 * @param {string} s decoded text
 * @param {number} i the `&`'s index
 * @param {boolean=} terminated whether nothing can follow `s` in the same run
 * @param {boolean=} attribute whether `s` is an attribute value, where a name without its `;` before `=` or an alphanumeric stays text (§13.2.5.73)
 * @returns {boolean} true when it has to be escaped
 */
const startsCharacterReference = (s, i, terminated, attribute) => {
	const next = s.charCodeAt(i + 1);
	// `#` opens a numeric reference only where a digit follows; `&#` and `&#x`
	// before anything else are flushed as text (§13.2.5.76, §13.2.5.77). Chrome
	// reads `&#x;` as U+FFFD in some contexts, so that one stays escaped.
	if (next === 0x23) {
		const c = s.charCodeAt(i + 2);
		if (c !== 0x78 && c !== 0x58) {
			return i + 2 === s.length ? terminated !== true : isAsciiDigit(c);
		}
		if (i + 3 === s.length) return terminated !== true;
		const after = s.charCodeAt(i + 3);
		return isAsciiHexDigit(after) || after === CC_SEMICOLON;
	}
	// Unterminated, the next sibling's first characters could complete the run
	// once a comment between them is dropped (`a &am` + `p;`) - the same reason
	// the source fast path keeps out. An attribute value ends at its delimiter.
	let end = i + 1;
	while (end < s.length) {
		const c = s.charCodeAt(end);
		if (!isAsciiAlphanumeric(c) && c !== 0x23) break;
		end++;
	}
	if (end === s.length && terminated !== true) return true;
	if (!isAsciiAlphanumeric(next)) return false;
	// The named-reference table holds the names with and without their `;`, so
	// any prefix hit is a reference the tokenizer would take.
	const longest = Math.min(s.length, i + 1 + MAX_ENTITY_NAME_LEN);
	let matched = -1;
	for (let j = i + 2; j <= longest; j++) {
		if (HTML_ENTITIES[s.slice(i + 1, j)] !== undefined) {
			if (attribute !== true) return true;
			matched = j;
		}
	}
	if (matched === -1) return false;
	if (s.charCodeAt(matched - 1) === CC_SEMICOLON) return true;
	const after = s.charCodeAt(matched);
	return after !== CC_EQUALS && !isAsciiAlphanumeric(after);
};

/**
 * Rebuild an opening tag from the node's name and attributes, for elements with
 * no matching source tag (adoption-agency clones, reconstructed formatting
 * elements, renamed tokens like `<image>`). Attribute values are raw
 * (undecoded), so they re-parse to the original decoded values.
 * @param {HtmlPath} path the accessor positioned on the element
 * @returns {string} serialized opening tag
 */
const synthesizeOpenTag = (path) => {
	const tagName = tagNameOf(path.node);
	let out = `<${tagName}`;
	// Only an HTML element is ever without a source tag, and no attribute of one
	// is adjusted, so each is written by its own name.
	let bare = false;
	const attributes = attributeList(path.node);
	const count = attributes.length;
	for (let k = 0; k < count; k++) {
		const attribute = attributes[k];
		const name = attribute.name;
		// A name opening with `=` would be read as the bare name's value.
		if (bare && name.charCodeAt(0) === CC_EQUALS) out += '=""';
		bare =
			attribute.value === "" ||
			((S._minifyOptions & MINIFY_MODE) !== 0 &&
				S._transforms.normalizeAttributeQuotes &&
				S._transforms.collapseBooleanAttributes &&
				(S._transforms.collapseBooleanAttributes === "all" ||
					asciiLowercase(decodeEntities(attribute.value, true)) === name) &&
				isBooleanAttribute(tagName, name));
		if (bare) {
			out += ` ${name}`;
			// As a minifying print writes the tag this one repeats.
			if ((S._minifyOptions & MINIFY_MODE) !== 0 && /["']$/.test(name)) {
				out += '=""';
				bare = false;
			}
			continue;
		}
		// Nothing was written here for this tag, so there is no source spelling to
		// beat: the shortest one wins outright.
		const value = attribute.value;
		const quoted = ` ${name}="${value.replace(/"/g, "&quot;")}"`;
		if ((S._minifyOptions & MINIFY_MODE) === 0) {
			out += quoted;
			continue;
		}
		const decoded = decodeEntities(value, true);
		const literalOpeners = templateOpenerCount(value);
		S._escapeTemplateOpeners = templateOpenerCount(decoded) > literalOpeners;
		// Both kinds in one value: only the source spelling keeps each as it is.
		out +=
			S._escapeTemplateOpeners && literalOpeners !== 0
				? quoted
				: printSteps.offerRebuiltAttribute(
						tagName,
						attributeAt(k, path.node),
						value,
						decoded,
						S._transforms.normalizeAttributeQuotes
							? ` ${name}=${minimalAttributeValue(decoded)}`
							: quoted,
						k + 1 < count && attributes[k + 1].name.charCodeAt(0) === CC_EQUALS
					);
		S._escapeTemplateOpeners = false;
	}
	return `${out}>`;
};

/**
 * Whether an element's default display puts whitespace at its edge outside every
 * line box, so none of it renders.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node node (0 = none)
 * @returns {boolean} true when it is a block-level HTML element
 */
const isBlockLevel = (path, node) =>
	node !== 0 &&
	path.type(node) === NodeType.Element &&
	namespaceOf(node) === NS_HTML &&
	BLOCK_LEVEL_ELEMENTS.has(tagNameOf(node));

/**
 * Whether a text node's leading whitespace sits outside every line box, which is
 * so when it opens a block container. A block *sibling* in front of it would do
 * the same, but reading backwards costs a scan of the whole child list - so this
 * only keeps a space that renders, never drops one that does not.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the text node
 * @param {HtmlNodeRef} parent its parent (0 = none)
 * @returns {boolean} true when the leading whitespace renders as nothing
 */
const startsOutsideLineBox = (path, node, parent) =>
	parent !== 0 &&
	T._firstChildren[parent] === node &&
	isBlockLevel(path, parent);

/**
 * Whether a text node's trailing whitespace sits outside every line box: it
 * closes a block container, or a block element follows it.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the text node
 * @param {HtmlNodeRef} parent its parent (0 = none)
 * @returns {boolean} true when the trailing whitespace renders as nothing
 */
const endsOutsideLineBox = (path, node, parent) => {
	const next = nextSibling(node);
	if (next === 0) return parent !== 0 && isBlockLevel(path, parent);
	return isBlockLevel(path, next);
};

/**
 * Whether a node prints nothing at all, so what follows it in the output is its
 * next sibling: a whitespace-only text node the active `collapseWhitespace` tier
 * deletes, which the §13.1.2.4 tests read the output past.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the node
 * @returns {boolean} true when it contributes no output
 */
const printsNothing = (path, node) => {
	if (path.type(node) !== NodeType.Text) return false;
	const parent = parentOf(node);
	// Asked first: it answers for all of XML without reading the text.
	if (parent === 0 || namespaceOf(parent) !== NS_HTML) return false;
	const data = dataOf(node);
	if (!isAllAsciiWhitespace(data)) return false;
	const parentName = tagNameOf(parent);
	// A literal-text body is data - its whitespace is printed as written.
	if (LITERAL_TEXT_PARENTS.has(parentName)) return false;
	// Outside any block formatting context, so nothing ever renders it - which is
	// a reason to drop it, not a claim that a re-serializing pass already did.
	// Body text to a reader with scripting off, it collapses as body text does.
	if (
		whitespaceInertUnder(parent) &&
		((S._minifyOptions & MINIFY_MODE) === 0 ||
			!headLeftBefore(path, node, parent, parentName))
	) {
		return (S._minifyOptions & MINIFY_MODE) !== 0;
	}
	if (
		S._collapseWhitespace === "none" ||
		S._collapseWhitespace === "conservative"
	) {
		return false;
	}
	for (let ancestor = parent; ancestor !== 0; ancestor = parentOf(ancestor)) {
		if (
			namespaceOf(ancestor) === NS_HTML &&
			LEADING_NEWLINE_ELEMENTS.has(tagNameOf(ancestor))
		) {
			return false;
		}
	}
	// Whitespace-only, so it collapses to one space; either edge going empties it.
	return (
		S._collapseWhitespace === "all" ||
		startsOutsideLineBox(path, node, parent) ||
		endsOutsideLineBox(path, node, parent)
	);
};

/**
 * Whether whitespace directly under `parent` is outside any block formatting
 * context: under `<head>`, or under `<html>` - but not the `<html>` a fragment
 * parse roots its nodes in, which stand where the context element's would.
 * @param {HtmlNodeRef} parent an element
 * @returns {boolean} true when nothing renders whitespace there
 */
const whitespaceInertUnder = (parent) => {
	if (namespaceOf(parent) !== NS_HTML) return false;
	const name = tagNameOf(parent);
	return name === "head" || (name === "html" && S._fragment === 0);
};

// One piece of a `noscript` body as the in-head-noscript mode reads it:
// whitespace, a comment closed where the tokenizer closes one (never an abrupt
// `<!-->` / `<!--->`), or a start tag, whose name is captured.
const HEAD_NOSCRIPT_PIECE_REGEXP =
	/[\t\n\f\r ]+|<!--(?!-?>)[\s\S]*?--!?>|<([a-z][^\t\n\f\r />]*)(?:[\t\n\f\r /][^>]*)?>/giy;

/**
 * Whether a reader with scripting off keeps all of a `noscript` body in the head:
 * whitespace, comments and the void elements its mode passes through, nothing else.
 * @param {string} body the body as written
 * @returns {boolean} true when that reader never leaves the head for it
 */
const staysInHead = (body) => {
	HEAD_NOSCRIPT_PIECE_REGEXP.lastIndex = 0;
	while (HEAD_NOSCRIPT_PIECE_REGEXP.lastIndex < body.length) {
		const piece = HEAD_NOSCRIPT_PIECE_REGEXP.exec(body);
		if (piece === null) return false;
		const name = piece[1];
		if (name === undefined) continue;
		const lowered = name.toLowerCase();
		if (
			!IN_HEAD_NOSCRIPT_PASSTHROUGH.has(lowered) ||
			!HEAD_VOID_ELEMENTS.has(lowered)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether a reader with scripting off has left the head before `node`, at a
 * `noscript` holding what the head cannot, and so reads its whitespace as body text.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node a whitespace-only text node
 * @param {HtmlNodeRef} parent its parent, the `head` or the `html` element
 * @param {string} parentName the parent's tag name
 * @returns {boolean} true when that reader has the whitespace in the body
 */
const headLeftBefore = (path, node, parent, parentName) => {
	// Under `<html>` the whitespace stands after the whole head, so all of it counts.
	const inHead = parentName === "head";
	for (
		let child = firstChild(inHead ? parent : S.head);
		child !== 0 && child !== (inHead ? node : 0);
		child = nextSibling(child)
	) {
		if (
			path.type(child) === NodeType.Element &&
			namespaceOf(child) === NS_HTML &&
			tagNameOf(child) === "noscript"
		) {
			const content = firstChild(child);
			if (content !== 0 && !staysInHead(dataOf(content))) return true;
		}
	}
	return false;
};

/**
 * The next sibling that prints something, skipping the ones that print nothing.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the node to start after
 * @returns {HtmlNodeRef} that sibling, or 0
 */
const nextPrintedSibling = (path, node) => {
	let next = nextSibling(node);
	// A fostered node that prints back inside its table is not printed here.
	while (
		next !== 0 &&
		(printsNothing(path, next) ||
			(S._fosteredNodes !== null && S._fosteredNodes.has(next)))
	) {
		next = nextSibling(next);
	}
	return next;
};

// The elements whose start tag closes the one before it only inside a `ruby`.
const RUBY_SEGMENTS = new Set(["rb", "rp", "rt", "rtc"]);

/**
 * Whether an HTML `target` element is in scope above `node`. A `<rt>` start tag
 * only closes the one before it inside a `ruby`, and an `<optgroup>` only inside
 * a `select` (§13.2.6.4.7); without it an omitted end tag nests the next one.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element
 * @param {string} target the tag name to look for
 * @returns {boolean} true when a `target` encloses it
 */
const hasInScope = (path, node, target) => {
	for (
		let parent = parentOf(node);
		parent !== 0 && path.type(parent) === NodeType.Element;
		parent = parentOf(parent)
	) {
		if (namespaceOf(parent) !== NS_HTML) return false;
		const name = tagNameOf(parent);
		if (name === target) return true;
		if (HTML_SCOPE.has(name)) return false;
	}
	return false;
};

// The list items whose closing start tag stops at a special element other than
// a `p` left open inside them (§13.2.6.4.7), instead of closing it.
const LIST_ITEMS = new Set(["dd", "dt", "li"]);

/**
 * Whether the start tag that closes `parent` in place of its end tag leaves
 * its open last child named `name` open: a list item's stops at a special one,
 * and outside a `select` an `<option>`'s closes only an option open last.
 * @param {HtmlPath} path the accessor
 * @param {string} name the child's lowercased tag name
 * @param {HtmlNodeRef} parent the parent element
 * @param {string} parentName the parent's lowercased tag name
 * @returns {boolean} true when the child has to keep its end tag
 */
const followerLeavesOpen = (path, name, parent, parentName) => {
	if (LIST_ITEMS.has(parentName)) {
		if (name === "p" || !SPECIAL.has(name)) return false;
	} else if (parentName !== "option" || hasInScope(path, parent, "select")) {
		return false;
	}
	return (
		nextPrintedSibling(path, parent) !== 0 &&
		canOmitEndTag(path, parentName, parent)
	);
};

/**
 * Whether an element's end tag may be omitted (§13.1.2.4). Reads what will be
 * printed rather than the tree: a comment minifying drops, and whitespace the
 * collapse tier deletes, are not content the tag has to stay for.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {string} name the element's lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the end tag can be left out
 */
const canOmitEndTag = (path, name, node) => {
	if (namespaceOf(node) !== NS_HTML) return false;
	if (name === "html" || name === "head" || name === "body") {
		return S._removeImpliedTags !== "none" && canOmitShellEnd(path, name, node);
	}
	if (!S._transforms.removeOptionalTags) return false;
	if (OPTIONAL_END_TAG_UNLESS_TRAILING_NODE.has(name)) {
		// Whitespace or a comment behind it would move inside once the tag goes;
		// an element closes it through the insertion mode instead.
		const trailing = nextPrintedSibling(path, node);
		if (trailing === 0) {
			return !(name === "caption" && closedByTemplateEnd(path, node));
		}
		if (path.type(trailing) !== NodeType.Element) return false;
		// "In caption" only ends the caption at a table part: anything else, a
		// `<script>` beside it among them, goes to the body rules inside it.
		if (name === "caption") {
			return (
				namespaceOf(trailing) === NS_HTML &&
				CAPTION_TABLE_STARTS.has(tagNameOf(trailing))
			);
		}
		// A `<template>` does not close what it stands behind: §13.2.6.4.12 hands it
		// to the head rules, which insert it where it is.
		return !(
			namespaceOf(trailing) === NS_HTML && tagNameOf(trailing) === "template"
		);
	}
	const followers = OPTIONAL_END_TAG_FOLLOWERS.get(name);
	if (followers === undefined) return false;
	const next = nextPrintedSibling(path, node);
	if (next === 0) {
		if (!OPTIONAL_END_TAG_AT_END.has(name)) return false;
		const parent = parentOf(node);
		const parentIsHtml = parent !== 0 && namespaceOf(parent) === NS_HTML;
		// Left open inside a formatting element, this is the furthest block the
		// adoption agency needs - the parent's end tag would then restructure both.
		if (
			parentIsHtml &&
			SPECIAL.has(name) &&
			FORMATTING.has(tagNameOf(parent))
		) {
			return false;
		}
		if (!parentIsHtml) return false;
		// A `<template>`'s content is a fragment, not an element, and `</template>`
		// closes what is open inside it, but a cell's own marker would be left over.
		if (path.type(parent) !== NodeType.Element) {
			return name !== "td" && name !== "th";
		}
		const parentName = tagNameOf(parent);
		// The parent's end tag closes the innermost element of its name, this one.
		if (parentName === name) return false;
		if (followerLeavesOpen(path, name, parent, parentName)) return false;
		// "Any other end tag" walks past a node that is not special, so a parent's
		// end tag closes one of those whatever the parent is.
		if (!SPECIAL.has(name)) return true;
		// A special one blocks that walk instead, so only a parent whose end tag
		// generates implied end tags closes it. Under any other - `<canvas>`, a
		// custom element - it stays open and swallows what follows the parent.
		return P_ENDS_ON_PARENT_END_TAG.has(parentName);
	}
	if (
		path.type(next) !== NodeType.Element ||
		namespaceOf(next) !== NS_HTML ||
		!followers.has(tagNameOf(next))
	) {
		return false;
	}
	// A `<table>` start tag closes an open `p` only outside quirks mode - the
	// one follower whose reading the document mode decides.
	if (S._quirks && name === "p" && tagNameOf(next) === "table") return false;
	// Outside a `ruby` the follower's start tag closes nothing, so this one would
	// go on to hold it.
	if (RUBY_SEGMENTS.has(name) && !hasInScope(path, node, "ruby")) return false;
	if (name === "optgroup" && !hasInScope(path, node, "select")) return false;
	// A parser-implied `<tbody>` / `<tr>` is printed transparently, so there is
	// no start tag to close this element - its rows would continue this one.
	return (
		hasSourceTag(next) ||
		attributeCountOf(next) !== 0 ||
		!TRANSPARENT_IMPLIED_ELEMENTS.has(tagNameOf(next))
	);
};

/**
 * Whether only `</template>` would close this element: it is last in a
 * template's content. `</template>` then clears the formatting list back to one
 * marker, so the marker a cell or caption pushed is the one taken.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the element sits directly in template content
 */
const closedByTemplateEnd = (path, node) => {
	const parent = parentOf(node);
	return parent !== 0 && path.type(parent) !== NodeType.Element;
};

/**
 * The last sibling before `node` that prints something, or 0 - the accessor only
 * walks forward, so this walks the chain. Skipping what prints nothing is what
 * keeps it the mirror of `nextPrintedSibling`: the two decide whether one of
 * `</thead>` and a `<tbody>` start tag may go, and reading a dropped whitespace
 * node from one side only would let both go and merge the rows into the head.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element
 * @returns {HtmlNodeRef} the preceding printed sibling, or 0
 */
const previousPrintedSibling = (path, node) => {
	// Only table groups ask, in sibling order. Each group is an element
	// and so contributes output. Resume there unless an edit can move it.
	const parent = parentOf(node);
	const last = S._lastTableGroup;
	S._lastTableGroup = node;
	let previous =
		!S._edited && last !== 0 && last !== node && parentOf(last) === parent
			? last
			: 0;
	let c = previous === 0 ? firstChild(parent) : nextSibling(previous);
	for (; c !== 0 && c !== node; c = nextSibling(c)) {
		if (!printsNothing(path, c)) previous = c;
	}
	return previous;
};

/**
 * Whether an element is shaped like one the parser would re-imply: no attributes
 * to carry, and `child` opening it. Anything before that child (whitespace, a
 * comment) would land outside the implied element, so it blocks the omission.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element
 * @param {string} child the tag name the implied element must start with
 * @returns {boolean} true when the shape allows dropping the start tag
 */
const impliedStartTagShape = (path, node, child) => {
	if (attributeCountOf(node) !== 0 || namespaceOf(node) !== NS_HTML) {
		return false;
	}
	// What will print, not what the tree holds: a comment minifying drops is not
	// content the tag has to stay for, the same way the end tags read it.
	let first = firstChild(node);
	while (first !== 0 && printsNothing(path, first)) {
		first = nextSibling(first);
	}
	if (
		first === 0 ||
		path.type(first) !== NodeType.Element ||
		namespaceOf(first) !== NS_HTML ||
		tagNameOf(first) !== child
	) {
		return false;
	}
	// Only "in table" implies the group: a `<template>`'s content takes the
	// `<tr>` / `<col>` as it stands, with nothing around it. A fragment's root
	// stands for its context element.
	const parent = parentOf(node);
	const table =
		S._fragment !== 0 && T._types[T._parents[parent]] === NodeType.Document
			? S._fragment
			: parent;
	return (
		path.type(table) === NodeType.Element &&
		namespaceOf(table) === NS_HTML &&
		tagNameOf(table) === "table"
	);
};

/**
 * Whether a `<tbody>` start tag may be omitted (§13.1.2.4): the parser re-implies
 * it when a `<tr>` opens a table section, but only if no earlier section ran into
 * it - a preceding `tbody` / `thead` / `tfoot` that also dropped its end tag would
 * swallow these rows instead.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the start tag can be left out
 */
const canOmitTbodyStart = (path, node) => {
	if (!impliedStartTagShape(path, node, "tr")) return false;
	const previous = previousPrintedSibling(path, node);
	if (previous === 0 || path.type(previous) !== NodeType.Element) return true;
	const previousName = tagNameOf(previous);
	if (
		previousName !== "tbody" &&
		previousName !== "thead" &&
		previousName !== "tfoot"
	) {
		return true;
	}
	return !canOmitEndTag(path, previousName, previous);
};

/**
 * Whether a `<colgroup>` start tag may be omitted (§13.1.2.4): a `<col>` in a
 * table implies one, but only when the `<col>` is the first thing inside and no
 * preceding `<colgroup>` dropped its end tag - that one would take these columns.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the start tag can be left out
 */
const canOmitColgroupStart = (path, node) => {
	if (!impliedStartTagShape(path, node, "col")) return false;
	const previous = previousPrintedSibling(path, node);
	if (
		previous === 0 ||
		path.type(previous) !== NodeType.Element ||
		tagNameOf(previous) !== "colgroup"
	) {
		return true;
	}
	return !canOmitEndTag(path, "colgroup", previous);
};

// Every rewrite on, which is what a print with no `transforms` option makes and
// what the walk-only passes hold. Frozen, since it is shared rather than copied.
/** @type {Required<HtmlTransformOptions>} */
const ALL_TRANSFORMS = Object.freeze({
	collapseBooleanAttributes: true,
	comments: "some",
	normalizeAttributeQuotes: true,
	normalizeEnumeratedAttributes: true,
	normalizeListAttributes: true,
	normalizeNumericAttributes: true,
	normalizeUrlAttributes: true,
	removeOptionalTags: true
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
 * @param {HtmlTransformOptions | undefined} options the `transforms` option
 * @returns {Required<HtmlTransformOptions>} every rewrite resolved
 */
const transformsFrom = (options) => {
	/** @type {Required<HtmlTransformOptions>} */
	const out = { ...ALL_TRANSFORMS };
	if (options !== undefined) {
		for (const name of Object.keys(ALL_TRANSFORMS)) {
			const value = options[/** @type {keyof HtmlTransformOptions} */ (name)];
			if (value !== undefined) {
				/** @type {{ [name: string]: HtmlTransformOptions[keyof HtmlTransformOptions] }} */ (
					out
				)[name] = value;
			}
		}
	}
	return out;
};

// The same table, as a copy, for the reason `transformsFrom` always makes one.
/** @type {Required<HtmlTransformOptions>} */
const DEFAULT_TRANSFORMS = transformsFrom(undefined);

// Whether an `<iframe srcdoc>` is among what is deferred. A caller minifying
// them itself keeps the attribute on the normal path, which re-quotes it to
// whichever delimiter its content makes shorter.
/**
 * One value, written with whichever delimiter it needs fewer escapes inside - a
 * minified document is mostly `"`, so a value holding a `"` is shorter quoted
 * with `'`. Where neither costs anything the source's own delimiter is kept.
 * @param {string} value the value to write
 * @param {string} source the delimiter the source spelled it with, if any
 * @returns {number} the delimiter's character code
 */
const attributeQuote = (value, source) => {
	const double = value.includes('"');
	const single = value.includes("'");
	return double !== single ? (double ? 39 : 34) : source === "'" ? 39 : 34;
};

/**
 * @param {string} value decoded attribute value
 * @param {string} source preferred delimiter on a tie
 * @returns {string} quoted, escaped attribute value
 */
const quoteDecodedValue = (value, source) => {
	const quote = attributeQuote(value, source);
	const delimiter = String.fromCharCode(quote);

	return `${delimiter}${escapeAttribute(value, quote, true)}${delimiter}`;
};

/**
 * Hand one nested body to the caller's renderer. Anything it throws is a
 * renderer that did not answer: a document must not fail to serialize because
 * something inside it did not parse.
 * @param {string} source the nested body
 * @param {string} type its language, e.g. `"css"` / `"javascript"` / `"svg"`
 * @param {string=} as which production of that language it is, for one with more than one
 * @param {number=} initialIndent spaces before generated embedded lines
 * @param {string=} fragment the `#...` of the `data:` URL holding the body
 * @returns {string | null} the rendered body, or null when there is no renderer or it declined
 */
const renderEmbeddedOrNull = (source, type, as, initialIndent, fragment) => {
	if (S._markedCharsets.length !== 0 && source.includes("\0")) {
		CHARSET_MARK_REGEXP.lastIndex = 0;
		if (nextCharsetMark(source) !== null) {
			return renderMarked(source, type, as, fragment);
		}
	}
	return renderOnce(source, type, as, initialIndent, fragment);
};

/**
 * Render a body holding `minifyOpenTag`'s marks, which would reach the renderer
 * as text: its dropped and kept spellings each render, and where the two answers
 * differ is marked again, for `emitMarked` to hold as it holds a tag.
 * @param {string} source the nested body, its marks in it
 * @param {string} type its language
 * @param {string=} as which production of that language it is
 * @param {string=} fragment the `#...` of the `data:` URL holding the body
 * @returns {string | null} the rendered body, marked, or null when a spelling did not render
 */
const renderMarked = (source, type, as, fragment) => {
	const dropped = renderOnce(
		expandCharsetMarks(source, 0),
		type,
		as,
		undefined,
		fragment
	);
	const kept = renderOnce(
		expandCharsetMarks(source, 1),
		type,
		as,
		undefined,
		fragment
	);
	if (dropped === null || kept === null) return null;
	const start = sharedStart(dropped, kept);
	const end = sharedEnd(dropped, kept, start);
	const id = S._markedCharsets.length;
	S._markedCharsets.push(
		dropped.slice(start, dropped.length - end),
		kept.slice(start, kept.length - end)
	);
	return `${dropped.slice(0, start)}${charsetMark(id)}${dropped.slice(
		dropped.length - end
	)}`;
};

/**
 * `renderEmbeddedOrNull` for a body holding no mark.
 * @param {string} source the nested body
 * @param {string} type its language, e.g. `"css"` / `"javascript"` / `"svg"`
 * @param {string=} as which production of that language it is, for one with more than one
 * @param {number=} initialIndent spaces before generated embedded lines
 * @param {string=} fragment the `#...` of the `data:` URL holding the body
 * @returns {string | null} the rendered body, or null when there is no renderer or it declined
 */
const renderOnce = (source, type, as, initialIndent, fragment) => {
	if (
		S._embeddedAnswers === undefined &&
		S._renderEmbeddedSource === undefined
	) {
		return null;
	}
	const info = embeddedInfo(type, as, initialIndent, fragment);
	if (S._embeddedAnswers !== undefined) {
		const answer = S._embeddedAnswers({ ...info, source });
		return typeof answer === "string" ? answer : null;
	}
	try {
		const rendered =
			/** @type {EmbeddedSourceRenderer} */
			(S._renderEmbeddedSource)(source, info);
		// Anything but text is a renderer that did not answer, not a body to write.
		return typeof rendered === "string" ? rendered : null;
	} catch (_err) {
		return null;
	}
};

/**
 * @param {string} type embedded language
 * @param {string=} as embedded grammar production
 * @param {number=} initialIndent generated indentation inside the host
 * @param {string=} fragment the `#...` of the `data:` URL holding the body
 * @returns {import("../util/dataURL").EmbeddedPrintInfo} renderer metadata
 */
const embeddedInfo = (type, as, initialIndent, fragment) => {
	const options = S._writer === undefined ? undefined : S._writer.options;
	return {
		type,
		hostType: HTML_TYPE,
		...(as !== undefined && { as }),
		...(initialIndent !== undefined && { initialIndent }),
		...(fragment !== undefined && { fragment }),
		...(options !== undefined && {
			mode: options.mode,
			printWidth: options.printWidth,
			tabWidth: options.tabWidth
		})
	};
};

/**
 * Record one nested body for a caller that answers asynchronously and print the
 * marker standing in for it. `onDeclined` spells what an untapped run spells,
 * so declining costs nothing the built-ins would have done.
 * @param {string} source the nested body
 * @param {string} type its language, e.g. `"css"` / `"javascript"` / `"svg"`
 * @param {(rendered: string | undefined) => string} build the text to print once the answer is in
 * @param {string=} as which production of that language it is, for one with more than one
 * @param {((rendered: string | undefined) => boolean)=} decides whether an answer overturns a choice this print made without it
 * @param {number=} initialIndent spaces before generated embedded lines
 * @param {string=} fragment the `#...` of the `data:` URL holding the body
 * @returns {string} the marker to print
 */
const deferEmbedded = (
	source,
	type,
	build,
	as,
	decides,
	initialIndent,
	fragment
) => {
	const holes = /** @type {DeferredEmbeddedSource[]} */ (
		S._deferEmbeddedSource
	);
	const id = holes.length;
	const transforms = S._transforms;

	holes.push({
		...embeddedInfo(type, as, initialIndent, fragment),
		source,
		// An answer can arrive after the print has reset its options.
		build: (rendered) => {
			const current = S._transforms;
			S._transforms = transforms;
			try {
				return build(rendered);
			} finally {
				S._transforms = current;
			}
		},
		...(decides !== undefined && { decides })
	});

	return deferredWrite(id);
};

/**
 * Whether this element is the outermost `<svg>` of an SVG subtree - the whole
 * of which is offered to the renderer, so a nested one is part of its parent's.
 * @param {HtmlPath} path the accessor positioned on the element
 * @returns {boolean} true for an SVG root
 */
const isSvgRoot = (path) => {
	if (tagNameOf(path.node) !== "svg" || namespaceOf(path.node) !== NS_SVG) {
		return false;
	}
	const parent = parentOf(path.node);
	return parent === 0 || namespaceOf(parent) !== NS_SVG;
};

/**
 * Whether the `<html>` / `<head>` / `<body>` start tag §13.1.2.4 lets the parser
 * imply may be left out. A comment minification keeps, whitespace, or an element
 * the parser still reads as head content would move above the tag once it goes;
 * a comment it drops is gone from the output, so it is skipped over.
 * @param {HtmlPath} path the accessor
 * @param {string} name the element's lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the start tag can be dropped
 */
const canOmitShellStart = (path, name, node) => {
	// An `<html>` in foreign content is an element like any other.
	if (
		(name !== "html" && name !== "head" && name !== "body") ||
		namespaceOf(node) !== NS_HTML
	) {
		return false;
	}
	if (attributeCountOf(node) !== 0) {
		return false;
	}
	let first = firstChild(node);
	while (first !== 0 && printsNothing(path, first)) {
		first = nextSibling(first);
	}
	if (first === 0) return name === "html" || S._removeImpliedTags === "all";
	const type = path.type(first);
	// A `<?...>` is a bogus comment to HTML, placed the same way a comment is.
	if (type === NodeType.Comment || type === NodeType.ProcessingInstruction) {
		return false;
	}
	if (name === "html") return true;
	if (S._removeImpliedTags !== "all") return false;
	if (name === "head") return type === NodeType.Element;
	// Whitespace `"all"` drops is not whitespace the tag has to stay for; any
	// lesser tier keeps it, and without the tag the parser drops it on the way in.
	// Text holding a `<` prints as written, its whitespace included.
	if (type === NodeType.Text) {
		const data = dataOf(first);
		return (
			!startsWithAsciiWhitespace(data) ||
			(S._collapseWhitespace === "all" && !data.includes("<"))
		);
	}
	// §13.2.6.4.6 hands every head element "after head" meets to the head, not
	// only the ones §13.1.2.4 names.
	const firstName = tagNameOf(first);
	return (
		!BODY_START_KEPT_BEFORE.has(firstName) && !HEAD_ELEMENTS.has(firstName)
	);
};

/**
 * Whether `</html>` / `</head>` / `</body>` can be left out without the parser
 * handing what follows to the element it closed: §4.13 lets an `html` or `body`
 * end tag go when a comment does not follow it, and a `head` one when neither a
 * comment nor whitespace does.
 * @param {HtmlPath} path the accessor
 * @param {string} name the element's lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when nothing behind the tag would move inside
 */
const shellEndTagOmittable = (path, name, node) => {
	let next = nextSibling(node);
	while (next !== 0 && printsNothing(path, next)) {
		next = nextSibling(next);
	}
	if (next === 0) return true;
	const type = path.type(next);
	if (type === NodeType.Comment || type === NodeType.ProcessingInstruction) {
		return false;
	}
	return (
		name !== "head" ||
		type !== NodeType.Text ||
		!startsWithAsciiWhitespace(dataOf(next))
	);
};

/**
 * The same, for the end tag - `"all"` only: `"smart"` prints the end tag of each
 * shell element whose start tag it prints, and every end tag the source spelled,
 * `</html>` included, because a reader checking a page downloaded whole looks for
 * it. A comment behind the tag would move inside the element it closed, and
 * whitespace behind `</head>` into `<body>`.
 * @param {HtmlPath} path the accessor
 * @param {string} name the element's lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the end tag can be dropped
 */
const canOmitShellEnd = (path, name, node) =>
	S._removeImpliedTags === "all" && shellEndTagOmittable(path, name, node);

/**
 * The end tag a transparent implied element still prints: the parser re-implies
 * the start tag behind it, never the end tag, and outside `"all"` a shell tag
 * the source spelled stays - `</html>` is what a truncation check looks for.
 * @param {HtmlPath} path the accessor
 * @param {string} name the element's lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {string} the end tag, or `""` when nothing needs it
 */
const impliedCloseTag = (path, name, node) => {
	if (endTagReadsAsText(node)) return "";
	if (!SHELL_ELEMENTS.has(name)) {
		return canOmitEndTag(path, name, node) ? "" : endTagFor(name);
	}
	const spelled =
		name === "html"
			? SHELL_END_HTML
			: name === "head"
				? SHELL_END_HEAD
				: SHELL_END_BODY;
	return ((S._sourceShellEnds & spelled) === 0 ||
		S._removeImpliedTags === "all") &&
		shellEndTagOmittable(path, name, node)
		? ""
		: endTagFor(name);
};

/**
 * Whether a parser-inserted table group has to print a start tag the source
 * never spelled. With `removeOptionalTags` off its end tag prints, and a
 * `</tbody>` with no `<tbody>` is not the document that was parsed.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {string} name its lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the start tag has to be materialized
 */
const impliedTableGroupStartNeeded = (path, name, node) => {
	if (!S._transforms.removeOptionalTags) {
		return name === "tbody" || name === "colgroup";
	}
	// §4.13 lets the start tag go only when the group before it kept its end
	// tag, or that one would take these columns over.
	return name === "colgroup" && !canOmitColgroupStart(path, node);
};

/**
 * Whether an element's start tag may be left out: one the parser re-implies, or
 * a shell tag the option lets go. A shell element the source never spelled falls
 * through to the transparent-implied path, which already prints nothing for it.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {string} name its lowercased tag name
 * @param {HtmlNodeRef} node the element
 * @param {string} open what its start tag printed as, `""` when the source
 * spelled none
 * @returns {boolean} true when the start tag can be dropped
 */
const canOmitStartTag = (path, name, node, open) => {
	if (name === "tbody") {
		return S._transforms.removeOptionalTags && canOmitTbodyStart(path, node);
	}
	if (name === "colgroup") {
		return S._transforms.removeOptionalTags && canOmitColgroupStart(path, node);
	}
	return (
		open !== "" &&
		S._removeImpliedTags !== "none" &&
		canOmitShellStart(path, name, node)
	);
};

// The throwaway rule a `style` attribute's declaration list is minified inside.
// Its selector is only written and read back here, so it is the shortest one
// the printer cannot rewrite, and both halves are named from one place.

/**
 * How one attribute is written out, and whether it leaves the tag ending in an
 * unquoted value - the shortest of the minimal reference spelling, the value
 * bare, and the value quoted. `null` when none of them beats the source.
 * @param {string} attributeName the attribute's name
 * @param {string} value its rewritten value
 * @param {string} rawValue its value as the source spelled it
 * @param {string | null} decoded the value decoded, for one carrying character references, or null
 * @param {boolean} quoted whether the source spelled the value with a delimiter, which is two characters this has to beat
 * @param {string} delimiter the delimiter the source spelled it with, if any
 * @returns {{ text: string, unquotedTail: boolean } | null} what to emit, or null to leave the source alone
 */
const writeAttribute = (
	attributeName,
	value,
	rawValue,
	decoded,
	quoted,
	delimiter
) => {
	// `normalizeAttributeQuotes` holds back the delimiters, not the spelling
	// inside them, so a frozen value keeps the delimiter the source chose.
	const frozen = !S._transforms.normalizeAttributeQuotes;
	const minimal =
		decoded === null
			? null
			: frozen
				? quoteDecodedValue(decoded, delimiter)
				: minimalAttributeValue(decoded);
	const unquotable = !frozen && canUnquoteAttributeValue(value);

	if (
		minimal !== null &&
		minimal.length <
			(unquotable ? value.length : rawValue.length + (quoted ? 2 : 0))
	) {
		const opened = minimal.charCodeAt(0);

		return {
			text: attributeOpening(attributeName) + minimal,
			unquotedTail: opened !== CC_QUOTATION_MARK && opened !== CC_APOSTROPHE
		};
	}

	if (unquotable) {
		return {
			text: attributeOpening(attributeName) + value,
			unquotedTail: true
		};
	}

	if (value !== rawValue) {
		const quotedValue = frozen
			? quoteDecodedValue(value, delimiter)
			: quoteAttributeValue(value);

		if (quotedValue !== null) {
			return {
				text: attributeOpening(attributeName) + quotedValue,
				unquotedTail: false
			};
		}
	}

	return null;
};

/**
 * Offer a `style` attribute's declaration list to the renderer as the
 * block-contents production it is, which gives it the merges a rule's block
 * gets. The deferring path offers it at the attribute instead, where the shape
 * an answer has to land in is known.
 * @param {string} raw raw (undecoded) attribute value
 * @param {number=} attribute id of a list the emptiness check may have rendered
 * @returns {string} the rendered declarations, or the value as written
 */
const minifyStyleAttribute = (raw, attribute) => {
	if (attribute !== undefined && S._embeddedAttrTexts !== null && !S._edited) {
		const prepared = S._embeddedAttrTexts.get(attribute);
		if (prepared !== undefined) return prepared;
	}
	if (!rendersNow() || raw.trim() === "") return raw;
	const rendered = renderEmbeddedOrNull(raw, CSS_TYPE, BLOCK_CONTENTS);
	return rendered === null ? raw : rendered;
};

/**
 * Infra's strip leading and trailing ASCII whitespace: `String#trim` also eats
 * NBSP and the other Unicode spaces, which HTML's grammars read as characters.
 * @param {string} value the value
 * @returns {string} the trimmed value
 */
const stripAsciiWhitespace = (value) => {
	let start = 0;
	let end = value.length;
	while (start < end && isAsciiWhitespace(value.charCodeAt(start))) start++;
	while (end > start && isAsciiWhitespace(value.charCodeAt(end - 1))) end--;
	return start === 0 && end === value.length ? value : value.slice(start, end);
};

/**
 * Wrap a rewritten attribute value in the shortest quote it admits, or null when
 * it carries both kinds and the source spelling has to stand.
 * @param {string} value the value
 * @returns {string | null} the quoted value, or null
 */
const quoteAttributeValue = (value) => {
	if (!value.includes('"')) return `"${value}"`;
	if (!value.includes("'")) return `'${value}'`;
	return null;
};

/**
 * The shortest way to write a decoded value: bare where the grammar allows it,
 * else under whichever quote costs less. `<`, `>` and the quote that is not the
 * delimiter carry no meaning inside a quoted value, so `alt="say &quot;hi&quot;"`
 * is `alt='say "hi"'` and `title="&lt;b&gt;"` is `title="<b>"`.
 * @param {string} value the decoded attribute value
 * @returns {string} the value as written, delimiters included
 */
const minimalAttributeValue = (value) => {
	const underDouble = escapeAttribute(value, CC_QUOTATION_MARK, true);
	// The two escapes part only at a quote, so a value without one escapes once.
	const underSingle =
		value.includes('"') || value.includes("'")
			? escapeAttribute(value, CC_APOSTROPHE, true)
			: underDouble;
	let best = `"${underDouble}"`;
	if (underSingle.length + 2 < best.length) best = `'${underSingle}'`;
	// A bare value costs no delimiters, so it wins whenever it is legal at all.
	if (
		underDouble.length < best.length &&
		canUnquoteAttributeValue(underDouble)
	) {
		best = underDouble;
	}
	if (
		underSingle !== underDouble &&
		underSingle.length < best.length &&
		canUnquoteAttributeValue(underSingle)
	) {
		best = underSingle;
	}
	return best;
};

// What would end a `<style>` body early, or the `<noscript>` it sits in for a
// reader with scripting on: an answer spelling it is not printed.
const STYLE_CLOSE_REGEXP = /<\/(?:noscript|style)(?=[\t\n\f\r />])/i;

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
 * Whether a presentation value is an opaque SVG 1.1 color literal.
 * @param {string} value decoded color value
 * @returns {boolean} whether the CSS renderer can shorten it without parsing paint servers
 */
const isSvgColor = (value) => {
	const text = trimSvgValue(value);
	if (/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(text)) return true;
	if (/^[a-z]+$/i.test(text)) {
		const { LATER_COLOR_NAMES, getColorNameToRgb } = require("../css/data");

		const name = text.toLowerCase();
		return getColorNameToRgb().has(name) && !LATER_COLOR_NAMES.has(name);
	}
	if (!/^rgb\(/i.test(text) || !text.endsWith(")")) return false;
	const channels = text.slice(4, -1).split(",");
	if (channels.length !== 3) return false;
	const percent = trimSvgValue(channels[0]).endsWith("%");
	return channels.every((channel) => {
		const number = trimSvgValue(channel);
		return (
			/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)%?$/.test(number) &&
			number.endsWith("%") === percent
		);
	});
};

/**
 * Trim SVG grammar whitespace without accepting other Unicode spaces.
 * @param {string} value an attribute value or argument list
 * @returns {string} the trimmed value
 */
const trimSvgValue = (value) => {
	let start = 0;
	let end = value.length;
	while (isXmlWhitespace(value.charCodeAt(start))) start++;
	while (end > start && isXmlWhitespace(value.charCodeAt(end - 1))) end--;
	return value.slice(start, end);
};

/**
 * Whether an embedded body's answer is in hand as the print goes, so a decision
 * made before it is printed can read it rather than the marker standing for it.
 * @returns {boolean} true with a synchronous renderer, or answers from a print before
 */
const rendersNow = () =>
	S._embeddedAnswers !== undefined ||
	(S._renderEmbeddedSource !== undefined &&
		S._deferEmbeddedSource === undefined);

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
 * A `<style>` body as the renderer answers it, or as written where it declines;
 * kept for the printer to take.
 * @param {string} css the body
 * @returns {string} what it prints
 */
const renderedSheet = (css) => {
	if (S._renderedSheets === null) S._renderedSheets = new Map();
	let printed = S._renderedSheets.get(css);
	if (printed === undefined) {
		const rendered = renderEmbeddedOrNull(css, CSS_TYPE, EMBEDDED_STYLESHEET);
		printed =
			rendered === null || STYLE_CLOSE_REGEXP.test(rendered) ? css : rendered;
		S._renderedSheets.set(css, printed);
	}
	return printed;
};

/**
 * Whether a `<style>` element's body is CSS: the attribute is optional, and the
 * only value that keeps it CSS is `text/css`. Not inside an `<option>`, whose
 * text, its label and default value, holds every descendant's but a script's.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the `<style>` element
 * @returns {boolean} true when the body may be minified as CSS
 */
const isCssStyleElement = (path, element) => {
	for (let a = parentOf(element); a !== 0; a = parentOf(a)) {
		if (namespaceOf(a) === NS_HTML && tagNameOf(a) === "option") return false;
	}
	for (const attribute of attributeList(element)) {
		if (attribute.name !== "type") continue;
		// Read the way `_scriptType` reads its own: the value the spec matches is
		// the one the parser read, so a reference is decoded first.
		const raw = attribute.value;
		const value = asciiLowercase(
			stripAsciiWhitespace(raw.includes("&") ? decodeEntities(raw, true) : raw)
		);
		return value === "" || value === "text/css";
	}
	return true;
};

/**
 * Whether a CSS name starts at `at` (§4.3.9), which makes an `@` before it an
 * at-keyword; a lone `@` is a delimiter opening an ordinary rule's prelude.
 * @param {string} css the sheet's text
 * @param {number} at where the name would start
 * @returns {boolean} true when an identifier sequence starts there
 */
const startsCssName = (css, at) => {
	/**
	 * @param {number} c a code unit
	 * @returns {boolean} true for a name-start code point
	 */
	const nameStart = (c) =>
		(c | 0x20) >= 0x61 && (c | 0x20) <= 0x7a ? true : c === 0x5f || c >= 0x80;
	/**
	 * @param {number} i where a backslash would be
	 * @returns {boolean} true for a valid escape there
	 */
	const escape = (i) =>
		css.charCodeAt(i) === CC_REVERSE_SOLIDUS &&
		i + 1 < css.length &&
		css.charCodeAt(i + 1) !== CC_LF;
	const first = css.charCodeAt(at);
	if (nameStart(first) || escape(at)) return true;
	if (first !== CC_HYPHEN_MINUS) return false;
	const second = css.charCodeAt(at + 1);
	return nameStart(second) || second === CC_HYPHEN_MINUS || escape(at + 1);
};

/**
 * Where an escape ends (§4.3.7): up to six hex digits and one whitespace after
 * them, else the one code point after the backslash.
 * @param {string} css the sheet's text
 * @param {number} at the index just past the backslash
 * @returns {number} the index of the escape's last character
 */
const cssEscapeEnd = (css, at) => {
	let i = at;
	if (!isAsciiHexDigit(css.charCodeAt(i))) return i;
	while (i < at + 5 && isAsciiHexDigit(css.charCodeAt(i + 1))) i++;
	if (i + 1 < css.length && isAsciiWhitespace(css.charCodeAt(i + 1))) i++;
	return i;
};

/**
 * Whether a name spelled with escapes reads as `url`, which opens a url token
 * before a `(` as the plain spelling does.
 * @param {string} name the name as the sheet spells it
 * @returns {boolean} true where it decodes to `url` in any case
 */
const decodesToUrl = (name) => {
	let decoded = "";
	for (let i = 0; i < name.length && decoded.length <= 3; i++) {
		if (name.charCodeAt(i) !== CC_REVERSE_SOLIDUS) {
			decoded += name[i];
			continue;
		}
		const end = cssEscapeEnd(name, i + 1);
		const escaped = name.slice(i + 1, end + 1);
		const code = isAsciiHexDigit(escaped.charCodeAt(0))
			? Number.parseInt(escaped, 16)
			: -1;
		decoded +=
			code === -1
				? escaped
				: code === 0 || code > 0x10ffff
					? "\uFFFD"
					: String.fromCodePoint(code);
		i = end;
	}
	return asciiLowercase(decoded) === "url";
};

/**
 * Where the url token a `(` opens ends (§4.3.6): an unquoted `url(` is one token
 * up to its `)`, a bad one to the first `)` its remnants reach, brackets and all.
 * @param {string} css the sheet's text
 * @param {number} at where the `(` is
 * @param {boolean=} named whether the name before the `(` is known to read as `url`
 * @returns {number} the `)`'s index; 0 where no url token starts, -1 where the input ends inside one, -2 where it ends on a lone backslash
 */
const urlTokenEnd = (css, at, named) => {
	if (!named && (at < 3 || !/^url$/i.test(css.slice(at - 3, at)))) return 0;
	const before = at > 3 && !named ? css.charCodeAt(at - 4) : 0;
	// Part of a longer name, `image-url(` is a function like any other.
	if (
		before >= 0x80 ||
		before === CC_HYPHEN_MINUS ||
		before === CC_LOW_LINE ||
		before === CC_REVERSE_SOLIDUS ||
		(before < 0x80 && isAsciiAlphanumeric(before))
	) {
		return 0;
	}
	let i = at + 1;
	while (i < css.length && isAsciiWhitespace(css.charCodeAt(i))) i++;
	if (i >= css.length) return -1;
	const first = css.charCodeAt(i);
	if (first === CC_QUOTATION_MARK || first === CC_APOSTROPHE) return 0;
	let bad = false;
	for (; i < css.length; i++) {
		const c = css.charCodeAt(i);
		if (c === CC_RIGHT_PARENTHESIS) return i;
		if (c === CC_REVERSE_SOLIDUS) {
			if (i + 1 >= css.length) return -2;
			// An escape the remnants of a bad url read as one, and a good url only
			// where it is valid; a backslash before a newline makes the url bad.
			if (css.charCodeAt(i + 1) === CC_LF && !bad) bad = true;
			else i = cssEscapeEnd(css, i + 1);
			continue;
		}
		if (bad) continue;
		if (isAsciiWhitespace(c)) {
			while (i + 1 < css.length && isAsciiWhitespace(css.charCodeAt(i + 1))) {
				i++;
			}
			if (i + 1 >= css.length) return -1;
			if (css.charCodeAt(i + 1) !== CC_RIGHT_PARENTHESIS) bad = true;
			continue;
		}
		bad =
			c === CC_QUOTATION_MARK ||
			c === CC_APOSTROPHE ||
			c === CC_LEFT_PARENTHESIS ||
			c <= 0x08 ||
			c === 0x0b ||
			(c >= 0x0e && c <= 0x1f) ||
			c === 0x7f;
	}
	return -1;
};

/**
 * Whether a declaration starting at `at` names a custom property, past the
 * whitespace and closed comments before it.
 * @param {string} css the sheet's text
 * @param {number} at where the declaration starts
 * @returns {boolean} true where its name starts with `--`
 */
const startsCustomProperty = (css, at) => {
	let i = at;
	for (;;) {
		while (i < css.length && isAsciiWhitespace(css.charCodeAt(i))) i++;
		if (!css.startsWith("/*", i)) return css.startsWith("--", i);
		const end = css.indexOf("*/", i + 2);
		if (end === -1) return false;
		i = end + 2;
	}
};

/**
 * What a sheet needs appended to end where a rule does, as §5.4 ends it at the
 * end of input: the quote, comment end and closers it left open, then `{}` or `;`
 * for a statement it did not finish. Null where it ends on a lone backslash,
 * which would escape whatever followed.
 * @param {string} css the sheet's text
 * @param {boolean=} closesCustom whether an open custom property is closed too, as the engine closes one the sheet's lone backslash ended
 * @returns {string | null} the text to append before another sheet, empty where it already ends at a rule
 * @experimental exposed as `webpack.html.syntax.parser.sheetClosing`; unstable API
 */
const sheetClosing = (css, closesCustom) => {
	/** @type {number[]} */
	const closers = [];
	// Where the declaration being read starts in each `{` block, -1 in a bracket.
	/** @type {number[]} */
	const declarations = [];
	// Whether nothing has been read since a rule ended, and whether the
	// statement being read is an at-rule, which a `;` ends.
	let ended = true;
	let atRule = false;
	let open = "";
	// Where the name being read started, -1 outside one: escaped, it may be `url`.
	let name = -1;
	let escapedName = false;
	// After `#` or `@` the name is a hash or at-keyword token, never a `url(`.
	let sigilName = false;
	for (let i = 0; i < css.length && open.length === 0; i++) {
		const c = css.charCodeAt(i);
		const inName =
			c === CC_REVERSE_SOLIDUS ||
			c === CC_HYPHEN_MINUS ||
			c === CC_LOW_LINE ||
			c >= 0x80 ||
			isAsciiAlphanumeric(c);
		if (!inName) {
			if (c !== CC_LEFT_PARENTHESIS) name = -1;
		} else if (name === -1) {
			name = i;
			escapedName = false;
			const prev = i > 0 ? css.charCodeAt(i - 1) : 0;
			sigilName = prev === CC_NUMBER_SIGN || prev === CC_COMMERCIAL_AT;
		}
		if (isAsciiWhitespace(c)) continue;
		if (c === CC_SOLIDUS && css.charCodeAt(i + 1) === CC_ASTERISK) {
			const close = css.indexOf("*/", i + 2);
			if (close === -1) open = "*/";
			else i = close + 1;
			continue;
		}
		const top = closers.length === 0;
		if (top && ended) {
			// §5.4.1 skips a CDO or CDC where a rule may start.
			if (css.startsWith("<!--", i) || css.startsWith("-->", i)) {
				i += c === CC_LESS_THAN ? 3 : 2;
				continue;
			}
			atRule = c === CC_COMMERCIAL_AT && startsCssName(css, i + 1);
		}
		if (top) ended = false;
		if (c === CC_REVERSE_SOLIDUS) {
			if (++i >= css.length) return null;
			if (css.charCodeAt(i) === CC_LF) name = -1;
			else i = cssEscapeEnd(css, i);
			escapedName = true;
		} else if (c === CC_QUOTATION_MARK || c === CC_APOSTROPHE) {
			// CSS treats a form feed as a newline too; HTML leaves it as written.
			// Either newline ends a bad string before the next sheet is appended.
			for (i++; i < css.length; i++) {
				const d = css.charCodeAt(i);
				if (d === CC_REVERSE_SOLIDUS) {
					if (++i >= css.length) return null;
					if (css.charCodeAt(i) !== CC_LF) i = cssEscapeEnd(css, i);
				} else if (d === c || d === CC_LF || d === CC_FF) {
					break;
				}
			}
			if (i >= css.length) open = String.fromCharCode(c);
		} else if (c === CC_LEFT_CURLY_BRACKET) {
			closers.push(CC_RIGHT_CURLY_BRACKET);
			declarations.push(i + 1);
		} else if (c === CC_LEFT_PARENTHESIS) {
			const url = urlTokenEnd(
				css,
				i,
				name !== -1 &&
					escapedName &&
					!sigilName &&
					decodesToUrl(css.slice(name, i))
			);
			name = -1;
			if (url === -2) return null;
			if (url === -1) {
				open = ")";
			} else if (url !== 0) {
				i = url;
			} else {
				closers.push(CC_RIGHT_PARENTHESIS);
				declarations.push(-1);
			}
		} else if (c === CC_LEFT_SQUARE_BRACKET) {
			closers.push(CC_RIGHT_SQUARE_BRACKET);
			declarations.push(-1);
		} else if (!top && c === closers[closers.length - 1]) {
			// §5.4.8 ends a block only on its own closer; any other is a token in it.
			closers.pop();
			declarations.pop();
			if (closers.length === 0 && c === CC_RIGHT_CURLY_BRACKET) ended = true;
		} else if (top && atRule && c === CC_SEMICOLON) {
			ended = true;
		} else if (
			c === CC_SEMICOLON &&
			closers[closers.length - 1] === CC_RIGHT_CURLY_BRACKET
		) {
			declarations[declarations.length - 1] = i + 1;
		}
	}
	// WHY: the engine keeps a custom property's value as written, open where the
	// input ran out in it - and so does the CSS minifier. Closed to append another
	// sheet, it would read back another value, so such a sheet is not joined.
	for (let block = 0; block < closers.length; block++) {
		if (
			closesCustom !== true &&
			closers[block] === CC_RIGHT_CURLY_BRACKET &&
			(open.length !== 0 || block !== closers.length - 1) &&
			startsCustomProperty(css, declarations[block])
		) {
			return null;
		}
	}
	for (let i = closers.length - 1; i >= 0; i--) {
		open += String.fromCharCode(closers[i]);
	}
	if (closers.length !== 0) ended = closers[0] === CC_RIGHT_CURLY_BRACKET;
	return ended ? open : `${open}${atRule ? ";" : "{}"}`;
};

/**
 * Whether an attribute is boolean on this element, so its presence alone is the
 * value. `null` in the table means the attribute is global.
 * @param {string} tagName lowercased element name
 * @param {string} name lowercased attribute name
 * @returns {boolean} true when the value carries nothing
 */
const isBooleanAttribute = (tagName, name) => {
	const elements = BOOLEAN_ATTRIBUTES.get(name);
	if (elements === undefined) return BOOLEAN_ATTRIBUTES.has(name);
	return elements === null || elements.has(tagName);
};

/**
 * Whether an attribute is an event handler on this element, so its value is
 * JavaScript rather than text. `null` in the table means the attribute is a
 * handler on every element.
 * @param {string} tagName lowercased element name
 * @param {string} name lowercased attribute name
 * @returns {boolean} true when the value is a handler body
 */
const isEventHandlerAttribute = (tagName, name) => {
	const elements = EVENT_HANDLER_ATTRIBUTES.get(name);
	if (elements === undefined) return false;
	return elements === null || elements.has(tagName);
};

/**
 * @param {number} node containing element
 * @param {number=} levels indentation levels inside the element
 * @returns {number} bounded generated indentation
 */
const embeddedIndent = (node, levels = 1) => {
	const options = /** @type {PrintContext} */ (S._writer).options;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	const limit = Number.isFinite(width) ? Math.max(0, width - size) : 80;
	let depth = 0;
	for (let parent = parentOf(node); parent !== 0; parent = parentOf(parent)) {
		if (
			T._types[parent] === NodeType.Element &&
			(hasSourceTag(parent) ||
				attributeCountOf(parent) !== 0 ||
				!TRANSPARENT_IMPLIED_ELEMENTS.has(tagNameOf(parent)))
		) {
			depth++;
			if (depth * size >= limit) break;
		}
	}
	return Math.min((depth + levels) * size, limit);
};

/**
 * @param {string} comment comment payload
 * @returns {boolean} whether a standalone formatting directive preserves the next element
 */
const isFormatIgnored = (comment) =>
	/^[\t\n\r\f ]*(?:[a-z][\w-]*-)?ignore[\t\n\r\f ]*$/i.test(comment);

/** @type {WeakMap<PrintContext, Set<number>>} */
const FORMAT_IGNORE_ENDS = new WeakMap();

/**
 * @param {HtmlPath} path the element being printed
 * @returns {string | undefined} an unedited complete ignored subtree
 */
const sourceIgnoredElement = (path) => {
	if (
		S._xmlMode ||
		S._edited ||
		S._recoveredNesting ||
		S._fosteredLog !== null ||
		S._writer === undefined ||
		S._writer.options.mode !== "beautify" ||
		!hasSourceTag(path.node)
	) {
		return undefined;
	}
	let end = startOf(path.node);
	while (end > 0 && isAsciiWhitespace(S._input.charCodeAt(end - 1))) end--;
	if (S._input.slice(end - 3, end) !== "-->") return undefined;
	const start = S._input.lastIndexOf("<!--", end - 3);
	if (start === -1 || !isFormatIgnored(S._input.slice(start + 4, end - 3))) {
		return undefined;
	}
	let ends = FORMAT_IGNORE_ENDS.get(S._writer);
	if (ends === undefined) {
		ends = new Set();
		for (let node = 1; node <= T._nodeCount; node++) {
			if (
				T._types[node] === NodeType.Comment &&
				isFormatIgnored(dataOf(node))
			) {
				ends.add(endOf(node));
			}
		}
		FORMAT_IGNORE_ENDS.set(S._writer, ends);
	}
	if (!ends.has(end)) return undefined;
	if (
		path.rangeOf(Part.endTag) === null &&
		!(namespaceOf(path.node) === NS_HTML && VOID.has(tagNameOf(path.node))) &&
		!path.flag(Flag.selfClosing)
	) {
		return undefined;
	}
	return path.source();
};

/**
 * @typedef {object} StartTagSpans
 * @property {string} text the start tag as written, or as `synthesizeOpenTag` writes it
 * @property {number} nameEnd where its name ends in `text`
 * @property {number[]} spans per attribute its id, name start and end, value start (-1 for none) and end, offsets into `text`
 * @property {boolean} error whether the tokenizer reported an error where it was read
 */

/**
 * Where an element's start tag holds each attribute, read off the tree: the
 * source tag's own offsets, or those of the one a beautifying print writes for
 * an element the source wrote no tag for.
 * @param {HtmlNodeRef} node the element
 * @returns {StartTagSpans | undefined} the spans, undefined for a tag an edit rewrote
 */
const startTagSpans = (node) => {
	if (S._attrRuns !== null && S._attrRuns.has(node)) return undefined;
	const count = attributeCountOf(node);
	/** @type {number[]} */
	const spans = [];
	if (hasSourceTag(node) && !S._mergedAttrNodes.has(node)) {
		const start = T._starts[node];
		for (let k = 0; k < count; k++) {
			const id = attributeAt(k, node);
			const valueStart = T._attrValueStarts[id];
			spans.push(
				id,
				T._attrNameStarts[id] - start,
				T._attrNameEnds[id] - start,
				valueStart === -1 ? -1 : valueStart - start,
				valueStart === -1 ? -1 : T._attrValueEnds[id] - start
			);
		}
		return {
			text: S._input.slice(start, T._tagEnds[node]),
			nameEnd: T._nameEnds[node] - start,
			spans,
			// An error at the `<` is the text's before it, as in `<<a>`.
			error: tokenErrorIn(start + 1, T._tagEnds[node])
		};
	}
	// As `synthesizeOpenTag` writes a tag when not minifying.
	let text = `<${tagNameOf(node)}`;
	const nameEnd = text.length;
	let error = false;
	for (let k = 0; k < count; k++) {
		const id = attributeAt(k, node);
		const name = T._attrNames[id];
		const value = attrValueOf(id);
		if (k !== 0 && name.charCodeAt(0) === CC_EQUALS) return undefined;
		text += ` ${name}`;
		const nameStart = text.length - name.length;
		if (value === "") {
			spans.push(id, nameStart, text.length, -1, -1);
		} else {
			text += '="';
			const valueStart = text.length;
			text += value.replace(/"/g, "&quot;");
			spans.push(
				id,
				nameStart,
				nameStart + name.length,
				valueStart,
				text.length
			);
			text += '"';
		}
		if (tokenErrorIn(T._attrNameStarts[id], attrEnd(id))) error = true;
	}
	text += ">";
	// A raw value's `&` may read back as a reference in error, as the tag's
	// source would if it were one, so it is laid out as that would be.
	if (!error && text.includes("&")) {
		tokenize(text, 0, {
			parseError: () => {
				error = true;
			}
		});
	}
	return { text, nameEnd, spans, error };
};

/**
 * Offer style and handler values to a beautifying print's renderer without
 * changing other attributes or their surrounding source. An answer is kept for
 * the layout as the attribute's printed value.
 * @param {HtmlPath} path the element being printed
 * @param {string} open serialized opening tag
 * @returns {string} the tag with accepted embedded answers
 */
const beautifyEmbeddedAttributes = (path, open) => {
	if (
		S._xmlMode ||
		S._writer === undefined ||
		S._writer.options.mode !== "beautify" ||
		(S._renderEmbeddedSource === undefined &&
			S._deferEmbeddedSource === undefined &&
			S._embeddedAnswers === undefined)
	) {
		return open;
	}
	const tag = startTagSpans(path.node);
	if (tag === undefined || tag.text !== open) return open;
	const element = asciiLowercase(tagNameOf(path.node));
	const options = S._writer.options;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	const closingIndent = embeddedIndent(path.node);
	const initialIndent = closingIndent + size;
	const padding = " ".repeat(initialIndent);
	const spans = tag.spans;
	let out = "";
	let last = 0;
	for (let k = 0; k < spans.length; k += 5) {
		const valueStart = spans[k + 3];
		if (valueStart === -1) continue;
		const valueEnd = spans[k + 4];
		const quote = open.charCodeAt(valueStart - 1);
		const quoted = quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE;
		const end = valueEnd + (quoted ? 1 : 0);
		const name = asciiLowercase(open.slice(spans[k + 1], spans[k + 2]));
		const style = name === "style";
		if (!style && !isEventHandlerAttribute(element, name)) continue;
		const raw = open.slice(valueStart, valueEnd);
		const value = decodeEntities(raw, true);
		if (style && templateOpenerCount(value) !== 0) continue;
		if (!style && stripAsciiWhitespace(value) === "") continue;
		const start = valueStart - (quoted ? 1 : 0);
		const original = open.slice(start, end);
		const delimiter = quoted ? open[valueStart - 1] : '"';
		/**
		 * @param {string | null | undefined} rendered renderer answer
		 * @returns {string} the quoted answer or authored value
		 */
		const write = (rendered) => {
			if (typeof rendered !== "string" || rendered === value) return original;
			const formatted = /[\r\n]/.test(rendered)
				? `\n${rendered}${rendered.endsWith("\n") ? "" : "\n"}${" ".repeat(
						closingIndent
					)}`
				: rendered.startsWith(padding)
					? rendered.slice(padding.length)
					: rendered;
			const text = quoteDecodedValue(formatted, delimiter);
			return templateOpenerCount(text) > templateOpenerCount(raw)
				? original
				: text;
		};
		const type = style ? CSS_TYPE : JAVASCRIPT_TYPE;
		const as = style ? BLOCK_CONTENTS : EVENT_HANDLER;
		const rendered =
			S._deferEmbeddedSource !== undefined && S._embeddedAnswers === undefined
				? deferEmbedded(value, type, write, as, () => true, initialIndent)
				: write(renderEmbeddedOrNull(value, type, as, initialIndent));
		if (rendered !== original) {
			if (S._embeddedAttrTexts === null) S._embeddedAttrTexts = new Map();
			S._embeddedAttrTexts.set(spans[k], rendered);
		}
		out += open.slice(last, start) + rendered;
		last = end;
	}
	return out + open.slice(last);
};

/**
 * Infra's ASCII lowercase, which is all HTML folds: `toLowerCase` also maps
 * characters the parser leaves alone (U+212A onto `k`). Returns the input
 * itself when there is nothing to fold.
 * @param {string} value source name or value
 * @returns {string} the value as the parser would match it
 */
const asciiLowercase = (value) => {
	for (let i = 0; i < value.length; i++) {
		const c = value.charCodeAt(i);
		if (c >= 0x41 && c <= 0x5a) {
			return (
				value.slice(0, i) +
				value
					.slice(i)
					.replace(/[A-Z]/g, (u) => String.fromCharCode(u.charCodeAt(0) + 0x20))
			);
		}
	}
	return value;
};

// One native scan: a per-character loop pays a compare a code unit per stop.
const UNQUOTED_ATTRIBUTE_VALUE_REGEXP = /^[^\t\n\f\r "'<=>`]+$/;

// A template placeholder, whose output an engine escaping only `&<>"'` would let
// end an unquoted value.
const TEMPLATE_PLACEHOLDER_REGEXP = /\{[{%]|\$\{|\[\[|#\{/;

/**
 * Whether a raw attribute value keeps its meaning unquoted: §13.1.2.3 admits a
 * non-empty run with no whitespace, quote, backtick, `=`, `<` or `>`. Character
 * references decode identically either way, so `&` needs no guard.
 * @param {string} raw raw (undecoded) value, without its quotes
 * @returns {boolean} true when the unquoted form re-parses to the same value
 */
const canUnquoteAttributeValue = (raw) =>
	UNQUOTED_ATTRIBUTE_VALUE_REGEXP.test(raw) &&
	!TEMPLATE_PLACEHOLDER_REGEXP.test(raw);

/**
 * Whether the run spells a name no HTML vocabulary would: sorting such a tag
 * reorders the statement another language wrote its delimiters into.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {number} count how many attributes the element has
 * @returns {boolean} true where one of the names is no word
 */
const holdsForeignSyntax = (path, count) => {
	for (let i = 0; i < count; i++) {
		const name = attrNameOf(attributeAt(i, path.node));
		if (!isWordSpan(name, 0, name.length)) return true;
	}
	return false;
};

/**
 * Rewrite an opening tag from its own source spans, collapsing the whitespace
 * between its attributes to one space and dropping the quotes around any value
 * that is legal unquoted (§13.1.2.3). webpack's own late asset passes match the
 * sentinels they left behind with the quote optional, so they still see them
 * (see `INTEGRITY_SENTINEL_REGEXP`); a third-party post-processor that regexes
 * emitted HTML assuming quotes would not, which is why `removeAttributeQuotes`
 * is off by default in html-minifier.
 *
 * Falls back to the source tag when an attribute lies outside it - a repeated
 * `<html>` / `<body>` tag merges its attributes onto the element already open,
 * and those cannot be sliced from here.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {string} open the opening tag's source text
 * @returns {string} the minified opening tag
 */
const minifyOpenTag = (path, open) => {
	const tree = S;
	tree._charsetUndecided = false;
	// A rebuilt tag is written already, and its text is not at source offsets.
	if (tree._mergedAttrNodes.has(path.node)) return open;
	tree._keepUndecidedCharset = true;
	const holes = tree._deferEmbeddedSource;
	const deferred = holes === undefined ? 0 : holes.length;
	const kept = printSteps.rewriteOpenTag(path, open);
	tree._keepUndecidedCharset = false;
	if (!tree._charsetUndecided) return kept;
	// Held as is where the tag goes straight out, as `emitOpening` splits it;
	// inside an element printed whole, marked for `emitPiece` to split.
	const streamed = tree._printOpen[tree._printDepth - 1] === 1;
	if (!streamed && inDeferredSvg(path.node)) return kept;
	// Deferred again under the same ids, so both rewrites spell the same markers.
	if (holes !== undefined) holes.length = deferred;
	const dropped = printSteps.rewriteOpenTag(path, open);
	if (streamed) {
		tree._heldTagNode = path.node;
		tree._heldTagDropped = dropped;
		tree._heldTagKept = kept;
		return dropped;
	}
	const start = sharedStart(dropped, kept);
	const end = sharedEnd(dropped, kept, start);
	const id = tree._markedCharsets.length;
	tree._markedCharsets.push(
		dropped.slice(start, dropped.length - end),
		kept.slice(start, kept.length - end)
	);
	return `${dropped.slice(0, start)}${charsetMark(id)}${dropped.slice(
		dropped.length - end
	)}`;
};

/**
 * The mark standing for the `id`th dropped and kept pair in `_markedCharsets`.
 * @param {number} id the pair's index
 * @returns {string} the mark
 */
const charsetMark = (id) => `\0charset${charsetMarkInfix()}${id}\0`;

/**
 * What a mark of `minifyOpenTag`'s carries between `charset` and its id, chosen
 * once a run so that no NUL the source carried spells it: none where the source
 * holds no NUL, else taken from the source's digest, which it cannot spell ahead.
 * @returns {string} the infix
 */
const charsetMarkInfix = () => {
	let infix = S._charsetMarkInfix;
	if (infix === undefined) {
		const input = S._input;
		infix = "";
		if (input.includes("\0")) {
			/** @type {string} */
			const printedDigest = require("../util/createHash")("xxhash64")
				.update(input)
				.digest("hex");

			let n = 0;
			while (input.includes(`\0charset${printedDigest}${n}:`)) n++;
			infix = `${printedDigest}${n}:`;
		}
		S._charsetMarkInfix = infix;
	}
	return infix;
};

/**
 * Whether an element sits in an SVG subtree offered whole to a caller that
 * answers later, whose source would carry a mark out of this print.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when it does
 */
const inDeferredSvg = (node) => {
	if (S._deferEmbeddedSource === undefined) return false;
	for (let a = parentOf(node); a !== 0; a = parentOf(a)) {
		if (namespaceOf(a) === NS_SVG) return true;
	}
	return false;
};

/**
 * How many characters a tag's dropped and kept rewrites share at their start.
 * @param {string} dropped the rewrite without the undecided charset
 * @param {string} kept the rewrite with it
 * @returns {number} the length of their common start
 */
const sharedStart = (dropped, kept) => {
	let start = 0;
	while (dropped.charCodeAt(start) === kept.charCodeAt(start)) start++;
	return start;
};

/**
 * How many characters a tag's dropped and kept rewrites share at their end,
 * past the start they share.
 * @param {string} dropped the rewrite without the undecided charset
 * @param {string} kept the rewrite with it
 * @param {number} start the length of their common start
 * @returns {number} the length of their common end
 */
const sharedEnd = (dropped, kept, start) => {
	let end = 0;
	while (
		end < dropped.length - start &&
		dropped.charCodeAt(dropped.length - 1 - end) ===
			kept.charCodeAt(kept.length - 1 - end)
	) {
		end++;
	}
	return end;
};

/**
 * The node and attribute columns one parse writes: the document as typed-array
 * columns indexed by node and attribute id. `T` is the tree being read; a nested
 * run parks it in a spare beside the parser's (see `swapTrees`).
 */
class SyntaxTree {
	constructor() {
		/** bits 0-1 namespace (`NS_*`), bit 2 self-closing (void), bit 3 template content */
		this._flags = EMPTY_U8;
		this._nodeCapacity = 0;
		this._nodeCount = 0;
		// One attribute is one integer id here, and an element holds a contiguous run.
		// Values are read from the source by offset and the serializer name from the
		// adjusted name, so only the name pointer is retained per attribute.
		this._attrCapacity = 0;
		this._attrCount = 0;
		this._firstChildren = EMPTY_I32;
		/** `NodeType` per node */
		this._types = EMPTY_U8;
		this._nextSiblings = EMPTY_I32;
		// The other node columns sit here too: a column read off this constant object
		// costs the optimizer no initialization or type check, a `let` binding both.
		this._starts = EMPTY_I32;
		this._ends = EMPTY_I32;
		/** end offset of an element's opening tag (after `>`) */
		this._tagEnds = EMPTY_I32;
		/** end offset of an element's tag name */
		this._nameEnds = EMPTY_I32;
		/**
		 * A raw-text element's body end under `skip.text`, a template's content
		 * fragment or a comment's next comment in a source tree. The node type
		 * and `FLAG_HAS_TEMPLATE` distinguish these uses.
		 */
		this._contentEnds = EMPTY_I32;
		this._parents = EMPTY_I32;
		this._lastChildren = EMPTY_I32;
		/** first attribute id of an element's contiguous run */
		this._attrStarts = EMPTY_I32;
		/** attribute count of an element's run */
		this._attrCounts = EMPTY_I32;
		// Highest id `_nodeCount` reached this parse. Streaming rewinds the allocator,
		// so `_nodeCount` no longer bounds the ids written, and the release pass has to
		// clear up to here or a recycled slot keeps its strings alive.
		this._nodeHighWater = 0;
		/** @type {string[]} tag name / text data / comment data / doctype name */
		this._strings = [];
		this._attrNameStarts = EMPTY_I32;
		this._attrNameEnds = EMPTY_I32;
		this._attrValueStarts = EMPTY_I32;
		this._attrValueEnds = EMPTY_I32;
		/** bit 0: name has a `FOREIGN_ATTR_NS` serializer name (set on foreign adjust) */
		this._attrFlags = EMPTY_U8;
		/** @type {string[]} lowercased (foreign-content: adjusted) attribute name */
		this._attrNames = [];
		/** @type {(string | null)[]} value override (null = slice the source by offset) */
		this._attrValues = [];
		/** @type {SyntaxParser | null} the parse state a taken tree reads, null in `T` and once released */
		this._parser = null;
	}

	/**
	 * Hand the tree back once nothing reads it: the next take reuses a small
	 * one, its source let go, and a large one is let go whole.
	 * @returns {void}
	 */
	release() {
		if (activeTrees.has(this)) {
			throw new Error(
				"html syntax: release() was called on a tree a run is still reading"
			);
		}
		if (lentTree === this) returnLent();
		const parser = this._parser;
		if (parser === null) return;
		this._parser = null;
		swapTrees(parser, this);
		releaseColumns();
		// The spare takes the columns, not this handle, which a later keep would revive.
		const spare = spareTree === null ? new SyntaxTree() : null;
		if (spare !== null) for (const key of COLUMN_FIELDS) swapColumn(spare, key);
		swapTrees(parser, this);
		if (spare === null) return;
		spareTree = spare;
		spareParser = parser;
	}
}

/**
 * The state of the parse, walk and print reading one HTML document: the
 * tokenizer and tree builder, the per-run options and cursors; the columns are
 * its `SyntaxTree`. A run a visitor starts parks it in a spare (see `swapTrees`).
 * @experimental exposed as `webpack.html.syntax.parser.Parser`; unstable API
 */
class SyntaxParser extends Tokenizer {
	constructor() {
		super();
		// The module's one tree, which every parser, spare or not, writes through `T`.
		/** @type {SyntaxTree} */
		this._tree = T;
		// The source open tag `_elementOpenTag` last read - its second result, passed
		// out of band so the per-element pair costs no object.
		this._elementOpenSource = "";
		// The caller's renderer for source nested in this document, set per print: the
		// only way any of it is minified, `builtinEmbeddedRenderer` being webpack's own.
		/** @type {EmbeddedSourceRenderer | undefined} */
		this._renderEmbeddedSource = undefined;
		// Where an asynchronous caller's embedded sources are recorded instead of
		// rendered, set per print; what the print decides from a body reads its source.
		/** @type {DeferredEmbeddedSource[] | undefined} */
		this._deferEmbeddedSource = undefined;
		// What a print before this one was answered, set where `processAsync` prints
		// again because an answer overturned a choice made without it.
		/** @type {((offer: Omit<DeferredEmbeddedSource, "build">) => string | undefined) | undefined} */
		this._embeddedAnswers = undefined;
		// Whether the body being rendered is written back escaped, set around a
		// foreign subtree's literal-text element: its answer arrives after the walk,
		// so the escaping rides with the deferred write rather than the printer.
		this._escapeEmbedded = false;
		// How many template delimiters that body's source spells, past which an
		// answer's are escaped: the source kept those escaped.
		this._escapeEmbeddedOpeners = 0;
		/** @type {Map<HtmlNodeRef, HtmlNodeRef[]> | null} */
		this._fosteredRuns = null;
		// The print's minifier options as `MINIFY_*` bits, resolved once per run from
		// `HtmlProcessOptions`; the SVG ones turn off again when the document needs them.
		this._minifyOptions = MINIFY_DEFER_SRCDOC;
		// How far text whitespace may be collapsed (see `HtmlProcessOptions`) - set per
		// print, like `_minifying`. "none" is off; the rest name how much of the
		// whitespace against a boundary no line box reaches goes with it.
		/** @type {"none" | "conservative" | "smart" | "all"} */
		this._collapseWhitespace = "none";
		// Whether the last parse read XML, which the printer then writes back as XML.
		this._xmlMode = false;
		// Whether that XML expanded an entity into markup, so it prints as written.
		this._xmlVerbatim = false;
		// Whole-document properties, so a substring cannot hold what the input does not,
		// and decoding introduces neither: a numeric reference to 0 yields U+FFFD, and
		// CR normalization runs on the raw slice first. An unset flag costs the old scan.
		this.inputHasCr = true;
		// The offset of the source's next `&` (its length when none is left); -1
		// until a text run asks.
		this.nextAmpersand = -1;
		// ---- HTML tree-construction parser state ----
		// What each token reads and writes: a field of this constant object is read
		// without the initialization check an access to a closed-over `let` pays.
		this.inputHasNul = true;
		this.skipText = false;
		/** the insertion mode, a `MODE_*` */
		this.mode = 0;
		this.framesetOk = true;
		this.pendAttrStart = 0;
		// Whether §13.2.5.33 dropped a repeated name from the tag being read; a tag
		// that dropped none needs no word test, keeping it off the per-attribute path.
		this.pendAttrDropped = false;
		this.fosterParenting = false;
		this.tokenEnd = 0;
		this.swallowNextNewline = false;
		this.eofInTag = false;
		/** @type {HtmlParseOptions["parseError"]} the running `parseHtml` call's callback */
		this._parseError = undefined;
		// Whether the start tag being processed had its self-closing flag acknowledged.
		this.selfClosingAcknowledged = false;
		/** @type {boolean} whether this parse may stream its walk (owned by `grammar`) */
		this._streamEligible = false;
		// Build only source nodes for a print or a tree kept for a later print.
		this._sourceTree = false;
		/** set when `open` was spliced mid-stack, so the next sync scans it in full */
		this._openSpliced = false;
		/** set by `popOpen`: the open stack changed, so the walk has work at token end */
		this._openStackChanged = false;
		// The tree itself, valid until this tree's next parse.
		this._input = "";
		/** @type {{ parent: number, nodes: Set<number> } | undefined} a minified foreign body's leading whitespace, for the printer */
		this._leadingWhitespace = undefined;
		/** @type {HtmlElement} 0 = none */
		this.head = 0;
		// Which attribute defaults may be dropped (see `HtmlProcessOptions`), off
		// unless asked for: whichever tier drops one, the page stops carrying an
		// attribute that `getAttribute` and every attribute selector read.
		/** @type {"none" | "smart" | "all"} */
		this._removeRedundantAttributes = "none";
		// Whether the document declares UTF-8, which makes `<script charset=utf-8>` redundant.
		/** @type {boolean | undefined} */
		this._declaresUtf8 = false;
		// The `<script charset=utf-8>` pieces printed dropped while that answer is
		// still out, each with the text it writes back where the answer is no.
		/** @type {number[] | null} */
		this._heldCharsets = null;
		/** @type {string[]} */
		this._heldCharsetTexts = [];
		// The `<script charset=utf-8>` attributes the compression plugin drops
		// where the print declares UTF-8, which its first 1024 bytes decide.
		/** @type {Set<number> | null} */
		this._utf8Charsets = null;
		// Out of band from `minifyOpenTag`: an undecided charset it met, whether it
		// prints that one, and the tag it held for `emitOpening` to split.
		this._charsetUndecided = false;
		this._keepUndecidedCharset = false;
		/** @type {HtmlNodeRef} */
		this._heldTagNode = 0;
		this._heldTagDropped = "";
		this._heldTagKept = "";
		// What marks carry between `charset` and their id, undefined until asked, and
		// the dropped and kept text of each tag marked in an element printed whole.
		/** @type {string | undefined} */
		this._charsetMarkInfix = undefined;
		/** @type {string[]} */
		this._markedCharsets = [];
		/** @type {Map<HtmlNodeRef, HtmlNodeRef> | null} */
		this._fosteredNodes = null;
		// Tables whose run has to move but cannot be replayed by re-nesting it. Their own
		// source is what produced the tree, so it is what prints.
		/** @type {Set<HtmlNodeRef> | null} */
		this._fosterVerbatim = null;
		/** @type {Set<HtmlNodeRef> | null} */
		this._fosterHolders = null;
		// ---- per-parse and per-run state ----
		// Set while a value whose character references decode to more template
		// delimiters than its source spells literally is re-spelled.
		this._escapeTemplateOpeners = false;
		// The single doctype node's public/system ids (a document inserts at most one
		// doctype node - later doctype tokens are ignored - so no column is needed).
		/** @type {string | null} */
		this._doctypePublicId = null;
		/** @type {string | null} */
		this._doctypeSystemId = null;
		// Where the doctype's identifiers are written, -1 without one.
		this._doctypePublicStart = -1;
		this._doctypePublicEnd = -1;
		this._doctypeSystemStart = -1;
		this._doctypeSystemEnd = -1;
		// Elements a repeated `<html>` / `<body>` start tag merged attributes onto
		// (§13.2.6.4.4, §13.2.6.4.7). The merged names are not in the element's source
		// open tag, so the printer rebuilds that tag instead of echoing it.
		/** @type {Set<number>} */
		this._mergedAttrNodes = new Set();
		// Attribute runs whose start tag dropped a duplicate name and spells one no
		// HTML vocabulary does: the printer hands those back whole (see `isWordSpan`).
		/** @type {Set<number>} */
		this._foreignSyntaxAttrRuns = new Set();
		// A processing instruction's target; its data rides in `_strings` like a
		// comment's. A map, since a second string column per node would cost more.
		/** @type {Map<HtmlNodeRef, string>} */
		this._piTargets = new Map();
		/** @type {LocConverter | undefined} made by the first `A.loc` of a parse */
		this._locConverter = undefined;
		this._skipComments = false;
		this._skipDoctype = false;
		/** @type {HtmlNodeRef} */
		this._doc = 0;
		this._originalMode = 0;
		/** @type {HtmlElement[]} stack of open elements (bottom .. top) */
		this._open = [];
		// Each node's place in parse order, by id, from 1: a streamed walk reuses
		// ids once it flushes, so `A.ordinal` reads this instead.
		this._ordinals = EMPTY_I32;
		this._ordinalCount = 0;
		/** how much of `_open` `_openPs` and `_openButtonBounds` index */
		this._scopeIndexed = 0;
		/** @type {number[]} positions in `_open` of its HTML `p` elements */
		this._openPs = [];
		/** @type {number[]} positions in `_open` of the elements bounding button scope */
		this._openButtonBounds = [];
		/** @type {HtmlNodeRef[]} active formatting elements (AFE_MARKER = marker) */
		this._afe = [];
		/** @type {HtmlElement} 0 = none */
		this._form = 0;
		/** @type {number[]} */
		this._templateModes = [];
		this._quirks = false;
		// The document mode depends on the reader (see `isDisputedDoctype`).
		this._quirksDisputed = false;
		// An `<iframe srcdoc>` document, which §13.2.6.4.1 never puts in quirks mode.
		this._srcdocDocument = false;
		/** @type {HtmlElement} fragment context element (0 = document parse) */
		this._fragment = 0;
		// Which of `</html>` / `</head>` / `</body>` the source spelled, per parse: the
		// tree records no end tag, and `removeImpliedTags` keeps the ones that were written.
		this._sourceShellEnds = 0;
		// Where the source's `</body>` starts, which content read after it moves
		// past in the tree; -1 for none, -2 when it wrote more than one.
		this._bodyEndTag = -1;
		// Where the source's `</html>` after the body starts, -1 for none.
		this._htmlEndTag = -1;
		// Where each tokenizer parse error starts, in source order.
		/** @type {number[]} */
		this._tokenErrors = [];
		// Each repeated attribute a start tag dropped, as name start and end and
		// value start and end (-1 without one), in source order.
		/** @type {number[]} */
		this._droppedAttrs = [];
		// Where the first node placed after the body starts, while nothing has gone
		// back into it since; -1 otherwise. What the input left open ends there.
		this._leftBodyAt = -1;
		// A fragment whose context holds raw text: no start tag opened it, so no end
		// tag is appropriate to it, while the tokenizer takes the context's name as one.
		this._fragmentRawText = false;
		this._sawSelectedContent = false;
		/** @type {HtmlElement} element still consuming text at EOF, 0 for none */
		this._textAtEof = 0;
		/** @type {HtmlNodeRef} first comment allocated in this tree, 0 for none */
		this._firstComment = 0;
		/** @type {HtmlNodeRef} tail of the comment list */
		this._lastComment = 0;
		/** @type {Map<string, string> | null} internal general entities the DOCTYPE declared */
		this._xmlEntities = null;
		// Normalized XML attribute values by attribute id, decoded once per parse: a
		// column as the attribute's others are, since ids are dense and handed out in order.
		/** @type {((string | undefined)[] | undefined)[]} */
		this._xmlAttributeValues = [];
		// The first `&` in the source at or past the last attribute value asked about,
		// the source's length for none, -1 before any: a parse asks in source order,
		// so it searches the source for one once.
		this._xmlNextAmpersand = -1;
		// The same for a print's line feeds, tabs, `&` and `<`, and the offset last
		// asked about, -1 where the source is another than they were found in.
		this._xmlNextSpecial = [-1, -1, -1, -1];
		this._xmlSpecialsFrom = -1;
		// The source range of the entity reference being tokenized, -1 outside one:
		// what the replacement text builds is reported there.
		this._xmlEntityRangeStart = -1;
		/** @type {Map<string, boolean> | null} which entities expand to markup, as far as asked */
		this._xmlMarkupEntities = null;
		this._xmlEntityRangeEnd = -1;
		/** @type {Map<string, Map<string, XmlAttributeDeclaration>> | null} attributes the DOCTYPE declared, per element */
		this._xmlAttributeDeclarations = null;
		/** @type {string[]} entities being expanded, innermost last */
		this._xmlEntityStack = [];
		this._xmlExpansionBudget = 0;
		// What an entity referenced outside any other decodes to, and the budget
		// that spent, per parse and kept only while it runs. The budget only shrinks,
		// so while what is left covers a result, decoding again would give it again.
		/** @type {Map<string, { text: string, cost: number }> | null} */
		this._xmlTextEntityMemo = null;
		/** @type {Map<string, { text: string, cost: number }> | null} */
		this._xmlAttributeEntityMemo = null;
		this._xmlEntityMemoOpen = false;
		/** @type {MutableToken} */
		this._tok = {
			type: TOKEN_EOF,
			name: "",
			data: "",
			attrs: { start: 0, count: 0 },
			selfClosing: false,
			start: 0,
			end: 0,
			publicId: null,
			systemId: null,
			publicStart: -1,
			publicEnd: -1,
			systemStart: -1,
			systemEnd: -1,
			forceQuirks: false,
			swallowNewline: false,
			pos: { start: 0, end: 0, tagEnd: 0, nameEnd: 0 }
		};
		// Reused result of `appropriatePlace` - consumed synchronously by
		// `insertAtPlace` and never retained, so one shared object avoids an
		// allocation per inserted node.
		/** @type {InsertionPlace} */
		this._sharedPlace = { parent: this._doc, beforeNode: 0 };
		/** @type {CharToken[] | null} */
		this._pendingTableChars = null;
		// Sub-ranges of the instruction last scanned, read only right after a match.
		this._piScanTargetEnd = 0;
		this._piScanDataStart = 0;
		this._piScanDataEnd = 0;
		// Which rewrites this print makes. One object rather than a flag apiece: it is
		// read straight off the options, and a fixed shape keeps each read monomorphic.
		/** @type {Required<HtmlTransformOptions>} */
		this._transforms = DEFAULT_TRANSFORMS;
		/**
		 * Whether each element ends up empty in the output, memoized: the answer is
		 * fixed for a parse, and the walk that finds it is the whole subtree.
		 * @type {Map<HtmlNodeRef, boolean>}
		 */
		this._emptyElements = new Map();
		// Which comments this print keeps, with a pattern already compiled to the
		// predicate it stands for - `true` every one, `false` none, `"some"` the ones
		// that carry something (see `keepComment`).
		/** @type {boolean | "some" | ((comment: string, line: number, column: number) => boolean)} */
		this._commentsKept = "some";
		// The source a predicate's comment stands in, and the converter placing one,
		// built on the first comment asked about.
		this._commentInput = "";
		/** @type {LocConverter | undefined} */
		this._commentLocs = undefined;
		// The quote an XML attribute takes when both cost the same (see `xmlQuote`).
		/** @type {"\"" | "'"} */
		this._xmlQuote = '"';
		/** @type {Set<HtmlNodeRef>} */
		this._svgIdAncestors = new Set();
		// Path data to its compact spelling, by what else the spelling depends on.
		/** @type {Map<number, Map<string, string | null>>} */
		this._svgPathSpellings = new Map();
		// What flattening a remembered spelling read, never used.
		this._svgPathFlattened = 0;
		// Decimal places SVG numbers round to, or -1 to keep them exact.
		this._svgPrecision = -1;
		// Decimal places a recomposed transform's angle rounds to, or -1 to keep it.
		this._svgAnglePrecision = -1;
		// Whether curves fit arcs as svgo checks them, at three points and unrounded.
		this._looseSvgArcs = false;
		/** @type {Set<number> | null} */
		this._xmlColorAttributes = null;
		/** @type {Map<number, string> | null} */
		this._xmlShortenedNumbers = null;
		/** @type {Set<HtmlNodeRef> | null} */
		this._xmlRemovedNodes = null;
		// The root a print has yet to settle, once its `enter` visitors have run.
		/** @type {HtmlNodeRef} */
		this._unpreparedRoot = 0;
		/** @type {Set<number> | null} */
		this._xmlRemovedAttributes = null;
		/** @type {Map<number, string> | null} */
		this._xmlRenderedStyles = null;
		// Tree construction repaired the source nesting, for example by
		// reconstructing a formatting element outside its original parent.
		this._recoveredNesting = false;
		// Serializing the recovered nesting would produce a different tree.
		this._ambiguousNesting = false;
		/** @type {HtmlNodeRef[] | null} this parse's fosters, flat: table, then node */
		this._fosteredLog = null;
		/** @type {Map<HtmlNodeRef, boolean> | null} */
		this._fosterMoves = null;
		// That holder and everything still open around it: the slice runs to where the
		// source stopped, so an end tag none of them was given cannot be invented here.
		/** @type {Set<HtmlNodeRef> | null} */
		this._fosterOpenTail = null;
		/** @type {number} how far the furthest verbatim span reached */
		this._fosterSpanEnd = 0;
		// WHY: how much of the `<html>` / `<head>` / `<body>` shell §13.1.2.4 lets the
		// parser imply may be left out. Every other optional tag goes unconditionally,
		// since nothing can observe that, but these six are what a consumer reading the
		// page with a regexp rather than a parser looks for. `"smart"` drops the one
		// such a reader never matches: the `<html>` start tag, omittable only with no
		// attribute at all, so the `<html lang=en>` anyone greps for keeps its tag.
		// `</html>` stays with it, since a truncation check reads a page as complete by
		// finding one.
		/** @type {"none" | "smart" | "all"} */
		this._removeImpliedTags = "smart";
		// Each `<style>` body the emptiness check rendered, by its text, until the
		// printer takes it - so asking whether a sheet prints does not render it twice.
		/** @type {Map<string, string> | null} */
		this._renderedSheets = null;
		// One list's token spans, reused: ordering a list allocates only its result.
		/** @type {number[]} */
		this._tokenSpanStarts = [];
		/** @type {number[]} */
		this._tokenSpanEnds = [];
		// A hash of each span's length and edge code units, so two tokens that cannot
		// be equal are told apart without reading either.
		/** @type {number[]} */
		this._tokenSpanKeys = [];
		// Reused by `sortedAttributes`: one element's attribute indices and their
		// ranks, so ordering a tag allocates nothing.
		/** @type {number[]} */
		this._sortOrderScratch = [];
		/** @type {HtmlNodeRef[]} reused by `joinXmlTextRuns` for the text nodes it takes out of one element */
		this._droppedTextScratch = [];
		/** @type {number[]} */
		this._sortKeyScratch = [];
		// The print order is a property of the document, so resolving a name to its
		// rank once leaves the per-element sort comparing two integers.
		/** @type {Map<string, number> | null} */
		this._attributeRanks = null;
		// The element whose text runs to the end of the input, past where any end tag
		// could close it, and every element holding it; set per print, null for none.
		/** @type {Set<HtmlNodeRef> | null} */
		this._plaintextHolders = null;
		/** @type {HtmlNodeRef} last table group checked for an optional start tag */
		this._lastTableGroup = 0;
		// Whether anything follows that element in tree order, which a print in tree
		// order would write after it, where it re-parses as its text.
		this._plaintextTrails = false;
		// What `streamTags` decided for the element just entered - passed out of band
		// so each streamed element costs no result object.
		this._streamOpen = "";
		this._streamClose = "";
		// The close that goes with a held-back start tag once it prints: an element
		// whose tag the parser no longer re-implies answers to `removeImpliedTags`.
		this._streamCloseIfOpened = "";
		// The depth of the held-back opener `emitPiece` settled into a start tag, `-1`
		// for none: a slot is taken again once the opener that held it is let go.
		this._materializedDepth = -1;
		/** @type {string[]} */
		this._printCloseIfOpened = [];
		this._streamImplied = "";
		// Whether this print wrote a `</form>` in front of a nested form; reset per print.
		this._nestedFormPrinted = false;
		/** @type {CompiledVisitorMap} */
		this._walkVisitors = EMPTY_VISITORS;
		/** @type {PrintContext | undefined} */
		this._writer = undefined;
		// The node a printing walk went on below after its `enter` called
		// `skipChildren()`, and the visitors held back until it exits; 0 for none.
		this._printSkipped = 0;
		/** @type {CompiledVisitorMap} */
		this._skippedVisitors = EMPTY_VISITORS;
		// WHY: printing in pieces.
		// The printer composes a node from its children's text, so the store would
		// hold every node's until the root is taken - several times the output on a
		// document of any size. A node whose text is exactly `open + children + close`
		// instead emits its opener as it opens and its closer as it exits, with each
		// child going straight out as it finishes, so the store only ever holds the
		// subtrees that cannot. Indexed by print depth, which is the open path.
		/** @type {number} depth of the node the printing walk is on (maintained by `walkRun`) */
		this._printDepth = 0;
		/** @type {number[]} 1 once the opener at that depth is fixed for edits */
		this._printOpen = [];
		/** @type {string[]} the closer the node at that depth still owes */
		this._printClose = [];
		// An omitted `<html>` / `<body>` only materializes when the first thing inside it
		// is whitespace, which is known once the first piece is emitted - so its opener
		// waits in the writer's pending stack until then.
		/** @type {string[]} names of the elements whose openers are held back, innermost last */
		this._printPendingNames = [];
		/** @type {number[]} the depth of each of them */
		this._printPendingDepths = [];
		/** @type {number[]} pending-stack slot of the node at that depth, -1 for none */
		this._printPendingSlot = [];
		/** @type {HtmlLayout | null} formatting context during an HTML beautify walk */
		this._htmlLayout = null;
		/** @type {Map<number, string> | null} embedded attribute answers by id, quoted for beautify or raw CSS for minify */
		this._embeddedAttrTexts = null;
		// The comments a plugin gave new data, which print from it.
		/** @type {Set<HtmlNodeRef> | null} */
		this._rewrittenComments = null;
		/** set when the root's `enter` called `skipChildren()`, so only its `exit` fires */
		this._docSkipped = false;
		/** @type {boolean} whether the walk has started streaming (see `STREAM_MIN_NODES`) */
		this._streaming = false;
		/** @type {HtmlElement[]} open elements whose `enter` has already fired */
		this._entered = [];
		/** `_entered` index whose `enter` called `skipChildren()` (-1 = none) */
		this._skipFrom = -1;
		// WHY: set when a mid-stack `open.splice` removes an element the walk already
		// entered, such as a `</form>` with content still open inside it. The element
		// leaves the stack without its subtree ending, so the stack no longer describes
		// what has finished and reconciling against it would close and re-enter live
		// elements. Rare enough to stop streaming for the rest of the parse: what is
		// visited stays visited, and the remainder is walked at EOF.
		this._streamHalted = false;
		// Children-only skip: set by `A.skipChildren()` during an
		// `enter` dispatch, consumed by the walk.
		this._walkSkipped = false;
		// Set by `A.stop()` for the rest of the parse: no visitor fires after it, and a
		// walk-only parse ends there, the next parse resetting what it left.
		this._walkStopped = false;
		// The visitor lists `A.stop()` emptied in place, put back when the parse ends.
		/** @type {VisitorFn[][] | null} */
		this._walkHalted = null;
		// The walk's current position, the only thing it writes per visit: `A.parent`
		// and `A.index` are read off the link columns when asked.
		/** @type {HtmlNodeRef} */
		this._walkNode = 0;
		this._cursorParents = new Int32Array(CURSOR_SLOTS);
		this._cursorEpochs = new Int32Array(CURSOR_SLOTS);
		this._cursorIndexes = new Int32Array(CURSOR_SLOTS);
		this._cursorChildren = new Int32Array(CURSOR_SLOTS);
		this._cursorCounts = new Int32Array(CURSOR_SLOTS);
		this._cursorEpoch = 1;
		// Whether a visitor edited the tree, so `_editContext` walks the rest of it
		// and the source no longer stands in for a print that does not read back.
		this._edited = false;
		// Whether the visitors firing are `exit` ones, which find their node's children walked.
		this._exiting = false;
		// Whether the run's visitors have `exit` ones for elements, which no halt adds.
		this._elementExits = false;
		// Whether the tree is built, so a walk-only parse's root `enter`, fired
		// before any of it is, edits nothing.
		this._treeBuilt = false;
		// Whether the run walks a kept tree without printing, whose edits its end drops.
		this._keptWalkOnly = false;
		// How a kept tree was read (`xml`, `fragmentContext`), which its prints must match.
		this._keptReadAs = "";
		// Whether the parse running reads text an edit adds into the tree as it stands.
		this._appending = false;
		/** @type {EditContext | undefined} the edits every language makes alike, made by the first */
		this._editContext = undefined;
		// By element, the attribute ids an edit left it, in order, where they no
		// longer stand in one run of the columns.
		/** @type {Map<HtmlElement, number[]> | null} */
		this._attrRuns = null;
		// By attribute id, the element holding it, read once an edit asks.
		/** @type {Map<number, HtmlElement> | null} */
		this._attrOwners = null;
		// Elements whose start tag an edit changed, written anew before it prints.
		/** @type {Set<HtmlElement> | null} */
		this._staleTags = null;
		// By node or attribute, where it stood before an edit wrote its source anew:
		// its start and end, and an element's start tag and tag name ends.
		/** @type {Map<HtmlNodeRef, [number, number, number, number]> | null} */
		this._formerSpans = null;
		/** @type {number} how many `grammar` runs are in progress, the innermost reading `S` */
		this._grammarDepth = 0;
		// Whether a direct parse is running, whose callbacks may not move its tree.
		this._directParsing = false;
		// Whether `T` holds the last direct parse's tree, which no take has taken yet.
		this._parsedHeld = false;
		/** @type {typeof import("../util/SourceProcessor").TextEdits | undefined} */
		this._textEdits = undefined;
	}
}

/**
 * An element's open tag as it stands in the source, before any minifying; also
 * left in `_elementOpenSource`.
 * @param {HtmlPath} path positioned on the element
 * @returns {string} its source open tag
 */
const openTagSource = (path) => {
	if (S._staleTags !== null) settleTag(path.node);
	// A repeated `<html>` / `<body>` start tag adds its unseen attributes to the
	// open element and is itself dropped, so that element's source tag no longer
	// spells its attributes - rebuild it rather than echo a stale one.
	const node = path.node;
	const source =
		S._mergedAttrNodes.size !== 0 && S._mergedAttrNodes.has(node)
			? synthesizeOpenTag(path)
			: openTagOf(node);
	S._elementOpenSource = source;
	return source;
};

/**
 * Whether an XML element can print anything between its tags: minifying drops
 * the comments a `<a/>` then stands in for.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} minify whether minifying
 * @returns {boolean} true when a child may print
 */
const xmlPrintsChildren = (path, minify) => {
	for (let c = firstChild(path.node); c !== 0; c = nextSibling(c)) {
		if (!minify || T._types[c] !== NodeType.Comment) return true;
	}
	return false;
};

// The namespaces whose `<style>` and `style=""` hold CSS; in any other one the
// same names are data a stylesheet has nothing to do with.
const XML_STYLED_NAMESPACES = new Set([
	"http://www.w3.org/2000/svg",
	"http://www.w3.org/1999/xhtml"
]);

/**
 * @param {HtmlElement} node the element
 * @returns {string | null} the namespace its prefix is bound to, or null when none is declared
 */
const xmlElementNamespace = (node) => {
	const name = tagNameOf(node);
	const colon = name.indexOf(":");
	return xmlNamespaceInScope(
		node,
		colon === -1 ? "xmlns" : `xmlns:${name.slice(0, colon)}`
	);
};

/**
 * Whether an XML element is in a namespace that styles with CSS, read off the
 * `xmlns` declarations in scope for its prefix (Namespaces in XML §6.2).
 * @param {HtmlElement} node the element
 * @param {boolean=} svgOnly restrict the check to SVG elements
 * @returns {boolean} true for an SVG or XHTML element
 */
const xmlElementIsStyled = (node, svgOnly = false) => {
	const namespace = xmlElementNamespace(node);
	if (namespace === null) return false;
	return svgOnly
		? namespace === "http://www.w3.org/2000/svg"
		: XML_STYLED_NAMESPACES.has(namespace);
};

// By declaration, the namespace in scope on each element above one asked about:
// each found once, as a deep tree asks it of every element above each one.
/** @type {Map<string, Map<HtmlElement, string | null>>} */
const xmlNamespaceCache = new Map();

/**
 * The value of the nearest `xmlns` declaration of that name in scope.
 * @param {HtmlElement} node the element
 * @param {string} declaration `xmlns` or `xmlns:<prefix>`
 * @returns {string | null} the namespace, or null when none is declared
 */
const xmlNamespaceInScope = (node, declaration) => {
	if (xmlForeignCacheTree !== T._types || xmlForeignCacheInput !== S._input) {
		clearXmlScopeCaches();
	}
	let known = xmlNamespaceCache.get(declaration);
	if (known === undefined) {
		known = new Map();
		xmlNamespaceCache.set(declaration, known);
	}
	/** @type {string | null} */
	let found = null;
	let n = node;
	for (; n !== 0 && T._types[n] === NodeType.Element; n = T._parents[n]) {
		const above = known.get(n);
		if (above !== undefined) {
			found = above;
			break;
		}
		const id = findAttribute(declaration, n);
		if (id !== 0) {
			found = xmlAttributeValue(id);
			if (n !== node) known.set(n, found);
			break;
		}
	}
	// Most elements hold none, so only the ones above are kept.
	if (n !== node) {
		for (let above = T._parents[node]; above !== n; above = T._parents[above]) {
			known.set(above, found);
		}
	}
	return found;
};

// The SVG and MathML elements whose children an HTML parser reads as HTML.
const XML_INTEGRATION_POINTS = new Set([
	"annotation-xml",
	"desc",
	"foreignobject",
	"mi",
	"mn",
	"mo",
	"ms",
	"mtext",
	"title"
]);

/**
 * Whether an element takes what an HTML parser reads under it out of foreign
 * content: a breakout name, an XHTML element, or an integration point above it.
 * @param {HtmlElement} n the element
 * @param {boolean} ancestor whether it is above the element being asked about
 * @returns {boolean} true when it does
 */
const xmlBreaksOut = (n, ancestor) => {
	const name = tagNameOf(n);
	const local = asciiLowercase(name.slice(name.indexOf(":") + 1));
	return (
		FOREIGN_BREAKOUT.has(local) ||
		local === "font" ||
		(ancestor && XML_INTEGRATION_POINTS.has(local)) ||
		xmlElementNamespace(n) === "http://www.w3.org/1999/xhtml"
	);
};

// Per tree, whether an element or one above it breaks out, and whether its
// document is read inline: each asked once, as every element asks them.
/** @type {Map<number, number>} */
const xmlForeignCache = new Map();
/** @type {Uint8Array | undefined} */
let xmlForeignCacheTree;
/** @type {string | undefined} */
let xmlForeignCacheInput;
const XML_ABOVE_BREAKS_OUT = 1;
const XML_NOT_INLINE = 2;

/**
 * Starts both caches over for the tree at hand: the columns are reused across
 * parses, so the input names the tree too.
 * @returns {void}
 */
const clearXmlScopeCaches = () => {
	xmlForeignCache.clear();
	xmlNamespaceCache.clear();
	xmlForeignCacheTree = T._types;
	xmlForeignCacheInput = S._input;
};

/**
 * @param {HtmlElement} node an element
 * @returns {number} its `XML_*` flags, for it as an element above another
 */
const xmlForeignFlags = (node) => {
	if (xmlForeignCacheTree !== T._types || xmlForeignCacheInput !== S._input) {
		clearXmlScopeCaches();
	}
	const cached = xmlForeignCache.get(node);
	if (cached !== undefined) return cached;
	/** @type {number[]} */
	const pending = [];
	let n = node;
	let flags = -1;
	for (; n !== 0 && T._types[n] === NodeType.Element; n = T._parents[n]) {
		const known = xmlForeignCache.get(n);
		if (known !== undefined) {
			flags = known;
			break;
		}
		pending.push(n);
	}
	if (flags === -1) {
		// the root: only an SVG or MathML document is read inline by a page
		const root = pending[pending.length - 1];
		const rootName = tagNameOf(root);
		const rootLocal = asciiLowercase(rootName.slice(rootName.indexOf(":") + 1));
		flags = rootLocal === "svg" || rootLocal === "math" ? 0 : XML_NOT_INLINE;
	}
	for (let i = pending.length - 1; i >= 0; i--) {
		if (xmlBreaksOut(pending[i], true)) flags |= XML_ABOVE_BREAKS_OUT;
		xmlForeignCache.set(pending[i], flags);
	}
	return flags;
};

/**
 * XML character data in its shortest well-formed spelling: as it stands where
 * nothing in it is markup, else a CDATA section, else escaped.
 * @param {string} text decoded text
 * @param {boolean=} cdata whether a CDATA section may hold it
 * @returns {string} the text as XML content
 * @experimental exposed as `webpack.html.syntax.parser.xmlCharacterData`; unstable API
 */
const xmlCharacterData = (text, cdata = true) => {
	if (!text.includes("<") && !text.includes("&")) {
		return text.replace(/]]>/g, "]]&gt;").replace(/\r/g, "&#13;");
	}
	return !cdata || text.includes("]]>") || text.includes("\r")
		? escapeXmlText(text)
		: `<![CDATA[${text}]]>`;
};

/**
 * A source XML start tag's opener, attributes as written and closer, read from
 * the tree; undefined for a tag the layout keeps as written.
 * @param {HtmlNodeRef} node the element
 * @returns {XmlStartTagParts | undefined} its parts
 */
const xmlStartTagParts = (node) => {
	if (!hasSourceTag(node)) return undefined;
	const start = T._starts[node];
	const end = T._tagEnds[node];
	if (tokenErrorIn(start + 1, end)) return undefined;
	const tag = /** @type {NonNullable<ReturnType<typeof startTagSpans>>} */ (
		startTagSpans(node)
	);
	const source = tag.text;
	const spans = droppedAttrSpans(node, tag.spans);
	/** @type {string[]} */
	const attributes = [];
	let last = tag.nameEnd;
	let unquoted = false;
	for (let k = 0; k < spans.length; k += 5) {
		// A DTD's default value is in the tree, not the tag.
		if (spans[k + 1] < 0) continue;
		if (!TAG_GAP_REGEXP.test(source.slice(last, spans[k + 1]))) {
			return undefined;
		}
		const valueStart = spans[k + 3];
		const quote = source.charCodeAt(valueStart - 1);
		unquoted =
			valueStart !== -1 &&
			quote !== CC_QUOTATION_MARK &&
			quote !== CC_APOSTROPHE;
		last = valueStart === -1 ? spans[k + 2] : spans[k + 4] + (unquoted ? 0 : 1);
		attributes.push(source.slice(spans[k + 1], last));
	}
	const closer = source.slice(last);
	if (!TAG_TAIL_REGEXP.test(closer)) return undefined;
	return {
		opener: source.slice(0, tag.nameEnd),
		attributes,
		closer: closer.trim(),
		unquoted
	};
};

/**
 * An XML element's start tag: as written, or when minifying rebuilt with one
 * space between attributes and each value in its shortest well-formed spelling.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} minify whether minifying
 * @param {boolean} empty whether it closes itself
 * @param {import("../util/printDoc").LayoutOptions=} options layout settings
 * @returns {string} the start tag
 */
const xmlOpenTag = (path, minify, empty, options = {}) => {
	const node = path.node;
	if (S._staleTags !== null) settleTag(node);
	if (!minify) {
		const source = printSteps.formatStartTag(openTagOf(node), node, options);

		// In `<a b=c/>` the `/` ends the unquoted value and closes nothing.
		const closed = (T._flags[node] & FLAG_SELF_CLOSING) !== 0;
		if (!closed && !empty) return source;
		return source.slice(0, closed ? -2 : -1) + (empty ? "/>" : ">");
	}
	return printSteps.minifyXmlOpenTag(path, empty);
};

/**
 * Whether an element's end tag would print where it re-parses as literal text:
 * the element is or holds the one `textRunsToEnd` holds for.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when no end tag may print for it
 */
const endTagReadsAsText = (node) =>
	S._plaintextHolders !== null && S._plaintextHolders.has(node);

/**
 * An element's end tag as the printer would emit it.
 * @param {HtmlPath} path positioned on the element
 * @param {string} name its tag name
 * @param {string} open its source open tag
 * @param {boolean} innerEmpty whether it printed no children
 * @param {boolean} minify whether minifying
 * @returns {string} the end tag, `""` when it carries nothing
 */
const elementCloseTag = (path, name, open, innerEmpty, minify) => {
	const node = path.node;
	// Everything after `<plaintext>` is text, so an emitted end tag would re-parse
	// as literal text; a foreign element the tokenizer self-closed (`<rect/>`)
	// needs none either. In HTML the `/` closes nothing.
	if (
		endTagReadsAsText(node) ||
		(innerEmpty && spellsSelfClosing(node)) ||
		(minify && canOmitEndTag(path, name, node))
	) {
		return "";
	}
	// `</name>` spelled by the source, falling back to the element's own name when
	// there is no source end tag to echo. Read here rather than up front: an
	// omitted end tag throws it away, and that is what minifying mostly does.
	if (minify && namespaceOf(node) === NS_HTML) {
		// The source name folds to the element's own - the common case, answered
		// off the raw range without building the source spelling to cut apart.
		if (
			spellsStoredName(node) ||
			rangeAsciiCaseInsensitiveMatch(
				S._input,
				startOf(node) + 1,
				nameEndOf(node),
				name
			)
		) {
			return endTagFor(name);
		}
		return `</${asciiLowercase(closeTagOf(node).slice(2, -1)).trim() || name}>`;
	}
	const sourceClose = closeTagOf(node);
	return sourceClose === "" ? endTagFor(name) : sourceClose;
};

/**
 * Whether a foreign element's start tag set the tokenizer's self-closing flag,
 * which closes it. Its spelling cannot tell: in `<math a=/>` the `/` ends a value.
 * @param {HtmlNodeRef} node the element
 * @returns {boolean} true when the tag is self-closing
 */
const spellsSelfClosing = (node) =>
	namespaceOf(node) !== NS_HTML && (T._flags[node] & FLAG_SELF_CLOSING) !== 0;

/**
 * Whether an implied element is the `<html>` / `<body>` whose start tag is
 * written after all when what it holds would not re-parse into it. Not the
 * `<html>` a fragment parse roots its nodes in: it stands for the context
 * element, which parses its own content, and nothing re-parses into it.
 * @param {string} name the implied element's tag name
 * @returns {boolean} true for an implied shell element of the document
 */
const opensImpliedShell = (name) =>
	name === "body" || (name === "html" && S._fragment === 0);

/**
 * Whether re-parsing an implied `<html>` / `<body>`'s children without its start
 * tag would not hand them back: a start tag `inBody` ignores still closed
 * `<head>` on the way there, so a head element written after one belongs to the
 * body, and §13.2.6.4.6 gives it back to the head the modes had already left. A
 * comment goes further out still, to the element above.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the implied element
 * @returns {boolean} true when its start tag has to materialize
 */
const contentOpensOutside = (path, node) => {
	// What prints first, as for every other omitted tag: whitespace the collapse
	// drops leaves what follows it first.
	let first = T._firstChildren[node];
	while (first !== 0 && printsNothing(path, first)) {
		first = T._nextSiblings[first];
	}
	if (first === 0) return false;
	const type = T._types[first];
	if (type === NodeType.Comment || type === NodeType.ProcessingInstruction) {
		return true;
	}
	// A `<noscript>` the "in head" mode still reads, before an omitted `</head>`.
	return (
		type === NodeType.Element &&
		namespaceOf(first) === NS_HTML &&
		(HEAD_ELEMENTS.has(tagNameOf(first)) ||
			BODY_START_KEPT_BEFORE.has(tagNameOf(first)))
	);
};

/**
 * Keep an unedited CDATA-like owner's whole content span together. HTML reads
 * the opener as a bogus comment, so ignored end tags can be absent from its
 * text nodes even though their source spelling is safe to retain.
 * @param {HtmlPath} path the owner
 * @returns {string | undefined} authored content with complete provenance
 */
const sourceCdataBody = (path) => {
	if (
		S._xmlMode ||
		S._edited ||
		S._recoveredNesting ||
		S._fosteredLog !== null ||
		namespaceOf(path.node) !== NS_HTML
	) {
		return undefined;
	}
	let found = false;
	let lastClose = -1;
	for (
		let child = firstChild(path.node);
		child !== 0;
		child = nextSibling(child)
	) {
		if (T._types[child] === NodeType.Element) return undefined;
		if (
			T._types[child] !== NodeType.Comment ||
			!path.source(child).startsWith("<![CDATA[")
		) {
			continue;
		}
		const close = S._input.indexOf("]]>", startOf(child) + 9);
		if (close === -1) return undefined;
		lastClose = Math.max(lastClose, close + 3);
		if (endOf(child) < close + 3) found = true;
	}
	if (
		!found ||
		path.rangeOf(Part.startTag) === null ||
		path.rangeOf(Part.endTag) === null
	) {
		return undefined;
	}
	const start = path.startOf(Part.content);
	const end = path.startOf(Part.endTag);
	return start >= 0 && lastClose <= end
		? S._input.slice(start, end)
		: undefined;
};

/**
 * @returns {string | undefined} an unedited text/comment-only CDATA document
 */
const sourceCdataDocument = () => {
	if (
		S._xmlMode ||
		S._edited ||
		S._recoveredNesting ||
		S._fosteredLog !== null ||
		!S._input.includes("<![CDATA[")
	) {
		return undefined;
	}
	let found = false;
	for (let node = 1; node <= T._nodeCount; node++) {
		const type = T._types[node];
		if (
			(type === NodeType.Element && hasSourceTag(node)) ||
			type === NodeType.Doctype ||
			type === NodeType.ProcessingInstruction
		) {
			return undefined;
		}
		if (
			type === NodeType.Comment &&
			S._input.startsWith("<![CDATA[", startOf(node))
		) {
			found = true;
		}
	}
	return found ? S._input : undefined;
};

/**
 * Whether an HTML opener is fixed when the walk enters its children. Visitors
 * observe the same edit boundary when beautify builds a document on exit.
 * @param {HtmlPath} path the element being entered
 * @param {boolean} minify whether minifying
 * @returns {boolean} true if the start tag is settled
 */
const opensOnEntry = (path, minify) => {
	const tree = S;
	const columns = T;
	const node = path.node;
	if (!minify && sourceIgnoredElement(path) !== undefined) return false;
	if (!minify && sourceCdataBody(path) !== undefined) return false;
	// What would print as its end tag is decided by the printer, as for the rest.
	if (
		(columns._flags[node] & FLAG_SELF_CLOSING) !== 0 ||
		templateContentOf(node) !== 0 ||
		endTagReadsAsText(node)
	) {
		return false;
	}
	// A fostered run that moves prints inside the table it came out of, which needs
	// both of them held rather than emitted as the walk reaches them. One printing
	// from source holds nothing: its content is a slice, so it still streams.
	if (
		tree._fosterHolders !== null &&
		tree._fosterHolders.has(node) &&
		((columns._flags[node] & FLAG_FOSTER_REGION) === 0 ||
			!(/** @type {Set<HtmlNodeRef>} */ (tree._fosterVerbatim).has(node)))
	) {
		return false;
	}

	const name = tagNameOf(node);
	if (LEADING_NEWLINE_ELEMENTS.has(name)) return false;
	if (name === "form" && formNeedsPointerReset(path)) return false;
	// An SVG subtree is offered to the renderer whole, so it has to be composed
	// rather than streamed out in pieces that never form one string.
	if (
		(tree._renderEmbeddedSource !== undefined ||
			tree._deferEmbeddedSource !== undefined) &&
		name === "svg" &&
		isSvgRoot(path)
	) {
		return false;
	}
	// Read before minifying: bailing afterwards would throw the work away and
	// leave `printer` to redo it, minifying every `style=""` on a `/>`-spelled
	// tag twice - and running a renderer twice over it.
	return !openTagSource(path).endsWith("/>");
};

/**
 * An element printed in pieces prints as `open + children + close`, and these are
 * those two - the printer's `Element` case, minus everything in it that can only
 * be decided once the children's text is in. They are left in `_streamOpen` /
 * `_streamClose` / `_streamImplied`; `false` for an element not of that
 * shape: a leading newline to round-trip, a self-closing tag, a `<template>`'s
 * content fragment, or a source `/>` whose end tag hangs on whether anything
 * printed inside it. `_streamImplied` names an omitted `<html>` / `<body>` whose
 * open tag still materializes if the first thing inside it turns out to be
 * whitespace.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} minify whether minifying
 * @returns {boolean} whether the element prints in pieces
 */
const streamTags = (path, minify) => {
	const tree = S;
	tree._streamImplied = "";
	if (tree._xmlMode) {
		// Composed instead when it has no children, so it can print as `<a/>`, and
		// so is a minified `<style>`, whose sheet may minify to nothing.
		if (tree._xmlVerbatim || !xmlPrintsChildren(path, minify)) return false;
		if (minify) {
			const name = tagNameOf(path.node);
			if (name === "style" || name.endsWith(":style")) return false;
		}
		tree._streamOpen = xmlOpenTag(
			path,
			minify,
			false,
			/** @type {PrintContext} */ (tree._writer).options
		);
		tree._streamClose = endTagFor(tagNameOf(path.node));
		return true;
	}
	if (!opensOnEntry(path, true)) return false;
	const node = path.node;
	const name = tagNameOf(node);
	const source = tree._elementOpenSource;
	const tag = source === "" ? source : minifyOpenTag(path, source);
	if (canOmitStartTag(path, name, node, source)) {
		tree._streamOpen = "";
		tree._streamClose = impliedCloseTag(path, name, node);
		// Held back as an implied one's is: whitespace printing first keeps it.
		if (opensImpliedShell(name)) {
			tree._streamCloseIfOpened = canOmitEndTag(path, name, node)
				? ""
				: endTagFor(name);
			tree._streamImplied = name;
		}
		return true;
	}
	if (source === "") {
		if (
			attributeCountOf(node) === 0 &&
			TRANSPARENT_IMPLIED_ELEMENTS.has(name)
		) {
			// The parser re-implies the start tag, but not the end tag the source
			// carried: without it whatever follows moves inside this element.
			tree._streamClose = impliedCloseTag(path, name, node);
			tree._streamCloseIfOpened = canOmitEndTag(path, name, node)
				? ""
				: endTagFor(name);
			// Leading whitespace is decided on the first piece emitted; what the modes
			// hand back out is known here, from the node itself.
			const shell = opensImpliedShell(name);
			const opensOutside = shell && contentOpensOutside(path, node);
			tree._streamOpen =
				opensOutside || impliedTableGroupStartNeeded(path, name, node)
					? `<${name}>`
					: "";
			// Printed, the start tag is one the next pass reads as written.
			if (tree._streamOpen !== "") {
				tree._streamClose = tree._streamCloseIfOpened;
			}
			tree._streamImplied = shell && !opensOutside ? name : "";
		} else {
			tree._streamOpen = beautifyEmbeddedAttributes(
				path,
				synthesizeOpenTag(path)
			);
			tree._streamClose = canOmitEndTag(path, name, node)
				? ""
				: endTagFor(name);
		}
		return true;
	}
	tree._streamOpen = tag;
	tree._streamClose = elementCloseTag(path, name, source, false, true);
	return true;
};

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
 * Whether a `<form>` needs a `</form>` in front of it: one written inside another
 * reaches the tree only because an end tag cleared the form element pointer on
 * the way - §13.2.6.4.7 ignores the start tag while the pointer is set, so
 * without it the element is dropped on re-parsing. A `<template>` between the two
 * suspends the pointer instead, and needs nothing.
 * @param {HtmlPath} path the accessor positioned on the `<form>`
 * @returns {boolean} true when the end tag has to be written first
 */
const formNeedsPointerReset = (path) => {
	// §13.2.6.5 inserts a foreign `<form>` without consulting the pointer at all.
	if (namespaceOf(path.node) !== NS_HTML) return false;
	let found = false;
	let ancestor = parentOf(path.node);
	while (ancestor !== 0 && path.type(ancestor) === NodeType.Element) {
		if (namespaceOf(ancestor) === NS_HTML && tagNameOf(ancestor) === "form") {
			found = true;
		}
		ancestor = parentOf(ancestor);
	}
	// A template's content is a fragment, not an element: reaching it means the
	// walk left a `<template>`, which suspends the pointer, whichever side of the
	// outer form it is on. A `<template>` context parses as template contents too.
	const needed =
		found &&
		(ancestor === 0 || path.type(ancestor) !== NodeType.DocumentFragment) &&
		(S._fragment === 0 || !isHtmlTemplateEl(S._fragment));
	// The end tag clears the pointer for the rest of the document too, so the
	// outer form's own end tag goes unread: the print is read back.
	if (needed) S._nestedFormPrinted = true;
	return needed;
};

/**
 * Whether printing a fostered run back inside its table hands the parser the same
 * tree: only when "in table" fosters every node of it straight back out. What it
 * keeps instead - its own content, and the start tags §13.2.6.4.9 gives a rule of
 * their own - would stay in the table, and a formatting element §13.2.4.3 rebuilt
 * has no source tag to place it with.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the run's root
 * @param {0 | 1} needed 1 once a start tag in it is known to end something open
 * @returns {0 | 1 | 2 | 3} 0 = stays put, 1 = replays, 2 = replays and is needed,
 * 3 = has to move but cannot replay, so the table prints from its own source
 */
const fosterRunReplays = (path, node, needed) => {
	let blocked = false;
	for (let n = node; ;) {
		if (path.type(n) === NodeType.Element) {
			const html = namespaceOf(n) === NS_HTML;
			const name = html ? tagNameOf(n) : "";
			// Only the root has to be one "in table" fosters: everything under it was
			// inserted at the same current node either way. "In table" never fosters
			// a table part or a `<form>`, so a root is neither.
			if (
				html &&
				((FORMATTING.has(name) && !hasSourceTag(n)) ||
					(n === node &&
						(name === "input"
							? isHiddenInput(path, n)
							: FOSTER_KEPT.has(name))))
			) {
				blocked = true;
			}
			if (!html) {
				const child = firstChild(n);
				if (child !== 0) {
					n = child;
					continue;
				}
			}
			// A scope rule ends the nearest match on the stack, not the parent, so
			// every element still open above it is a candidate.
			let a = html ? parentOf(n) : 0;
			while (needed === 0 && a !== 0) {
				if (
					path.type(a) === NodeType.Element &&
					namespaceOf(a) === NS_HTML &&
					startTagEnds(tagNameOf(a), name)
				) {
					needed = 1;
				}
				a = parentOf(a);
			}
		}
		const child = firstChild(n);
		if (child !== 0) {
			n = child;
			continue;
		}
		for (;;) {
			if (n === node) {
				return needed === 1 ? (blocked ? 3 : 2) : blocked ? 0 : 1;
			}
			const next = nextSibling(n);
			if (next !== 0) {
				n = next;
				break;
			}
			n = parentOf(n);
		}
	}
};

/**
 * Whether an `<input>` is the one §13.2.6.4.9 keeps rather than fosters: every
 * other one takes the "anything else" arc out of the table.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the `<input>`
 * @returns {boolean} true when the table would keep it
 */
const isHiddenInput = (path, node) => {
	for (let i = 0, n = attributeCountOf(node); i < n; i++) {
		const a = attributeAt(i, node);
		if (attrNameOf(a) === "type") {
			return asciiLowercase(attrValueOf(a)) === "hidden";
		}
	}
	return false;
};

/**
 * Whether a start tag ends an open element of `openName` through a scope check -
 * §4.13's followers, a second tag of the same name, one heading behind another,
 * and the set whose members end each other by generating implied end tags. Inside
 * a table none of them reach it, every scope stopping at the table; printed back
 * with no table between them they do.
 * @param {string} openName the open element's lowercased tag name
 * @param {string} name the start tag's lowercased name
 * @returns {boolean} true when the start tag ends it
 */
const startTagEnds = (openName, name) => {
	if (name === openName) return true;
	const ended = SCOPE_ENDED_BY.get(openName);
	if (ended !== undefined && ended !== null && ended.has(name)) return true;
	const closers = OPTIONAL_END_TAG_FOLLOWERS.get(openName);
	if (closers !== undefined && closers.has(name)) return true;
	// §4.13's tag-omission list is not §13.2.6.4.7's close-a-p list - `center` is in
	// one and not the other, and the parser's is what decides the tree.
	if (openName === "p" && BLOCK_START.has(name)) return true;
	if (HEADING.has(openName)) return HEADING.has(name);
	return IMPLIED.has(openName) && IMPLIED.has(name);
};

/**
 * Whether `table`'s fostered run prints back inside it, memoized so the holder
 * that skips the run and the table that takes it in answer this the same way.
 * Moving it is a repair, not a preference: tree order is left alone unless a
 * start tag in the run would close the holder on the way back in, and the run
 * replays out of the table it is moved into.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} table the table the run came out of
 * @returns {boolean} true when the run moves back in
 */
const fosterRunMoves = (path, table) => {
	const moves = /** @type {Map<HtmlNodeRef, boolean>} */ (S._fosterMoves);
	const cached = moves.get(table);
	if (cached !== undefined) return cached;
	moves.set(table, false);
	const run = /** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (
		S._fosteredRuns
	).get(table);
	if (run === undefined) return false;
	// The table has a parent: no script runs to take it out of the tree.
	let closes = false;
	let text = false;
	let blocked = false;
	for (let i = 0; i < run.length; i++) {
		const verdict = fosterRunReplays(path, run[i], 0);
		if (verdict === 0 || verdict === 3) {
			blocked = true;
			break;
		}
		if (verdict === 2) closes = true;
		if (path.type(run[i]) === NodeType.Text) text = true;
	}
	// Interleaving reads both in source order, which holds only while they do not
	// overlap: one written inside a sibling's span has no place among them.
	if (!blocked) {
		for (let i = 0; i < run.length && !blocked; i++) {
			const at = startOf(run[i]);
			for (let c = firstChild(table); c !== 0; c = nextSibling(c)) {
				if (at > startOf(c) && at < fosterRegionEnd(path, c)) {
					blocked = true;
					break;
				}
			}
		}
	}
	// A table keeps whitespace-only text and fosters the rest: moved back in beside
	// each other the two fuse, and one non-whitespace character fosters all of it.
	// That blocks the re-nesting like any other node that cannot replay.
	if (text && !blocked) {
		for (let c = firstChild(table); c !== 0; c = nextSibling(c)) {
			if (path.type(c) === NodeType.Text) {
				blocked = true;
				break;
			}
		}
	}
	// The run moves or stays whole, so one node needing to move and another unable
	// to replay is the verbatim case - worth a second look only once blocked.
	if (blocked) {
		closes = false;
		for (let i = 0; i < run.length && !closes; i++) {
			const verdict = fosterRunReplays(path, run[i], 0);
			if (verdict === 2 || verdict === 3) closes = true;
		}
	}
	if (!closes) return false;
	// Nothing re-nested reproduces this one, so it prints the source it was built
	// from and the run prints nothing: it is already inside that.
	if (blocked) {
		if (S._fosterVerbatim === null) S._fosterVerbatim = new Set();
		// The holder, not the table: an earlier run in it prints end tags that leave
		// the list of active formatting elements elsewhere before this one is read.
		const holder = parentOf(table);
		S._fosterVerbatim.add(holder);
		// Formatting elements rebuilt elsewhere re-nest against the ones this
		// slice leaves open, which the print cannot reproduce.
		if (S._recoveredNesting) S._ambiguousNesting = true;
		// Anything still open around it: the slice runs to where the source stopped,
		// so an end tag none of them was given cannot be invented after it.
		if (S._fosterOpenTail === null) S._fosterOpenTail = new Set();
		for (let a = holder; a !== 0; a = parentOf(a)) {
			S._fosterOpenTail.add(a);
			T._flags[a] |= FLAG_FOSTER_REGION;
			// What follows an element the source never closed would read back inside it.
			if (endTagStart(a) === -1 && nextSibling(a) !== 0) {
				S._ambiguousNesting = true;
			}
		}
		const reach = fosterSourceEnd(path, holder);
		if (reach > S._fosterSpanEnd) S._fosterSpanEnd = reach;
		moves.set(table, true);
		return true;
	}
	moves.set(table, closes);
	return closes;
};

/**
 * Whether this element still owes an end tag once its content printed from
 * source: one the source never wrote is not the printer's to invent, and one it
 * did write is already inside the slice when the span ran past it.
 * @param {HtmlPath} path the accessor positioned on the element
 * @returns {boolean} true when the end tag still has to be printed
 */
const endTagOutsideSpan = (path) =>
	endTagStart(path.node) !== -1 && endOf(path.node) > S._fosterSpanEnd;

/**
 * The source an element's content was built from. Nothing re-nested reproduces a
 * run that lands here, and the source did - anchored on the element itself, so no
 * child of it can start earlier and none is left out.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element printing from source
 * @returns {string} its raw content
 */
const fosterSourceRegion = (path, node) => {
	// A fragment, or an element the parser implied, has no opening tag to start
	// from - its content begins wherever the first thing in it was written.
	let from = -1;
	for (let c = firstChild(node); c !== 0; c = nextSibling(c)) {
		// Offset 0 is a real position for the first node in the source; a node the
		// parser made has no range at all, which is both offsets at zero.
		const at = startOf(c);
		if ((at !== 0 || endOf(c) !== 0) && (from === -1 || at < from)) {
			from = at;
		}
	}
	// The table is one of its children, so `from` is set, and no later than the end.
	const end = fosterSourceEnd(path, node);
	return (S._minifyOptions & MINIFY_MODE) !== 0
		? respellAttributes(from, end)
		: path.source(from, end);
};

/**
 * The source between two offsets with every attribute a start tag in it wrote
 * spelled as a print spells it - quotes, references and an empty value's `=""` -
 * so text kept as written still minifies the same whichever way the source
 * spelled a value. A comment a plugin rewrote is written from its data. With `whole`, each start tag is rewritten as a print writes it.
 * @param {number} from start offset
 * @param {number} end end offset
 * @param {boolean=} whole whether to rewrite whole start tags: their spacing and an ignored `/` too
 * @param {number[] | null=} protectedRanges pairs of offsets to leave as written
 * @returns {string} the source, respelled
 */
const respellAttributes = (
	from,
	end,
	whole = false,
	protectedRanges = null
) => {
	const input = S._input;
	const bare = S._transforms.normalizeAttributeQuotes;
	/** @type {number[]} */
	const tags = [];
	for (let n = 1; n <= T._nodeCount; n++) {
		if (
			T._types[n] === NodeType.Element &&
			(whole || T._attrCounts[n] !== 0) &&
			T._starts[n] >= from &&
			T._tagEnds[n] <= end &&
			T._tagEnds[n] !== 0 &&
			hasSourceTag(n)
		) {
			tags.push(n);
		}
	}
	const comments = S._rewrittenComments;
	if (comments !== null) {
		for (const n of comments) {
			if (T._starts[n] >= from && T._ends[n] <= end) tags.push(n);
		}
	}
	tags.sort((a, b) => T._starts[a] - T._starts[b]);
	let range = 0;
	let out = "";
	let read = from;
	for (const n of tags) {
		// A clone of a formatting element borrows its original's tag.
		if (T._starts[n] < read) continue;
		const isComment = T._types[n] === NodeType.Comment;
		const tagEnd = isComment ? T._ends[n] : T._tagEnds[n];
		if (protectedRanges !== null) {
			// Ranges are in tree order. A later one can overlap an earlier one
			// or end before it, so never move the source cursor backwards.
			while (
				range < protectedRanges.length &&
				protectedRanges[range] < tagEnd
			) {
				const until = protectedRanges[range + 1];
				range += 2;
				if (until > read) {
					out += input.slice(read, until);
					read = until;
				}
			}
			if (T._starts[n] < read) continue;
		}
		if (isComment) {
			out += `${input.slice(read, T._starts[n])}<!--${T._strings[n]}-->`;
			read = tagEnd;
			continue;
		}
		const first = T._attrStarts[n];
		// What another language's tag wrote between its attributes stays as written.
		const rebuilt = whole && !S._foreignSyntaxAttrRuns.has(first);
		let tag = rebuilt
			? `<${input.slice(T._starts[n] + 1, T._nameEnds[n])}`
			: "";
		// Whether the rewritten tag so far ends in an unquoted value.
		let unquotedTail = false;
		// Whether it ends in a bare name, which would take a next `=` as its own.
		let bareTail = false;
		for (let a = first; a < first + T._attrCounts[n]; a++) {
			const nameStart = T._attrNameStarts[a];
			const valueStart = T._attrValueStarts[a];
			// One merged on from another tag: not this tag's to write.
			if (nameStart < read || nameStart > tagEnd) continue;
			const name = input.slice(nameStart, T._attrNameEnds[a]);
			if (bareTail && name.charCodeAt(0) === CC_EQUALS) tag += '=""';
			if (valueStart === -1) {
				tag += ` ${name}`;
				unquotedTail = false;
				bareTail = rebuilt;
				continue;
			}
			const quote = input.charCodeAt(valueStart - 1);
			const quoted = quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE;
			const rawEnd = T._attrValueEnds[a];
			const valueEnd = rawEnd + (quoted ? 1 : 0);
			const rawValue = input.slice(valueStart, rawEnd);
			const decoded = rawValue.includes("&")
				? decodeEntities(rawValue, true)
				: null;
			S._escapeTemplateOpeners = false;
			const last = name.charCodeAt(name.length - 1);
			// A template opener a reference spelled would be written out bare.
			const written =
				decoded !== null &&
				templateOpenerCount(decoded) !== templateOpenerCount(rawValue)
					? null
					: bare &&
						  (decoded === null ? rawValue : decoded) === "" &&
						  last !== CC_QUOTATION_MARK &&
						  last !== CC_APOSTROPHE
						? { text: ` ${name}`, unquotedTail: false }
						: writeAttribute(
								name,
								rawValue,
								rawValue,
								decoded,
								quoted,
								quoted ? input[valueStart - 1] : ""
							);
			if (rebuilt) {
				tag +=
					written === null
						? ` ${input.slice(nameStart, valueEnd)}`
						: written.text;
				unquotedTail = written === null ? !quoted : written.unquotedTail;
				bareTail = written !== null && written.text === ` ${name}`;
				continue;
			}
			if (written === null) continue;
			// What follows is the source's: only a space or the tag's end parts the
			// new spelling from it, and a `/` only after a quote or a bare name.
			const next = input.charCodeAt(valueEnd);
			const ended =
				next === CC_GREATER_THAN ||
				isAsciiWhitespace(next) ||
				(next === CC_SOLIDUS && !written.unquotedTail);
			if (!ended) continue;
			// A bare name would take the `=` that opens the next one as its own.
			if (
				written.text === ` ${name}` &&
				/^[\t\n\f\r ]*=/.test(input.slice(valueEnd, tagEnd))
			) {
				continue;
			}
			out += input.slice(read, nameStart) + written.text.slice(1);
			read = valueEnd;
		}
		if (rebuilt) {
			// Only a foreign element's `/` closes it; in `<a b=c/>` it would end the value.
			// Where a scripting-off reader reads apart, `n` may be foreign to it.
			const last = first + T._attrCounts[n] - 1;
			const closesItself =
				spellsSelfClosing(n) ||
				(protectedRanges !== null &&
					input.charCodeAt(tagEnd - 2) === CC_SOLIDUS &&
					(last < first || T._attrValueEnds[last] !== tagEnd - 1));
			if (closesItself) tag += unquotedTail ? " />" : "/>";
			else tag += ">";
			out += input.slice(read, T._starts[n]) + tag;
			read = tagEnd;
		}
	}
	return out + input.slice(read, end);
};

/**
 * Where the source an element prints its content from ends: the furthest any of
 * its children reaches, since a later sibling of the table can run past it.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the element printing from source
 * @returns {number} end offset
 */
const fosterSourceEnd = (path, node) => {
	let end = contentStartOf(node);
	for (let c = firstChild(node); c !== 0; c = nextSibling(c)) {
		const reach = fosterRegionEnd(path, c);
		if (reach > end) end = reach;
	}
	return end;
};

/**
 * The last source offset the table's own tokens reach. Its recorded end stops at
 * the start tag when the source never closed it, and the fostered nodes were
 * written inside it, so the whole subtree and the run answer together.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} table the table printing from source
 * @returns {number} end offset
 */
const fosterRegionEnd = (path, table) => {
	let end = endOf(table);
	const run = /** @type {Map<HtmlNodeRef, HtmlNodeRef[]>} */ (
		S._fosteredRuns
	).get(table);
	const roots = run === undefined ? [table] : [table, ...run];
	if (path.type(table) !== NodeType.Element) return end;
	for (const root of roots) {
		for (let n = root; ;) {
			if (endOf(n) > end) end = endOf(n);
			const child = firstChild(n);
			if (child !== 0) {
				n = child;
				continue;
			}
			for (;;) {
				if (n === root) break;
				const next = nextSibling(n);
				if (next !== 0) {
					n = next;
					break;
				}
				n = parentOf(n);
			}
			if (n === root) break;
		}
	}
	return end;
};

// === Walk ===
// Walk state lives on the tree (`S`), so the walk helpers keep one function
// identity across parses and the streaming path can drive them mid-parse.
/** @type {CompiledVisitorMap} the between-parses value, so no map is retained */
const EMPTY_VISITORS = [];

// WHY: an iterative depth-first walk over the link columns - `firstChild` and
// `nextSibling` descend, `parent` ascends - so arbitrarily deep markup cannot
// overflow the call stack, where the old recursive walk died at ~10U+2075 nesting. A
// `<template>`'s content fragment is visited before the element's children, and
// ascending out of it continues with those: the fragment is never in a sibling
// chain, so its `_nextSiblings` is 0.

/**
 * Kept out of the loops firing visitors: inline, those cost a walk nothing.
 * @template T
 * @param {T} error what the visitor the walk is at threw
 * @returns {T} it, naming the node
 */
const locateError = (error) =>
	require("../util/locateVisitorError")(error, visitorPath, NodeType);

/**
 * Fire a node's `enter` visitors; true when the walk may descend.
 * @param {HtmlNodeRef} node node
 * @returns {boolean} false when a visitor called `skipChildren()`
 */
const enterNode = (node) => {
	const tree = S;
	const columns = T;
	// A holder printing from source composes out of the tree, not out of its
	// children's text, so printing them would only be thrown away.
	if (
		(columns._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
		/** @type {Set<HtmlNodeRef>} */ (tree._fosterVerbatim).has(node)
	) {
		return false;
	}
	const b = tree._walkVisitors[columns._types[node]];
	if (b === undefined || b.enter.length === 0) {
		if (node === tree._unpreparedRoot) preparePrint();
		return true;
	}
	tree._walkSkipped = false;
	tree._walkNode = node;
	const e = b.enter;
	try {
		for (let i = 0; i < e.length; i++) e[i](visitorPath);
	} catch (error) {
		throw locateError(error);
	}
	const skip = tree._walkSkipped;
	tree._walkSkipped = false;
	if (tree._walkStopped && tree._writer === undefined) throw WALK_STOPPED;
	if (node === tree._unpreparedRoot) preparePrint();
	return !skip;
};

/**
 * What a print settles once the root's `enter` visitors have run, so it reads
 * the tree their plugins changed: the `<plaintext>` holders and fostered runs.
 * @returns {void}
 */
const preparePrint = () => {
	S._unpreparedRoot = 0;
	if (!S._xmlMode) S._plaintextHolders = findPlaintextHolders();
	if (S._fosteredLog !== null) settleFosteredRuns(A);
};

/**
 * @typedef {object} PrintedStartTag
 * @property {string} name the tag's name as printed
 * @property {string[]} names each attribute's name as printed
 * @property {(string | null)[]} values each one's value as printed, inside its quotes, null for none
 * @property {number[]} quotes each value's quote character, `QUOTE_NONE` for none
 * @property {string} tail what follows the last attribute, through the `>`
 * @property {boolean} valid whether the tag reads as these alone: no parse error, whitespace between them
 */

/**
 * @typedef {object} XmlStartTagParts
 * @property {string} opener `<` and the tag's name
 * @property {string[]} attributes each attribute as written, through its closing quote
 * @property {string} closer `>` or `/>`
 * @property {boolean} unquoted whether the last value has no quotes
 */

const TAG_GAP_REGEXP = /^[\t\n\r\f ]+$/;
// What may follow a start tag's last attribute.
const TAG_TAIL_REGEXP = /^[\t\n\r\f ]*\/?>$/;

/**
 * A printed start tag's parts, read off the tree: the source tag's attributes
 * or those `synthesizeOpenTag` wrote, with the values embedded answers gave.
 * @param {HtmlNodeRef} node the element, 0 for a bare `<name>` no element wrote
 * @param {string} text the printed tag
 * @param {string} name the element's name
 * @returns {PrintedStartTag} its parts
 */
const printedStartTag = (node, text, name) => {
	/** @type {PrintedStartTag} */
	const tag = {
		name,
		names: [],
		values: [],
		quotes: [],
		tail: text.slice(name.length + 1),
		valid: node === 0
	};
	if (node === 0) return tag;
	const spans = startTagSpans(node);
	// An edited tag prints the tree's attributes, however it spells them.
	if (spans === undefined || spans.text !== text) {
		return editedStartTag(node, text, tag);
	}
	const list = droppedAttrSpans(node, spans.spans);
	const source = spans.text;
	const answers = S._embeddedAttrTexts;
	let answered = false;
	let valid = !spans.error;
	let last = spans.nameEnd;
	for (let k = 0; k < list.length; k += 5) {
		const nameStart = list[k + 1];
		if (!TAG_GAP_REGEXP.test(source.slice(last, nameStart))) valid = false;
		tag.names.push(source.slice(nameStart, list[k + 2]));
		const valueStart = list[k + 3];
		const answer =
			answers === null || list[k] === 0 ? undefined : answers.get(list[k]);
		if (valueStart === -1) {
			tag.values.push(null);
			tag.quotes.push(QUOTE_NONE);
			last = list[k + 2];
		} else {
			const quote = source.charCodeAt(valueStart - 1);
			const quoted = quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE;
			if (answer === undefined) {
				tag.values.push(source.slice(valueStart, list[k + 4]));
				tag.quotes.push(quoted ? quote : QUOTE_NONE);
			} else {
				answered = true;
				// A deferred answer's marker holds a NUL, which no value reads past.
				if (answer.includes("\0")) valid = false;
				tag.values.push(answer.slice(1, -1));
				tag.quotes.push(answer.charCodeAt(0));
			}
			last = list[k + 4] + (quoted ? 1 : 0);
		}
	}
	tag.name = source.slice(1, spans.nameEnd);
	tag.tail = source.slice(last);
	if (!TAG_TAIL_REGEXP.test(tag.tail)) valid = false;
	// A tag the print spelled otherwise than these parts is laid out as written.
	tag.valid = valid && (answered || source === text);
	return tag;
};

/**
 * The parts of a start tag an edit printed: each attribute as its source or its
 * edit wrote it, the `/>` as the print did.
 * @param {HtmlNodeRef} node the element
 * @param {string} text the printed tag
 * @param {PrintedStartTag} tag the tag to fill
 * @returns {PrintedStartTag} the tag
 */
const editedStartTag = (node, text, tag) => {
	const answers = S._embeddedAttrTexts;
	let valid = true;
	const count = attributeCountOf(node);
	for (let k = 0; k < count; k++) {
		const id = attributeAt(k, node);
		const nameStart = T._attrNameStarts[id];
		if (nameStart < 0) {
			tag.names.push(T._attrNames[id]);
		} else {
			tag.names.push(S._input.slice(nameStart, T._attrNameEnds[id]));
			if (tokenErrorIn(nameStart, attrEnd(id))) valid = false;
		}
		const answer = answers === null ? undefined : answers.get(id);
		const value = T._attrValues[id];
		const valueStart = T._attrValueStarts[id];
		if (answer !== undefined) {
			if (answer.includes("\0")) valid = false;
			tag.values.push(answer.slice(1, -1));
			tag.quotes.push(answer.charCodeAt(0));
		} else if (value === "" || (value === null && valueStart === -1)) {
			tag.values.push(null);
			tag.quotes.push(QUOTE_NONE);
		} else if (value === null) {
			const quote = S._input.charCodeAt(valueStart - 1);
			tag.values.push(S._input.slice(valueStart, T._attrValueEnds[id]));
			tag.quotes.push(
				quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE
					? quote
					: QUOTE_NONE
			);
		} else {
			tag.values.push(value.replace(/"/g, "&quot;"));
			tag.quotes.push(CC_QUOTATION_MARK);
		}
	}
	tag.name = hasSourceTag(node)
		? S._input.slice(T._starts[node] + 1, T._nameEnds[node])
		: tagNameOf(node);
	tag.tail = text.endsWith("/>") ? "/>" : ">";
	tag.valid = valid;
	return tag;
};

/**
 * A source start tag's attribute spans with the repeats its parse dropped put
 * back in order, each under attribute id 0.
 * @param {HtmlNodeRef} node the element
 * @param {number[]} spans the kept attributes' spans, as `startTagSpans` gives
 * @returns {number[]} every written attribute's spans
 */
const droppedAttrSpans = (node, spans) => {
	const dropped = S._droppedAttrs;
	if (dropped.length === 0 || !hasSourceTag(node)) return spans;
	const start = T._starts[node];
	const end = T._tagEnds[node];
	let low = 0;
	let high = dropped.length / 4;
	while (low < high) {
		const middle = (low + high) >>> 1;
		if (dropped[middle * 4] < start) low = middle + 1;
		else high = middle;
	}
	if (low * 4 >= dropped.length || dropped[low * 4] >= end) return spans;
	/** @type {number[]} */
	const merged = [];
	let k = 0;
	for (let at = low * 4; at < dropped.length && dropped[at] < end; at += 4) {
		const nameStart = dropped[at] - start;
		while (k < spans.length && spans[k + 1] < nameStart) {
			for (let field = 0; field < 5; field++) merged.push(spans[k + field]);
			k += 5;
		}
		const valueStart = dropped[at + 2];
		merged.push(
			0,
			nameStart,
			dropped[at + 1] - start,
			valueStart === -1 ? -1 : valueStart - start,
			valueStart === -1 ? -1 : dropped[at + 3] - start
		);
	}
	for (; k < spans.length; k++) merged.push(spans[k]);
	return merged;
};

/**
 * Emit one piece of a node printed in pieces. The omitted openers held back above
 * it decide first: an omitted `<html>` / `<body>` materializes exactly when the
 * first thing inside it is whitespace, which the parser would otherwise drop on
 * the way back in. Only the innermost can - once it does, everything outside it
 * starts with a `<`.
 * @param {string} text output text
 */
const emitPiece = (text) => {
	const tree = S;
	if (text === "") return;
	const w = /** @type {PrintContext} */ (tree._writer);
	const held = tree._printPendingNames.length;
	if (held !== 0) {
		if (startsWithAsciiWhitespace(text)) {
			const name = tree._printPendingNames[held - 1];
			w.setPending(held - 1, `<${name}>`);
			tree._materializedDepth = tree._printPendingDepths[held - 1];
		}
		tree._printPendingNames.length = 0;
		tree._printPendingDepths.length = 0;
		w.flushPending();
	}
	if (tree._markedCharsets.length !== 0 && text.includes("\0")) {
		emitMarked(w, text);
	} else {
		w.emitStreamed(text);
	}
	if (tree._heldCharsets !== null) documentDeclaresUtf8();
};

// What `minifyOpenTag` writes where a held tag's rewrites differ, naming the
// pair in `_markedCharsets`; a deferred write's marker has a `:` in it.
// eslint-disable-next-line no-control-regex
const CHARSET_MARK_REGEXP = /\u0000charset([\da-f]+:)?(\d+)\u0000/g;

/**
 * The next of `minifyOpenTag`'s marks in a text, from `CHARSET_MARK_REGEXP`'s
 * `lastIndex` on: one a NUL the source carried spells lacks this run's infix,
 * and is read past from its next character, where a real one may start.
 * @param {string} text the text to read
 * @returns {RegExpExecArray | null} the mark, its id in group 2, or null
 */
const nextCharsetMark = (text) => {
	const infix = S._charsetMarkInfix;
	let match = CHARSET_MARK_REGEXP.exec(text);
	while (match !== null && (match[1] === undefined ? "" : match[1]) !== infix) {
		CHARSET_MARK_REGEXP.lastIndex = match.index + 1;
		match = CHARSET_MARK_REGEXP.exec(text);
	}
	return match;
};

/**
 * A text holding `minifyOpenTag`'s marks with each one spelled as its tag
 * prints dropped or kept.
 * @param {string} text the text to read
 * @param {0 | 1} kept 1 for the kept spelling
 * @returns {string} the text without marks
 */
const expandCharsetMarks = (text, kept) => {
	const marks = S._markedCharsets;
	CHARSET_MARK_REGEXP.lastIndex = 0;
	let out = "";
	let last = 0;
	for (
		let match = nextCharsetMark(text);
		match !== null;
		match = nextCharsetMark(text)
	) {
		out += text.slice(last, match.index) + marks[Number(match[2]) + kept];
		last = CHARSET_MARK_REGEXP.lastIndex;
	}
	return out + text.slice(last);
};

/**
 * Emit a piece holding `minifyOpenTag`'s marks: the span from the first to the
 * last goes out as one piece of its own, dropped, for `settleUtf8` to write back.
 * @param {PrintContext} w the print context
 * @param {string} text output text
 */
const emitMarked = (w, text) => {
	const tree = S;
	const marks = tree._markedCharsets;
	CHARSET_MARK_REGEXP.lastIndex = 0;
	let match = nextCharsetMark(text);
	if (match === null) {
		w.emitStreamed(text);
		return;
	}
	const first = match.index;
	let last = first;
	let dropped = "";
	let kept = "";
	while (match !== null) {
		const between = text.slice(last, match.index);
		const id = Number(match[2]);
		dropped += between + marks[id];
		kept += between + marks[id + 1];
		last = CHARSET_MARK_REGEXP.lastIndex;
		match = nextCharsetMark(text);
	}
	w.emitStreamed(text.slice(0, first));
	if (tree._heldCharsets === null) tree._heldCharsets = [];
	tree._heldCharsets.push(w.emitRetractable(dropped));
	tree._heldCharsetTexts.push(kept);
	w.emitStreamed(text.slice(last));
};

/**
 * Emit a piece that opens with an element's start tag, splitting out what
 * `minifyOpenTag` held: the bytes where its dropped and kept rewrites differ go
 * out as a piece of their own, dropped, for `settleUtf8` to write back.
 * @param {string} text output text, the start tag first
 */
const emitOpening = (text) => {
	const tree = S;
	if (tree._heldTagNode === 0) {
		emitPiece(text);
		return;
	}
	tree._heldTagNode = 0;
	const dropped = tree._heldTagDropped;
	const kept = tree._heldTagKept;
	tree._heldTagDropped = "";
	tree._heldTagKept = "";
	const start = sharedStart(dropped, kept);
	const end = sharedEnd(dropped, kept, start);
	emitPiece(text.slice(0, start));
	const w = /** @type {PrintContext} */ (tree._writer);
	if (tree._heldCharsets === null) tree._heldCharsets = [];
	tree._heldCharsets.push(
		w.emitRetractable(dropped.slice(start, dropped.length - end))
	);
	tree._heldCharsetTexts.push(kept.slice(start, kept.length - end));
	emitPiece(text.slice(dropped.length - end));
	documentDeclaresUtf8();
};

/**
 * Decide whether the node just entered prints in pieces, and emit its opener if
 * so. A node can only do that inside something that already is, so the decision
 * walks down from the root and stops at the first that cannot.
 * @param {HtmlNodeRef} node node
 * @param {number} depth its depth in the walk
 * @param {boolean} descending whether the walk may enter its children
 */
const openStreamed = (node, depth, descending) => {
	const tree = S;
	// HTML beautify composes each element directly from its children's docs.
	if (tree._htmlLayout !== null) {
		tree._walkNode = node;
		printSteps.enterLayout(tree._htmlLayout, A, depth);
		if (tree._walkVisitors.length !== 0) {
			const type = T._types[node];
			tree._printOpen[depth] =
				descending &&
				(depth === 0 || tree._printOpen[depth - 1] === 1) &&
				(type === NodeType.Document ||
					type === NodeType.DocumentFragment ||
					(type === NodeType.Element &&
						!tree._elementExits &&
						opensOnEntry(A, false)))
					? 1
					: 0;
		}
		return;
	}
	const columns = T;
	const w = /** @type {PrintContext} */ (tree._writer);
	let streams = 0;
	tree._printPendingSlot[depth] = -1;
	const ty = columns._types[node];
	if (
		descending &&
		(depth === 0 || tree._printOpen[depth - 1] === 1) &&
		// An element's `exit` visitor may still edit its tag, which printing it in
		// pieces would have written out already.
		(ty !== NodeType.Element ||
			!S._elementExits ||
			tree._walkVisitors[ty] === undefined ||
			tree._walkVisitors[ty].exit.length === 0)
	) {
		if (ty === NodeType.Document || ty === NodeType.DocumentFragment) {
			// Nothing of its own to print: its text is its children's, in order.
			streams = 1;
			tree._printClose[depth] = "";
		} else if (ty === NodeType.Element) {
			tree._walkNode = node;
			if (streamTags(A, w.options.mode === "minify")) {
				streams = 1;
				const owesNoEndTag =
					(columns._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
					!endTagOutsideSpan(A);
				tree._printClose[depth] = owesNoEndTag ? "" : tree._streamClose;
				if (tree._streamImplied === "") {
					emitOpening(tree._streamOpen);
				} else {
					tree._printCloseIfOpened[depth] = owesNoEndTag
						? ""
						: tree._streamCloseIfOpened;
					tree._printPendingSlot[depth] = w.pushPending("");
					tree._printPendingNames.push(tree._streamImplied);
					tree._printPendingDepths.push(depth);
				}
			}
		}
	} else if (
		(columns._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
		(depth === 0 || tree._printOpen[depth - 1] === 1) &&
		/** @type {Set<HtmlNodeRef>} */ (tree._fosterVerbatim).has(node)
	) {
		// Its children are skipped and its text is `open + that source + close`, so
		// it streams like any other element rather than composing nothing.
		tree._walkNode = node;
		if (streamTags(A, w.options.mode === "minify")) {
			streams = 1;
			tree._printClose[depth] = endTagOutsideSpan(A) ? tree._streamClose : "";
			const region = fosterSourceRegion(A, node);
			if (tree._streamImplied === "") {
				emitOpening(tree._streamOpen + region);
			} else {
				// Implied, it ends nowhere in the source either, so it owes no end tag
				// whether or not the held-back start tag prints.
				tree._printCloseIfOpened[depth] = "";
				tree._printPendingSlot[depth] = w.pushPending("");
				tree._printPendingNames.push(tree._streamImplied);
				tree._printPendingDepths.push(depth);
				// The tag is still undecided; the content behind it is not, and nothing
				// else will emit it because the children are skipped.
				emitPiece(region);
			}
		}
	}
	tree._printOpen[depth] = streams;
};

/**
 * Fire a node's `exit` visitors.
 * @param {HtmlNodeRef} node node
 * @param {CompiledVisitorMap[number]} b its visitor bucket
 */
const fireExit = (node, b) => {
	S._walkNode = node;
	const x = b.exit;
	if (x.length === 0) return;
	S._exiting = true;
	try {
		for (let i = 0; i < x.length; i++) x[i](visitorPath);
	} catch (error) {
		throw locateError(error);
	}
	S._exiting = false;
	if (S._walkStopped && S._writer === undefined) throw WALK_STOPPED;
};

/**
 * Fire a node's `exit` visitors, then - when printing - its printer (the
 * post-order point: its children are already printed). `_writer` undefined =
 * walk only. The first edit a visitor makes unwinds the walk to `EditContext`.
 * @param {HtmlNodeRef} node node
 * @param {boolean} descended whether the walk descended into it
 */
const exitNode = (node, descended) => {
	const tree = S;
	const b = tree._walkVisitors[T._types[node]];
	if (b === undefined && tree._writer === undefined) return;
	tree._walkNode = node;
	if (b !== undefined && b.exit.length !== 0) {
		fireExit(node, b);
		if (tree._edited) {
			throw /** @type {EditContext} */ (tree._editContext).unwind(
				node,
				true,
				descended
			);
		}
	}
	if (tree._writer === undefined) return;
	const writer = tree._writer;
	if (tree._htmlLayout !== null) {
		writer.printNode(node, visitorPath);
		return;
	}
	const depth = tree._printDepth;
	if (tree._printOpen[depth] === 1) {
		// Printed in pieces: its opener went out as it opened and its children as
		// they finished, so only its closer is left.
		const slot = tree._printPendingSlot[depth];
		// Its start tag printed after all, so the end tag is no longer the one a
		// transparent element leaves behind.
		const closer =
			slot !== -1 && depth === tree._materializedDepth
				? tree._printCloseIfOpened[depth]
				: tree._printClose[depth];
		emitPiece(closer);
		// Nothing inside it printed, so its held-back opener never had to.
		if (slot !== -1 && writer.isPending(slot)) {
			tree._printPendingNames.pop();
			tree._printPendingDepths.pop();
			writer.dropPending();
		}
		return;
	}
	if (depth !== 0 && tree._printOpen[depth - 1] === 1) {
		emitOpening(writer.printPiece(visitorPath));
	} else {
		writer.printNode(node, visitorPath);
	}
};

// WHY: the streaming walk.
// It follows the parser's open element stack: everything under the
// deepest *entered* element is finished markup, so it is visited and its node
// ids recycled, and peak storage is the open subtree rather than the whole
// document - the HTML analog of the CSS grammar's per-top-level-rule recycling.
//
// Streaming starts only once the document passes `STREAM_MIN_NODES`: below it
// the walk is a single pass at EOF, which is what a small page wants anyway.
//
// Two rules keep it correct and cheap:
//  - An element is entered only when something beneath it has to be flushed
//    (`FLUSH_BATCH` worth of nodes). Anything that opens and closes in between
//    is never entered and is walked as one completed subtree, so its visitors
//    see a final `end` and live child links.
//  - Nothing is visited unless `canFlush()` holds. An unsafe stretch (the
//    adoption agency, tables, templates) just buffers, and the next sync sees
//    the final tree.
//
// Only walk-only passes stream: printing holds every node's text until its
// parent prints.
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

/**
 * @param {HtmlNodeRef} node a node
 * @returns {boolean} whether a print walks what it holds, its visitors told not to descend into it or not
 */
const printsChildren = (node) =>
	(T._flags[node] & FLAG_FOSTER_REGION) === 0 ||
	!(/** @type {Set<HtmlNodeRef>} */ (S._fosterVerbatim).has(node));

// A start or end tag read whole, quoted values and all; one of its attributes;
// a UTF-8 label; the label a `charset=` inside an `http-equiv` content value names.
const WHOLE_TAG_REGEXP =
	/<(\/?)([a-zA-Z][^\s/>]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/y;
const META_ATTRIBUTE_REGEXP =
	/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
const UTF8_LABEL_REGEXP = /^\s*utf-?8\s*$/i;
const CONTENT_CHARSET_REGEXP = /charset\s*=\s*["']?\s*([^\s"';]*)/i;

/**
 * Reads one `<meta>` tag's attributes the way a browser does while it looks for the encoding.
 * @param {string} attributes the tag's text after its name
 * @returns {string | undefined} the encoding label it names, or undefined when it names none
 */
const metaCharset = (attributes) => {
	/** @type {string | undefined} */
	let charset;
	/** @type {boolean | undefined} */
	let contentType;
	/** @type {string | undefined} */
	let content;
	META_ATTRIBUTE_REGEXP.lastIndex = 0;
	for (let match; (match = META_ATTRIBUTE_REGEXP.exec(attributes)) !== null;) {
		const name = asciiLowercase(match[1]);
		const raw =
			match[2] !== undefined
				? match[2]
				: match[3] !== undefined
					? match[3]
					: match[4] || "";
		const value = raw.includes("&") ? decodeEntities(raw, true) : raw;
		if (name === "charset") {
			if (charset === undefined) charset = value;
		} else if (name === "http-equiv" && contentType === undefined) {
			contentType =
				asciiLowercase(stripAsciiWhitespace(value)) === "content-type";
		} else if (name === "content" && content === undefined) {
			content = value;
		}
	}
	if (charset !== undefined) return charset;
	if (contentType && content !== undefined) {
		const match = CONTENT_CHARSET_REGEXP.exec(content);
		if (match !== null) return match[1];
	}
};

/**
 * The encoding the first `<meta>` naming one in a text's first 1024 bytes
 * names, read the way a browser's prescan reads it.
 * @param {string} input document source, or the start of a print still going on
 * @param {boolean} partial whether more text may still follow `input`
 * @param {boolean=} byteChars whether `input` holds one character per byte
 * @returns {string | null | undefined} the label it names, null when it names none, or undefined where only the text still to follow can give it
 */
const prescan = (input, partial, byteChars) => {
	// The characters that fit in 1024 UTF-8 bytes: a surrogate is half of four.
	let end = byteChars ? Math.min(input.length, 1024) : 0;
	let bytes = byteChars ? end : 0;
	for (; end < input.length && bytes < 1024; end++) {
		const code = input.charCodeAt(end);
		bytes +=
			code < 0x80 ? 1 : code < 0x800 || (code & 0xf800) === 0xd800 ? 2 : 3;
	}
	const head = input.slice(0, end);
	// A deferred write stands as a NUL marker, so what follows it has no known
	// place in the bytes the browser reads; a NUL the source carried is a byte.
	if (partial && S._deferEmbeddedSource !== undefined && head.includes("\0")) {
		return null;
	}
	// Short of 1024 bytes, a text that goes on decides nothing by ending.
	const unread = partial && bytes < 1024 ? undefined : null;
	// Comments, tags and their quoted values are skipped whole, so only a real
	// `<meta>` is read; one left open hides the rest, as it does for the browser.
	for (let pos = head.indexOf("<"); pos !== -1;) {
		if (head.startsWith("<!--", pos)) {
			const close = head.indexOf("-->", pos + 2);
			if (close === -1) return unread;
			pos = head.indexOf("<", close + 3);
			continue;
		}
		WHOLE_TAG_REGEXP.lastIndex = pos;
		const tag = WHOLE_TAG_REGEXP.exec(head);
		if (tag !== null) {
			if (tag[1] === "" && asciiLowercase(tag[2]) === "meta") {
				const declared = metaCharset(tag[3]);
				if (declared !== undefined) return declared;
			}
			pos = head.indexOf("<", WHOLE_TAG_REGEXP.lastIndex);
			continue;
		}
		// A tag the pattern did not take is one left open, `</x` as much as `<x`.
		const slash = head.charCodeAt(pos + 1) === 47; /* / */
		const next = head.charCodeAt(pos + (slash ? 2 : 1));
		if ((next >= 65 && next <= 90) || (next >= 97 && next <= 122)) {
			return unread;
		} else if (slash || next === 33 /* ! */ || next === 63 /* ? */) {
			const close = head.indexOf(">", pos + 1);
			if (close === -1) return unread;
			pos = head.indexOf("<", close + 1);
		} else {
			pos = head.indexOf("<", pos + 1);
		}
	}
	return unread;
};

/**
 * Whether the first `<meta>` naming an encoding in a text's first 1024 bytes
 * names UTF-8 (see `prescan`).
 * @param {string} input document source, or the start of a print still going on
 * @param {boolean} partial whether more text may still follow `input`
 * @returns {boolean | undefined} the answer, or undefined where only the text still to follow can give it
 */
const prescanUtf8 = (input, partial) => {
	const declared = prescan(input, partial);
	return declared === undefined
		? undefined
		: declared !== null && UTF8_LABEL_REGEXP.test(declared);
};

/**
 * Whether the document declares UTF-8: as its source does or, where that says
 * nothing, as the print so far does, which dropping a `<style>` can bring a
 * `<meta charset>` into. The print's answer is final once found.
 * @returns {boolean | undefined} true when `<script charset=utf-8>` restates the default, undefined while the print so far cannot tell
 */
const documentDeclaresUtf8 = () => {
	let declared = S._declaresUtf8;
	if (declared === undefined && S._writer !== undefined) {
		declared = prescanUtf8(printedStart(S._writer), true);
		if (declared !== undefined) settleUtf8(declared);
	}
	return declared;
};

/**
 * The print's first 1024 characters, each deferred event handler in them read
 * as declined where every write deferred so far is one: an answer is written
 * only where it spells shorter, inside its tag, so it only moves a `<meta>` up.
 * @param {PrintContext} writer the print context
 * @returns {string} the start of the print
 */
const printedStart = (writer) => {
	const start = writer.emittedStart(1024);
	const holes = S._deferEmbeddedSource;
	if (holes === undefined || !start.includes("\0")) return start;
	for (let i = 0; i < holes.length; i++) {
		if (holes[i].as !== EVENT_HANDLER) return start;
	}
	return declineDeferredWrites(start, holes);
};

/**
 * Take the print's answer and settle the held `<script charset>` pieces on it:
 * printed dropped, they keep that on a yes and get their text back on a no.
 * Dropping only moves a `<meta>` earlier, so a yes read without them holds.
 * @param {boolean} declared whether the print declares UTF-8
 */
const settleUtf8 = (declared) => {
	S._declaresUtf8 = declared;
	const held = S._heldCharsets;
	if (held === null) return;
	S._heldCharsets = null;
	const texts = S._heldCharsetTexts;
	if (!declared) {
		const writer = /** @type {PrintContext} */ (S._writer);
		for (let i = 0; i < held.length; i++) {
			writer.rewriteRetractable(held[i], texts[i]);
		}
	}
	texts.length = 0;
};

// `parseSrcset` is a direct implementation of the WHATWG "parse a srcset
// attribute" algorithm; it lives here with the other spec-level HTML parsing
// so it can move into the WASM parser alongside the tokenizer in the future.
const COMMA = ",".charCodeAt(0);
const LEFT_PARENTHESIS = "(".charCodeAt(0);
const RIGHT_PARENTHESIS = ")".charCodeAt(0);
const SMALL_LETTER_W = "w".charCodeAt(0);
const SMALL_LETTER_X = "x".charCodeAt(0);
const SMALL_LETTER_H = "h".charCodeAt(0);
// Not `\s`, which matches a non-breaking space. Sticky so `collectCharacters`
// matches at an offset rather than slicing per call, which was quadratic.
// eslint-disable-next-line no-control-regex
const LEADING_SPACES_REGEXP = /[ \t\n\r\u000C]+/y;
// eslint-disable-next-line no-control-regex
const LEADING_COMMAS_OR_SPACES_REGEXP = /[, \t\n\r\u000C]+/y;
// eslint-disable-next-line no-control-regex
const LEADING_NOT_SPACES = /[^ \t\n\r\u000C]+/y;
const TRAILING_COMMAS_REGEXP = /[,]+$/;
const NON_NEGATIVE_INTEGER_REGEXP = /^\d+$/;
// A signed or unsigned integer or decimal, with or without an exponent, holding
// at least one digit, no leading plus, and a digit after any decimal point.
// https://html.spec.whatwg.org/multipage/infrastructure.html#valid-floating-point-number
const FLOATING_POINT_REGEXP =
	/^-?(?:[0-9]+|[0-9]*\.[0-9]+)(?:[eE][+-]?[0-9]+)?$/;

/**
 * @param {string} input input
 * @returns {ParsedSource[]} parsed srcset
 */
const parseSrcset = (input) => {
	// 1. Let input be the value passed to this algorithm.
	const inputLength = input.length;

	/** @type {string | undefined} */
	let url;
	/** @type {string[]} */
	let descriptors;
	/** @type {number} */
	let descriptorStart;
	/** @type {string} */
	let state;
	/** @type {number} */
	let charCode;
	/** @type {number} */
	let position = 0;
	/** @type {number} */
	let start;

	/** @type {[string, number, number][]} */
	const candidates = [];

	/**
	 * @param {RegExp} regExp sticky reg exp to collect characters
	 * @returns {string | undefined} characters
	 */
	function collectCharacters(regExp) {
		regExp.lastIndex = Math.max(0, position);
		const match = regExp.exec(input);

		if (match) {
			const [chars] = match;
			position += chars.length;

			return chars;
		}
	}

	/**
	 * @returns {void}
	 */
	function parseDescriptors() {
		// 9. Descriptor parser: Let error be no.
		let pError = false;

		// 10. Let width be absent.
		// 11. Let density be absent.
		// 12. Let future-compat-h be absent. (We're implementing it now as h)
		/** @type {number | undefined} */
		let width;
		/** @type {number | undefined} */
		let density;
		/** @type {number | undefined} */
		let height;
		/** @type {string | undefined} */
		let desc;

		// 13. For each descriptor in descriptors, run the appropriate set of steps
		// from the following list:
		for (let i = 0; i < descriptors.length; i++) {
			desc = descriptors[i];

			const lastChar = desc[desc.length - 1].charCodeAt(0);
			const value = desc.slice(0, Math.max(0, desc.length - 1));

			// If the descriptor consists of a valid non-negative integer followed by
			// a U+0077 LATIN SMALL LETTER W character
			if (
				NON_NEGATIVE_INTEGER_REGEXP.test(value) &&
				lastChar === SMALL_LETTER_W
			) {
				// If width and density are not both absent, then let error be yes.
				if (width !== undefined || density !== undefined) {
					pError = true;
				}

				const intVal = Number.parseInt(value, 10);

				// Apply the rules for parsing non-negative integers to the descriptor.
				// If the result is zero, let error be yes.
				// Otherwise, let width be the result.
				if (intVal === 0) {
					pError = true;
				} else {
					width = intVal;
				}
			}
			// If the descriptor consists of a valid floating-point number followed by
			// a U+0078 LATIN SMALL LETTER X character
			else if (
				FLOATING_POINT_REGEXP.test(value) &&
				lastChar === SMALL_LETTER_X
			) {
				// If width, density and future-compat-h are not all absent, then let error
				// be yes.
				if (
					width !== undefined ||
					density !== undefined ||
					height !== undefined
				) {
					pError = true;
				}

				const floatVal = Number.parseFloat(value);

				// Apply the rules for parsing floating-point number values to the descriptor.
				// If the result is less than zero, let error be yes. Otherwise, let density
				// be the result.
				if (floatVal < 0) {
					pError = true;
				} else {
					density = floatVal;
				}
			}
			// If the descriptor consists of a valid non-negative integer followed by
			// a U+0068 LATIN SMALL LETTER H character
			else if (
				NON_NEGATIVE_INTEGER_REGEXP.test(value) &&
				lastChar === SMALL_LETTER_H
			) {
				// If height and density are not both absent, then let error be yes.
				if (height !== undefined || density !== undefined) {
					pError = true;
				}

				const intVal = Number.parseInt(value, 10);

				// Apply the rules for parsing non-negative integers to the descriptor.
				// If the result is zero, let error be yes. Otherwise, let future-compat-h
				// be the result.
				if (intVal === 0) {
					pError = true;
				} else {
					height = intVal;
				}

				// Anything else, Let error be yes.
			} else {
				pError = true;
			}
		}

		// 15. If error is still no, then append a new image source to candidates whose
		// URL is url, associated with a width width if not absent and a pixel
		// density density if not absent. Otherwise, there is a parse error.
		if (!pError) {
			candidates.push([
				/** @type {string} */ (url),
				start,
				start + /** @type {string} */ (url).length
			]);
		} else {
			throw new Error(
				`Invalid srcset descriptor found in '${input}' at '${desc}'`
			);
		}
	}

	/**
	 * @returns {void}
	 */
	function tokenizeDescriptor() {
		// 8.1. Descriptor tokenizer: Skip whitespace
		collectCharacters(LEADING_SPACES_REGEXP);

		// 8.2. Let current descriptor be the empty string.
		// (Tracked as a start offset, `-1` = empty; sliced once per descriptor.)
		descriptorStart = -1;

		// 8.3. Let state be in descriptor.
		state = "in descriptor";

		while (true) {
			// 8.4. Let charCode be the character at position.
			charCode = input.charCodeAt(position);

			//  Do the following depending on the value of state.
			//  For the purpose of this step, "EOF" is a special character representing
			//  that position is past the end of input.

			// In descriptor
			if (state === "in descriptor") {
				// Do the following, depending on the value of charCode:

				// Space: append the current descriptor to descriptors and empty it, then
				// set state to after descriptor. It is never empty here: 8.1 skipped the
				// leading whitespace, and any other first character starts it or returns.
				if (isAsciiWhitespace(charCode)) {
					descriptors.push(input.slice(descriptorStart, position));
					descriptorStart = -1;
					state = "after descriptor";
				}
				// `,`: Advance position to the next character in input. If current
				// descriptor is not empty, append current descriptor to descriptors. Jump
				// to the step labeled descriptor parser.
				else if (charCode === COMMA) {
					position += 1;

					if (descriptorStart !== -1) {
						descriptors.push(input.slice(descriptorStart, position - 1));
					}

					parseDescriptors();

					return;
				}
				// U+0028 LEFT PARENTHESIS (()
				// Append charCode to current descriptor. Set state to in parens.
				else if (charCode === LEFT_PARENTHESIS) {
					if (descriptorStart === -1) descriptorStart = position;
					state = "in parens";
				}
				// EOF
				// If current descriptor is not empty, append current descriptor to
				// descriptors. Jump to the step labeled descriptor parser.
				else if (Number.isNaN(charCode)) {
					if (descriptorStart !== -1) {
						descriptors.push(input.slice(descriptorStart, position));
					}

					parseDescriptors();

					return;

					// Anything else
					// Append charCode to current descriptor.
				} else if (descriptorStart === -1) {
					descriptorStart = position;
				}
			}
			// In parens
			else if (state === "in parens") {
				// U+0029 RIGHT PARENTHESIS ())
				// Append charCode to current descriptor. Set state to in descriptor.
				if (charCode === RIGHT_PARENTHESIS) {
					state = "in descriptor";
				}
				// EOF
				// Append current descriptor to descriptors. Jump to the step labeled
				// descriptor parser, which throws: no valid descriptor holds a `(`.
				else if (Number.isNaN(charCode)) {
					descriptors.push(input.slice(descriptorStart, position));
					return parseDescriptors();
				}
				// Anything else
				// Append charCode to current descriptor. (Covered by the tracked range.)
			}
			// After descriptor, the one state left: depending on the value of charCode,
			// Space character: Stay in this state.
			else if (isAsciiWhitespace(charCode)) {
				// (nothing to do)
			}
			// EOF: Jump to the step labeled descriptor parser.
			else if (Number.isNaN(charCode)) {
				parseDescriptors();
				return;
			}
			// Anything else
			// Set state to in descriptor. Set position to the previous character in input.
			else {
				state = "in descriptor";
				position -= 1;
			}

			// Advance position to the next character in input.
			position += 1;
		}
	}

	// 3. Let candidates be an initially empty source set.
	// const candidates = []; // Moved to top

	// 4. Splitting loop: Collect a sequence of characters that are space
	//    characters or U+002C COMMA characters. If any U+002C COMMA characters
	//    were collected, that is a parse error.

	while (true) {
		collectCharacters(LEADING_COMMAS_OR_SPACES_REGEXP);

		// 5. If position is past the end of input, return candidates and abort these steps.
		if (position >= inputLength) {
			if (candidates.length === 0) {
				throw new Error("Must contain one or more image candidate strings");
			}

			// (we're done, this is the sole return path)
			return candidates;
		}

		// 6. Collect a sequence of characters that are not space characters,
		//    and let that be url.
		start = position;
		url = collectCharacters(LEADING_NOT_SPACES);

		// 7. Let descriptors be a new empty list.
		descriptors = [];

		// 8. If url ends with a U+002C COMMA character (,), follow these sub steps:
		//		(1). Remove all trailing U+002C COMMA characters from url. If this removed
		//         more than one character, that is a parse error.
		if (url && url.charCodeAt(url.length - 1) === COMMA) {
			url = url.replace(TRAILING_COMMAS_REGEXP, "");

			// (Jump ahead to step 9 to skip tokenization and just push the candidate).
			parseDescriptors();
		}
		//	Otherwise, follow these sub steps:
		else {
			tokenizeDescriptor();
		}

		// 16. Return to the step labeled splitting loop.
	}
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

// Thrown out of the walk to end a stopped walk-only parse; `grammar` catches it.
const WALK_STOPPED = errorWithoutStack("html syntax: walk stopped");
// WHY: where the last `A.child` / `A.childCount` read under a parent stopped,
// so a loop over its children takes one step per child even while a nested loop
// reads another parent's: a slot per parent id modulo 64, valid while it carries
// the current epoch, which moves with each parse and streamed sync, the only
// points the tree under a walk grows or recycles ids.
const CURSOR_SLOTS = 64;

/**
 * Stands in for a hook `syntax-parser.js` installs as it loads.
 * @returns {never} nothing; it always throws
 */
const parserNotLoaded = () => {
	throw new Error("html syntax: the parser has not loaded");
};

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
 * @typedef {object} ParseSteps
 * @property {(tagName: string, ns: number, attrs: AttributeRun, pos: TagPos | null | undefined) => HtmlElement} mkEl allocates an element
 * @property {(input: string, pos?: number, options?: HtmlParseOptions) => HtmlDocument} parseHtmlUnchecked parses a document, during a run too
 */

/**
 * The tree-building steps `syntax-parser.js` lends the `grammar` run and the
 * compression plugin, which cannot require the parser; each is installed as the parser loads.
 * @type {ParseSteps}
 */
const parseSteps = {
	mkEl: parserNotLoaded,
	parseHtmlUnchecked: parserNotLoaded
};

// JavaScript's two top level productions. Which one a body is decides whether
// `import` parses, whether it is strict, and whether `-->` opens a comment.
const MODULE_SCRIPT = "module";
const CLASSIC_SCRIPT = "script";

/**
 * @typedef {object} PrintSteps
 * @property {(source: string, type: string, as?: string, decides?: (rendered: string | undefined) => boolean, initialIndent?: number, closingIndent?: number) => string} renderEmbedded offers a nested body to the renderer
 * @property {(options: import("../util/printDoc").LayoutOptions) => HtmlLayout} createLayout prepare HTML layout settings
 * @property {(layout: HtmlLayout, path: HtmlPath, depth: number) => void} enterLayout inherit the parent's formatting context
 * @property {(writer: PrintContext, root: HtmlNodeRef, layout: HtmlLayout, preservePreamble: boolean, preserveShell: boolean) => string} printDocument render the finished HTML document
 * @property {(source: string, node: HtmlNodeRef, options?: import("../util/printDoc").LayoutOptions) => string} formatStartTag lays out a beautifying print's XML start tag
 * @property {(path: HtmlPath, open: string) => string} rewriteOpenTag writes a minifying print's opening tag
 * @property {(path: HtmlPath, empty: boolean) => string} minifyXmlOpenTag writes a minifying print's XML start tag
 * @property {(elementName: string, attribute: number, rawValue: string, decoded: string, standing: string, beforeEquals: boolean) => string} offerRebuiltAttribute offers what a rebuilt tag's attribute holds to the renderer
 */

/**
 * The print steps `syntax-printer.js` lends core and the compression plugin,
 * which cannot require the printer; each is installed as the printer loads.
 * @type {PrintSteps}
 */
const printSteps = {
	renderEmbedded: parserNotLoaded,
	createLayout: parserNotLoaded,
	enterLayout: parserNotLoaded,
	printDocument: parserNotLoaded,
	formatStartTag: parserNotLoaded,
	rewriteOpenTag: parserNotLoaded,
	minifyXmlOpenTag: parserNotLoaded,
	offerRebuiltAttribute: parserNotLoaded
};

// #region edits

/** @type {typeof import("./syntax-editor") | undefined} */
let editor;

/**
 * Only a visitor's edit reads it, which a read-only walk never makes.
 * @returns {typeof import("./syntax-editor")} the edits that write the tree
 */
const getEditor = () => editor || (editor = require("./syntax-editor"));

/**
 * Only a copy run's visitor edits text, which no other run makes.
 * @returns {typeof import("../util/SourceProcessor").TextEdits} the edits a copy run records
 */
const getTextEdits = () =>
	S._textEdits || (S._textEdits = require("../util/SourceProcessor").TextEdits);

/**
 * @param {HtmlElement} n element
 * @returns {number[]} its attribute ids, in order
 */
const attributeIds = (n) => {
	if (S._attrRuns !== null) {
		const run = S._attrRuns.get(n);
		if (run !== undefined) return run;
	}
	const start = T._attrStarts[n];
	/** @type {number[]} */
	const ids = [];
	for (let i = 0; i < T._attrCounts[n]; i++) ids.push(start + i);
	return ids;
};

/**
 * Leave an element only some of its attributes, as a plugin's tree change.
 * @param {HtmlElement} n the element
 * @param {number[]} kept the attribute ids it keeps, in order
 * @param {number[]=} removed the ones to forget in the attribute owner index
 * @returns {void}
 */
const keepAttributes = (n, kept, removed) => {
	if (S._attrRuns === null) S._attrRuns = new Map();
	S._attrRuns.set(n, kept);
	if (removed !== undefined && S._attrOwners !== null) {
		for (const id of removed) S._attrOwners.delete(id);
	}
};

/**
 * Takes a node out of its parent's child links.
 * @param {HtmlNodeRef} parent the parent
 * @param {HtmlNodeRef} node the child
 * @param {HtmlNodeRef=} after the last surviving sibling from an earlier removal
 * @returns {HtmlNodeRef} the preceding sibling, or 0 for the first or an already detached child
 */
const unlinkChild = (parent, node, after = 0) => {
	const next = T._nextSiblings[node];
	let previous = after;
	let child = after === 0 ? T._firstChildren[parent] : T._nextSiblings[after];
	while (child !== node) {
		// Tree order can differ from token order. Retry from the head once.
		// An earlier pass may have removed the child but left its parent link.
		if (child === 0) return after === 0 ? 0 : unlinkChild(parent, node);
		previous = child;
		child = T._nextSiblings[child];
	}
	if (previous === 0) T._firstChildren[parent] = next;
	else T._nextSiblings[previous] = next;
	if (T._lastChildren[parent] === node) T._lastChildren[parent] = previous;
	T._nextSiblings[node] = 0;
	T._parents[node] = 0;
	return previous;
};

/**
 * Links nodes into a parent's children before `before`, at the end for `0`.
 * @param {HtmlNodeRef} parent the parent
 * @param {HtmlNodeRef} before the child they go before
 * @param {HtmlNodeRef[]} nodes the nodes, out of the tree
 * @returns {void}
 */
const linkChildren = (parent, before, nodes) => {
	let previous = 0;
	if (before === 0) {
		previous = T._lastChildren[parent];
	} else {
		for (
			let c = T._firstChildren[parent];
			c !== before;
			c = T._nextSiblings[c]
		) {
			previous = c;
		}
	}
	for (const node of nodes) {
		T._parents[node] = parent;
		if (previous === 0) {
			T._nextSiblings[node] = T._firstChildren[parent];
			T._firstChildren[parent] = node;
		} else {
			T._nextSiblings[node] = T._nextSiblings[previous];
			T._nextSiblings[previous] = node;
		}
		if (T._nextSiblings[node] === 0) T._lastChildren[parent] = node;
		previous = node;
	}
};

/**
 * Writes an element's start tag anew where an edit changed it, before the
 * printer reads it.
 * @param {HtmlElement} el the element
 * @returns {void}
 */
const settleTag = (el) => {
	if (S._staleTags !== null && S._staleTags.has(el)) {
		getEditor().writeTagAnew(editedTree, el);
	}
};

/**
 * @param {HtmlElement} n an element
 * @returns {number} how its content reads: a tokenizer state, `-1` for a void element, `-2` for a template
 */
const contentModel = (n) => {
	if (S._xmlMode || namespaceOf(n) !== NS_HTML) return STATE_DATA;
	const name = tagNameOf(n);
	if (VOID.has(name)) return -1;
	if (name === "template") return -2;
	return getContentModeForTag(name, S._scripting);
};

/** @type {Record<number, import("./syntax-editor").HtmlNamespace>} */
const NAMESPACE_NAMES = {
	[NS_HTML]: "html",
	[NS_MATHML]: "mathml",
	[NS_SVG]: "svg",
	[NS_XML]: "xml"
};

/**
 * The tree as the edits in `./syntax-editor` read and write it: every read
 * of the columns and the parse they make goes through it.
 * @type {HtmlEditedTree}
 */
const editedTree = {
	get ctx() {
		return /** @type {EditContext} */ (S._editContext);
	},
	get xmlMode() {
		return S._xmlMode;
	},
	get input() {
		return S._input;
	},
	set input(text) {
		S._input = text;
		S._xmlSpecialsFrom = -1;
		S._locConverter = undefined;
	},
	get formerSpans() {
		if (S._formerSpans === null) S._formerSpans = new Map();
		return S._formerSpans;
	},
	get staleTags() {
		if (S._staleTags === null) S._staleTags = new Set();
		return S._staleTags;
	},
	get publicId() {
		return S._doctypePublicId;
	},
	set publicId(id) {
		S._doctypePublicId = id;
	},
	get systemId() {
		return S._doctypeSystemId;
	},
	set systemId(id) {
		S._doctypeSystemId = id;
	},
	type: (n) => T._types[n],
	parentOf: (n) => T._parents[n],
	childNodesOf: (n) => {
		/** @type {HtmlNodeRef[]} */
		const children = [];
		for (let c = T._firstChildren[n]; c !== 0; c = T._nextSiblings[c]) {
			children.push(c);
		}
		return children;
	},
	templateContentOf: (n) => templateContentOf(n),
	namespaceOf: (n) => NAMESPACE_NAMES[namespaceOf(n)],
	contentModel: (n) => {
		const model = contentModel(n);
		return model === -1
			? "void"
			: model === -2
				? "template"
				: model === STATE_RCDATA
					? "rcdata"
					: model === STATE_RAWTEXT
						? "rawtext"
						: model === STATE_SCRIPT_DATA
							? "script"
							: model === STATE_PLAINTEXT
								? "plaintext"
								: "data";
	},
	selfClosing: (n) => (T._flags[n] & FLAG_SELF_CLOSING) !== 0,
	isShadowRoot: (n) => (T._flags[n] & FLAG_SHADOW_ROOT) !== 0,
	flag: (flag, n) => A.flag(flag, n),
	stringOf: (n) => T._strings[n],
	setString: (n, value) => {
		T._strings[n] = value;
	},
	targetOf: (n) => S._piTargets.get(n),
	setTarget: (n, target) => {
		S._piTargets.set(n, target);
	},
	start: (n) => startOf(n),
	end: (n) => endOf(n),
	nameEnd: (n) => T._nameEnds[n],
	tagEnd: (n) => T._tagEnds[n],
	hasSourceTag: (n) => hasSourceTag(n),
	placeNode: (n, start, end) => {
		T._starts[n] = start;
		T._ends[n] = end;
	},
	placeTag: (el, start, nameEnd, tagEnd) => {
		T._starts[el] = start;
		T._nameEnds[el] = nameEnd;
		T._tagEnds[el] = tagEnd;
	},
	forgetMerged: (el) => {
		S._mergedAttrNodes.delete(el);
	},
	attributeIds,
	attributeCountOf: (el) => attributeCountOf(el),
	releaseAttributes: (el) => {
		T._attrCounts[el] = 0;
	},
	setAttributes: (el, ids, removed, added) => {
		if (S._attrRuns === null) S._attrRuns = new Map();
		S._attrRuns.set(el, ids);
		if (S._attrOwners !== null) {
			for (const id of removed) S._attrOwners.delete(id);
			for (const id of added) S._attrOwners.set(id, el);
		}
	},
	attributeName: (id) => T._attrNames[id],
	renameAttribute: (id, name) => {
		T._attrNames[id] = name;
		T._attrFlags[id] = 0;
	},
	attributeStart: (id) => T._attrNameStarts[id],
	attributeNameEnd: (id) => T._attrNameEnds[id],
	attributeValueStart: (id) => T._attrValueStarts[id],
	attributeValueEnd: (id) => T._attrValueEnds[id],
	attributeEnd: (id) => attrEnd(id),
	attributeValue: (id) => attrValueOf(id),
	placeAttribute: (id, start, nameEnd, valueStart, valueEnd) => {
		T._attrNameStarts[id] = start;
		T._attrNameEnds[id] = nameEnd;
		T._attrValueStarts[id] = valueStart;
		T._attrValueEnds[id] = valueEnd;
	},
	storeAttributeValue: (id, value) => {
		T._attrValues[id] = value;
		T._attrFlags[id] &= ~ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
	},
	setXmlAttributeValue: (id, value) => setXmlAttributeValue(id, value),
	escapeAttributeValue: (value) =>
		S._xmlMode
			? escapeXmlAttribute(value, '"')
			: escapeAttribute(value, CC_QUOTATION_MARK),
	asciiLowercase: (value) => asciiLowercase(value),
	invalidateCursors: () => {
		S._cursorEpoch = (S._cursorEpoch + 1) | 0;
	},
	unlinkChild,
	linkChildren,
	parseFragment: parserNotLoaded,
	printsOpen: (container) => {
		if (S._writer === undefined) return false;
		const parents = /** @type {EditContext} */ (S._editContext).parents;
		const depth =
			container === S._walkNode ? parents.length : parents.indexOf(container);
		return depth !== -1 && S._printOpen[depth] === 1;
	},
	forgetDoctypeSpans: () => {
		S._doctypePublicStart = -1;
		S._doctypePublicEnd = -1;
		S._doctypeSystemStart = -1;
		S._doctypeSystemEnd = -1;
	}
};

/**
 * The walk's steps, which `EditContext` takes over once a visitor edits.
 * @type {import("./syntax-editor").WalkSteps}
 */
const walkSteps = {
	language: "html",
	ordered: true,
	root: () => S._doc,
	size: () => T._nodeCount,
	isNode: (node) =>
		node > 0 ? node <= T._nodeCount : -node <= T._attrCount && -node > 0,
	childrenOf: (node) => {
		if (node < 0) return [];
		const content =
			T._types[node] === NodeType.Element ? templateContentOf(node) : 0;
		/** @type {HtmlNodeRef[]} */
		const children = content === 0 ? [] : [content];
		for (let c = T._firstChildren[node]; c !== 0; c = T._nextSiblings[c]) {
			children.push(c);
		}
		return children;
	},
	holderOf: (node) => {
		if (S._attrOwners === null) {
			S._attrOwners = new Map();
			for (let n = 1; n <= T._nodeCount; n++) {
				if (T._types[n] !== NodeType.Element) continue;
				for (const id of attributeIds(n)) S._attrOwners.set(id, n);
			}
		}
		return S._attrOwners.get(-node) || 0;
	},
	written: (node, own) => {
		if (S._writer === undefined || node < 0 || !own) return null;
		const ctx = /** @type {EditContext} */ (S._editContext);
		const parents = ctx.parents;
		let depth = parents.indexOf(node);
		if (depth === -1 && node === S._walkNode && S._exiting) {
			depth = parents.length;
		}
		// Printed in pieces, its start tag is out as soon as its `enter` visitors return.
		if (depth !== -1 && S._printOpen[depth] === 1) {
			return "its enter visitors return";
		}
		const holder = ctx.holderOf(node);
		const at =
			holder === S._walkNode ? parents.length : parents.indexOf(holder);
		return at !== -1 && S._printOpen[at] === 1 && ctx.isPrinted(node)
			? "its exit visitors return"
			: null;
	},
	place: (node, _index, exiting) => {
		S._walkNode = node;
		S._exiting = exiting;
	},
	prepare: (node) => {
		if (node === S._unpreparedRoot) preparePrint();
	},
	current: () => S._walkNode,
	exiting: () => S._exiting,
	printing: () => S._writer !== undefined,
	halted: () => S._walkStopped && S._writer === undefined,
	began: () => {
		S._edited = true;
	},
	enter: (node, index, visits) => {
		S._printDepth = /** @type {EditContext} */ (S._editContext).parents.length;
		return visits ? enterNode(node) : printsChildren(node);
	},
	entered: (node, descends) => {
		if (S._writer === undefined) return;
		S._printDepth = /** @type {EditContext} */ (S._editContext).parents.length;
		openStreamed(node, S._printDepth, descends || printsChildren(node));
	},
	opens: (node) => printsChildren(node),
	exit: (node, index, visits) => {
		const b = S._walkVisitors[T._types[node]];
		if (visits && b !== undefined) fireExit(node, b);
	},
	print: (node) => {
		S._printDepth = /** @type {EditContext} */ (S._editContext).parents.length;
		// Its `exit` visitors already fired, so only `exitNode`'s printing is left.
		const visitors = S._walkVisitors;
		S._walkVisitors = EMPTY_VISITORS;
		exitNode(node, true);
		S._walkVisitors = visitors;
	},
	suspend: () => {
		const node = S._walkNode;
		const exiting = S._exiting;
		const depth = S._printDepth;
		S._exiting = false;
		return () => {
			S._walkNode = node;
			S._exiting = exiting;
			S._printDepth = depth;
		};
	}
};

/**
 * @returns {EditContext} the run's edits, made on first use
 */
const getEditContext = () => {
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedTree, walkSteps),
			[]
		);
	}
	S._editContext.tree.language = S._xmlMode ? "xml" : "html";
	return S._editContext;
};

/**
 * The edits, where they are made: inside a walk of a parsed tree.
 * @param {string} member the path member making the edit, for the error
 * @returns {EditContext} the edits
 */
const editWalk = (member) => {
	const language = S._xmlMode ? "xml" : "html";
	getTextEdits().refuseTreeEdit(language, member);
	if (S._grammarDepth === 0 || !S._treeBuilt) {
		throw new Error(
			`${language} syntax: path.${member}() edits only a tree a SourceProcessor run walks, once it is parsed`
		);
	}
	if (S._streaming) {
		throw new Error(
			`${language} syntax: path.${member}() cannot edit a document a walk that prints nothing reads as it parses; print it to edit it`
		);
	}
	if (S._keptWalkOnly) {
		throw new Error(
			`${language} syntax: path.${member}() edits a kept tree only during its print`
		);
	}
	const context = getEditContext();
	context.start();
	return context;
};

// #endregion

// WHY: a class keeps the path's getters on the prototype, so `A` itself keeps
// fast properties; an object literal holding a getter falls into dictionary
// mode, which makes every read through it a lookup.
/**
 * The path every visitor of an HTML `SourceProcessor` run receives, its reads
 * defaulting to the node the walk is at; outside a walk it is `A`, read by
 * passing the node a parse returned. Every field a consumer reads goes through
 * it, so the node representation can change underneath; `n` is an `HtmlNodeRef`,
 * valid until the next `parseHtml`.
 * @experimental exposed through `webpack.html.syntax.SourceProcessor`; unstable API
 */
class SyntaxPath {
	// === path position (rebound by the walk before every visitor call) ===
	/**
	 * @returns {HtmlNodeRef} current node - only valid during a visitor callback
	 */
	get node() {
		return S._walkNode;
	}

	/**
	 * @returns {HtmlNodeRef | null} enclosing node (null = the document root)
	 */
	get parent() {
		const p = T._parents[S._walkNode];
		return p === 0 ? null : p;
	}

	/**
	 * Counted along the sibling links when asked, so the walk stores nothing for it.
	 * @returns {number} index of the current node among its parent's children (0 for the root or a `<template>`'s content)
	 */
	get index() {
		const node = S._walkNode;
		let i = 0;
		let c = T._firstChildren[T._parents[node]];
		while (c !== node) {
			// Not in its parent's chain: the root, or a `<template>`'s content.
			if (c === 0) return 0;
			c = T._nextSiblings[c];
			i++;
		}
		return i;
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
		S._walkVisitors = EMPTY_VISITORS;
	}

	/**
	 * Walks the parent links, so a `<template>`'s content ends at its fragment.
	 * @param {number} level how many levels further out than the parent
	 * @returns {HtmlNodeRef} a node enclosing the current one (0 = none)
	 */
	ancestor(level) {
		let p = T._parents[S._walkNode];
		for (let l = 0; l < level && p !== 0; l++) p = T._parents[p];
		return p;
	}

	/**
	 * Walks the parent links, so a `<template>`'s content ends at its fragment.
	 * @param {number} type a `NodeType`
	 * @returns {boolean} whether an ancestor of the current node has that type
	 */
	within(type) {
		for (let p = T._parents[S._walkNode]; p !== 0; p = T._parents[p]) {
			if (T._types[p] === type) return true;
		}
		return false;
	}

	// === field reads - `n` defaults to the current node ===
	/**
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} `NodeType`
	 */
	type(n = S._walkNode) {
		return n < 0 ? NodeType.Attribute : T._types[n];
	}

	/**
	 * @param {HtmlNodeRef=} n node
	 * @returns {[number, number]} start and end offsets in the input (an attribute's end past its closing quote)
	 */
	range(n = S._walkNode) {
		return [startOf(n), endOf(n)];
	}

	/**
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} where the node starts in the input
	 */
	start(n = S._walkNode) {
		return startOf(n);
	}

	/**
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} where the node ends in the input
	 */
	end(n = S._walkNode) {
		return endOf(n);
	}

	/**
	 * Line / column are converted only when asked, by a converter made on the
	 * first call of a parse. Valid during the walk, as {@link source} is.
	 * @param {HtmlNodeRef=} n node
	 * @returns {[number, number, number, number]} start line and column, end line and column (lines from 1, columns from 0)
	 */
	loc(n = S._walkNode) {
		const lc =
			S._locConverter || (S._locConverter = new LocConverter(S._input, "html"));
		const former = S._formerSpans === null ? undefined : S._formerSpans.get(n);
		const s = lc.get(former === undefined ? startOf(n) : former[0]);
		const line = s.line;
		const column = s.column;
		const e = lc.get(former === undefined ? endOf(n) : former[1]);
		return [line, column, e.line, e.column];
	}

	/**
	 * A node's text as written; valid during the walk, before `parseHtml` releases the source.
	 * @param {HtmlNodeRef | number=} n node, or the start offset when `end` is given
	 * @param {number=} end end offset, to read the input between two offsets
	 * @returns {string} the node's source, or the input between the offsets
	 */
	source(n, end) {
		if (end !== undefined) return S._input.slice(n, end);
		const node = n === undefined ? S._walkNode : n;
		if (node < 0) {
			return S._input.slice(T._attrNameStarts[-node], attrEnd(-node));
		}
		if (S._staleTags !== null) settleTag(node);
		// A start tag an edit wrote anew stands apart from what follows it.
		if (S._formerSpans !== null) {
			const former = S._formerSpans.get(node);
			if (former !== undefined && T._starts[node] > T._ends[node]) {
				return openTagOf(node) + S._input.slice(former[2], T._ends[node]);
			}
		}
		return S._input.slice(T._starts[node], T._ends[node]);
	}

	/**
	 * An element's or attribute's name (lowercased, adjusted in foreign content),
	 * a doctype's name, a processing instruction's target; "" for other nodes.
	 * @param {HtmlNodeRef=} n node
	 * @returns {string} its name
	 */
	name(n = S._walkNode) {
		if (n < 0) return T._attrNames[-n];
		const type = T._types[n];
		if (type === NodeType.Element || type === NodeType.Doctype) {
			return T._strings[n];
		}
		return type === NodeType.ProcessingInstruction
			? S._piTargets.get(n) || ""
			: "";
	}

	/**
	 * @param {number} field a `Field`
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} number of items in that field (0 when the node has none)
	 */
	fieldCount(field, n = S._walkNode) {
		if (n < 0) return 0;
		if (field === Field.attributes) {
			return T._types[n] === NodeType.Element ? attributeCountOf(n) : 0;
		}
		if (field === Field.childNodes) return A.childCount(n);
		return field === Field.content && templateContentOf(n) !== 0 ? 1 : 0;
	}

	/**
	 * An attribute item is a node the shared reads take.
	 * @param {number} i item index
	 * @param {number} field a `Field`
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef} the i-th item of that field (0 = none)
	 */
	field(i, field, n = S._walkNode) {
		if (n < 0) return 0;
		if (field === Field.attributes) {
			return T._types[n] === NodeType.Element &&
				i >= 0 &&
				i < attributeCountOf(n)
				? -attributeAt(i, n)
				: 0;
		}
		if (field === Field.childNodes) return i < 0 ? 0 : A.child(i, n);
		return field === Field.content && i === 0 ? templateContentOf(n) : 0;
	}

	/**
	 * Attribute names are stored lowercased, so `name` is compared as written.
	 * @param {number} field a `Field`
	 * @param {string} name the name to look for
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef} the first item of that field with this name (0 = none)
	 */
	fieldNamed(field, name, n = S._walkNode) {
		if (n < 0) return 0;
		if (field === Field.childNodes) {
			for (let c = T._firstChildren[n]; c !== 0; c = T._nextSiblings[c]) {
				if (A.name(c) === name) return c;
			}
			return 0;
		}
		return field === Field.attributes && T._types[n] === NodeType.Element
			? -findAttribute(name, n) | 0
			: 0;
	}

	/**
	 * @param {number} flag a `Flag`
	 * @param {HtmlNodeRef=} n node
	 * @returns {boolean} whether that flag is set
	 */
	flag(flag, n = S._walkNode) {
		if (n <= 0) return false;
		// The namespace is one two-bit value: XML's 3 is neither MathML nor SVG.
		return (flag & NS_MASK) === 0
			? (T._flags[n] & flag) !== 0
			: (T._flags[n] & NS_MASK) === flag;
	}

	/**
	 * A parser-inserted element has no name, tags or content in the source.
	 * @param {number} part a `Part`
	 * @param {HtmlNodeRef=} n node
	 * @returns {[number, number] | null} where that part is written (null without one)
	 */
	rangeOf(part, n = S._walkNode) {
		const start = A.startOf(part, n);
		return start === -1 ? null : [start, A.endOf(part, n)];
	}

	/**
	 * @param {number} part a `Part`
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} where that part starts (-1 without one)
	 */
	startOf(part, n = S._walkNode) {
		if (n < 0) {
			if (part === Part.name) return T._attrNameStarts[-n];
			return part === Part.value ? T._attrValueStarts[-n] : -1;
		}
		const type = T._types[n];
		if (type === NodeType.Doctype) {
			if (part === Part.publicId) return S._doctypePublicStart;
			return part === Part.systemId ? S._doctypeSystemStart : -1;
		}
		if (type !== NodeType.Element || T._nameEnds[n] === 0) return -1;
		if (part === Part.name) return T._starts[n] + 1;
		if (part === Part.startTag) {
			return hasSourceTag(n) ? T._starts[n] : -1;
		}
		if (part === Part.content) return T._tagEnds[n];
		return part === Part.endTag ? endTagStart(n) : -1;
	}

	/**
	 * @param {number} part a `Part`
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} where that part ends (-1 without one)
	 */
	endOf(part, n = S._walkNode) {
		if (n < 0) {
			if (part === Part.name) return T._attrNameEnds[-n];
			return part === Part.value && T._attrValueStarts[-n] !== -1
				? T._attrValueEnds[-n]
				: -1;
		}
		const type = T._types[n];
		if (type === NodeType.Doctype) {
			if (part === Part.publicId) return S._doctypePublicEnd;
			return part === Part.systemId ? S._doctypeSystemEnd : -1;
		}
		if (type !== NodeType.Element || T._nameEnds[n] === 0) return -1;
		if (part === Part.name) return T._nameEnds[n];
		if (part === Part.startTag) {
			return hasSourceTag(n) ? T._tagEnds[n] : -1;
		}
		if (part !== Part.content && part !== Part.endTag) return -1;
		// Under `skip.text` a raw-text body records its own end, which also holds
		// where the end tag has attributes and so cannot be read back off the range.
		if (
			part === Part.content &&
			S.skipText &&
			!S._xmlMode &&
			RAW_TEXT_ELEMENTS.has(tagNameOf(n))
		) {
			return T._contentEnds[n];
		}
		const endTag = endTagStart(n);
		if (part === Part.endTag) return endTag === -1 ? -1 : T._ends[n];
		return endTag === -1 ? T._ends[n] : endTag;
	}

	/**
	 * Name and value are read with `name` and `value`; this reads a node's
	 * other text, such as a doctype's identifiers, which are stored decoded.
	 * @param {number} part a `Part`
	 * @param {HtmlNodeRef=} n node
	 * @returns {string | null} that part's text (null without one)
	 */
	textOf(part, n = S._walkNode) {
		if (n <= 0 || T._types[n] !== NodeType.Doctype) return null;
		if (part === Part.publicId) return S._doctypePublicId;
		return part === Part.systemId ? S._doctypeSystemId : null;
	}

	/**
	 * A text's, comment's, processing instruction's or attribute's data,
	 * character references decoded; "" for other nodes.
	 * @param {HtmlNodeRef=} n node
	 * @returns {string} its value
	 */
	value(n = S._walkNode) {
		if (n < 0) return attrValueDecoded(-n);
		const type = T._types[n];
		return type === NodeType.Text ||
			type === NodeType.Comment ||
			type === NodeType.ProcessingInstruction
			? T._strings[n]
			: "";
	}

	/**
	 * A streamed walk reuses node ids, so a node outlives its run only as this
	 * number; an attribute keeps its own id, which is never reused.
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} the node's place in parse order, the same in every parse of the same input with the same options
	 */
	ordinal(n = S._walkNode) {
		return n < 0 || S._ordinalCount === 0 ? n : S._ordinals[n] || n;
	}

	/**
	 * Puts text where the node is in a `mode: "copy"` run's output; the tree, and
	 * so what later visitors read, stays as parsed.
	 * @param {string} text the text
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	replaceText(text, n = S._walkNode) {
		if (S._entered.includes(n)) {
			getTextEdits().recordOpen(
				"html",
				"replaceText",
				this.ordinal(n),
				this.start(n),
				text
			);
			return;
		}
		getTextEdits().record(
			"html",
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
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	insertText(where, text, n = S._walkNode) {
		if (where === "after" && S._entered.includes(n)) {
			getTextEdits().recordOpen(
				"html",
				"insertText",
				this.ordinal(n),
				-1,
				text
			);
			return;
		}
		const at = where === "before" ? this.start(n) : this.end(n);
		getTextEdits().record("html", "insertText", at, at, text);
	}

	/**
	 * Counted along the sibling links once per node and visitor call.
	 * @param {HtmlNodeRef=} n node
	 * @returns {number} number of children
	 */
	childCount(n = S._walkNode) {
		if (n < 0) return 0;
		const slot = cursorSlot(n);
		const known = S._cursorCounts[slot];
		if (known !== -1) return known;
		let count = 0;
		for (let c = T._firstChildren[n]; c !== 0; c = T._nextSiblings[c]) {
			count++;
		}
		S._cursorCounts[slot] = count;
		return count;
	}

	/**
	 * Reached along the sibling links from the last child read under `n`, so a
	 * loop over a node's children takes one step per child.
	 * @param {number} i child index (`0 <= i < childCount(n)`)
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef} the i-th child (0 = none)
	 */
	child(i, n = S._walkNode) {
		const slot = cursorSlot(n);
		let k = S._cursorIndexes[slot];
		let c = S._cursorChildren[slot];
		if (i < k) {
			k = 0;
			c = T._firstChildren[n];
		}
		for (; k < i && c !== 0; k++) c = T._nextSiblings[c];
		S._cursorIndexes[slot] = k;
		S._cursorChildren[slot] = c;
		return c;
	}

	/**
	 * Every child as a new array, for a reader that keeps or searches them.
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef[]} its children (empty for an attribute or a leaf)
	 */
	children(n = S._walkNode) {
		/** @type {HtmlNodeRef[]} */
		const out = [];
		if (n < 0) return out;
		for (let c = T._firstChildren[n]; c !== 0; c = T._nextSiblings[c]) {
			out.push(c);
		}
		return out;
	}

	// === edits - `n` defaults to the current node ===
	/**
	 * Sets an element's, attribute's, doctype's or processing instruction's
	 * name, which later reads return and the print writes.
	 * @param {string} name the name
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	setName(name, n = S._walkNode) {
		editWalk("setName");
		getEditor().setName(editedTree, n, name);
	}

	/**
	 * Sets a text's, comment's, processing instruction's or attribute's value,
	 * decoded, which later reads return and the print writes escaped.
	 * @param {string} value the value
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	setValue(value, n = S._walkNode) {
		editWalk("setValue");
		getEditor().setValue(editedTree, n, value);
	}

	/**
	 * An element's flags follow from its name and where it stands, so this
	 * throws: rename or replace the element instead.
	 * @param {number} flag a `Flag`
	 * @param {boolean} on whether it is set
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	setFlag(flag, on, n = S._walkNode) {
		editWalk("setFlag");
		getEditor().setFlag(editedTree, flag, on, n);
	}

	/**
	 * Sets a doctype's public or system identifier, `""` leaving it out.
	 * @param {number} part a `Part`
	 * @param {string} text its text
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	setText(part, text, n = S._walkNode) {
		editWalk("setText");
		getEditor().setText(editedTree, part, text, n);
	}

	/**
	 * Puts nodes where the node is, markup parsed as the content of the node
	 * holding it; the walk visits them, and the node leaves the tree.
	 * @param {string | HtmlNodeRef | (string | HtmlNodeRef)[]} replacement markup or a node, or several
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef[]} the nodes put in its place
	 */
	replaceWith(replacement, n = S._walkNode) {
		return editWalk("replaceWith").replaceWith(replacement, n);
	}

	/**
	 * Inserts nodes just before or after the node, or at the end of its
	 * `childNodes` or `attributes`; the walk visits them.
	 * @param {"before" | "after" | number} where `"before"` or `"after"` the node, or a `Field` of it
	 * @param {string | HtmlNodeRef | (string | HtmlNodeRef)[]} nodes markup or a node, or several
	 * @param {HtmlNodeRef=} n node
	 * @returns {HtmlNodeRef[]} the nodes inserted
	 */
	insert(where, nodes, n = S._walkNode) {
		return editWalk("insert").insert(where, nodes, n);
	}

	/**
	 * Takes the node out of the tree; it reads as before until the next parse.
	 * @param {HtmlNodeRef=} n node
	 * @returns {void}
	 */
	remove(n = S._walkNode) {
		editWalk("remove").remove(n);
	}
}

// WHY: the tree being read, which every per-run read goes through. A `const`,
// so the optimizer keeps one load and map check of it across calls; a nested
// run swaps the tree's contents with a spare from `spareTrees` instead.
const T = new SyntaxTree();
const S = new SyntaxParser();
// The run's own state stays with the run: a nested run parks the tree, not it.
const RUN_FIELDS = new Set([
	"_grammarDepth",
	"_directParsing",
	"_parsedHeld",
	"_textEdits"
]);
const TREE_FIELDS = /** @type {(keyof SyntaxParser)[]} */ (
	Object.keys(S).filter((key) => !RUN_FIELDS.has(key))
);
const COLUMN_FIELDS = /** @type {(keyof SyntaxTree)[]} */ (
	Object.keys(T)
).filter((key) => key !== "_parser");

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
 * Exchange every field of `S` with `parked`'s: the outer tree is parked on
 * entry to a nested run and read again once the same call puts it back.
 * @param {SyntaxParser} parked the spare parser to exchange with
 * @param {SyntaxTree} parkedColumns the spare columns to exchange with
 */
const swapTrees = (parked, parkedColumns) => {
	for (const key of TREE_FIELDS) swapField(parked, key);
	for (const key of COLUMN_FIELDS) swapColumn(parkedColumns, key);
};
/** @type {WeakSet<SyntaxTree>} kept trees a run is reading, which a run nested in it may not read */
const activeTrees = new WeakSet();
/** @type {SyntaxTree | null} a released tree, which the next take refills `T` with */
let spareTree = null;
/** @type {SyntaxParser | null} the parse state released beside `spareTree` */
let spareParser = null;
/** @type {SyntaxTree | null} the taken tree `readParsedTree` lent to `S` and `T`, holding their own state meanwhile */
let lentTree = null;

/**
 * Give `S` and `T` back their own state where `readParsedTree` lent them a tree.
 * @returns {void}
 */
const returnLent = () => {
	const tree = lentTree;
	if (tree === null) return;
	lentTree = null;
	swapTrees(/** @type {SyntaxParser} */ (tree._parser), tree);
};

/**
 * Move the tree in `T`, with the parse state reading it, out into one of its
 * own, refilling both from the spare.
 * @returns {SyntaxTree | null} the tree, null where `T` holds no parse's
 */
const takeTree = () => {
	if (!S._parsedHeld) return null;
	S._parsedHeld = false;
	let tree = spareTree;
	let parser = spareParser;
	if (tree === null || parser === null) {
		tree = new SyntaxTree();
		parser = new SyntaxParser();
	} else {
		spareTree = null;
		spareParser = null;
	}
	swapTrees(parser, tree);
	tree._parser = parser;
	return tree;
};

/**
 * Refuse a call that would replace the tree a `grammar` run is walking.
 * @param {string} name the entry that was called
 * @returns {never} nothing; it always throws
 */
const refuseDuringRun = (name) => {
	// A parse's callbacks run mid-parse, outside any run that could park it.
	throw new Error(
		S._directParsing
			? `html syntax: ${name} was called from an HTML parse's callback; call it once the parse returns`
			: `html syntax: ${name} was called during an HTML process run; nest the work with a SourceProcessor process instead`
	);
};

/**
 * Lend a taken tree to `A`, which reads it until the next parse; its taker
 * still owns it and releases it.
 * @param {SyntaxTree} tree a tree `takeParsedTree` returned
 * @returns {void}
 */
const readParsedTree = (tree) => {
	if (S._grammarDepth !== 0 || S._directParsing) {
		refuseDuringRun("readParsedTree");
	}
	const parser = tree._parser;
	if (parser === null) {
		throw new Error("html syntax: readParsedTree was given a released tree");
	}
	returnLent();
	S._parsedHeld = false;
	swapTrees(parser, tree);
	lentTree = tree;
};

const A = new SyntaxPath();
// The path the visitors are handed: the run's processor's own, which reads
// through `A` and holds the run's `state`.
/** @type {HtmlPath} */
let visitorPath = A;

/**
 * Hand the visitors another path, as a run starts or ends.
 * @param {HtmlPath} path the path the visitors are handed from now on
 * @returns {HtmlPath} the path they were handed until now
 */
const swapVisitorPath = (path) => {
	const outer = visitorPath;
	visitorPath = path;
	return outer;
};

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
	// A closing tag for another element is just text. Only a script can
	// enter the double-escaped state after `<!--` and swallow its own end.
	const style = type === CSS_TYPE;
	if (
		style
			? !/<\/style(?=[\t\n\f\r />])/i.test(rendered)
			: !rendered.includes("<!--") &&
				!/<\/script(?=[\t\n\f\r />])/i.test(rendered)
	) {
		return false;
	}
	const name = style ? "style" : "script";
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
 * A conditional comment is opaque to tree construction. Process its nested
 * markup once, rejecting incomplete elements and parser recovery.
 * @param {string} source the body inside the condition
 * @param {PrintContext} writer enclosing print
 * @returns {string | undefined} formatted fragment, or undefined to keep the source
 */
const formatConditionalBody = (source, writer) => {
	const { SourceProcessor: HtmlSourceProcessor } = require("./syntax");

	let valid = true;
	// One run reads the payload and lays it out; one that needed recovery is kept.
	const laidOut = new HtmlSourceProcessor()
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
		.process(source, {
			mode: "beautify",
			fragmentContext: "body",
			printWidth: writer.options.printWidth,
			tabWidth: writer.options.tabWidth,
			parseError: () => {
				valid = false;
			}
		}).code;
	return valid ? laidOut : undefined;
};

const NOSCRIPT_START_TAG_REGEXP = /<noscript/i;

// A `script` start tag's name, which double-escapes a script body after `<!--`.
const SCRIPT_START_REGEXP = /<script[\t\n\f\r />]/i;

// The elements whose content a reader takes as text up to their own end tag.
const NOSCRIPT_RAW_TEXT_REGEXP =
	/^<(iframe|noembed|noframes|noscript|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/i;

/**
 * Where a tag that opens at `at` ends: past the first `>` outside a quoted value.
 * @param {string} input the source
 * @param {number} at the tag's `<`
 * @returns {number} the offset past its `>`, or -1 when it never ends
 */
const tagCloseAfter = (input, at) => {
	let quote = 0;
	for (let i = at + 1; i < input.length; i++) {
		const code = input.charCodeAt(i);
		if (quote !== 0) {
			if (code === quote) quote = 0;
		} else if (code === CC_QUOTATION_MARK || code === CC_APOSTROPHE) {
			quote = code;
		} else if (code === CC_GREATER_THAN) {
			return i + 1;
		}
	}
	return -1;
};

/**
 * Where the markup construct a `<` opens ends for a reader with scripting off:
 * a comment, bogus comment, tag, or element read as text with its end tag.
 * @param {string} input the source
 * @param {number} at the `<`
 * @returns {number} the offset past its end, -1 when it never ends, or `at + 1` for a `<` read as text
 */
const markupCloseAfter = (input, at) => {
	const next = input.charCodeAt(at + 1);
	if (input.startsWith("<!--", at)) {
		// `<!-->` and `<!--->` end where they open (§13.2.5.43).
		const close = /-->|--!>/g;
		close.lastIndex = at + 2;
		const found = close.exec(input);
		return found === null ? -1 : found.index + found[0].length;
	}
	if (next === 33 /* ! */ || next === 63 /* ? */) {
		// A bogus comment ends at the first `>`.
		const end = input.indexOf(">", at);
		return end === -1 ? -1 : end + 1;
	}
	// Only a letter or `/` after `<` starts a tag; anything else is text.
	const letter = (next | 0x20) >= 97 && (next | 0x20) <= 122;
	if (!letter && next !== CC_SOLIDUS) return at + 1;
	const tagEnd = tagCloseAfter(input, at);
	if (tagEnd === -1) return -1;
	const raw = NOSCRIPT_RAW_TEXT_REGEXP.exec(input.slice(at, at + 11));
	if (raw === null) return tagEnd;
	// Its text runs to its own end tag. A `plaintext` has none, and a `script`
	// body's escapes, which only a `<!--` opens, can hide its end tag.
	const rawName = raw[1].toLowerCase();
	if (rawName === "plaintext") return -1;
	const close = new RegExp(`</${rawName}[\\t\\n\\f\\r />]`, "gi");
	close.lastIndex = tagEnd;
	const found = close.exec(input);
	if (found === null) return -1;
	if (rawName === "script") {
		// A `<script` after a `<!--` double-escapes the body, which hides its end tag.
		const escape = input.indexOf("<!--", tagEnd);
		if (
			escape !== -1 &&
			escape < found.index &&
			SCRIPT_START_REGEXP.test(input.slice(escape, found.index))
		) {
			return -1;
		}
	}
	return tagCloseAfter(input, found.index);
};

/**
 * Whether a reader with scripting off, reading from `from` in its data state,
 * is inside markup at `end`, and if so where that markup closes.
 * @param {string} input the source
 * @param {number} from where it reads from
 * @param {number} end the offset asked about
 * @returns {number} -1 when it is back in its data state at `end`, else where it is next, or the input's length
 */
const markupOpenUntil = (input, from, end) => {
	for (let at = input.indexOf("<", from); at !== -1 && at < end;) {
		const close = markupCloseAfter(input, at);
		if (close === -1) return input.length;
		if (close > end) return close;
		at = input.indexOf("<", close);
	}
	return -1;
};

/**
 * Where the token of the tree's own parse that `at` falls inside ends: a start
 * or end tag, a comment, or an element whose content is text.
 * @param {number} at an offset in the source
 * @returns {number} the token's end, or -1 when `at` is between tokens
 */
const tokenEndAround = (at) => {
	for (let n = 1; n <= T._nodeCount; n++) {
		const type = T._types[n];
		const start = T._starts[n];
		if (start >= at) continue;
		if (type === NodeType.Comment) {
			if (at < T._ends[n]) return T._ends[n];
			continue;
		}
		if (type !== NodeType.Element) continue;
		const end = T._ends[n];
		if ((end <= at && T._tagEnds[n] <= at) || !hasSourceTag(n)) continue;
		const close = NOSCRIPT_RAW_TEXT_REGEXP.test(`<${T._strings[n]} `)
			? end
			: T._tagEnds[n];
		if (at < close) return close;
		const endTag = endTagStart(n);
		if (endTag !== -1 && endTag < at && at < end) return end;
	}
	return -1;
};

/**
 * How many offsets lie inside a start tag or a comment of the tree's own parse.
 * @param {number[]} offsets offsets in the source, ascending
 * @returns {number} how many do
 */
const countInsideTokens = (offsets) => {
	/** @type {Set<number>} */
	const inside = new Set();
	for (let n = 1; n <= T._nodeCount; n++) {
		const type = T._types[n];
		const end =
			type === NodeType.Comment
				? T._ends[n]
				: type === NodeType.Element && hasSourceTag(n)
					? T._tagEnds[n]
					: 0;
		const start = T._starts[n];
		if (end <= start) continue;
		// Nodes need not stand in source order, so each finds its first offset.
		let low = 0;
		let high = offsets.length;
		while (low < high) {
			const middle = (low + high) >> 1;
			if (offsets[middle] <= start) low = middle + 1;
			else high = middle;
		}
		for (; low < offsets.length && offsets[low] < end; low++) {
			inside.add(offsets[low]);
		}
	}
	return inside.size;
};

/**
 * Whether the markup a raw text `noscript` holds leaves an element open or
 * closes one outside it, for a reader with scripting off.
 * @param {string} text the text
 * @returns {boolean} true when its tags do not pair up
 */
const leavesElementOpen = (text) => {
	/** @type {string[]} */
	const open = [];
	let strays = false;
	// WHY: the parse read this text as raw text, as a reader with scripting on
	// does; one with scripting off reads it as markup, which no pass has done.
	tokenize(text, 0, {
		openTag: (input, _start, end, nameStart, nameEnd) => {
			const name = asciiLowercase(input.slice(nameStart, nameEnd));
			if (!VOID.has(name)) open.push(name);
			return end;
		},
		closeTag: (input, _start, end, nameStart, nameEnd) => {
			if (open.pop() !== asciiLowercase(input.slice(nameStart, nameEnd))) {
				strays = true;
			}
			return end;
		}
	});
	return strays || open.length !== 0;
};

const FOREIGN_START_TAG_REGEXP = /<(?:svg|math)(?![^\t\n\f\r />])/i;

/**
 * Whether the markup a raw text `noscript` holds leaves an `svg` or `math` open
 * for a reader with scripting off, who then reads what follows as foreign.
 * @param {string} text the text
 * @returns {boolean} true when one is not closed again
 */
const leavesForeignOpen = (text) => {
	if (!FOREIGN_START_TAG_REGEXP.test(text)) return false;
	let depth = 0;
	/**
	 * @param {string} input the markup
	 * @param {number} start where a tag's name starts
	 * @param {number} end where it ends
	 * @returns {boolean} true when it names an `svg` or a `math`
	 */
	const isForeign = (input, start, end) => {
		const name = asciiLowercase(input.slice(start, end));
		return name === "svg" || name === "math";
	};
	// WHY: the parse read this text as raw text, as a reader with scripting on
	// does; one with scripting off reads it as markup, which no pass has done.
	tokenize(`${text}</noscript>`, 0, {
		openTag: (input, _start, end, nameStart, nameEnd, selfClosing) => {
			if (!selfClosing && isForeign(input, nameStart, nameEnd)) depth++;
			return end;
		},
		closeTag: (input, _start, end, nameStart, nameEnd) => {
			if (depth !== 0 && isForeign(input, nameStart, nameEnd)) depth--;
			return end;
		}
	});
	return depth !== 0;
};

/**
 * Whether a `noscript` prints ahead of the table it was fostered out of while
 * its text leaves an element open, which would take that table in.
 * @param {HtmlNodeRef} node a `noscript` element
 * @param {Set<HtmlNodeRef>} fostered the nodes printed ahead of their table
 * @returns {boolean} true when a reader with scripting off reads the print apart
 */
const fosteredNoscriptStaysOpen = (node, fostered) => {
	for (let n = node; n !== 0; n = parentOf(n)) {
		if (fostered.has(n)) {
			const text = firstChild(node);
			return text !== 0 && leavesElementOpen(dataOf(text));
		}
	}
	return false;
};

/**
 * Whether a print writes an end tag the source left out around a node that an
 * element still open in it makes read apart (§13.2.6.4.7): a formatting one's
 * moves what that holds, and a `</p>` whose `<p>` it closed opens another.
 * @param {HtmlNodeRef} node a node
 * @returns {boolean} true when an element around it gains one
 */
const gainsEndTagAround = (node) => {
	const omits =
		(S._minifyOptions & MINIFY_MODE) !== 0 && S._transforms.removeOptionalTags;
	for (
		let n = parentOf(node);
		n !== 0 && T._types[n] === NodeType.Element;
		n = parentOf(n)
	) {
		const name = tagNameOf(n);
		if (SHELL_ELEMENTS.has(name)) return false;
		if (
			endTagStart(n) === -1 &&
			!(omits && OPTIONAL_END_TAG_FOLLOWERS.has(name)) &&
			// Any other end tag reads alike where its parent's comes right after.
			(name === "p" || FORMATTING.has(name) || nextSibling(n) !== 0)
		) {
			return true;
		}
	}
	return false;
};

/**
 * @returns {Set<HtmlNodeRef>} the nodes fostered out of a table that print ahead of it
 */
const nodesAheadOfTable = () => {
	/** @type {Set<HtmlNodeRef>} */
	const nodes = new Set();
	const log = S._fosteredLog;
	if (log === null) return nodes;
	// The log alternates a table and a node fostered out of it.
	for (let i = 1; i < log.length; i += 2) {
		if (S._fosteredNodes === null || !S._fosteredNodes.has(log[i])) {
			nodes.add(log[i]);
		}
	}
	return nodes;
};

/**
 * Find ranges a reader with scripting off reads differently, or count ignored end tags.
 * @param {string} source the original input
 * @returns {number[] | boolean} affected source ranges, or whether extra end tags need preservation
 */
const noscriptConflicts = (source) => {
	const tags = /<(?:noscript|\/noscript(?=[\t\n\f\r />]))/gi;
	let hasStart = false;
	let endCount = 0;
	let match = tags.exec(source);
	while (match !== null) {
		if (source[match.index + 1] === "/") endCount++;
		else hasStart = true;
		match = tags.exec(source);
	}

	// A fragment, XML entity or edited source can supply its own `noscript`.
	const input = S._input;
	const checkMarkup =
		S._xmlEntities !== null ||
		S._fragment !== 0 ||
		(input === source ? hasStart : NOSCRIPT_START_TAG_REGEXP.test(input));
	if (endCount === 0 && !checkMarkup) return false;
	const types = T._types;
	const strings = T._strings;
	const element = NodeType.Element;
	/** @type {number[] | null} */
	let ranges = null;
	let closed = 0;
	const fostered = nodesAheadOfTable();
	for (let n = 1; n <= T._nodeCount; n++) {
		if (types[n] !== element || strings[n] !== "noscript") continue;
		if (endCount !== 0 && endTagStart(n) !== -1) closed++;
		if (!checkMarkup) continue;
		if (S._scripting && fosteredNoscriptStaysOpen(n, fostered)) {
			if (ranges === null) ranges = [];
			ranges.push(startOf(n), endOf(n));
			continue;
		}
		const held = firstChild(n);
		// Left open by the input, its text may hide the end tags of what it is in,
		// which outside the shell's own move what they close.
		if (
			S._scripting &&
			held !== 0 &&
			!SHELL_ELEMENTS.has(tagNameOf(parentOf(n))) &&
			endTagStart(n) === -1 &&
			endOf(held) === input.length &&
			leavesElementOpen(dataOf(held))
		) {
			if (ranges === null) ranges = [];
			ranges.push(startOf(n), input.length);
			continue;
		}
		if (
			S._scripting &&
			held !== 0 &&
			gainsEndTagAround(n) &&
			leavesElementOpen(dataOf(held))
		) {
			if (ranges === null) ranges = [];
			ranges.push(startOf(n), endOf(n));
			continue;
		}
		for (let c = firstChild(n); c !== 0; c = nextSibling(c)) {
			if (types[c] !== NodeType.Text) continue;
			if (S._scripting && leavesForeignOpen(dataOf(c))) {
				if (ranges === null) ranges = [];
				ranges.push(startOf(n), endOf(c));
			}
			let end = markupOpenUntil(input, startOf(c), endOf(c));
			if (end === -1) continue;
			// Both read alike once each is between tokens at the same offset.
			while (end < input.length) {
				const around = tokenEndAround(end);
				if (around === -1) break;
				const open = markupOpenUntil(input, end, around);
				end = open === -1 ? around : open;
			}
			if (ranges === null) ranges = [];
			ranges.push(startOf(n), end);
		}
	}
	if (ranges !== null) return ranges;
	if (endCount > closed && input === source) {
		// One inside a start tag or a comment is that token's text, not an end tag.
		/** @type {number[]} */
		const offsets = [];
		tags.lastIndex = 0;
		for (match = tags.exec(source); match !== null; match = tags.exec(source)) {
			if (source[match.index + 1] === "/") offsets.push(match.index);
		}
		endCount -= countInsideTokens(offsets);
	}
	return endCount > closed;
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
	// WHY: the parse read this text as raw text, as a reader with scripting on
	// does; one with scripting off reads it as markup, which no pass has done.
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
	// In a document only PLAINTEXT or the element open in the text insertion
	// mode at EOF can consume what follows. A fragment context or an edit
	// can supply its own text holder outside that parse.
	let element = S._textAtEof;
	if (S._fragment !== 0 || S._edited) {
		if (
			!/<plaintext/i.test(S._input) &&
			!(S._input.includes("<!--") && /<script/i.test(S._input)) &&
			!(S._scripting && NOSCRIPT_START_TAG_REGEXP.test(S._input))
		) {
			return null;
		}
		for (element = 1; element <= T._nodeCount; element++) {
			if (T._types[element] === NodeType.Element && textRunsToEnd(element)) {
				break;
			}
		}
		if (element > T._nodeCount) return null;
	} else if (element === 0 || !textRunsToEnd(element)) {
		return null;
	}
	// Every element the input left open closes after it too, the table a
	// fostered one was written in among them.
	const holders = new Set(S._open);
	for (let node = element; node !== 0; node = T._parents[node]) {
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

/**
 * @param {number} type a `NodeType`
 * @returns {boolean} whether the run has `exit` visitors for it
 */
const exitVisited = (type) => {
	const bucket = S._walkVisitors[type];
	return bucket !== undefined && bucket.exit.length !== 0;
};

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
			// A template's content fragment has no sibling. At the container,
			// stop before the first sibling outside this run.
			if (!fromContent) {
				const next = columns._nextSiblings[node];
				if (parent === container && (next === 0 || next === stop)) return;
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
const STREAM_CAPACITY = STREAM_MIN_NODES + FLUSH_BATCH * 2;

/**
 * @param {HtmlNodeRef} root document / fragment root
 */
const streamStart = (root) => {
	// A `skipChildren()` on the root means nothing under it is visited, so the
	// walk never starts and only the document's own `exit` is left to fire.
	if (!enterNode(root)) {
		S._streamEligible = false;
		S._docSkipped = true;
	}
};

/**
 * Bring a streamed walk up to date once a token changed the open stack.
 * @param {() => boolean} canFlush whether completed subtrees can be recycled
 * @returns {void}
 */
const streamAfterToken = (canFlush) => {
	S._openStackChanged = false;
	if (!S._streaming) {
		if (T._nodeCount < STREAM_MIN_NODES) return;
		// Big enough to be worth recycling: start streaming here. The tree so
		// far is unvisited, so the first sync enters the open stack and flushes
		// everything already finished under it.
		S._streaming = true;
	}
	streamSync(canFlush);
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
		// Until the first rewind every node id is its ordinal. Only a walk
		// that actually reuses ids needs the extra column. Zero means the
		// id is still its ordinal, so fresh storage needs no initialization.
		if (S._ordinalCount === 0) {
			S._ordinalCount = T._nodeCount;
			if (S._ordinals.length < T._nodeCapacity) {
				S._ordinals = new Int32Array(T._nodeCapacity);
			} else {
				S._ordinals.fill(0, 1, to + 1);
			}
		}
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
 * Finish the entered suffix on a stack change or at EOF.
 * @param {number} depth number of elements still open
 */
const closeEntered = (depth) => {
	for (let k = S._entered.length - 1; k >= depth; k--) {
		const el = S._entered[k];
		const belowSkip = S._skipFrom !== -1 && k > S._skipFrom;
		streamFlush(el, 0, S._skipFrom === -1 || k < S._skipFrom, false);
		if (!belowSkip) exitNode(el, true);
		if (S._textEdits !== undefined) {
			S._textEdits.settle(A.ordinal(el), endOf(el));
		}
		if (S._skipFrom === k) S._skipFrom = -1;
		streamDetach(el);
	}
	S._entered.length = depth;
};

/**
 * Bring the streamed walk up to date with the tree built so far: `exit` the
 * elements that closed, `enter` the ones that opened, and flush the completed
 * subtrees in between. Called after a stack change but does nothing unless
 * `canFlush()` holds, so an unsafe stretch (incorrectly nested formatting elements,
 * tables, templates) simply buffers and the next catch-up sees the final tree.
 * @param {() => boolean} canFlush whether completed subtrees can be recycled
 */
const streamSync = (canFlush) => {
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
	closeEntered(i);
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
	if (S._docSkipped) {
		exitNode(root, true);
		return;
	}
	closeEntered(0);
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

/**
 * Whether every element under a node is an `option`, `optgroup` or `hr`, which a
 * `select` context reads back the same.
 * @param {HtmlNodeRef} node the node
 * @returns {boolean} true when it holds no other element
 */
const holdsOnlyOptions = (node) => {
	for (let child = firstChild(node); child !== 0; child = nextSibling(child)) {
		if (T._types[child] !== NodeType.Element) continue;
		const name = tagNameOf(child);
		if (
			namespaceOf(child) !== NS_HTML ||
			(name !== "option" && name !== "optgroup" && name !== "hr") ||
			!holdsOnlyOptions(child)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Whether the tokenizer reported an error in `[start, end)`.
 * @param {number} start the range's start
 * @param {number} end the range's end
 * @returns {boolean} true when one starts there
 */
const tokenErrorIn = (start, end) => {
	const errors = S._tokenErrors;
	let low = 0;
	let high = errors.length;
	while (low < high) {
		const middle = (low + high) >>> 1;
		if (errors[middle] < start) low = middle + 1;
		else high = middle;
	}
	return low < errors.length && errors[low] < end;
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

/** @import Module from "../module/Module.js" */
/** @import { HtmlModuleBuildInfo } from "./HtmlModule.js" */

/**
 * The encoding a page's bytes are kept in when it is not UTF-8: `utf-16le` or
 * `utf-16be` by its byte order mark, or the name of the encoding its `<meta>`
 * declares, which keeps ASCII as ASCII, so the page is read byte for byte.
 * @typedef {string} DocumentEncoding
 */

/**
 * The encoding of a page's bytes, as a browser finds it before reading them.
 * @param {Buffer} buffer the page's bytes
 * @returns {DocumentEncoding | undefined} the encoding, or undefined for UTF-8
 */
const getDocumentEncoding = (buffer) => {
	if (buffer[0] === 0xff && buffer[1] === 0xfe) return "utf-16le";
	if (buffer[0] === 0xfe && buffer[1] === 0xff) return "utf-16be";
	if (buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf) return;
	const label = declaredCharset(buffer.toString("latin1", 0, 1024));
	if (label === undefined) return;
	/** @type {string} */
	let encoding;
	try {
		encoding = new TextDecoder(label.trim()).encoding;
	} catch (_err) {
		// a label the runtime cannot decode is read as UTF-8, as before
		return;
	}
	// UTF-8, or a `<meta>` naming UTF-16, which means UTF-8 to a browser too
	if (/^utf-(?:8$|16)/.test(encoding)) return;
	return encoding;
};

/**
 * The text webpack works on: a UTF-16 page's characters, or one character per
 * byte of a page in another encoding, so its bytes are written back unchanged.
 * @param {Buffer} buffer the page's bytes
 * @param {DocumentEncoding} encoding its encoding
 * @returns {string} the text
 */
const decodeDocument = (buffer, encoding) => {
	if (encoding === "utf-16le") return buffer.toString("utf16le", 2);
	if (encoding === "utf-16be") {
		const bytes = Buffer.from(buffer.subarray(2, buffer.length & ~1));
		return bytes.swap16().toString("utf16le");
	}
	return buffer.toString("latin1");
};

/** @type {Map<DocumentEncoding, Map<string, string>> | undefined} */
let encoders;

/**
 * The bytes each character the encoding holds is written as, one character per
 * byte, read off its decoder: Node.js decodes every encoding but encodes UTF-8 only.
 * @param {DocumentEncoding} encoding the encoding
 * @returns {Map<string, string>} the bytes of each character
 */
const getEncoder = (encoding) => {
	if (encoders === undefined) encoders = new Map();
	let encoder = encoders.get(encoding);
	if (encoder !== undefined) return encoder;
	encoder = new Map();
	const decoder = new TextDecoder(encoding, { fatal: true });
	/**
	 * Records the character a byte sequence decodes to, the first one seen winning.
	 * @param {Buffer} bytes the bytes
	 */
	const add = (bytes) => {
		let char;
		try {
			char = decoder.decode(bytes);
		} catch (_err) {
			return;
		}
		// a sequence decoding to two characters is two characters, not this one
		if (char.length === 0 || [...char].length !== 1) return;
		if (!encoder.has(char)) encoder.set(char, bytes.toString("latin1"));
	};
	for (let byte = 0x80; byte <= 0xff; byte++) add(Buffer.from([byte]));
	// an encoding with a character for every byte has no two-byte sequence
	if (encoder.size === 0x80) {
		encoders.set(encoding, encoder);
		return encoder;
	}
	for (let lead = 0x81; lead <= 0xfe; lead++) {
		for (let trail = 0x40; trail <= 0xfe; trail++) {
			add(Buffer.from([lead, trail]));
		}
	}
	encoders.set(encoding, encoder);
	return encoder;
};

/**
 * A character reference, which markup reads as the character.
 * @param {number} codePoint the character
 * @returns {string} the reference
 */
const escapeHtmlCodePoint = (codePoint) => `&#x${codePoint.toString(16)};`;

/**
 * A CSS escape, which a stylesheet reads as the character.
 * @param {number} codePoint the character
 * @returns {string} the escape
 */
const escapeCssCodePoint = (codePoint) => `\\${codePoint.toString(16)} `;

const NON_ASCII_REGEXP = /[^\0-\u007F]/;
const BYTE_RUN_REGEXP = /[\0-\u00FF]+/g;
const WIDE_RUN_REGEXP = /[^\0-\u00FF]+/g;

/**
 * Whether text taken from a page holds a character its bytes do not spell out:
 * ISO-2022-JP writes Japanese with ASCII bytes behind an escape.
 * @param {string} text the text
 * @param {DocumentEncoding} encoding the page's encoding
 * @returns {boolean} whether it has to be decoded
 */
const needsDecoding = (text, encoding) =>
	NON_ASCII_REGEXP.test(text) ||
	(encoding === "iso-2022-jp" && text.includes("\u001B"));

/**
 * The characters of text taken from a page (see `decodeDocument`). A character
 * above U+00FF is one a step put there, and is kept.
 * @param {string} text the text
 * @param {DocumentEncoding} encoding the page's encoding
 * @returns {string} the characters
 */
const fromDocument = (text, encoding) => {
	if (encoding.startsWith("utf-16") || !needsDecoding(text, encoding)) {
		return text;
	}
	const decoder = new TextDecoder(encoding);
	return text.replace(BYTE_RUN_REGEXP, (run) =>
		decoder.decode(Buffer.from(run, "latin1"))
	);
};

/**
 * The characters of text taken from a page, as `fromDocument` gives them, with
 * the offset in the text each one starts at, for an edit at the bytes it came from.
 * @param {string} text the text
 * @param {DocumentEncoding} encoding the page's encoding
 * @returns {{ text: string, map: number[] | undefined }} the characters, and their offsets when any moved
 */
const fromDocumentWithMap = (text, encoding) => {
	if (encoding.startsWith("utf-16") || !needsDecoding(text, encoding)) {
		return { text, map: undefined };
	}
	const decoder = new TextDecoder(encoding);
	let result = "";
	/** @type {number[]} */
	const map = [];
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const code = text.charCodeAt(i);
		// a character a step put there is kept, as `fromDocument` keeps it
		const chars =
			code > 0xff
				? decoder.decode() + text[i]
				: decoder.decode(Buffer.from([code]), { stream: true });
		for (let j = 0; j < chars.length; j++) map.push(start);
		result += chars;
		if (chars.length > 0) start = i + 1;
	}
	const rest = decoder.decode();
	for (let j = 0; j < rest.length; j++) map.push(start);
	result += rest;
	map.push(text.length);
	return { text: result, map };
};

/**
 * Characters put into a page (see `decodeDocument`): each one the encoding holds
 * as its bytes, any other escaped for where it goes.
 * @param {string} text the characters
 * @param {DocumentEncoding} encoding the page's encoding
 * @param {(codePoint: number) => string} escape escapes a character the encoding lacks
 * @returns {string} the text
 */
const toDocument = (text, encoding, escape) => {
	if (encoding.startsWith("utf-16") || !NON_ASCII_REGEXP.test(text)) {
		return text;
	}
	const encoder = getEncoder(encoding);
	// Copy unchanged spans together. Most of a page is ASCII markup, even
	// when its text needs another encoding.
	let result = "";
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) < 0x80) continue;
		const code = /** @type {number} */ (text.codePointAt(i));
		const char = code > 0xffff ? text.slice(i, i + 2) : text[i];
		const bytes = encoder.get(char);
		if (bytes !== char) {
			result +=
				text.slice(start, i) + (bytes === undefined ? escape(code) : bytes);
			start = i + char.length;
		}
		i += char.length - 1;
	}
	return start === 0 ? text : result + text.slice(start);
};

/**
 * The bytes of a page's text in its own encoding (see `decodeDocument`).
 * @param {string} text the text
 * @param {DocumentEncoding} encoding the page's encoding
 * @returns {Buffer} the bytes
 */
const encodeDocument = (text, encoding) => {
	if (encoding === "utf-16le") {
		return Buffer.concat([
			Buffer.from([0xff, 0xfe]),
			Buffer.from(text, "utf16le")
		]);
	}
	if (encoding === "utf-16be") {
		return Buffer.concat([
			Buffer.from([0xfe, 0xff]),
			Buffer.from(text, "utf16le").swap16()
		]);
	}
	// a character above U+00FF is one a step put there, so not one of the bytes
	return Buffer.from(
		text.replace(WIDE_RUN_REGEXP, (run) =>
			toDocument(run, encoding, escapeHtmlCodePoint)
		),
		"latin1"
	);
};

/**
 * Characters a step puts into a page module, in the page's encoding.
 * @param {Module} page the page module
 * @param {string} text the characters
 * @param {(codePoint: number) => string} escape escapes a character the encoding lacks
 * @returns {string} the text
 */
const toPage = (page, text, escape) => {
	const { charset: encoding } = /** @type {HtmlModuleBuildInfo} */ (
		page.buildInfo
	);
	// eslint-disable-next-line unicorn/text-encoding-identifier-case
	return encoding === undefined || encoding === "utf-8"
		? text
		: toDocument(text, encoding, escape);
};

/**
 * Look up one non-ASCII character without exposing the shared encoding table.
 * @param {DocumentEncoding} encoding the page's encoding
 * @returns {(char: string) => string | undefined} its bytes, if representable
 */
const getCharacterEncoder = (encoding) => {
	const encoder = getEncoder(encoding);
	return (char) => encoder.get(char);
};

const documentEncoding = {
	decodeDocument,
	encodeDocument,
	escapeCssCodePoint,
	escapeHtmlCodePoint,
	fromDocument,
	fromDocumentWithMap,
	getCharacterEncoder,
	getDocumentEncoding,
	toDocument,
	toPage
};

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
 * @param {NodeVisits=} visits visitors to wait for, which go over the tree before it prints
 * @returns {Generator<PromiseLike<void>, SyntaxTree | undefined, void>} the kept tree, where `tree: true` asked for one
 */
function* runGrammar(given, visitors, writer, options, visits) {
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
		S._sourceTree = keeping || writer !== undefined;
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
		S._utf8Charsets = null;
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
		if (
			writer !== undefined &&
			writer.options.minifyConditionalComments === true
		) {
			S._minifyOptions |= MINIFY_CONDITIONAL_COMMENTS;
		}
		// Node ids are per-parse, so a set kept from the last one would name this
		// one's nodes. Dropped rather than cleared: most documents never fill it.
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
		const laying =
			writer !== undefined &&
			options.xml !== true &&
			writer.options.mode === "beautify";
		const start = afterBom(input);
		let root = 0;
		if (kept === null) {
			// A walk-only parse walks as it parses, so an edit unwinds out of it.
			walkEditable(() => {
				root = parseSteps.parseHtmlUnchecked(input, start, parseOptions);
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
			S._unpreparedRoot = root;
			if (laying) {
				S._htmlLayout = printSteps.createLayout(writer.options);
			}
			if (start === 1 && !laying) writer.emitStreamed("\uFEFF");
			// A fragment whose context (foreign, `select`, raw text) no body reads alike.
			const fragmentReadsApart =
				S._fragment !== 0 &&
				(namespaceOf(S._fragment) !== NS_HTML ||
					(tagNameOf(S._fragment) === "select" &&
						// A fragment's nodes sit under the `html` element its parse made.
						!holdsOnlyOptions(firstChild(S._doc))) ||
					getContentModeForTag(tagNameOf(S._fragment), true) !== STATE_DATA);
			if (
				visits !== undefined &&
				(yield* getEditContext().visit(visits, S._doc))
			) {
				getEditContext().walkAgain();
			} else {
				walkEditable(() =>
					walkRun(T._parents[root], root, T._nextSiblings[root])
				);
			}
			// What the print's start never answered, its end does.
			if (S._heldCharsets !== null) {
				settleUtf8(prescanUtf8(writer.emittedStart(1024), false) === true);
			}
			if (!laying) {
				if (S._printOpen[0] === 0) emitOpening(writer.get(root));
				writer.dropStore();
			}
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
				// Every tag still reads as it did, so its attributes print as elsewhere.
				writer.replaceAll(
					S._plaintextTrails && (S._minifyOptions & MINIFY_MODE) !== 0
						? respellAttributes(0, input.length, S._fragment === 0)
						: input
				);
				S._htmlLayout = null;
			}
			const conflicts = noscriptConflicts(input);
			const ignoresNoscriptEnd = conflicts !== false;
			const noscriptMarkup = typeof conflicts === "boolean" ? null : conflicts;
			const edited = S._edited;
			const beautifyHtml = !S._xmlMode && writer.options.mode === "beautify";
			const cdataSource = beautifyHtml ? sourceCdataDocument() : undefined;
			const preservePreamble =
				beautifyHtml &&
				!edited &&
				!S._recoveredNesting &&
				S._fosteredLog === null &&
				!fragmentReadsApart &&
				S._fragment === 0 &&
				!S._plaintextTrails &&
				!ignoresNoscriptEnd &&
				cdataSource === undefined;
			const preserveShell = preservePreamble && !S._nestedFormPrinted;
			// Serialized as §13.3 does, with no second parse: a tree the parser marked
			// as reading back otherwise, or one a scripting-off reader or this
			// fragment's context reads apart, prints as written instead.
			if (
				S._ambiguousNesting ||
				S._nestedFormPrinted ||
				ignoresNoscriptEnd ||
				fragmentReadsApart
			) {
				if (edited) {
					throw new Error(
						`${
							S._xmlMode ? "xml" : "html"
						} syntax: the tree the visitors edited prints as markup that reads back as another, as a <tr> moved out of a table does`
					);
				}
				// Where a scripting-off reader reads a `noscript`'s markup apart, a
				// respelled value could end its comment or quote, so that stays as written.
				if ((S._minifyOptions & MINIFY_MODE) === 0) {
					writer.replaceAll(input);
					S._htmlLayout = null;
				} else {
					// A foreign context can read a tag the tree holds as HTML as its own.
					writer.replaceAll(
						respellAttributes(
							0,
							input.length,
							S._fragment === 0,
							noscriptMarkup
						)
					);
				}
			}
			if (cdataSource !== undefined) {
				writer.replaceAll(cdataSource);
			} else if (S._htmlLayout !== null) {
				writer.replaceAll(
					printSteps.printDocument(
						writer,
						root,
						S._htmlLayout,
						preservePreamble,
						preserveShell
					)
				);
			}
			if (laying) writer.dropStore();
		}
	} catch (err) {
		if (err !== WALK_STOPPED) throw err;
	} finally {
		S._walkStopped = false;
		S._htmlLayout = null;
		S._embeddedAttrTexts = null;
		S._rewrittenComments = null;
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
		S._unpreparedRoot = 0;
		S._svgIdAncestors.clear();
		S._svgPathSpellings.clear();
		S._xmlRemovedAttributes = null;
		S._xmlRenderedStyles = null;
		S._xmlShortenedNumbers = null;
		S._xmlColorAttributes = null;
		// Keyed by this parse's interned names, so it must not outlive it.
		S._attributeRanks = null;
		S._renderedSheets = null;
		S._plaintextHolders = null;
		S._lastTableGroup = 0;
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
		S._printPendingDepths.length = 0;
		if (S._printPendingSlot.length !== 0) S._printPendingSlot.length = 0;
		if (S._printCloseIfOpened.length !== 0) S._printCloseIfOpened.length = 0;
		S._materializedDepth = -1;
		// The tree outlives the call, so drop the caller's visitors and print
		// context here - they used to fall away with `grammar`.
		S._walkVisitors = EMPTY_VISITORS;
		S._skippedVisitors = EMPTY_VISITORS;
		S._printSkipped = 0;
		S._writer = undefined;
		S._sourceTree = false;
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
}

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
 * @param {string | SyntaxTree} input source text, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer the print context to build output into
 * @param {HtmlProcessOptions} options process options
 * @returns {Generator<PromiseLike<void>, void, void>} the run
 */
function* printVisited(input, visits, writer, options) {
	yield* runGrammar(input, [], writer, options, visits);
}

/**
 * Opens a run printing `input` once `visits` went over its tree, its state parked while a visitor is waited for.
 * @param {string | KeptTree} input source text, or a tree `tree: true` kept
 * @param {NodeVisits} visits the visitors
 * @param {PrintContext} writer the print context to build output into
 * @param {HtmlProcessOptions} options process options
 * @param {HtmlPath} path the run's own path
 * @returns {OpenedRun} the run
 */
const openRun = (input, visits, writer, options, path) => {
	if (S._directParsing) refuseDuringRun("processAsync");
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
		// A root visitor's edit unwinds before the print settled what it reads.
		if (S._unpreparedRoot !== 0) preparePrint();
		S._editContext.resume();
	}
};

/** @type {SyntaxParser[]} parked parsers for runs nested one deeper each, made on first use */
const spareTrees = [];

/** @type {SyntaxTree[]} the node columns parked beside each of `spareTrees` */
const spareColumns = [];

/** @type {WeakSet<SyntaxTree>} kept trees a print consumed, which only a release may still take */
const spentTrees = new WeakSet();

// How far a visit climbs before what it passes is kept: most markup is shallower.
const MEMO_CLIMB = 32;

/**
 * WHY: a visitor skipping an element asks this at each node below it, so markup
 * nested deep under one would cost the square of its depth to climb every time.
 * @param {HtmlNodeRef} node a node
 * @param {{ inside: import("../util/SourceProcessor").EnclosedNodes | undefined }} memo what earlier climbs to it passed, which this one adds to
 * @returns {boolean} whether the walk is below it
 */
const enclosesDeep = (node, memo) => {
	// An edit or a flush can move or reuse what was found inside.
	if (memo.inside === undefined || memo.inside.epoch !== S._cursorEpoch) {
		memo.inside = { epoch: S._cursorEpoch, nodes: new Set() };
	}
	const { nodes } = memo.inside;
	const first = T._parents[S._walkNode];
	let last = first;
	while (last !== node && !nodes.has(last)) {
		if (last === 0) return false;
		last = T._parents[last];
	}
	for (let p = first; p !== last; p = T._parents[p]) nodes.add(p);
	return true;
};

/** @type {import("../util/SourceProcessor").VisitedTree} */
const visitedTree = {
	nodeTypes: NodeType,
	encloses: (node, memo) => {
		let p = T._parents[S._walkNode];
		for (let i = 0; i < MEMO_CLIMB; i++) {
			if (p === node) return true;
			if (p === 0) return false;
			p = T._parents[p];
		}
		return enclosesDeep(node, memo);
	},
	edits: () => {
		const ctx = S._editContext;
		return ctx !== undefined && ctx.marks !== null ? ctx : undefined;
	}
};

module.exports.A = A;
module.exports.ALL_TRANSFORMS = ALL_TRANSFORMS;
module.exports.ATTRIBUTE_VALUE_NORMALIZED_BY_DTD =
	ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
module.exports.BLOCK_CONTENTS = BLOCK_CONTENTS;
module.exports.CLASSIC_SCRIPT = CLASSIC_SCRIPT;
module.exports.DEFAULT_TRANSFORMS = DEFAULT_TRANSFORMS;
module.exports.EMPTY_VISITORS = EMPTY_VISITORS;
module.exports.EVENT_HANDLER = EVENT_HANDLER;
module.exports.FLAG_FOSTER_REGION = FLAG_FOSTER_REGION;
module.exports.FLAG_HAS_TEMPLATE = FLAG_HAS_TEMPLATE;
module.exports.FLAG_SELF_CLOSING = FLAG_SELF_CLOSING;
module.exports.FLAG_SHADOW_ROOT = FLAG_SHADOW_ROOT;
module.exports.FOREIGN_ELEMENT = FOREIGN_ELEMENT;
module.exports.Field = Field;
module.exports.Flag = Flag;
module.exports.JSON_SUBTYPE_REGEXP = JSON_SUBTYPE_REGEXP;
module.exports.LocConverter = LocConverter;
module.exports.MINIFY_CONDITIONAL_COMMENTS = MINIFY_CONDITIONAL_COMMENTS;
module.exports.MINIFY_CONVERT_SVG_TRANSFORMS = MINIFY_CONVERT_SVG_TRANSFORMS;
module.exports.MINIFY_DEFER_SRCDOC = MINIFY_DEFER_SRCDOC;
module.exports.MINIFY_MERGE_DISJOINT_SVG_PATHS =
	MINIFY_MERGE_DISJOINT_SVG_PATHS;
module.exports.MINIFY_MERGE_SCRIPTS = MINIFY_MERGE_SCRIPTS;
module.exports.MINIFY_MERGE_STYLES = MINIFY_MERGE_STYLES;
module.exports.MINIFY_MODE = MINIFY_MODE;
module.exports.MINIFY_REMOVE_EMPTY_ATTRIBUTES = MINIFY_REMOVE_EMPTY_ATTRIBUTES;
module.exports.MINIFY_REMOVE_EMPTY_ELEMENTS = MINIFY_REMOVE_EMPTY_ELEMENTS;
module.exports.MINIFY_REMOVE_SVG_EDITOR_DATA = MINIFY_REMOVE_SVG_EDITOR_DATA;
module.exports.MINIFY_REMOVE_SVG_METADATA = MINIFY_REMOVE_SVG_METADATA;
module.exports.MINIFY_REMOVE_UNUSED_SVG_NAMESPACES =
	MINIFY_REMOVE_UNUSED_SVG_NAMESPACES;
module.exports.MINIFY_SHORTEN_SVG_COLORS = MINIFY_SHORTEN_SVG_COLORS;
module.exports.MINIFY_SHORTEN_SVG_NUMBERS = MINIFY_SHORTEN_SVG_NUMBERS;
module.exports.MINIFY_SHORTEN_SVG_PATH_DATA = MINIFY_SHORTEN_SVG_PATH_DATA;
module.exports.MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS =
	MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS;
module.exports.MINIFY_SORT_ATTRIBUTES = MINIFY_SORT_ATTRIBUTES;
module.exports.MINIFY_SORT_TOKEN_LISTS = MINIFY_SORT_TOKEN_LISTS;
module.exports.MODULE_SCRIPT = MODULE_SCRIPT;
module.exports.NS_HTML = NS_HTML;
module.exports.NS_MASK = NS_MASK;
module.exports.NS_MATHML = NS_MATHML;
module.exports.NS_SVG = NS_SVG;
module.exports.NS_XML = NS_XML;
module.exports.Namespace = Namespace;
module.exports.NodeType = NodeType;
module.exports.Part = Part;
module.exports.S = S;
module.exports.SHELL_END_BODY = SHELL_END_BODY;
module.exports.SHELL_END_HEAD = SHELL_END_HEAD;
module.exports.SHELL_END_HTML = SHELL_END_HTML;
module.exports.SyntaxParser = SyntaxParser;
module.exports.SyntaxPath = SyntaxPath;
module.exports.SyntaxTree = SyntaxTree;
module.exports.T = T;
module.exports.TOKEN_EOF = TOKEN_EOF;
module.exports.UTF8_LABEL_REGEXP = UTF8_LABEL_REGEXP;
module.exports.WALK_STOPPED = WALK_STOPPED;
module.exports.XML_ABOVE_BREAKS_OUT = XML_ABOVE_BREAKS_OUT;
module.exports.XML_ENTITY_DEPTH_LIMIT = XML_ENTITY_DEPTH_LIMIT;
module.exports.XML_NOT_INLINE = XML_NOT_INLINE;
module.exports.XML_STYLED_NAMESPACES = XML_STYLED_NAMESPACES;
module.exports.activeTrees = activeTrees;
module.exports.answersEmpty = answersEmpty;
module.exports.appendChild = appendChild;
module.exports.asciiLowercase = asciiLowercase;
module.exports.attrNameOf = attrNameOf;
module.exports.attrValueDecoded = attrValueDecoded;
module.exports.attrValueOf = attrValueOf;
module.exports.attributeAt = attributeAt;
module.exports.attributeCountOf = attributeCountOf;
module.exports.attributeList = attributeList;
module.exports.attributeOpening = attributeOpening;
module.exports.attributeQuote = attributeQuote;
module.exports.baseTag = baseTag;
module.exports.beautifyEmbeddedAttributes = beautifyEmbeddedAttributes;
module.exports.buildHeadTags = buildHeadTags;
module.exports.canOmitEndTag = canOmitEndTag;
module.exports.canOmitStartTag = canOmitStartTag;
module.exports.canUnquoteAttributeValue = canUnquoteAttributeValue;
module.exports.closesEarly = closesEarly;
module.exports.collapseWhitespaceRuns = collapseWhitespaceRuns;
module.exports.contentOpensOutside = contentOpensOutside;
module.exports.cssParser = cssParser;
module.exports.dataOf = dataOf;
module.exports.declaredCharset = declaredCharset;
module.exports.declaredEncoding = declaredEncoding;
module.exports.declaresUtf8 = declaresUtf8;
module.exports.declineDeferredWrites = declineDeferredWrites;
module.exports.decodeEntities = decodeEntities;
module.exports.decodeXmlAttribute = decodeXmlAttribute;
module.exports.decodeXmlReferences = decodeXmlReferences;
module.exports.deferEmbedded = deferEmbedded;
module.exports.documentDeclaresUtf8 = documentDeclaresUtf8;
module.exports.documentEncoding = documentEncoding;
module.exports.editedTree = editedTree;
module.exports.editor = editor;
module.exports.effParent = effParent;
module.exports.elementCloseTag = elementCloseTag;
module.exports.embeddedIndent = embeddedIndent;
module.exports.emitOpening = emitOpening;
module.exports.endOf = endOf;
module.exports.endTagFor = endTagFor;
module.exports.endTagOutsideSpan = endTagOutsideSpan;
module.exports.endTagReadsAsText = endTagReadsAsText;
module.exports.endTagStart = endTagStart;
module.exports.endsOutsideLineBox = endsOutsideLineBox;
module.exports.endsXmlReferenceName = endsXmlReferenceName;
module.exports.escapeAttribute = escapeAttribute;
module.exports.escapeText = escapeText;
module.exports.escapeXmlAttribute = escapeXmlAttribute;
module.exports.escapeXmlText = escapeXmlText;
module.exports.findAttr = findAttr;
module.exports.findAttribute = findAttribute;
module.exports.firstChild = firstChild;
module.exports.formNeedsPointerReset = formNeedsPointerReset;
module.exports.formResetWouldPop = formResetWouldPop;
module.exports.formatConditionalBody = formatConditionalBody;
module.exports.fosterRunMoves = fosterRunMoves;
module.exports.fosterRunReplays = fosterRunReplays;
module.exports.fosterSourceRegion = fosterSourceRegion;
module.exports.grammar = grammar;
module.exports.growAttrColumns = growAttrColumns;
module.exports.growNodeColumns = growNodeColumns;
module.exports.hasSourceTag = hasSourceTag;
module.exports.headLeftBefore = headLeftBefore;
module.exports.holdsForeignSyntax = holdsForeignSyntax;
module.exports.impliedCloseTag = impliedCloseTag;
module.exports.impliedTableGroupStartNeeded = impliedTableGroupStartNeeded;
module.exports.isAllAsciiWhitespace = isAllAsciiWhitespace;
module.exports.isBlockLevel = isBlockLevel;
module.exports.isBooleanAttribute = isBooleanAttribute;
module.exports.isCssStyleElement = isCssStyleElement;
module.exports.isEventHandlerAttribute = isEventHandlerAttribute;
module.exports.isFormatIgnored = isFormatIgnored;
module.exports.isHtmlTemplateEl = isHtmlTemplateEl;
module.exports.isSvgColor = isSvgColor;
module.exports.isSvgRoot = isSvgRoot;
module.exports.isWordSpan = isWordSpan;
module.exports.isXmlChar = isXmlChar;
module.exports.isXmlWellFormedText = isXmlWellFormedText;
module.exports.keepAttributes = keepAttributes;
module.exports.keepTemplateOpenersEscaped = keepTemplateOpenersEscaped;
module.exports.makeAttr = makeAttr;
module.exports.makeCommentNode = makeCommentNode;
module.exports.makeNode = makeNode;
module.exports.makeTextNode = makeTextNode;
module.exports.metaTag = metaTag;
module.exports.minifyOpenTag = minifyOpenTag;
module.exports.minifyStyleAttribute = minifyStyleAttribute;
module.exports.minimalAttributeValue = minimalAttributeValue;
module.exports.namespaceOf = namespaceOf;
module.exports.nextSibling = nextSibling;
module.exports.normalizeLineEnds = normalizeLineEnds;
module.exports.openRun = openRun;
module.exports.openStreamed = openStreamed;
module.exports.openTagSource = openTagSource;
module.exports.opensImpliedShell = opensImpliedShell;
module.exports.parentOf = parentOf;
module.exports.parseCssUrls = parseCssUrls;
module.exports.parseMsapplicationTask = parseMsapplicationTask;
module.exports.parseSrc = parseSrc;
module.exports.parseSrcset = parseSrcset;
module.exports.parseSteps = parseSteps;
module.exports.pickTransforms = pickTransforms;
module.exports.prepareColumns = prepareColumns;
module.exports.prescan = prescan;
module.exports.prescanUtf8 = prescanUtf8;
module.exports.printSteps = printSteps;
module.exports.printedStartTag = printedStartTag;
module.exports.printsNothing = printsNothing;
module.exports.quoteDecodedValue = quoteDecodedValue;
module.exports.readParsedTree = readParsedTree;
module.exports.refuseDuringRun = refuseDuringRun;
module.exports.releaseColumns = releaseColumns;
module.exports.renderEmbeddedOrNull = renderEmbeddedOrNull;
module.exports.renderedSheet = renderedSheet;
module.exports.rendersNow = rendersNow;
module.exports.respellAttributes = respellAttributes;
module.exports.returnLent = returnLent;
module.exports.scriptType = scriptType;
module.exports.setXmlAttributeValue = setXmlAttributeValue;
module.exports.settleUtf8 = settleUtf8;
module.exports.sheetClosing = sheetClosing;
module.exports.sheetDecides = sheetDecides;
module.exports.sourceCdataBody = sourceCdataBody;
module.exports.sourceCdataDocument = sourceCdataDocument;
module.exports.sourceIgnoredElement = sourceIgnoredElement;
module.exports.spellsSelfClosing = spellsSelfClosing;
module.exports.startTagSpans = startTagSpans;
module.exports.startsCharacterReference = startsCharacterReference;
module.exports.startsCssName = startsCssName;
module.exports.startsOutsideLineBox = startsOutsideLineBox;
module.exports.startsWithAsciiWhitespace = startsWithAsciiWhitespace;
module.exports.streamAfterToken = streamAfterToken;
module.exports.streamFinish = streamFinish;
module.exports.streamStart = streamStart;
module.exports.stripAsciiWhitespace = stripAsciiWhitespace;
module.exports.swapTrees = swapTrees;
module.exports.swapVisitorPath = swapVisitorPath;
module.exports.synthesizeOpenTag = synthesizeOpenTag;
module.exports.tagNameOf = tagNameOf;
module.exports.takeRenderedSheet = takeRenderedSheet;
module.exports.takeTree = takeTree;
module.exports.templateContentOf = templateContentOf;
module.exports.templateOpenerCount = templateOpenerCount;
module.exports.tokenErrorIn = tokenErrorIn;
module.exports.transformsFrom = transformsFrom;
module.exports.trimSvgValue = trimSvgValue;
module.exports.unlinkChild = unlinkChild;
module.exports.visitedTree = visitedTree;
module.exports.whitespaceInertUnder = whitespaceInertUnder;
module.exports.writeAttribute = writeAttribute;
module.exports.writeSvgAttribute = writeSvgAttribute;
module.exports.xmlAttributeValue = xmlAttributeValue;
module.exports.xmlBreaksOut = xmlBreaksOut;
module.exports.xmlCharacterData = xmlCharacterData;
module.exports.xmlElementIsStyled = xmlElementIsStyled;
module.exports.xmlForeignCache = xmlForeignCache;
module.exports.xmlForeignFlags = xmlForeignFlags;
module.exports.xmlNamespaceCache = xmlNamespaceCache;
module.exports.xmlOpenTag = xmlOpenTag;
module.exports.xmlPredefinedEntity = xmlPredefinedEntity;
module.exports.xmlStartTagParts = xmlStartTagParts;
