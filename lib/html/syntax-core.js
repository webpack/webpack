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
const {
	EMBEDDED_STYLESHEET,
	buildDataURI,
	readEmbeddedDataURI
} = require("../util/dataURL");
const { haltVisitors } = require("../util/haltVisitors");
const {
	BLOCK_LEVEL_ELEMENTS,
	BLOCK_START,
	BODY_START_KEPT_BEFORE,
	BOOLEAN_ATTRIBUTES,
	CAPTION_TABLE_STARTS,
	COMMA_LIST_ATTRIBUTES,
	DOM_TOKEN_LIST_ATTRIBUTES,
	EMPTY_ELEMENT_DROPPED,
	EMPTY_METADATA_ELEMENTS,
	EMPTY_REMOVABLE_ATTRIBUTES,
	ENUMERATED_ATTRIBUTE_NAMES,
	ENUMERATED_KEYWORDS,
	EVENT_HANDLER_ATTRIBUTES,
	FOREIGN_ATTR_NS,
	FOREIGN_BREAKOUT,
	FORMATTING,
	FOSTER_KEPT,
	HEADING,
	HEAD_ELEMENTS,
	HEAD_VOID_ELEMENTS,
	HIDDEN_ELEMENTS,
	HTML_SCOPE,
	IMPLIED,
	INTEGER_ATTRIBUTES,
	INVALID_VALUE_DEFAULT_DIFFERS,
	IN_HEAD_NOSCRIPT_PASSTHROUGH,
	JAVASCRIPT_SCRIPT_TYPES,
	LEADING_NEWLINE_ELEMENTS,
	LITERAL_TEXT_PARENTS,
	OPTIONAL_END_TAG_AT_END,
	OPTIONAL_END_TAG_FOLLOWERS,
	OPTIONAL_END_TAG_UNLESS_TRAILING_NODE,
	P_ENDS_ON_PARENT_END_TAG,
	RAW_TEXT_ELEMENTS,
	REDUNDANT_DEFAULT_ATTRIBUTES,
	REDUNDANT_TYPE_ATTRIBUTES,
	REWRITABLE_ATTRIBUTES,
	SCOPE_ENDED_BY,
	SHELL_ELEMENTS,
	SIGNED_INTEGER_ATTRIBUTES,
	SPECIAL,
	SRCSET_ATTRIBUTES,
	SVG_LENGTH_UNITS,
	SVG_NUMERIC_ATTRIBUTES,
	SVG_PATH_ARGUMENTS,
	SVG_PRESENTATION_NUMERIC_ATTRIBUTES,
	SVG_TRANSFORM_ARGUMENTS,
	TOKEN_LIST_ATTRIBUTES,
	TRANSPARENT_IMPLIED_ELEMENTS,
	URL_ATTRIBUTES,
	VOID
} = require("./data");
const {
	MINIFY_CONVERT_SVG_TRANSFORMS,
	MINIFY_DEFER_SRCDOC,
	MINIFY_MERGE_STYLES,
	MINIFY_MODE,
	MINIFY_REMOVE_EMPTY_ATTRIBUTES,
	MINIFY_REMOVE_EMPTY_ELEMENTS,
	MINIFY_REMOVE_SVG_METADATA,
	MINIFY_REMOVE_UNUSED_SVG_NAMESPACES,
	MINIFY_SHORTEN_SVG_NUMBERS,
	MINIFY_SHORTEN_SVG_PATH_DATA,
	MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS,
	MINIFY_SORT_ATTRIBUTES,
	MINIFY_SORT_TOKEN_LISTS
} = require("./syntax-options");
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

/** @import syntaxParser from "../css/syntax-parser.js" */
/** @import { AttributeRun, TagPos, CharToken, DecodedEntitiesWithMap, DeferredEmbeddedSource, EmbeddedSourceRenderer, HtmlAttribute, HtmlDocumentFragment, HtmlElement, HtmlNodeRef, HtmlParseOptions, HtmlPath, InsertionPlace, MutableToken, ParsedSource, VisitorFn, XmlAttributeDeclaration } from "./syntax-parser.js" */
/** @import { HtmlTransformOptions, PrintContext, CompiledVisitorMap } from "./syntax-printer.js" */
/** @import { EditContext } from "../util/SourceProcessor.js" */
/** @import { HtmlEditedTree } from "./syntax-editor.js" */

/** @type {typeof import("./syntax-layout") | undefined} */
let formatStartTag;

/**
 * @returns {typeof import("./syntax-layout")} the tag formatter
 */
const getFormatStartTag = () => {
	if (formatStartTag === undefined) formatStartTag = require("./syntax-layout");
	return formatStartTag;
};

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
 * An attribute's value as the element is handed it. The tree construction
 * matches values the tokenizer has already resolved references in, so how one
 * is spelled must not decide which branch a token takes.
 * @param {number} i the attribute
 * @returns {string} the value with its character references resolved
 */
const attrValueDecoded = (i) =>
	S._xmlMode ? xmlAttributeValue(i) : decodeEntities(attrValueOf(i), true);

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
 * Whether the source wrote this element's start tag: a parser-inserted one
 * borrows another token's offsets, so its written name does not match.
 * @param {HtmlNodeRef} n element
 * @returns {boolean} whether its start tag is in the source
 */
const hasSourceTag = (n) => {
	const start = T._starts[n];
	const nameEnd = T._nameEnds[n];
	const stored = T._strings[n];
	// The source spelling the stored name exactly is a yes without a fold. Else
	// fold in place, no slice; an adjusted foreign name (`foreignObject`) carries
	// upper case the fold cannot match, so a miss falls back to the old compare.
	return (
		(stored.length === nameEnd - start - 1 &&
			S._input.startsWith(stored, start + 1)) ||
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

// Release the side arrays' heap references (strings, attribute names/values)
// once a walk has consumed the tree, so the retained columns don't pin the
// parsed source until the next parse.
const releaseColumns = () => {
	if (S._xmlAttributeValues.length !== 0) S._xmlAttributeValues.length = 0;
	// The foreign-content cache holds the parse's input and types column too.
	xmlForeignCache.clear();
	xmlNamespaceCache.clear();
	xmlForeignCacheTree = undefined;
	xmlForeignCacheInput = undefined;
	S._leadingWhitespace = undefined;
	// Kept regime: overwrite the used prefix in place (see `resetColumns`);
	// oversized arrays are dropped entirely, mirroring the typed columns below.
	if (T._strings.length > SHRINK_CAPACITY) {
		T._strings.length = 0;
	} else {
		const written =
			T._nodeCount > T._nodeHighWater ? T._nodeCount : T._nodeHighWater;
		const usedNodes = Math.min(written, T._strings.length - 1);
		T._strings.fill("", 0, usedNodes + 1);
	}
	if (T._attrNames.length > SHRINK_CAPACITY) {
		T._attrNames.length = 0;
		T._attrValues.length = 0;
	} else {
		const usedAttrs = Math.min(T._attrCount, T._attrNames.length - 1);
		T._attrNames.fill("", 0, usedAttrs + 1);
		T._attrValues.fill(null, 0, usedAttrs + 1);
	}
	// The printer's sort buffers grew to the widest tag and longest token list
	// this document held; dropping them keeps one page off the module forever.
	if (S._sortOrderScratch.length !== 0) S._sortOrderScratch.length = 0;
	if (S._sortKeyScratch.length !== 0) S._sortKeyScratch.length = 0;
	if (S._tokenSpanStarts.length !== 0) S._tokenSpanStarts.length = 0;
	if (S._tokenSpanEnds.length !== 0) S._tokenSpanEnds.length = 0;
	if (S._tokenSpanKeys.length !== 0) S._tokenSpanKeys.length = 0;
	T._nodeCount = 0;
	T._nodeHighWater = 0;
	T._attrCount = 0;
	// Clearing allocates a fresh table even when the collection is empty.
	if (S._mergedAttrNodes.size !== 0) S._mergedAttrNodes.clear();
	if (S._foreignSyntaxAttrRuns.size !== 0) S._foreignSyntaxAttrRuns.clear();
	if (S._piTargets.size !== 0) S._piTargets.clear();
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
	S._doctypePublicId = null;
	S._doctypeSystemId = null;
	S._doctypePublicStart = -1;
	S._doctypePublicEnd = -1;
	S._doctypeSystemStart = -1;
	S._doctypeSystemEnd = -1;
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
const startsWithAsciiWhitespace = (s) => {
	const c = s.charCodeAt(0);
	return c === 0x09 || c === 0x0a || c === 0x0c || c === 0x0d || c === 0x20;
};

/**
 * @param {string} s text to test
 * @returns {boolean} true when the text is HTML whitespace only
 */
const isAllAsciiWhitespace = (s) => {
	for (let i = 0; i < s.length; i++) {
		const c = s.charCodeAt(i);
		// HTML whitespace: tab / LF / FF / CR / space. A charCodeAt loop avoids
		// the `for...of` code-point iterator + per-char string + Set lookup.
		if (c !== 0x09 && c !== 0x0a && c !== 0x0c && c !== 0x0d && c !== 0x20) {
			return false;
		}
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
	// Looked up once for the tag, as the attribute loop does for a written one.
	const enumeratedOn =
		(S._minifyOptions & MINIFY_MODE) !== 0 && namespaceOf(path.node) === NS_HTML
			? ENUMERATED_KEYWORDS[tagName]
			: undefined;
	// Only an HTML element is ever without a source tag, and no attribute of one
	// is adjusted, so each is written by its own name.
	let bare = false;
	const attributes = attributeList(path.node);
	const count = attributes.length;
	// In the order a written tag takes, which is the order a second pass sees.
	const order =
		(S._minifyOptions & MINIFY_SORT_ATTRIBUTES) !== 0 &&
		count > 1 &&
		!holdsForeignSyntax(path, count)
			? sortedAttributes(path, count)
			: null;
	for (let k = 0; k < count; k++) {
		const attribute = attributes[order === null ? k : order[k]];
		const name = attribute.name;
		// What the written tag drops or writes bare, so a clone prints like it.
		if (
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			isRemovableEmptyAttribute(tagName, name, attribute.value)
		) {
			continue;
		}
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
			continue;
		}
		// Nothing was written here for this tag, so there is no source spelling to
		// beat: the shortest one wins outright.
		if (
			(S._minifyOptions & MINIFY_MODE) === 0 ||
			!S._transforms.normalizeAttributeQuotes
		) {
			out += ` ${name}="${attribute.value.replace(/"/g, "&quot;")}"`;
			continue;
		}
		const value = rewriteAttributeValue(
			tagName,
			name,
			attribute.value,
			false,
			enumeratedOn
		);
		const decoded = decodeEntities(value, true);
		const literalOpeners = templateOpenerCount(value);
		S._escapeTemplateOpeners = templateOpenerCount(decoded) > literalOpeners;
		// Both kinds in one value: only the source spelling keeps each as it is.
		out +=
			S._escapeTemplateOpeners && literalOpeners !== 0
				? ` ${name}="${value.replace(/"/g, "&quot;")}"`
				: ` ${name}=${minimalAttributeValue(decoded)}`;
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
 * next sibling. The three that can: a comment the inert-comment rule drops, an
 * element `removeEmptyElements` drops, and a whitespace-only text node the
 * active `collapseWhitespace` tier deletes - the same questions the printer asks
 * when it reaches them, asked here so the §13.1.2.4 tests read the output.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} node the node
 * @returns {boolean} true when it contributes no output
 */
const printsNothing = (path, node) => {
	const type = path.type(node);
	if (type === NodeType.Comment) {
		return (
			(S._minifyOptions & MINIFY_MODE) !== 0 &&
			!keepComment(dataOf(node), path.source(node), startOf(node))
		);
	}
	if (type === NodeType.Element) {
		return isRemovableEmptyElement(path, node);
	}
	if (type !== NodeType.Text) return false;
	const data = dataOf(node);
	if (!isAllAsciiWhitespace(data)) return false;
	const parent = parentOf(node);
	if (parent === 0 || namespaceOf(parent) !== NS_HTML) return false;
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
	while (next !== 0 && printsNothing(path, next)) {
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
	let previous = 0;
	for (
		let c = firstChild(parentOf(node));
		c !== 0 && c !== node;
		c = nextSibling(c)
	) {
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
 * Hand one nested body to the caller's renderer. Anything it throws is a
 * renderer that did not answer: a document must not fail to serialize because
 * something inside it did not parse.
 * @param {string} source the nested body
 * @param {string} type its language, e.g. `"css"` / `"javascript"` / `"svg"`
 * @param {string=} as which production of that language it is, for one with more than one
 * @param {number=} initialIndent spaces before generated embedded lines
 * @returns {string | null} the rendered body, or null when there is no renderer or it declined
 */
const renderEmbeddedOrNull = (source, type, as, initialIndent) => {
	if (S._markedCharsets.length !== 0 && source.includes("\0")) {
		CHARSET_MARK_REGEXP.lastIndex = 0;
		if (nextCharsetMark(source) !== null) {
			return renderMarked(source, type, as);
		}
	}
	return renderOnce(source, type, as, initialIndent);
};

/**
 * Render a body holding `minifyOpenTag`'s marks, which would reach the renderer
 * as text: its dropped and kept spellings each render, and where the two answers
 * differ is marked again, for `emitMarked` to hold as it holds a tag.
 * @param {string} source the nested body, its marks in it
 * @param {string} type its language
 * @param {string=} as which production of that language it is
 * @returns {string | null} the rendered body, marked, or null when a spelling did not render
 */
const renderMarked = (source, type, as) => {
	const dropped = renderOnce(expandCharsetMarks(source, 0), type, as);
	const kept = renderOnce(expandCharsetMarks(source, 1), type, as);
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
 * @returns {string | null} the rendered body, or null when there is no renderer or it declined
 */
const renderOnce = (source, type, as, initialIndent) => {
	if (
		S._embeddedAnswers === undefined &&
		S._renderEmbeddedSource === undefined
	) {
		return null;
	}
	const info = embeddedInfo(type, as, initialIndent);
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
 * @returns {import("../util/dataURL").EmbeddedPrintInfo} renderer metadata
 */
const embeddedInfo = (type, as, initialIndent) => {
	const options = S._writer === undefined ? undefined : S._writer.options;
	return {
		type,
		hostType: HTML_TYPE,
		...(as !== undefined && { as }),
		...(initialIndent !== undefined && { initialIndent }),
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
 * @returns {string} the marker to print
 */
const deferEmbedded = (source, type, build, as, decides, initialIndent) => {
	const holes = /** @type {DeferredEmbeddedSource[]} */ (
		S._deferEmbeddedSource
	);
	const id = holes.length;

	holes.push({
		...embeddedInfo(type, as, initialIndent),
		source,
		build,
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
	// One the print drops leaves the tag with nothing the parser would not imply.
	if (attributeCountOf(node) !== 0 && printsAnAttribute(path, node)) {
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
		return canOmitEndTag(path, name, node) ? "" : `</${name}>`;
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
		: `</${name}>`;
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
			text: ` ${attributeName}=${minimal}`,
			unquotedTail: opened !== CC_QUOTATION_MARK && opened !== CC_APOSTROPHE
		};
	}

	if (unquotable) {
		return { text: ` ${attributeName}=${value}`, unquotedTail: true };
	}

	if (value !== rawValue) {
		const quotedValue = frozen
			? quoteDecodedValue(value, delimiter)
			: quoteAttributeValue(value);

		if (quotedValue !== null) {
			return { text: ` ${attributeName}=${quotedValue}`, unquotedTail: false };
		}
	}

	return null;
};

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
		text: ` ${attributeName}=${value}`,
		unquotedTail: opened !== CC_QUOTATION_MARK && opened !== CC_APOSTROPHE
	};
};

/**
 * Offer a `style` attribute's declaration list to the renderer as the
 * block-contents production it is, which gives it the merges a rule's block
 * gets. The deferring path offers it at the attribute instead, where the shape
 * an answer has to land in is known.
 * @param {string} raw raw (undecoded) attribute value
 * @returns {string} the rendered declarations, or the value as written
 */
const minifyStyleAttribute = (raw) => {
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
 * Normalize a `<meta name=viewport>` content list: its grammar ignores the
 * whitespace around the `,` / `;` / `=` separators, so dropping that keeps every
 * pair intact.
 * @param {string} raw raw (undecoded) attribute value
 * @returns {string} the normalized list
 */
const normalizeViewport = (raw) =>
	stripAsciiWhitespace(raw)
		.replace(/[\t\n\f\r ]*([,;=])[\t\n\f\r ]*/g, "$1")
		.replace(/[\t\n\f\r ]+/g, " ");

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

/**
 * Whether a `<script>` with no `type` still runs as JavaScript: the spec then
 * reads a non-empty `language` as the type `"text/" + language`.
 * @param {HtmlNodeRef} element the script
 * @returns {boolean} true when it has no `language`, an empty one or one naming JavaScript
 */
const scriptLanguageNamesJavaScript = (element) => {
	const language = findAttribute("language", element);
	if (language === 0) return true;
	const value = attrValueDecoded(language);
	return (
		value === "" ||
		JAVASCRIPT_SCRIPT_TYPES.has(
			asciiLowercase(stripAsciiWhitespace(`text/${value}`))
		)
	);
};

/**
 * Whether an attribute only restates the element's own default - its value
 * naming that default, or naming no keyword at all where the invalid value
 * default is that same state - so dropping it leaves the DOM reading the same
 * value, but leaves an attribute selector, which matches the content attribute,
 * with nothing to match. Both tables are looked up per element by the caller,
 * not per attribute here: the answer is the same for every attribute of one tag.
 * @param {Record<string, string> | undefined} markers the element's marker table
 * @param {Record<string, string> | undefined} defaults the element's spec-default table
 * @param {string} tagName lowercased element name
 * @param {string} name lowercased attribute name
 * @param {string} value the attribute's raw value
 * @param {HtmlNodeRef} element the element carrying it
 * @returns {boolean} true when the attribute may be dropped
 */
const isRedundantAttribute = (
	markers,
	defaults,
	tagName,
	name,
	value,
	element
) => {
	// Looked up by what the value says, not how it was spelled - guarded on the
	// `&` so a value carrying no reference pays nothing. A script's `language`
	// is read untrimmed, so a padded one names no JavaScript type.
	const decoded = value.includes("&") ? decodeEntities(value, true) : value;
	const lowered = asciiLowercase(
		name === "language" ? decoded : stripAsciiWhitespace(decoded)
	);
	// `<script type>`: only a spelling that names JavaScript, which is what the
	// element already runs. `module` and the empty spelling say something.
	// Without it the element reads its `language`, so that has to name JavaScript too.
	if (tagName === "script" && name === "type") {
		return (
			lowered !== "" &&
			lowered !== "module" &&
			JAVASCRIPT_SCRIPT_TYPES.has(lowered) &&
			scriptLanguageNamesJavaScript(element)
		);
	}
	// `<script charset>` decides how a classic script is decoded, so it restates
	// the default only where the document declares UTF-8 itself. Undecided reads
	// as dropped: `minifyOpenTag` prints one held, to write back on a no.
	if (tagName === "script" && name === "charset") {
		return (
			// The attribute value the spec spells, not a Node encoding identifier.
			// eslint-disable-next-line unicorn/text-encoding-identifier-case
			(lowered === "utf-8" || lowered === "utf8") &&
			documentDeclaresUtf8() !== false
		);
	}
	if (markers !== undefined && markers[name] === lowered) return true;
	if (defaults === undefined || defaults[name] === undefined) return false;
	if (defaults[name] === lowered) return true;
	// An integer is read past its leading zeros, so `01` restates a default `1`.
	const integerOn = INTEGER_ATTRIBUTES.get(name);
	if (
		integerOn !== undefined &&
		(integerOn === null || integerOn.has(tagName))
	) {
		return (
			normalizeInteger(lowered, SIGNED_INTEGER_ATTRIBUTES.has(name)) ===
			defaults[name]
		);
	}
	// A value naming no keyword takes the attribute's invalid value default,
	// which is the state a missing attribute names except where
	// `INVALID_VALUE_DEFAULT_DIFFERS` says the two part.
	const enumerated = ENUMERATED_KEYWORDS[tagName];
	const keywords = enumerated === undefined ? undefined : enumerated[name];
	if (keywords === undefined || keywords.has(lowered)) return false;
	return !INVALID_VALUE_DEFAULT_DIFFERS.has(`${tagName} ${name}`);
};

/**
 * Whether an empty attribute reads as its own absence, so `removeEmptyAttributes`
 * may drop it - only on the elements the spec defines it on, never `<x-foo rel="">`.
 * @param {string} elementName lowercased element name
 * @param {string} name lowercased attribute name
 * @param {string} value the attribute's raw value
 * @param {boolean=} decoded whether the value was already decoded
 * @returns {boolean} true when the attribute may be dropped
 */
const isRemovableEmptyAttribute = (
	elementName,
	name,
	value,
	decoded = false
) => {
	if ((S._minifyOptions & MINIFY_REMOVE_EMPTY_ATTRIBUTES) === 0) return false;
	const on = EMPTY_REMOVABLE_ATTRIBUTES.get(name);
	if (on === undefined || (on !== null && !on.has(elementName))) return false;
	// Read decoded: a reference is how a value is spelled, not what it says, and
	// the tokenizer hands the element the same empty either way. Guarded on the
	// `&`, and `stripAsciiWhitespace` returns the input when there is nothing to trim.
	return (
		stripAsciiWhitespace(
			!decoded && value.includes("&") ? decodeEntities(value, true) : value
		) === ""
	);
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
 * Whether a `style` attribute the renderer minifies to nothing goes with the
 * empty ones: the value it prints is empty, and an empty one reads as absent.
 * @param {string} elementName lowercased element name
 * @param {string} value the attribute's raw value
 * @returns {boolean} true when the attribute prints nothing
 */
const styleRendersEmpty = (elementName, value) =>
	value !== "" &&
	rendersNow() &&
	isRemovableEmptyAttribute(elementName, "style", "") &&
	minifyStyleAttribute(
		value.includes("&") ? decodeEntities(value, true) : value
	) === "";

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
 * Whether an attribute reaches the output: one this print drops is not a
 * difference between two elements, nor an attribute that keeps a run apart.
 * @param {string} elementName lowercased element name
 * @param {string} name lowercased attribute name
 * @param {string} value its raw value
 * @param {HtmlNodeRef} element the element carrying it
 * @returns {boolean} true when it prints
 */
const attributePrints = (elementName, name, value, element) => {
	const markers =
		S._removeRedundantAttributes !== "none"
			? REDUNDANT_TYPE_ATTRIBUTES[elementName]
			: undefined;
	const defaults =
		S._removeRedundantAttributes === "all"
			? REDUNDANT_DEFAULT_ATTRIBUTES[elementName]
			: undefined;
	if (
		(markers !== undefined || defaults !== undefined) &&
		isRedundantAttribute(markers, defaults, elementName, name, value, element)
	) {
		return false;
	}
	if (name === "style" && styleRendersEmpty(elementName, value)) {
		return false;
	}
	return !isRemovableEmptyAttribute(elementName, name, value);
};

/**
 * How many of an element's attributes this print keeps.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} element the element
 * @returns {number} the count
 */
const printedAttributeCount = (path, element) => {
	const name = tagNameOf(element);
	let kept = 0;
	for (const attribute of attributeList(element)) {
		if (attributePrints(name, attribute.name, attribute.value, element)) {
			kept++;
		}
	}
	return kept;
};

/**
 * Whether any of an element's attributes reaches the output, stopping at the
 * first that does.
 * @param {HtmlPath} path the accessor
 * @param {HtmlNodeRef} element the element
 * @returns {boolean} true when one prints
 */
const printsAnAttribute = (path, element) => {
	const name = tagNameOf(element);
	for (const attribute of attributeList(element)) {
		if (attributePrints(name, attribute.name, attribute.value, element)) {
			return true;
		}
	}
	return false;
};

// What would end a `<style>` body early, or the `<noscript>` it sits in for a
// reader with scripting on: an answer spelling it is not printed.
const STYLE_CLOSE_REGEXP = /<\/(?:noscript|style)(?=[\t\n\f\r />])/i;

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

// An at-rule that only applies at the top of a sheet, so a second sheet carrying
// one cannot be appended to a first.
const SHEET_LEADING_AT_RULES = /^(?:charset|import|namespace)$/;

// A namespace applies to the whole sheet declaring it, so none is appended to it.
const SHEET_NAMESPACE_AT_RULE = /^namespace$/;

/**
 * Whether a sheet spells an at-keyword whose name, escapes resolved (§4.3.7) and
 * ASCII-lowercased, is one of `names`. Read wherever it stands: one inside a
 * string or a comment only declines a merge.
 * @param {string} css the sheet's text
 * @param {RegExp} names the lowercase names, anchored at both ends
 * @returns {boolean} true when the sheet spells one
 */
const spellsAtRule = (css, names) => {
	for (let at = css.indexOf("@"); at !== -1; at = css.indexOf("@", at + 1)) {
		if (!startsCssName(css, at + 1)) continue;
		let name = "";
		let i = at + 1;
		while (i < css.length) {
			const c = css.charCodeAt(i);
			if (c === CC_REVERSE_SOLIDUS) {
				// The input stream already turned every CR into LF.
				const next = css.charCodeAt(i + 1);
				if (i + 1 >= css.length || next === CC_LF || next === CC_FF) break;
				let end = i + 1;
				while (end < css.length && end < i + 7) {
					if (!isAsciiHexDigit(css.charCodeAt(end))) break;
					end++;
				}
				if (end === i + 1) {
					name += css[i + 1];
					i += 2;
					continue;
				}
				const value = Number.parseInt(css.slice(i + 1, end), 16);
				name +=
					value === 0 ||
					(value >= 0xd800 && value <= 0xdfff) ||
					value > 0x10ffff
						? "\uFFFD"
						: String.fromCodePoint(value);
				if (end < css.length && isAsciiWhitespace(css.charCodeAt(end))) end++;
				i = end;
				continue;
			}
			if (
				c >= 0x80 ||
				c === CC_HYPHEN_MINUS ||
				c === CC_LOW_LINE ||
				isAsciiAlphanumeric(c)
			) {
				name += css[i];
				i++;
				continue;
			}
			break;
		}
		if (names.test(asciiLowercase(name))) return true;
	}
	return false;
};

/**
 * A literal-text element's only child when that is one text node - the shape a
 * merge needs, since anything else means the element is empty.
 * @param {HtmlElement} element a `<style>` or `<script>`
 * @returns {HtmlNodeRef} the text node, or 0
 */
const onlyTextChild = (element) => {
	const first = T._firstChildren[element];
	return first !== 0 &&
		T._types[first] === NodeType.Text &&
		T._nextSiblings[first] === 0
		? first
		: 0;
};

/**
 * Whether two elements carry exactly the same attributes. Values compare raw:
 * two spellings of one value are rare enough not to be worth decoding for, and
 * reading them as different only declines a merge.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} one an element
 * @param {HtmlElement} other another
 * @returns {boolean} true when the two agree on every attribute
 */
const sameAttributes = (path, one, other) => {
	// What each will spell, not what the tree holds: a `type` this print drops
	// as redundant is not a difference between them.
	const elementName = tagNameOf(one);
	let count = 0;
	for (const attribute of attributeList(one)) {
		if (!attributePrints(elementName, attribute.name, attribute.value, one)) {
			continue;
		}
		count++;
		const match = findAttribute(attribute.name, other);
		if (match === 0 || attrValueOf(match) !== attribute.value) {
			return false;
		}
	}
	return count === printedAttributeCount(path, other);
};

/**
 * The `<style>` that may be folded into `element`: the next sibling, when only
 * whitespace lies between them and the two agree on every attribute. Adjacency
 * is what makes the fold safe - nothing moves past anything, so the cascade is
 * the one the source wrote. Media, `title` and `blocking` all ride on the
 * attribute test, and `type` on both being CSS in the first place.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element a `<style>` element
 * @returns {HtmlElement} the next `<style>` of the run, or 0
 */
const mergeableStyleAfter = (path, element) => {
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
		// stands between them; one it keeps still is. So does an empty element.
		if (type === NodeType.Comment) {
			if (printsNothing(path, next)) continue;
			return 0;
		}
		if (
			type === NodeType.Element &&
			T._firstChildren[next] === 0 &&
			printsNothing(path, next)
		) {
			continue;
		}
		return type === NodeType.Element &&
			namespaceOf(next) === NS_HTML &&
			tagNameOf(next) === "style" &&
			onlyTextChild(next) !== 0 &&
			isCssStyleElement(path, next) &&
			sameAttributes(path, element, next)
			? next
			: 0;
	}
	return 0;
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
 * How a sheet is closed before another is appended: `sheetClosing`'s text, and
 * for a sheet ending on a lone backslash, that backslash replaced as end of
 * input reads it - dropped in a string (§4.3.5), U+FFFD elsewhere (§4.3.7).
 * @param {string} css the sheet's text
 * @returns {{ drop: number, append: string } | null} how many of its last characters go, and what follows, or null where it cannot be joined
 */
const sheetJoint = (css) => {
	const closing = sheetClosing(css);
	if (closing !== null) return { drop: 0, append: closing };
	let backslashes = 0;
	while (
		backslashes < css.length &&
		css.charCodeAt(css.length - 1 - backslashes) === CC_REVERSE_SOLIDUS
	) {
		backslashes++;
	}
	if (backslashes % 2 === 0) return null;
	// The engine writes back closed what a lone backslash ended, a custom
	// property's value included, so that is closed here too.
	const cut = css.slice(0, -1);
	const inString = /** @type {string} */ (sheetClosing(cut, true));
	const first = inString.charCodeAt(0);
	if (first === CC_QUOTATION_MARK || first === CC_APOSTROPHE) {
		return { drop: 1, append: inString };
	}
	const replaced = /** @type {string} */ (sheetClosing(`${cut}\uFFFD`, true));
	return { drop: 1, append: `\uFFFD${replaced}` };
};

/**
 * The text a `<style>` run prints as one sheet, minified once: each sheet's
 * source, the one before it closed first as its own end of input closed it.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the run's first `<style>`
 * @param {string} css its own text
 * @param {boolean} absorb whether to mark the rest of the run as printed here
 * @returns {string} the run's text
 */
const styleRunText = (path, element, css, absorb) => {
	let next = mergeableStyleAfter(path, element);
	if (next === 0 || spellsAtRule(css, SHEET_NAMESPACE_AT_RULE)) return css;
	let text = css;
	let previous = css;
	for (; next !== 0; next = mergeableStyleAfter(path, next)) {
		const source = T._strings[onlyTextChild(next)];
		if (spellsAtRule(source, SHEET_LEADING_AT_RULES)) break;
		// Only a sheet with another appended needs closing: the last sheet keeps
		// its own end of input, and can contain most of the document's bytes.
		const joint = sheetJoint(previous);
		if (joint === null) break;
		if (absorb) {
			if (S._absorbed === null) S._absorbed = new Set();
			S._absorbed.add(next);
		}
		if (joint.drop !== 0) text = text.slice(0, -joint.drop);
		text += joint.append + source;
		previous = source;
	}
	return text;
};

/**
 * Whether a `<style>` prints nothing because its sheet minifies to nothing -
 * with `mergeStyles`, every sheet of the run it opens, since those print here.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the `<style>` element
 * @returns {boolean} true when its body prints nothing
 */
const sheetPrintsNothing = (path, element) => {
	const first = onlyTextChild(element);
	if (first === 0 || !rendersNow() || !isCssStyleElement(path, element)) {
		return false;
	}
	const css = T._strings[first];
	const text =
		(S._minifyOptions & MINIFY_MERGE_STYLES) !== 0
			? styleRunText(path, element, css, false)
			: css;
	return text.trim() !== "" && renderedSheet(text) === "";
};

/**
 * Whether an element carries nothing at all, so `removeEmptyElements` may drop
 * it. Every guard but the name table is a rule: a void element is childless by
 * definition, a `<template>`'s children hang off a content fragment, foreign
 * content is not ours to judge, and an element spelling any attribute was
 * written for a reason - which is what keeps `<script src>`, `<iframe src>` and
 * `<div id=mount>`, each of which other HTML minifiers drop.
 *
 * What no guard can cover is CSS: `.spacer { height: 4px }` or a `::before`
 * makes an empty element visible, and this cannot see the stylesheet. That is
 * the risk the option is off by default for.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {HtmlElement} element the element
 * @returns {boolean} true when the element may be dropped
 */
// Every test is pure, so the O(1) ones come first: the walk reads the subtree,
// and the printer asks this of every element. Memoized for the same reason -
// without it a nested run costs one walk per ancestor.
const isRemovableEmptyElement = (path, element) => {
	if (isRemovedSvgMetadata(element)) return true;
	if ((S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) === 0) return false;
	const known = knownEmptyElement(path, element);
	return known === undefined ? childrenDecideEmpty(path, element) : known;
};

/**
 * What an element's own tests answer for `isRemovableEmptyElement`, from the
 * memo where it was asked before; undefined where only its children decide.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the element
 * @returns {boolean | undefined} the answer, or undefined where the children decide it
 */
const knownEmptyElement = (path, element) => {
	// Asked before the memo: on component markup nearly every element answers
	// here, and its first attribute nearly always prints. One the print drops
	// is not what keeps the element.
	if (attributeCountOf(element) !== 0 && printsAnAttribute(path, element)) {
		return false;
	}
	const memo = S._emptyElements.get(element);
	if (memo !== undefined) return memo;
	if (
		templateContentOf(element) === 0 &&
		namespaceOf(element) === NS_HTML &&
		// Only a name known to render nothing empty: a void element that belongs
		// in the head, with no attributes, states nothing either.
		(EMPTY_ELEMENT_DROPPED.has(tagNameOf(element)) ||
			EMPTY_METADATA_ELEMENTS.has(tagNameOf(element))) &&
		!splitsInlineContent(path, element)
	) {
		return undefined;
	}
	S._emptyElements.set(element, false);
	return false;
};

/**
 * Whether a block-level element stands between inline content on both sides,
 * which it puts on lines of their own even when empty: dropped, the two join.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element the element
 * @returns {boolean} true when text or an inline element is on each side of it
 */
const splitsInlineContent = (path, element) => {
	if (!isBlockLevel(path, element)) return false;
	const parent = parentOf(element);
	if (parent === 0) return false;
	// The nearest sibling on each side that renders decides: a comment, a hidden
	// element or whitespace-only text lays out nothing between them.
	let before = false;
	let passed = false;
	for (let c = firstChild(parent); c !== 0; c = nextSibling(c)) {
		if (c === element) {
			if (!before) return false;
			passed = true;
			continue;
		}
		const type = path.type(c);
		if (
			type === NodeType.Text
				? stripAsciiWhitespace(dataOf(c)) === ""
				: type !== NodeType.Element ||
					(namespaceOf(c) === NS_HTML && HIDDEN_ELEMENTS.has(tagNameOf(c)))
		) {
			continue;
		}
		const inline = type === NodeType.Text || !isBlockLevel(path, c);
		if (passed) return inline;
		before = inline;
	}
	return false;
};

/**
 * Whether an inline `<svg>`'s `<metadata>` goes whole, as a `.svg` asset's does.
 * @param {HtmlNodeRef} element the element
 * @returns {boolean} true when the print drops it with its contents
 */
const isRemovedSvgMetadata = (element) =>
	(S._minifyOptions & MINIFY_REMOVE_SVG_METADATA) !== 0 &&
	!S._xmlMode &&
	namespaceOf(element) === NS_SVG &&
	tagNameOf(element) === "metadata" &&
	!S._svgIdAncestors.has(element);

/**
 * The walk's suspended elements, each pushed with the child it resumes at.
 * @type {HtmlNodeRef[]}
 */
const emptyWalk = [];

/**
 * Whether an element whose own tests pass prints nothing: every child prints
 * nothing, or it is a `<style>` whose sheet minifies away. A loop over an
 * explicit stack, so a run of nested empties goes together at any depth.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element an element `knownEmptyElement` left undecided
 * @returns {boolean} true when nothing inside it reaches the output
 */
const childrenDecideEmpty = (path, element) => {
	const base = emptyWalk.length;
	try {
		return walkEmptyChildren(path, element, base);
	} finally {
		// A renderer's throw mid-walk would otherwise leave its entries behind.
		emptyWalk.length = base;
	}
};

/**
 * The loop of `childrenDecideEmpty`, suspending elements on `emptyWalk`.
 * @param {HtmlPath} path the accessor
 * @param {HtmlElement} element an element `knownEmptyElement` left undecided
 * @param {number} base the length `emptyWalk` had before this walk
 * @returns {boolean} true when nothing inside it reaches the output
 */
const walkEmptyChildren = (path, element, base) => {
	let current = element;
	let child = T._firstChildren[current];
	for (;;) {
		let empty = true;
		for (; child !== 0; child = nextSibling(child)) {
			if (path.type(child) !== NodeType.Element) {
				if (printsNothing(path, child)) continue;
			} else {
				const known = knownEmptyElement(path, child);
				if (known === undefined) break;
				if (known) continue;
			}
			empty = false;
			break;
		}
		if (empty && child !== 0) {
			emptyWalk.push(current, child);
			current = child;
			child = T._firstChildren[current];
			continue;
		}
		// Each answer settles the child its parent resumes at; a false one ends
		// the parent too.
		for (;;) {
			const answer =
				empty ||
				(tagNameOf(current) === "style" && sheetPrintsNothing(path, current));
			S._emptyElements.set(current, answer);
			if (emptyWalk.length === base) return answer;
			child = /** @type {HtmlNodeRef} */ (emptyWalk.pop());
			current = /** @type {HtmlNodeRef} */ (emptyWalk.pop());
			if (answer) break;
			empty = false;
		}
		child = nextSibling(child);
	}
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
		S._printFromSource ||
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
 * Offer style and handler values to a beautifying print's renderer without
 * changing other attributes or their surrounding source.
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
	const element = asciiLowercase(tagNameOf(path.node));
	const options = S._writer.options;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	const closingIndent = embeddedIndent(path.node);
	const initialIndent = closingIndent + size;
	const padding = " ".repeat(initialIndent);
	let out = "";
	let last = 0;
	tokenize(open, 0, {
		attribute: (input, nameStart, nameEnd, valueStart, valueEnd, quote) => {
			if (valueStart === -1) return nameEnd;
			const quoted = quote !== QUOTE_NONE;
			const end = valueEnd + (quoted ? 1 : 0);
			const name = asciiLowercase(input.slice(nameStart, nameEnd));
			const style = name === "style";
			if (!style && !isEventHandlerAttribute(element, name)) return end;
			const raw = input.slice(valueStart, valueEnd);
			const value = decodeEntities(raw, true);
			if (style && templateOpenerCount(value) !== 0) return end;
			if (!style && stripAsciiWhitespace(value) === "") return end;
			const start = valueStart - (quoted ? 1 : 0);
			const original = input.slice(start, end);
			const delimiter = quoted ? input[valueStart - 1] : '"';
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
			out += input.slice(last, start) + rendered;
			last = end;
			return end;
		}
	});
	return out + open.slice(last);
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
 * Record the token `list` holds between `start` and `end` as span `index`.
 * @param {string} list the list
 * @param {number} index which span this is
 * @param {number} start the token's start
 * @param {number} end the token's end
 * @returns {void}
 */
const recordTokenSpan = (list, index, start, end) => {
	S._tokenSpanStarts[index] = start;
	S._tokenSpanEnds[index] = end;
	S._tokenSpanKeys[index] =
		(((end - start) & 0x3f) << 24) |
		((list.charCodeAt(start) & 0xfff) << 12) |
		(list.charCodeAt(end - 1) & 0xfff);
};

/**
 * Record every token of a collapsed, trimmed list as a span.
 * @param {string} list a single-space-separated list
 * @returns {number} how many tokens it holds
 */
const collectTokenSpans = (list) => {
	let count = 0;
	for (let at = 0; ;) {
		const space = list.indexOf(" ", at);
		const end = space === -1 ? list.length : space;
		recordTokenSpan(list, count++, at, end);
		if (space === -1) return count;
		at = space + 1;
	}
};

/**
 * Whether the `count` recorded spans of `list` name the same token twice. The
 * lists are short, so comparing packed keys pairwise beats building a set.
 * @param {string} list the list the spans were recorded over
 * @param {number} count how many spans are recorded
 * @returns {boolean} true when some token appears more than once
 */
const repeatsAToken = (list, count) => {
	for (let i = 0; i < count; i++) {
		const key = S._tokenSpanKeys[i];
		for (let j = i + 1; j < count; j++) {
			if (S._tokenSpanKeys[j] !== key) continue;
			const start = S._tokenSpanStarts[i];
			const other = S._tokenSpanStarts[j];
			const width = S._tokenSpanEnds[i] - start;
			if (S._tokenSpanEnds[j] - other !== width) continue;
			let k = 0;
			while (
				k < width &&
				list.charCodeAt(start + k) === list.charCodeAt(other + k)
			) {
				k++;
			}
			if (k >= width) return true;
		}
	}
	return false;
};

/**
 * Whether every token of a collapsed list is a word, which is what makes the
 * list the set the DOM reflects rather than another language's text.
 * @param {string} list a collapsed, trimmed token list
 * @returns {boolean} true when no token holds a foreign delimiter
 */
const tokensAreWords = (list) => {
	const length = list.length;
	for (let start = 0; start < length;) {
		let end = list.indexOf(" ", start);
		if (end === -1) end = length;
		if (!isWordSpan(list, start, end)) return false;
		start = end + 1;
	}
	return true;
};

/**
 * Collapse an ASCII-whitespace-separated token list (`class`) to single spaces,
 * and - where every token is a word, so the list is the ordered *set* the DOM
 * reflects - drop a token already in it. Order is kept unless `sort` asks.
 * @param {string} raw raw (undecoded) value
 * @param {boolean} isSet whether the DOM reflects the list as a `DOMTokenList`
 * @param {boolean} sort whether to print the tokens in order (`sortTokenLists`)
 * @returns {string} the collapsed list
 */
const normalizeTokenList = (raw, isSet, sort) => {
	// One walk answers "already collapsed?" and records the spans the repeat
	// check reads, so the common already-minified list is read once.
	const length = raw.length;
	let dirty = false;
	let count = 0;
	let tokenStart = -1;
	for (let i = 0; i < length; i++) {
		const c = raw.charCodeAt(i);
		if (c === 0x20) {
			if (tokenStart === -1) {
				dirty = true;
				break;
			}
			if (isSet) recordTokenSpan(raw, count, tokenStart, i);
			count++;
			tokenStart = -1;
		} else if (c >= 0x09 && c <= 0x0d && c !== 0x0b) {
			dirty = true;
			break;
		} else if (tokenStart === -1) {
			tokenStart = i;
		}
	}
	if (!dirty && tokenStart === -1 && length !== 0) dirty = true;
	if (!dirty && count === 0) return raw;
	const collapsed = dirty
		? stripAsciiWhitespace(raw).replace(/[\t\n\f\r ]+/g, " ")
		: raw;
	if (dirty && !collapsed.includes(" ")) return collapsed;
	if (!isSet) return collapsed;
	// Cutting the list into tokens is the allocation this runs often enough to
	// care about, and almost no list repeats one - so the checks read the spans
	// in place and only a list that folds pays for the pieces.
	if (sort) {
		return tokensAreWords(collapsed) ? sortedTokenList(collapsed) : collapsed;
	}
	if (dirty) {
		count = collectTokenSpans(collapsed);
	} else {
		recordTokenSpan(raw, count++, tokenStart, length);
	}
	if (!repeatsAToken(collapsed, count) || !tokensAreWords(collapsed)) {
		return collapsed;
	}
	return [...new Set(collapsed.split(" "))].join(" ");
};

/**
 * Compare two of `list`'s tokens where they sit, in the code unit order
 * `Array#sort` puts strings in - a prefix sorts before what extends it.
 * @param {string} list the collapsed list
 * @param {number} aStart first token's start
 * @param {number} aEnd first token's end
 * @param {number} bStart second token's start
 * @param {number} bEnd second token's end
 * @returns {number} negative, zero or positive
 */
const compareTokens = (list, aStart, aEnd, bStart, bEnd) => {
	const shared = Math.min(aEnd - aStart, bEnd - bStart);
	for (let i = 0; i < shared; i++) {
		const difference =
			list.charCodeAt(aStart + i) - list.charCodeAt(bStart + i);
		if (difference !== 0) return difference;
	}
	return aEnd - aStart - (bEnd - bStart);
};

/**
 * `collapsed`'s tokens in sorted order, with a repeat dropped. They are ordered
 * where they sit, so the pieces `split` would build are never built.
 * @param {string} collapsed a single-space-separated list
 * @returns {string} the ordered set
 */
const sortedTokenList = (collapsed) => {
	const starts = S._tokenSpanStarts;
	const ends = S._tokenSpanEnds;
	let count = 0;
	for (let at = 0; ;) {
		const space = collapsed.indexOf(" ", at);
		starts[count] = at;
		ends[count] = space === -1 ? collapsed.length : space;
		count++;
		if (space === -1) break;
		at = space + 1;
	}
	// A list carries a handful of tokens, so insertion sort beats `Array#sort`'s
	// setup and leaves equal tokens adjacent for the pass below to drop.
	for (let i = 1; i < count; i++) {
		const start = starts[i];
		const end = ends[i];
		let j = i - 1;
		while (
			j >= 0 &&
			compareTokens(collapsed, starts[j], ends[j], start, end) > 0
		) {
			starts[j + 1] = starts[j];
			ends[j + 1] = ends[j];
			j--;
		}
		starts[j + 1] = start;
		ends[j + 1] = end;
	}
	let out = "";
	for (let i = 0; i < count; i++) {
		if (
			i !== 0 &&
			compareTokens(
				collapsed,
				starts[i - 1],
				ends[i - 1],
				starts[i],
				ends[i]
			) === 0
		) {
			continue;
		}
		if (out !== "") out += " ";
		out += collapsed.slice(starts[i], ends[i]);
	}
	return out;
};

/**
 * Drop the whitespace a comma-separated list's grammar ignores: "split a string
 * on commas" strips each token's edges and nothing else. Whitespace inside a
 * token stays - it is part of the token `accept` keeps, and a separator of its
 * own in the number list `coords` parses.
 * @param {string} raw raw (undecoded) value
 * @returns {string} the normalized list
 */
const normalizeCommaList = (raw) =>
	raw
		.split(",")
		.map((item) => stripAsciiWhitespace(item))
		.join(",");

/**
 * Normalize an integer attribute: the parse rules skip leading ASCII whitespace
 * and stop at the first non-digit, so the ends and any leading zeros carry
 * nothing. A value those rules would not read as one integer is left alone -
 * only the signed rules accept a `+` or `-`, so a signed value on a
 * non-negative attribute stays as it is (it does not parse at all).
 * @param {string} raw raw (undecoded) value
 * @param {boolean} signed whether the attribute parses with the signed rules
 * @returns {string} the normalized integer
 */
const normalizeInteger = (raw, signed) => {
	const value = stripAsciiWhitespace(raw);
	if (!(signed ? /^[+-]?\d+$/ : /^\d+$/).test(value)) return raw;
	const negative = value.charCodeAt(0) === 0x2d;
	const digits = value.replace(/^[+-]/, "").replace(/^0+(?=\d)/, "");
	return negative && digits !== "0" ? `-${digits}` : digits;
};

// The `*` bucket, read on every attribute the element does not scope itself.
const ENUMERATED_GLOBAL_KEYWORDS = ENUMERATED_KEYWORDS["*"];

/**
 * The value rewrites that keep an attribute's parsed meaning: a srcset's
 * whitespace, a `style` declaration list, and the viewport `content` list.
 * @param {string} element lowercased element name
 * @param {string} name lowercased attribute name
 * @param {string} raw raw (undecoded) value
 * @param {boolean} viewport whether the element is `<meta name=viewport>`
 * @param {Record<string, Set<string>> | undefined} enumeratedOn what the element scopes itself, looked up once per element by the caller
 * @returns {string} the rewritten value, or `raw` when nothing applies
 */
const rewriteAttributeValue = (element, name, raw, viewport, enumeratedOn) => {
	// One question for the whole chain below, and most attributes on a page - a
	// `data-*`, an `id`, an `aria-*` - are done here rather than after a miss in
	// each table in turn.
	if (!REWRITABLE_ATTRIBUTES.has(name)) return raw;
	// An enumerated value matches ASCII-case-insensitively, so folding one the
	// spec names changes nothing the DOM reads.
	if (
		S._transforms.normalizeEnumeratedAttributes &&
		ENUMERATED_ATTRIBUTE_NAMES.has(name)
	) {
		const own = enumeratedOn === undefined ? undefined : enumeratedOn[name];
		const enumerated =
			own === undefined ? ENUMERATED_GLOBAL_KEYWORDS[name] : own;
		if (enumerated !== undefined) {
			// Case-insensitively, and nothing else: an enumerated attribute names a
			// keyword, so `type="time "` is not `time` - it is the value no keyword
			// matches, which puts the input in its default state.
			const lowered = asciiLowercase(raw);
			// A value the spec does not enumerate is left exactly as written:
			// `target` names a browsing context, and `type` on a custom element
			// means what it says.
			if (enumerated.has(lowered)) return lowered;
		}
	}
	if (SRCSET_ATTRIBUTES.has(name)) {
		return S._transforms.normalizeListAttributes ? normalizeSrcset(raw) : raw;
	}
	if (name === "style") return minifyStyleAttribute(raw);
	// A list `sortTokenLists` reorders is read whatever `normalizeListAttributes`
	// says: another order rewrites the separators between the tokens anyway.
	const tokenListOn =
		S._transforms.normalizeListAttributes ||
		((S._minifyOptions & MINIFY_SORT_TOKEN_LISTS) !== 0 &&
			DOM_TOKEN_LIST_ATTRIBUTES.has(name))
			? TOKEN_LIST_ATTRIBUTES.get(name)
			: undefined;
	if (
		tokenListOn !== undefined &&
		(tokenListOn === null || tokenListOn.has(element))
	) {
		// Only the lists the DOM reflects as a `DOMTokenList` are sets, so only
		// they may be reordered or have a repeat folded away - `ping` is the order
		// its requests go out in and `accesskey` the order its keys are tried.
		const isSet = DOM_TOKEN_LIST_ATTRIBUTES.has(name);
		return normalizeTokenList(
			raw,
			isSet,
			(S._minifyOptions & MINIFY_SORT_TOKEN_LISTS) !== 0 && isSet
		);
	}
	if (S._transforms.normalizeListAttributes) {
		if (viewport && name === "content") return normalizeViewport(raw);
		if (COMMA_LIST_ATTRIBUTES.has(name)) return normalizeCommaList(raw);
	}
	const urlOn = S._transforms.normalizeUrlAttributes
		? URL_ATTRIBUTES.get(name)
		: undefined;
	if (urlOn !== undefined && (urlOn === null || urlOn.has(element))) {
		return stripAsciiWhitespace(raw);
	}
	const integerOn = S._transforms.normalizeNumericAttributes
		? INTEGER_ATTRIBUTES.get(name)
		: undefined;
	if (
		integerOn !== undefined &&
		(integerOn === null || integerOn.has(element))
	) {
		return normalizeInteger(raw, SIGNED_INTEGER_ATTRIBUTES.has(name));
	}
	return raw;
};

/**
 * Whether an element is the viewport `<meta>`, whose content list is the only
 * `content` this rewrites.
 * @param {HtmlPath} path the accessor positioned on the `<meta>`
 * @returns {boolean} true for `<meta name=viewport>`
 */
const isViewportMeta = (path) => {
	for (const attribute of attributeList(path.node)) {
		if (attribute.name === "name") {
			const value = attribute.value;
			return (
				asciiLowercase(
					stripAsciiWhitespace(
						value.includes("&") ? decodeEntities(value, true) : value
					)
				) === "viewport"
			);
		}
	}
	return false;
};

/**
 * Re-serialize a srcset with its whitespace reduced to what the grammar needs.
 * The candidate list is unchanged - only the bytes between candidates go - and
 * anything the parser rejects is handed back untouched.
 * @param {string} raw raw (undecoded) attribute value
 * @returns {string} the normalized value
 */
const normalizeSrcset = (raw) => {
	let candidates;
	try {
		candidates = parseSrcset(raw);
	} catch (_err) {
		return raw;
	}
	// `parseSrcset` throws rather than return no candidate.
	let out = "";
	let previousBare = false;
	for (let i = 0; i < candidates.length; i++) {
		const url = candidates[i][0];
		const end = candidates[i][2];
		const nextStart =
			i + 1 < candidates.length ? candidates[i + 1][1] : raw.length;
		let descriptor = raw.slice(end, nextStart);
		const comma = descriptor.indexOf(",");
		if (comma !== -1) descriptor = descriptor.slice(0, comma);
		descriptor = stripAsciiWhitespace(descriptor).replace(/[\t\n\f\r ]+/g, " ");
		// A descriptor-less URL runs to the next whitespace, so without one it
		// would swallow the separating comma and the URL behind it.
		if (i !== 0) out += previousBare ? ", " : ",";
		out += descriptor === "" ? url : `${url} ${descriptor}`;
		previousBare = descriptor === "";
	}
	return out;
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
 * @returns {Map<string, number>} each attribute name's place in the print order
 */
const attributeRank = () => {
	if (S._attributeRanks !== null) return S._attributeRanks;
	const frequency = attributeFrequency();
	const names = [...frequency.keys()].sort((a, b) => {
		// Commonest names first, so the run two elements share is one run of bytes
		// a compressor pays for once. Name order breaks ties, keeping this total.
		const byFrequency =
			/** @type {number} */ (frequency.get(b)) -
			/** @type {number} */ (frequency.get(a));
		if (byFrequency !== 0) return byFrequency;
		return a < b ? -1 : 1;
	});
	/** @type {Map<string, number>} */
	const ranks = new Map();
	for (let i = 0; i < names.length; i++) ranks.set(names[i], i);
	S._attributeRanks = ranks;
	return ranks;
};

/**
 * How often each attribute name reaches the output. Counted over the runs the
 * elements own rather than the whole column, because an attribute a transform
 * drops is not one the print order should be ranked on. Read once per print,
 * through the ranks `attributeRank` keeps.
 * @returns {Map<string, number>} how often each attribute name occurs
 */
const attributeFrequency = () => {
	/** @type {Map<string, number>} */
	const frequency = new Map();
	// A removal marks a subtree's root only, and parents come before children,
	// so a node is out of the print when it or its parent is.
	const removedNodes =
		S._xmlRemovedNodes !== null && S._xmlRemovedNodes.size !== 0
			? S._xmlRemovedNodes
			: null;
	const removed =
		removedNodes !== null ? new Uint8Array(T._nodeCount + 1) : null;
	for (let node = 1; node <= T._nodeCount; node++) {
		if (
			removedNodes !== null &&
			removed !== null &&
			(removedNodes.has(node) || removed[T._parents[node]] === 1)
		) {
			removed[node] = 1;
			continue;
		}
		if (T._types[node] !== NodeType.Element) continue;
		const ids = S._attrRuns === null ? undefined : S._attrRuns.get(node);
		const count = ids === undefined ? T._attrCounts[node] : ids.length;
		if (count === 0) continue;
		const start = T._attrStarts[node];
		// Foreign content keeps every attribute it was written with, so only an
		// HTML element is asked what it drops - the same test the printer makes.
		const namespace = namespaceOf(node);
		const html = namespace === NS_HTML;
		const elementName = tagNameOf(node);
		const markers =
			html && S._removeRedundantAttributes !== "none"
				? REDUNDANT_TYPE_ATTRIBUTES[elementName]
				: undefined;
		const defaults =
			html && S._removeRedundantAttributes === "all"
				? REDUNDANT_DEFAULT_ATTRIBUTES[elementName]
				: undefined;
		const mayDrop = markers !== undefined || defaults !== undefined;
		for (let k = 0; k < count; k++) {
			const i = ids === undefined ? start + k : ids[k];
			if (
				namespace === NS_XML &&
				(T._attrNameStarts[i] === -1 ||
					(S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)))
			) {
				continue;
			}
			const name = T._attrNames[i];
			if (html) {
				// Valueless reads as the empty value here as it does there.
				const value = attrValueOf(i);
				if (
					(mayDrop &&
						isRedundantAttribute(
							markers,
							defaults,
							elementName,
							name,
							value,
							node
						)) ||
					isRemovableEmptyAttribute(elementName, name, value) ||
					(name === "style" && styleRendersEmpty(elementName, value))
				) {
					continue;
				}
			}
			frequency.set(name, (frequency.get(name) || 0) + 1);
		}
	}
	return frequency;
};

/**
 * The element's attribute indices in the order `sortAttributes` prints them:
 * the document's commonest names first, ties by name.
 * @param {HtmlPath} path the accessor positioned on the element
 * @param {number} count its attribute count
 * @returns {number[]} the indices, in print order
 */
const sortedAttributes = (path, count) => {
	const ranks = attributeRank();
	const order = S._sortOrderScratch;
	const keys = S._sortKeyScratch;
	for (let i = 0; i < count; i++) {
		order[i] = i;
		// A name with no rank is one every element drops, so it prints nowhere -
		// but as `undefined` it would compare false both ways and stop the sort
		// short, leaving the names after it where a second pass would move them.
		const rank = ranks.get(attrNameOf(attributeAt(i, path.node)));
		keys[i] = rank === undefined ? ranks.size : rank;
	}
	// An element carries a handful of attributes, so a stable insertion sort over
	// their ranks beats `Array#sort`'s setup and the comparator it would call.
	for (let i = 1; i < count; i++) {
		const key = keys[i];
		const index = order[i];
		let j = i - 1;
		while (j >= 0 && keys[j] > key) {
			keys[j + 1] = keys[j];
			order[j + 1] = order[j];
			j--;
		}
		keys[j + 1] = key;
		order[j + 1] = index;
	}
	return order;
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
	tree._keepUndecidedCharset = true;
	const holes = tree._deferEmbeddedSource;
	const deferred = holes === undefined ? 0 : holes.length;
	const kept = rewriteOpenTag(path, open);
	tree._keepUndecidedCharset = false;
	if (!tree._charsetUndecided) return kept;
	// Held as is where the tag goes straight out, as `emitOpening` splits it;
	// inside an element printed whole, marked for `emitPiece` to split.
	const streamed = tree._printOpen[tree._printDepth - 1] === 1;
	if (!streamed && inDeferredSvg(path.node)) return kept;
	// Deferred again under the same ids, so both rewrites spell the same markers.
	if (holes !== undefined) holes.length = deferred;
	const dropped = rewriteOpenTag(path, open);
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
	let out = `<${elementName}`;
	const viewportMeta =
		html && columns._strings[node] === "meta" && isViewportMeta(path);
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
	// HTML only, which is what keeps `consumedEnd` meaningful: it is read once
	// more below, for a foreign element's `/>` alone. Per element rather than per
	// attribute, these being the printer's hottest lookups.
	const markers =
		html && tree._removeRedundantAttributes !== "none"
			? REDUNDANT_TYPE_ATTRIBUTES[elementName]
			: undefined;
	const defaults =
		html && tree._removeRedundantAttributes === "all"
			? REDUNDANT_DEFAULT_ATTRIBUTES[elementName]
			: undefined;
	const mayDrop = markers !== undefined || defaults !== undefined;
	const enumeratedOn = html ? ENUMERATED_KEYWORDS[elementName] : undefined;
	// An inline `<svg>`'s geometry, read with the grammars a `.svg` asset's is.
	const svgNumeric =
		((S._minifyOptions & MINIFY_SHORTEN_SVG_NUMBERS) !== 0 ||
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) &&
		(columns._flags[node] & NS_MASK) === NS_SVG &&
		!verbatim
			? SVG_NUMERIC_ATTRIBUTES[tagNameOf(node)] ||
				SVG_PRESENTATION_NUMERIC_ATTRIBUTES
			: undefined;
	const order =
		(tree._minifyOptions & MINIFY_SORT_ATTRIBUTES) !== 0 &&
		html &&
		!verbatim &&
		count > 1 &&
		!holdsForeignSyntax(path, count)
			? sortedAttributes(path, count)
			: null;
	for (let k = 0; k < count; k++) {
		const i = order === null ? k : order[k];
		const attribute = run === undefined ? attrStart + i : run[i];
		const nameStart = columns._attrNameStarts[attribute];
		const nameEnd = columns._attrNameEnds[attribute];
		if (nameStart < tagStart || nameEnd > tagEnd) return open;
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
			order === null &&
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
		const valueStart = columns._attrValueStarts[attribute];
		if (valueStart === -1) {
			// Valueless is the empty value, so it goes with the empty ones.
			if (
				html &&
				!verbatim &&
				isRemovableEmptyAttribute(elementName, attributeName, "")
			) {
				consumedEnd = nameEnd;
				continue;
			}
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
		// `attributeValueStart` points past the opening quote, `attributeValueEnd`
		// at the closing one, so a quoted value's span is one wider on each side.
		const quote = open.charCodeAt(valueStart - 1 - tagStart);
		const quoted = quote === 34 || quote === 39;
		const sourceDelimiter = quoted ? open[valueStart - tagStart - 1] : "";
		const rawEnd = columns._attrValueEnds[attribute];
		const valueEnd = rawEnd + (quoted ? 1 : 0);
		const rawValue = open.slice(valueStart - tagStart, rawEnd - tagStart);
		// Dropped before any rewrite, and whether or not the source quoted it:
		// the value only restates the default, or carries nothing at all - a
		// `style` included whose declarations the renderer minifies to nothing.
		if (
			html &&
			!verbatim &&
			((mayDrop &&
				isRedundantAttribute(
					markers,
					defaults,
					elementName,
					attributeName,
					rawValue,
					node
				)) ||
				isRemovableEmptyAttribute(elementName, attributeName, rawValue) ||
				(attributeName === "style" &&
					styleRendersEmpty(elementName, rawValue))) &&
			!(
				tree._declaresUtf8 === undefined &&
				attributeName === "charset" &&
				elementName === "script" &&
				holdsCharset()
			)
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
			const literalOpeners = templateOpenerCount(rawValue);
			// With one the source escaped, which bare one is which cannot be told.
			const escapedOpeners = templateOpenerCount(document) > literalOpeners;
			// Read now: an answer arriving after the print finds the options reset.
			const bare = tree._transforms.normalizeAttributeQuotes;
			/**
			 * @param {string} rendered the document the renderer answered
			 * @param {string} delimiter the quote the source spelled it with, if any
			 * @returns {string | null} the attribute - the bare name for an empty one, as a next pass reads it - or null where it spells a template delimiter the source kept escaped
			 */
			const writeDocument = (rendered, delimiter) => {
				const text =
					rendered === "" && bare
						? ` ${attributeName}`
						: writeQuotedAttribute(attributeName, rendered, delimiter);
				const written = templateOpenerCount(text);
				return written > literalOpeners || (escapedOpeners && written > 0)
					? null
					: text;
			};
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
					(rendered) =>
						(typeof rendered === "string" &&
							rendered !== document &&
							writeDocument(rendered, delimiter)) ||
						asWritten,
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
		const svgKind =
			svgNumeric === undefined
				? undefined
				: svgNumeric[columns._attrNames[attribute]] ||
					SVG_PRESENTATION_NUMERIC_ATTRIBUTES[columns._attrNames[attribute]];
		// Where nothing below can change the value: foreign content rewrites only
		// `style` and SVG geometry, and a bare value is otherwise its own shortest.
		if (
			quoted ||
			html ||
			attributeName === "style" ||
			svgKind !== undefined ||
			rawValue.includes("&")
		) {
			const hasReference = rawValue.includes("&");
			// Rewritten from the source text where it carries no reference; one that
			// does is rewritten from what it decodes to, below.
			let value = rawValue;
			if (!hasReference) {
				if (html) {
					value = rewriteAttributeValue(
						elementName,
						attributeName,
						rawValue,
						viewportMeta,
						enumeratedOn
					);
				} else if (attributeName === "style") {
					// The one foreign-content attribute HTML's rules still fit: SVG and
					// MathML `style` is a CSS declaration list, same as HTML's. Every
					// other name is adjusted or means something else there.
					value = minifyStyleAttribute(rawValue);
				} else if (
					svgKind !== undefined &&
					(S._minifyOptions &
						(svgKind === "path"
							? MINIFY_SHORTEN_SVG_PATH_DATA
							: MINIFY_SHORTEN_SVG_NUMBERS)) !==
						0
				) {
					const shortened = shortenSvgNumericValue(rawValue, svgKind);
					if (shortened !== null) value = shortened;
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
				spellable !== null && html && attributeName !== "style"
					? rewriteAttributeValue(
							elementName,
							attributeName,
							spellable,
							viewportMeta,
							enumeratedOn
						)
					: spellable !== null &&
						  svgKind !== undefined &&
						  (S._minifyOptions &
								(svgKind === "path"
									? MINIFY_SHORTEN_SVG_PATH_DATA
									: MINIFY_SHORTEN_SVG_NUMBERS)) !==
								0
						? shortenSvgNumericValue(spellable, svgKind) || spellable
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
				isStyle && spellable !== null ? minifyStyleAttribute(spellable) : null;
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
				/**
				 * The answer is only written where it spells shorter than the source
				 * does: a minifier ends a statement it was handed without one, so a
				 * handler as short as `onclick="x"` comes back a byte longer.
				 * @param {string | null | undefined} rendered what the renderer answered
				 * @returns {{ text: string, unquotedTail: boolean } | null} what to emit, or null where nothing it answered is written
				 */
				const writeHandler = (rendered) => {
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
								quoted,
								sourceDelimiter
							);

					return answered !== null && answered.text.length < asWritten.length
						? keepTemplateOpeners(answered, rawValue)
						: null;
				};

				if (tree._deferEmbeddedSource !== undefined) {
					// A marker opens with no space for the opened-space drop to take, so
					// the `/` goes and the answer's own space separates.
					out = dropDanglingSolidus(out, solidusAt);
					solidusAt = -1;
					openedSpaceAt = -1;
					out += deferEmbedded(
						handler,
						JAVASCRIPT_TYPE,
						(rendered) => {
							const answered = writeHandler(rendered);

							return answered === null ? asWritten : answered.text;
						},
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
				/**
				 * @param {string | null | undefined} rendered what the renderer answered
				 * @returns {{ text: string, unquotedTail: boolean } | null} what to emit, or null where nothing it answered is written
				 */
				const writeDataUrl = (rendered) => {
					if (typeof rendered !== "string" || rendered === dataUrl.payload) {
						return null;
					}
					const url = buildDataURI(dataUrl.parsed, rendered);
					const answered = writeAttribute(
						attributeName,
						escapeAttribute(url, CC_QUOTATION_MARK, true),
						rawValue,
						url,
						quoted,
						sourceDelimiter
					);

					return answered !== null && answered.text.length < asWritten.length
						? keepTemplateOpeners(answered, rawValue)
						: null;
				};

				if (tree._deferEmbeddedSource !== undefined) {
					// A marker opens with no space for the opened-space drop to take, so
					// the `/` goes and the answer's own space separates.
					out = dropDanglingSolidus(out, solidusAt);
					solidusAt = -1;
					openedSpaceAt = -1;
					out += deferEmbedded(dataUrl.payload, dataUrl.type, (rendered) => {
						const answered = writeDataUrl(rendered);

						return answered === null ? asWritten : answered.text;
					});
					unquotedTail = declinedTail;
					deferredEnd = out.length;
				} else {
					const answered = writeDataUrl(
						renderEmbeddedOrNull(dataUrl.payload, dataUrl.type)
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
					(rendered) => {
						if (typeof rendered !== "string") return standing;

						const answered = keepTemplateOpeners(
							writeStyle(
								rendered,
								bare,
								attributeName,
								rawValue,
								spellable,
								quoted,
								sourceDelimiter
							),
							rawValue
						);
						// Declining ends the value quoted: this is the branch the
						// source spelled with a delimiter.
						const tail = answered !== null && answered.unquotedTail;

						if (tailIsRead && tail !== standingTail) return standing;

						return answered !== null ? answered.text : asWritten;
					},
					BLOCK_CONTENTS,
					// Written empty, it is the bare name or no attribute at all - and
					// the element holding it may go with it.
					(rendered) => rendered === ""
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
		out += ` ${attributeName}=${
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
	if (
		namespaceOf(path.node) !== NS_HTML &&
		tagEnd - 2 >= consumedEnd &&
		spellsSelfClosing(open)
	) {
		return `${out}${unquotedTail ? " /" : "/"}>`;
	}
	return `${out}>`;
};

// What marks an XML comment as a legal notice besides a `!` opening it: the
// annotations the CSS minifier keeps.
const XML_LEGAL_COMMENT_REGEXP = /@(?:license|preserve)/i;

/**
 * Whether a comment must survive minification: downlevel conditional comments
 * (`<!--[if ...]>` / `<![endif]-->`) drive IE branching, server-side includes
 * (`<!--#...-->`) are directives, and a `<?...?>` bogus comment is a server-side
 * template tag - all behavior-bearing. Under `"some"` an XML legal notice stays
 * too; every other comment is inert, so dropping it preserves meaning.
 * @param {string} data comment data (between `<!--` and `-->`)
 * @param {string} source the comment's source text, including its delimiters
 * @param {number} start the comment's start offset (at `<`)
 * @returns {boolean} true to keep the comment
 */
const keepComment = (data, source, start) => {
	// `<?php ... ?>` and `<%... %>` reach the tree as bogus comments (§13.2.5.42),
	// and the forms below drive IE branching or a server-side include. Every one
	// is code rather than a comment, so no level drops it.
	if (source.charCodeAt(1) === 63) return true;
	const trimmed = data.trimStart();
	// `<![` covers the downlevel-revealed forms: `<!--<![endif]-->` closers and
	// standalone `<![if ...]>` openers.
	if (
		trimmed.startsWith("[if") ||
		trimmed.startsWith("[endif") ||
		trimmed.startsWith("<![") ||
		trimmed.startsWith("#")
	) {
		return true;
	}
	const kept = S._commentsKept;
	if (typeof kept === "boolean") return kept;
	// Nothing left here carries anything a parser reads, so `"some"` keeps only an
	// XML legal notice: svgo keeps a `<!--!` banner by default, and CSS minifiers
	// a `/*!` one or an annotation, where HTML minifiers drop every comment.
	if (kept === "some") {
		return (
			S._xmlMode &&
			(data.charCodeAt(0) === 33 /* ! */ || XML_LEGAL_COMMENT_REGEXP.test(data))
		);
	}
	// A pattern or a predicate of the author's, over the comment's own text, with
	// its line and column for a caller placing it.
	if (S._commentLocs === undefined) {
		S._commentLocs = new LocConverter(S._commentInput, "html");
	}
	const loc = S._commentLocs.get(start);
	return kept(data, loc.line, loc.column);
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
		 * under `skip.text`, a raw-text element's body-end offset (`HtmlAstSkip`); for
		 * a `<template>` (`FLAG_HAS_TEMPLATE`) it instead holds the content-fragment ref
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
		// A run of adjacent `<style>` or `<script>` prints as one, so the elements
		// after the first print nothing; null until a document has a run.
		/** @type {Set<HtmlElement> | null} */
		this._absorbed = null;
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
		// Whether this parse builds a tree `tree: true` keeps, which prints later.
		this._keeping = false;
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
		// Where the first node placed after the body starts, while nothing has gone
		// back into it since; -1 otherwise. What the input left open ends there.
		this._leftBodyAt = -1;
		// A fragment whose context holds raw text: no start tag opened it, so no end
		// tag is appropriate to it, while the tokenizer takes the context's name as one.
		this._fragmentRawText = false;
		this._sawSelectedContent = false;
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
		/** @type {{ list: CharToken[], hasNonWs: boolean } | null} */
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
		/** @type {Set<number> | null} */
		this._xmlRemovedAttributes = null;
		/** @type {Map<number, string> | null} */
		this._xmlRenderedStyles = null;
		// Foster parenting puts a node before the table it was written inside, so tree
		// and source order disagree there; it is recorded where it happens. The tree
		// then holds what no arrangement of tags reaches.
		this._printFromSource = false;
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
		// Which held-back opener `emitPiece` settled into a start tag, `-1` for none.
		this._materializedPendingSlot = -1;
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
		/** @type {number[]} 1 while the node at that depth prints in pieces */
		this._printOpen = [];
		/** @type {string[]} the closer the node at that depth still owes */
		this._printClose = [];
		// An omitted `<html>` / `<body>` only materializes when the first thing inside it
		// is whitespace, which is known once the first piece is emitted - so its opener
		// waits in the writer's pending stack until then.
		/** @type {string[]} names of the elements whose openers are held back, innermost last */
		this._printPendingNames = [];
		/** @type {number[]} pending-stack slot of the node at that depth, -1 for none */
		this._printPendingSlot = [];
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

// Some SVG readers reject `0e39`, though it is mathematically zero. Bound the
// exponent before omitting a zero, and never round tiny nonzero values to zero.
const SVG_ZERO_NUMBER =
	/^[+-]?(?:0+(?:\.0*)?|\.0+)(?:[eE][+-]?0*(?:[0-9]|[12][0-9]|3[0-8]))?$/;

/**
 * Shorten a plain decimal without changing exponent notation, rounding it only
 * where `svgPrecision` asks.
 * @param {string} value validated SVG number
 * @returns {string} an equal numeric spelling, or the rounded one
 */
const shortenSvgNumber = (value) => {
	if (S._svgPrecision !== -1) {
		value = roundSvgDecimal(value, S._svgPrecision);
	}
	if (value.includes("e") || value.includes("E")) {
		const expanded = expandSvgExponent(value);
		return expanded.length < value.length ? expanded : value;
	}
	const negative = value.charAt(0) === "-";
	let start = negative || value.charAt(0) === "+" ? 1 : 0;
	let end = value.length;
	const dot = value.indexOf(".");
	if (dot !== -1) {
		while (end > dot + 1 && value.charAt(end - 1) === "0") end--;
		if (end === dot + 1) end = dot;
	}
	while (start < end && value.charAt(start) === "0") start++;
	return (negative ? "-" : "") + (value.slice(start, end) || "0");
};

/**
 * Write out an integer's non-negative exponent where both spellings are exact float32 integers.
 * Blink reads SVG numbers as float32, summing a fraction digit by digit, so larger values, fractions and negative exponents stay.
 * @param {string} value a number with an exponent
 * @returns {string} its plain spelling, or the value when that is not exact
 */
const expandSvgExponent = (value) => {
	const match = /^([+-]?)(\d+)(?:\.0*)?[eE]\+?(\d+)$/.exec(value);
	// A larger exponent overflows Blink's power of ten, even for a zero.
	if (match === null || Number(match[3]) > 15) return value;
	const integer = match[2] + "0".repeat(Number(match[3]));
	// Past 2 ** 24 a float32 rounds integers, so the two spellings can read apart.
	if (Number(integer) > 16777216) return value;
	return shortenSvgNumber((match[1] === "-" ? "-" : "") + integer);
};

/**
 * Append path numbers after what is printed, with the fewest separators a parser splits.
 * @param {string} output what is printed so far
 * @param {string[]} numbers the spelled numbers
 * @returns {string} the output with the numbers appended
 */
const appendSvgPathNumbers = (output, numbers) => {
	for (const number of numbers) {
		// Read the last number back from the end: a scan from the start is quadratic.
		// Digits after a dot are its fraction; an exponent's digits follow a letter or sign.
		let index = output.length;
		while (index > 0 && isAsciiDigit(output.charCodeAt(index - 1))) index--;
		const fraction = output.charAt(index - 1) === ".";
		const ends = fraction || index !== output.length;
		output +=
			!ends ||
			number.charAt(0) === "-" ||
			(number.charAt(0) === "." && fraction)
				? number
				: ` ${number}`;
	}
	return output;
};

/**
 * A repeated command, or a line after a move, is implied; a repeated move must
 * keep its letter, or it reads as a line.
 * @param {string} letter the command letter to print
 * @param {string} previous the letter printed last
 * @returns {boolean} whether the letter can be left out
 */
const impliesSvgPathCommand = (letter, previous) =>
	(letter === previous && letter !== "M" && letter !== "m") ||
	(letter === "L" && previous === "M") ||
	(letter === "l" && previous === "m");

/**
 * Whether a control point lies on the chord from the current point to an end point.
 * On the chord, between its ends, a curve traces the chord once.
 * @param {number} x0 the current point's scaled x
 * @param {number} y0 the current point's scaled y
 * @param {number[]} points scaled absolute points of the segment
 * @param {number} control where the control's x sits in them
 * @param {number} end where the end point's x sits in them
 * @returns {boolean} true when the control is on the chord
 */
const onSvgChord = (x0, y0, points, control, end) => {
	const dx = points[end] - x0;
	const dy = points[end + 1] - y0;
	const cx = points[control] - x0;
	const cy = points[control + 1] - y0;
	const dot = cx * dx + cy * dy;
	return (
		(dx !== 0 || dy !== 0) &&
		// eslint-disable-next-line unicorn/no-subtraction-comparison
		cx * dy - cy * dx === 0 &&
		dot >= 0 &&
		dot <= dx * dx + dy * dy
	);
};

/**
 * Spell a path's leading `M x y l` as `m x y`, whose later pairs are relative lines.
 * The first move is absolute either way, so the points stay exactly where they were.
 * @param {string} data path data
 * @returns {string} the data, a letter shorter where its first line needs no separator
 */
const implySvgPathLines = (data) => {
	if (data.charAt(0) !== "M") return data;
	// Each number read whole, as the path grammar reads it, never split to make a pair.
	const number = /[\t\n\r ,]*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
	number.lastIndex = 1;
	const first = number.exec(data);
	const second = first === null ? null : number.exec(data);
	const end = number.lastIndex;
	if (second === null || data.charAt(end) !== "l") return data;
	const pair = data.slice(1, end);
	const rest = data.slice(end + 1);
	// A sign always starts a number; a dot does only after a number holding one.
	// Elsewhere a space takes the letter's place, which saves nothing.
	return rest.charAt(0) === "-" ||
		rest.charAt(0) === "+" ||
		(rest.charAt(0) === "." && /\.\d*$/.test(pair))
		? `m${pair}${rest}`
		: data;
};

/**
 * Rewrite path data with every point rounded where it lands, so error never
 * accumulates; relative source segments may stay relative, between rounded points.
 * @param {string} value the `d` value
 * @param {number} places decimal places to keep
 * @returns {string | null} the rounded data, or null where it does not parse to its end
 */
const roundSvgPath = (value, places) => {
	const scale = 10 ** places;
	const text = trimSvgValue(value);
	// A number that overflows once scaled has no rounded spelling; the exact shortener keeps it.
	const numbers = text.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g);
	for (const number of numbers || []) {
		if (!Number.isFinite(Number(number) * scale)) return null;
	}
	const argumentCounts = {
		m: 2,
		l: 2,
		h: 1,
		v: 1,
		c: 6,
		s: 4,
		q: 4,
		t: 2,
		a: 7
	};
	const flag = /[\t\n\f\r ]*,?[\t\n\f\r ]*([01])/y;
	const leadingComma = /[\t\n\f\r ]*,/y;
	let index = 0;
	/**
	 * @param {boolean} isFlag whether an arc flag, a single 0 or 1, is next
	 * @returns {number | null} the number read, or null where none is there
	 */
	const read = (isFlag) => {
		const pattern = isFlag ? flag : SVG_DATA_NUMBER_REGEXP;
		pattern.lastIndex = index;
		const found = pattern.exec(text);
		if (found === null) return null;
		index = pattern.lastIndex;
		return Number(found[1]);
	};
	/**
	 * @param {number} scaled a value times the scale
	 * @returns {string} its decimal spelling
	 */
	const format = (scaled) => shortenSvgNumber(String(scaled / scale));
	// True positions, and the rounded ones a renderer reaches from what is printed.
	let x = 0;
	let y = 0;
	let startX = 0;
	let startY = 0;
	let roundX = 0;
	let roundY = 0;
	let roundStartX = 0;
	let roundStartY = 0;
	let previous = "";
	// The kind of curve that last ended, and the control a smooth one reflects.
	let curve = "";
	let controlEndX = 0;
	let controlEndY = 0;
	// The kind of curve last printed, which a printed smooth curve reflects.
	let printed = "";
	let output = "";
	for (;;) {
		const command = /^[\t\n\f\r ]*([A-Za-z])/.exec(text.slice(index));
		if (command === null) {
			return /^[\t\n\f\r ]*$/.test(text.slice(index)) && output !== ""
				? output
				: null;
		}
		index += command[0].length;
		const letter = command[1];
		const lower = letter.toLowerCase();
		if (lower === "z" && previous !== "") {
			x = startX;
			y = startY;
			roundX = roundStartX;
			roundY = roundStartY;
			// A smooth curve after a close reflects nothing.
			curve = "";
			printed = "";
			output += "z";
			previous = "z";
			continue;
		}
		const arity =
			argumentCounts[/** @type {keyof typeof argumentCounts} */ (lower)];
		if (arity === undefined || (previous === "" && lower !== "m")) return null;
		const relative = letter === lower;
		// No comma may follow a command letter, which an error stops rendering at.
		leadingComma.lastIndex = index;
		if (leadingComma.test(text)) return null;
		for (let first = true; ; first = false) {
			/** @type {number[]} */
			const args = [];
			for (let n = 0; n < arity; n++) {
				const number = read(lower === "a" && (n === 3 || n === 4));
				if (number === null) break;
				args.push(number);
			}
			if (args.length === 0 && !first) break;
			if (args.length !== arity) return null;
			// Pairs after a move are lines.
			let kind = lower === "m" && !first ? "l" : lower;
			/** @type {string[]} */
			let absolute = [];
			/** @type {number[]} */
			const points = [];
			for (let n = 0; n < arity; n++) {
				// Arc radii, rotation and flags are no coordinates.
				if (kind === "a" && n < 5) {
					const spelled =
						n === 3 || n === 4
							? String(args[n])
							: format(Math.round(args[n] * scale));
					absolute.push(spelled);
					points.push(0);
					continue;
				}
				const horizontal =
					kind === "h" ||
					(kind !== "v" && (kind === "a" ? n === 5 : n % 2 === 0));
				const point = Math.round(
					(relative ? (horizontal ? x : y) + args[n] : args[n]) * scale
				);
				points.push(point);
				absolute.push(format(point));
			}
			const endX = lower === "v" ? roundX : points[arity === 1 ? 0 : arity - 2];
			const endY = lower === "h" ? roundY : points[arity - 1];
			// An arc ending where it starts is not drawn, so rounding must not close one.
			if (
				kind === "a" &&
				endX === roundX &&
				endY === roundY &&
				(relative
					? args[5] !== 0 || args[6] !== 0
					: args[5] !== x || args[6] !== y)
			) {
				return null;
			}
			// A smooth curve's first control is worked out, reflected as a renderer
			// does from the rounded points, so the chord and axis checks see it.
			const smooth = kind === "s" || kind === "t";
			let reflect = false;
			if (smooth) {
				reflect = curve === (kind === "s" ? "c" : "q");
				const controlX = reflect ? 2 * roundX - controlEndX : roundX;
				const controlY = reflect ? 2 * roundY - controlEndY : roundY;
				points.unshift(controlX, controlY);
				absolute.unshift(format(controlX), format(controlY));
				kind = kind === "s" ? "c" : "q";
			}
			if (kind === "c" || kind === "q") {
				controlEndX = points[points.length - 4];
				controlEndY = points[points.length - 3];
			}
			curve = kind === "c" || kind === "q" ? kind : "";
			// What draws a straight line is a line: a zero-radius arc and a curve
			// whose controls sit on its chord.
			const end = points.length - 2;
			if (
				(kind === "a" &&
					(Math.round(args[0] * scale) === 0 ||
						Math.round(args[1] * scale) === 0)) ||
				(kind === "c" &&
					onSvgChord(roundX, roundY, points, 0, 4) &&
					onSvgChord(roundX, roundY, points, 2, 4)) ||
				(kind === "q" && onSvgChord(roundX, roundY, points, 0, 2))
			) {
				absolute = absolute.slice(end);
				points.splice(0, end);
				kind = "l";
			}
			// A line along one axis is shorter as H or V. An absolute one is left to
			// the shortener's gate: the renderer's current point is a float32 sum.
			if (
				kind === "l" &&
				relative &&
				(points[1] === roundY || points[0] === roundX)
			) {
				const along = points[1] === roundY ? 0 : 1;
				kind = along === 0 ? "h" : "v";
				absolute = [absolute[along]];
				points.splice(0, points.length, points[along]);
			}
			// A smooth curve stays smooth where the printed curve before it lends
			// the same first control a renderer reflects, or none to reflect.
			if (
				smooth &&
				(kind === "c" || kind === "q") &&
				(reflect ? printed === kind : printed !== kind)
			) {
				absolute = absolute.slice(2);
				points.splice(0, 2);
				kind = kind === "c" ? "s" : "t";
			}
			/**
			 * @param {string} printed what is printed so far
			 * @param {string[]} numbers the segment's numbers
			 * @returns {string} the output with them, arc flags packed with what follows
			 */
			const append = (printed, numbers) =>
				kind === "a"
					? appendSvgPathNumbers(
							`${appendSvgPathNumbers(printed, numbers.slice(0, 4))}${
								numbers[4]
							}${numbers[5]}`,
							numbers.slice(6)
						)
					: appendSvgPathNumbers(printed, numbers);
			let spelled = kind.toUpperCase();
			let written = append(
				impliesSvgPathCommand(spelled, previous) ? output : output + spelled,
				absolute
			);
			// A relative source stays relative, between rounded points, unless absolute
			// saves four; an absolute one is left to the shortener's float32 gate, since
			// sums a renderer did not do before can move edges visibly.
			if (relative) {
				/** @type {string[]} */
				const offsets = [];
				for (let n = 0; n < absolute.length; n++) {
					offsets.push(
						kind === "a" && n < 5
							? absolute[n]
							: format(
									points[n] -
										(kind === "h" ||
										(kind !== "v" && (kind === "a" ? n === 5 : n % 2 === 0))
											? roundX
											: roundY)
								)
					);
				}
				const relativeWritten = append(
					impliesSvgPathCommand(kind, previous) ? output : output + kind,
					offsets
				);
				if (relativeWritten.length < written.length + 4) {
					spelled = kind;
					written = relativeWritten;
				}
			}
			if (!impliesSvgPathCommand(spelled, previous)) previous = spelled;
			output = written;
			printed =
				kind === "c" || kind === "s"
					? "c"
					: kind === "q" || kind === "t"
						? "q"
						: "";
			// Where the segment ends, truly and as printed.
			if (lower !== "v") {
				x = relative
					? x + args[arity === 1 ? 0 : arity - 2]
					: args[arity === 1 ? 0 : arity - 2];
				roundX = endX;
			}
			if (lower !== "h") {
				y = relative ? y + args[arity - 1] : args[arity - 1];
				roundY = endY;
			}
			if (kind === "m") {
				startX = x;
				startY = y;
				roundStartX = roundX;
				roundStartY = roundY;
			}
		}
	}
};

/**
 * Round a decimal to a number of places, half away from zero, on its digits.
 * A number too far from them to reach is left as written.
 * @param {string} value the number as written
 * @param {number} places decimal places to keep
 * @returns {string} the rounded number without exponent
 */
const roundSvgDecimal = (value, places) => {
	// Only numbers the SVG grammar reads reach here.
	const match = /** @type {RegExpExecArray} */ (
		/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(value)
	);
	const exponent = match[4] === undefined ? 0 : Number(match[4]);
	if (Math.abs(exponent) > 30) return value;
	let digits = (match[2] || "") + (match[3] || "");
	let point = (match[2] || "").length + exponent;
	if (point < 0) {
		digits = "0".repeat(-point) + digits;
		point = 0;
	}
	if (point > digits.length) digits += "0".repeat(point - digits.length);
	const keep = point + places;
	let kept = digits.slice(0, keep).padEnd(keep, "0");
	if (digits.charCodeAt(keep) >= 53) {
		let carry = kept.length - 1;
		while (carry >= 0 && kept.charAt(carry) === "9") carry--;
		kept =
			carry < 0
				? `1${"0".repeat(kept.length)}`
				: `${kept.slice(0, carry)}${String.fromCharCode(
						kept.charCodeAt(carry) + 1
					)}${"0".repeat(kept.length - carry - 1)}`;
		if (carry < 0) point++;
	}
	const whole = kept.slice(0, point).replace(/^0+(?=\d)/, "") || "0";
	const fraction = kept.slice(point);
	const text = fraction === "" ? whole : `${whole}.${fraction}`;
	return /[1-9]/.test(text) ? `${match[1] === "-" ? "-" : ""}${text}` : "0";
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
 * Shorten known SVG geometry values only after validating their whole grammar.
 * @param {string} value decoded attribute value
 * @param {string} kind the generated attribute grammar
 * @param {string=} counts allowed transform argument counts
 * @returns {string | null} a shorter or original value, or null for unsupported syntax
 */
const shortenSvgNumericValue = (value, kind, counts) => {
	if (kind === "transform") {
		// A coefficient scales every coordinate, so it keeps two more places.
		const precision = S._svgPrecision;
		if (precision !== -1) S._svgPrecision = precision + 2;
		try {
			return shortenSvgTransform(value);
		} finally {
			S._svgPrecision = precision;
		}
	}
	if (kind === "path") return shortenSvgPath(value);
	const text = trimSvgValue(value);
	const number = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
	const scalar =
		kind === "length" ||
		kind === "number" ||
		kind === "percentage" ||
		kind === "integer";
	let position = 0;
	let count = 0;
	let output = "";
	do {
		number.lastIndex = position;
		const match = number.exec(text);
		if (
			match === null ||
			((kind === "integer" || kind === "integerPair") &&
				!/^[+-]?\d+$/.test(match[0]))
		) {
			return null;
		}
		output += (count++ === 0 ? "" : " ") + shortenSvgNumber(match[0]);
		position = number.lastIndex;
		if (scalar) {
			const unit = text.slice(position);
			if (
				kind === "length"
					? !SVG_LENGTH_UNITS.has(unit)
					: unit !== "" && (kind !== "percentage" || unit !== "%")
			) {
				return null;
			}
			// A user unit is a CSS pixel, and an attribute reads a bare length in them.
			output += unit === "px" ? "" : unit;
			break;
		}
		if (kind === "lengths") {
			const unitStart = position;
			while (
				(text.charAt(position) >= "a" && text.charAt(position) <= "z") ||
				text.charAt(position) === "%"
			) {
				position++;
			}
			const unit = text.slice(unitStart, position);
			if (!SVG_LENGTH_UNITS.has(unit)) return null;
			output += unit === "px" ? "" : unit;
		}
		if (position === text.length) break;
		const numberEnd = position;
		while (isXmlWhitespace(text.charCodeAt(position))) position++;
		if (text.charAt(position) === ",") {
			position++;
			while (isXmlWhitespace(text.charCodeAt(position))) position++;
		}
		// A sign starts the next transform argument, as does a dot after a number
		// that holds one; a sign starts a point pair's y only: Gecko splits pairs
		// at commas or spaces.
		if (
			(position === numberEnd &&
				(kind === "arguments"
					? text.charAt(position) !== "-" &&
						text.charAt(position) !== "+" &&
						(text.charAt(position) !== "." || !/[.eE]/.test(match[0]))
					: kind !== "points" ||
						count % 2 === 0 ||
						text.charAt(position) !== "-")) ||
			position === text.length
		) {
			return null;
		}
	} while (position < text.length);
	if (
		!scalar &&
		(counts !== undefined
			? !counts.split(" ").includes(String(count))
			: kind === "viewBox"
				? count !== 4
				: kind === "pair" || kind === "integerPair"
					? count > 2
					: kind !== "numbers" && kind !== "lengths" && count % 2 !== 0)
	) {
		return null;
	}
	return kind === "arguments" || output.length < value.length ? output : value;
};

/**
 * Shorten transform spelling and redundant arguments without folding functions.
 * A set precision arrives two places finer, for coefficients, than for coordinates.
 * @param {string} value decoded SVG transform list
 * @returns {string | null} its compact spelling, or null for unsupported syntax
 */
const shortenSvgTransform = (value) => {
	const text = trimSvgValue(value);
	const functionName = /([a-zA-Z]+)[\t\n\r ]*\(/y;
	let position = 0;
	let output = "";
	let identity = "";
	do {
		functionName.lastIndex = position;
		const match = functionName.exec(text);
		if (match === null || SVG_TRANSFORM_ARGUMENTS[match[1]] === undefined) {
			return null;
		}
		let name = match[1];
		const close = text.indexOf(")", functionName.lastIndex);
		if (close === -1) return null;
		let argumentsText = shortenSvgNumericValue(
			text.slice(functionName.lastIndex, close),
			"arguments",
			SVG_TRANSFORM_ARGUMENTS[match[1]]
		);
		if (argumentsText === null) return null;
		let argumentsList = argumentsText.split(" ");
		if (S._svgPrecision !== -1 && position === 0) {
			// The first offsets and centers are coordinates; later ones scale with the list.
			const first = name === "matrix" ? 4 : name === "rotate" ? 1 : 0;
			const end =
				name === "matrix" || name === "rotate" || name === "translate"
					? argumentsList.length
					: 0;
			for (let index = first; index < end; index++) {
				argumentsList[index] = shortenSvgNumber(
					roundSvgDecimal(argumentsList[index], S._svgPrecision - 2)
				);
			}
			argumentsText = argumentsList.join(" ");
		}
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
			name === "matrix" &&
			SVG_ZERO_NUMBER.test(argumentsList[1]) &&
			SVG_ZERO_NUMBER.test(argumentsList[2])
		) {
			if (argumentsList[0] === "1" && argumentsList[3] === "1") {
				name = "translate";
				argumentsList = argumentsList.slice(4);
			} else if (
				SVG_ZERO_NUMBER.test(argumentsList[4]) &&
				SVG_ZERO_NUMBER.test(argumentsList[5])
			) {
				name = "scale";
				argumentsList = [argumentsList[0], argumentsList[3]];
			}
			argumentsText = argumentsList.join(" ");
		}
		if (
			(name === "translate" &&
				argumentsList.length === 2 &&
				SVG_ZERO_NUMBER.test(argumentsList[1])) ||
			(name === "scale" &&
				argumentsList.length === 2 &&
				argumentsList[0] === argumentsList[1]) ||
			(name === "rotate" &&
				argumentsList.length === 3 &&
				SVG_ZERO_NUMBER.test(argumentsList[1]) &&
				SVG_ZERO_NUMBER.test(argumentsList[2]))
		) {
			argumentsText = argumentsList[0];
		}
		const transform = `${name}(${argumentsText})`;
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0 &&
			(name === "scale"
				? argumentsText === "1"
				: name === "rotate"
					? SVG_ZERO_NUMBER.test(argumentsList[0])
					: name !== "matrix" && SVG_ZERO_NUMBER.test(argumentsText))
		) {
			// Keep one identity when all functions are identities: presence can matter.
			// No angle turns about any center, since cos 0 and sin 0 are exact.
			const shortest = name === "rotate" ? "rotate(0)" : transform;
			if (identity === "" || shortest.length < identity.length) {
				identity = shortest;
			}
		} else {
			output += (output === "" ? "" : " ") + transform;
		}
		position = close + 1;
		if (position === text.length) break;
		while (isXmlWhitespace(text.charCodeAt(position))) position++;
		if (text.charAt(position) === ",") {
			position++;
			while (isXmlWhitespace(text.charCodeAt(position))) position++;
		}
		if (position === text.length) return null;
	} while (position < text.length);
	if (output === "") output = identity;
	if ((S._minifyOptions & MINIFY_SHORTEN_SVG_TRANSFORM_FUNCTIONS) !== 0) {
		let previous;
		/**
		 * @param {string} match an exact identity function
		 * @returns {string} an empty replacement, retaining a fallback identity
		 */
		const omitIdentity = (match) => {
			const transform = match.trim();
			if (identity === "" || transform.length < identity.length) {
				identity = transform;
			}
			return "";
		};
		do {
			previous = output;
			output = output.replace(
				/^(translate|scale)\(([^()]*)\) \1\(([^()]*)\)/,
				/**
				 * @param {string} original two same-name calls
				 * @param {string} name the function, `translate` or `scale`
				 * @param {string} left the first call's arguments
				 * @param {string} right the second call's arguments
				 * @returns {string} the one call they make, or the original
				 */
				(original, name, left, right) => {
					const a = left.split(" ");
					const b = right.split(" ");
					/** @type {string[]} */
					const result = [];
					for (let axis = 0; axis < 2; axis++) {
						const x = exactSvgPathCoordinate(
							a[axis] === undefined ? (name === "scale" ? a[0] : "0") : a[axis]
						);
						const y = exactSvgPathCoordinate(
							b[axis] === undefined ? (name === "scale" ? b[0] : "0") : b[axis]
						);
						if (
							x === null ||
							y === null ||
							(name === "scale" &&
								(!Number.isInteger(Math.log2(Math.abs(x))) ||
									!Number.isInteger(Math.log2(Math.abs(y)))))
						) {
							return original;
						}
						const value = name === "scale" ? x * y : x + y;
						if (Math.abs(value) > 1000000) {
							return original;
						}
						result.push(shortenSvgNumber(String(value)));
					}
					const argumentsText = (
						name === "scale" ? result[0] === result[1] : result[1] === "0"
					)
						? result[0]
						: result.join(" ");
					const folded = `${name}(${argumentsText})`;
					return folded;
				}
			);
			// SVG defines `rotate(a x y)` as this very list, so the rewrite does no arithmetic.
			output = output.replace(
				/(^| )translate\(([^ ()]+)(?: ([^ ()]+))?\) rotate\(([^ ()]+)\) translate\(([^ ()]+)(?: ([^ ()]+))?\)(?= |$)/g,
				/**
				 * @param {string} original a translation, a rotation and a translation back
				 * @param {string} lead the separator before the list
				 * @param {string} x the center's x
				 * @param {string | undefined} y the center's y, or undefined for 0
				 * @param {string} angle the rotation's angle
				 * @param {string} backX the x translated back
				 * @param {string | undefined} backY the y translated back, or undefined for 0
				 * @returns {string} the rotation about that center, or the original
				 */
				(
					original,
					lead,
					x,
					// eslint-disable-next-line default-param-last
					y = "0",
					angle,
					backX,
					backY = "0"
				) =>
					Number(backX) === -Number(x) && Number(backY) === -Number(y)
						? `${lead}rotate(${angle} ${x} ${y})`
						: original
			);
			output = output
				.replace(/(?:^| )(?:scale\(1\)|translate\(0\))(?= |$)/g, omitIdentity)
				.trim();
		} while (output !== previous);
		if (output === "") output = identity;
	}
	if ((S._minifyOptions & MINIFY_CONVERT_SVG_TRANSFORMS) !== 0) {
		const converted = convertSvgTransform(output);
		if (converted !== null && converted.length < output.length) {
			output = converted;
		}
	}
	return output.length < value.length ? output : value;
};

/**
 * Multiply two SVG transform matrices, the second applied first.
 * @param {number[]} m the outer matrix `a b c d e f`
 * @param {number[]} n the inner matrix
 * @returns {number[]} their product
 */
const multiplySvgMatrices = (m, n) => [
	m[0] * n[0] + m[2] * n[1],
	m[1] * n[0] + m[3] * n[1],
	m[0] * n[2] + m[2] * n[3],
	m[1] * n[2] + m[3] * n[3],
	m[0] * n[4] + m[2] * n[5] + m[4],
	m[1] * n[4] + m[3] * n[5] + m[5]
];

/**
 * The matrix of one SVG transform function.
 * @param {string} name the function
 * @param {number[]} values its arguments
 * @returns {number[]} its matrix `a b c d e f`
 */
const svgTransformMatrix = (name, values) => {
	const radians = (values[0] * Math.PI) / 180;
	switch (name) {
		case "matrix":
			return values;
		case "translate":
			return [1, 0, 0, 1, values[0], values.length > 1 ? values[1] : 0];
		case "scale":
			return [values[0], 0, 0, values.length > 1 ? values[1] : values[0], 0, 0];
		case "rotate": {
			const rotation = [
				Math.cos(radians),
				Math.sin(radians),
				-Math.sin(radians),
				Math.cos(radians),
				0,
				0
			];
			if (values.length === 1) return rotation;
			return multiplySvgMatrices(
				multiplySvgMatrices([1, 0, 0, 1, values[1], values[2]], rotation),
				[1, 0, 0, 1, -values[1], -values[2]]
			);
		}
		case "skewX":
			return [1, 0, Math.tan(radians), 1, 0, 0];
		default:
			return [1, Math.tan(radians), 0, 1, 0, 0];
	}
};

/**
 * Compose a transform list the shortener accepts into one matrix.
 * @param {string} list the transform list
 * @returns {number[] | null} its matrix `a b c d e f`, or null where an argument does not read
 */
const composeSvgTransform = (list) => {
	const call = /([a-zA-Z]+)[\t\n\r ]*\(([^()]*)\)/g;
	let composed = [1, 0, 0, 1, 0, 0];
	let match;
	while ((match = call.exec(list)) !== null) {
		// The shortener packs signs, so arguments are read as numbers, not split.
		const values = (
			match[2].match(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g) || []
		).map(Number);
		if (values.some((one) => !Number.isFinite(one))) return null;
		composed = multiplySvgMatrices(
			composed,
			svgTransformMatrix(match[1], values)
		);
	}
	return composed;
};

/**
 * Recompose a shortened transform list as the shortest list within the precision.
 * A candidate stays only when its own matrix matches the list's to that precision.
 * @param {string} value a compact transform list, its functions separated by spaces
 * @returns {string | null} a shorter spelling, or null when none fits
 */
const convertSvgTransform = (value) => {
	// The shortener raised the precision by two for coefficients; coordinates use it as set.
	const places = S._svgPrecision === -1 ? 3 : S._svgPrecision - 2;
	const compose = composeSvgTransform;
	const composed = compose(value);
	if (composed === null || composed.some((one) => !(Math.abs(one) < 1e15))) {
		return null;
	}
	// The rotation rounded to its own places, as asked, and only it: the rest is checked.
	const turn = Math.atan2(composed[1], composed[0]);
	const shift =
		S._svgAnglePrecision === -1
			? 0
			: (Number(((turn * 180) / Math.PI).toFixed(S._svgAnglePrecision)) *
					Math.PI) /
					180 -
				turn;
	const matrix = [
		Math.cos(shift) * composed[0] - Math.sin(shift) * composed[1],
		Math.sin(shift) * composed[0] + Math.cos(shift) * composed[1],
		Math.cos(shift) * composed[2] - Math.sin(shift) * composed[3],
		Math.sin(shift) * composed[2] + Math.cos(shift) * composed[3],
		composed[4],
		composed[5]
	];
	const [a, b, c, d, e, f] = matrix;
	// Coefficients keep two more places, but none past what the source's matrices spell.
	let spelled = 0;
	for (const call of value.match(/matrix\([^()]*\)/g) || []) {
		for (const number of call.match(/\.\d+/g) || []) {
			spelled = Math.max(spelled, number.length - 1);
		}
	}
	const factors = spelled === 0 ? places + 2 : Math.min(places + 2, spelled);
	/**
	 * @param {number} one a coordinate, factor or angle
	 * @param {number} digits decimal places
	 * @returns {string} its rounded spelling
	 */
	const round = (one, digits) =>
		shortenSvgNumber(
			roundSvgDecimal(String(Number(one.toFixed(digits))), digits)
		);
	/**
	 * @param {number} factor a scale factor
	 * @returns {string[]} its spellings, coarser ones too; the check decides
	 */
	const spellings = (factor) => [
		...new Set([
			round(factor, factors),
			round(factor, places),
			factor < 0 ? "-1" : "1"
		])
	];
	/** @type {Set<string>} */
	const candidates = new Set([
		`matrix(${[a, b, c, d].map((one) => round(one, factors)).join(" ")} ${round(
			e,
			places
		)} ${round(f, places)})`
	]);
	const translation =
		round(e, places) === "0" && round(f, places) === "0"
			? ""
			: `translate(${round(e, places)}${
					round(f, places) === "0" ? "" : ` ${round(f, places)}`
				})`;
	const columnAngle = (Math.atan2(b, a) * 180) / Math.PI;
	const rowAngle = (Math.atan2(-c, d) * 180) / Math.PI;
	// The angles either column lies at, none, and the right angle nearest each.
	const angles = new Set(["0"]);
	/**
	 * @param {number} angle an angle in degrees
	 * @returns {string[]} its spellings to two places coarser; the check decides
	 */
	const degrees = (angle) => [
		...new Set(
			[places, places - 1, places - 2]
				.filter((digits) => digits >= 0)
				.map((digits) => round(angle, digits))
		)
	];
	for (const angle of [columnAngle, rowAngle]) {
		for (const spelling of degrees(angle)) angles.add(spelling);
		angles.add(String(Math.round(angle / 90) * 90));
	}
	for (const spelledAngle of angles) {
		const angle = Number(spelledAngle);
		const cosine = Math.cos((angle * Math.PI) / 180);
		const sine = Math.sin((angle * Math.PI) / 180);
		// What remains once the rotation is taken back: `n0 n2 / n1 n3`.
		const n0 = cosine * a + sine * b;
		const n1 = cosine * b - sine * a;
		const n2 = cosine * c + sine * d;
		const n3 = cosine * d - sine * c;
		/** @type {string[]} */
		const tails = [];
		for (const [
			skew,
			shear,
			x,
			y
		] of /** @type {[string, number, number, number][]} */ ([
			["", 0, n0, n3],
			[
				"skewX",
				n3 === 0 ? Number.NaN : (Math.atan(n2 / n3) * 180) / Math.PI,
				n0,
				n3
			],
			[
				"skewY",
				n0 === 0 ? Number.NaN : (Math.atan(n1 / n0) * 180) / Math.PI,
				n0,
				n3
			]
		])) {
			if (!Number.isFinite(shear)) continue;
			for (const sheared of skew === "" ? [""] : degrees(shear)) {
				const lead = skew === "" ? "" : `${skew}(${sheared})`;
				for (const sx of spellings(x)) {
					for (const sy of spellings(y)) {
						const scaled =
							sx === sy
								? sx === "1"
									? ""
									: `scale(${sx})`
								: `scale(${sx} ${sy})`;
						tails.push(`${lead}${scaled}`);
					}
				}
			}
		}
		for (const tail of tails) {
			if (spelledAngle === "0") {
				candidates.add(`${translation}${tail}` || "scale(1)");
				continue;
			}
			candidates.add(`${translation}rotate(${spelledAngle})${tail}`);
			const determinant = 2 - 2 * cosine;
			if (determinant > 1e-9 && translation !== "") {
				const x = ((1 - cosine) * e - sine * f) / determinant;
				const y = (sine * e + (1 - cosine) * f) / determinant;
				candidates.add(
					`rotate(${spelledAngle} ${round(x, places)} ${round(
						y,
						places
					)})${tail}`
				);
			}
		}
	}
	const coordinates = 10 ** -places;
	// Half a unit of what the source spells, as rounding it would, and never past a coordinate unit.
	const coefficients = Math.min(10 ** -factors / 2, coordinates);
	/** @type {string | null} */
	let best = null;
	for (const candidate of candidates) {
		if (best !== null && candidate.length >= best.length) continue;
		const recomposed = compose(candidate);
		if (
			recomposed !== null &&
			recomposed.every((one, index) =>
				index < 4
					? Math.abs(one - matrix[index]) <= coefficients
					: Math.abs(one - matrix[index]) <= 2 * coordinates
			)
		) {
			best = candidate;
		}
	}
	return best;
};

/**
 * Read only bounded eighths, whose sums and differences remain exact in float32.
 * @param {string} value normalized coordinate spelling, or empty when unknown
 * @returns {number | null} its exact coordinate, or null outside the supported range
 */
const exactSvgPathCoordinate = (value) =>
	value !== "-0" &&
	/^[-+]?(?:\d+|\d*\.(?:125|25|375|5|625|75|875))$/.test(value) &&
	Math.abs(Number(value)) <= 1000000
		? Number(value)
		: null;

/**
 * Resolve a control only within the exact coordinate domain.
 * @param {string} value its spelling
 * @param {string} origin its axis origin
 * @param {boolean} absolute whether it is already absolute
 * @returns {string} the absolute spelling, or empty when unknown
 */
const absoluteSvgCoordinate = (value, origin, absolute) => {
	if (absolute) return value;
	const offset = exactSvgPathCoordinate(value);
	const start = exactSvgPathCoordinate(origin);
	return offset !== null &&
		start !== null &&
		Math.abs(start + offset) <= 1000000
		? String(start + offset)
		: "";
};

/**
 * Check reflected controls only where all intermediate values are exact floats.
 * @param {string} current the endpoint
 * @param {string} control the previous control
 * @param {string} next the next control
 * @param {boolean} absolute whether next is absolute
 * @returns {boolean} whether the reflection is exact
 */
const matchesSvgReflectedControl = (current, control, next, absolute) => {
	const endpoint = exactSvgPathCoordinate(current);
	const previous = exactSvgPathCoordinate(control);
	const target = exactSvgPathCoordinate(next);
	return (
		endpoint !== null &&
		previous !== null &&
		target !== null &&
		(absolute ? 2 * endpoint : endpoint) - previous === target
	);
};

/**
 * Retain an implicit quadratic control only within the exact coordinate domain.
 * @param {string} current the endpoint
 * @param {string} control the previous control
 * @returns {string} its reflected spelling, or empty when unknown
 */
const reflectedSvgControl = (current, control) => {
	const endpoint = exactSvgPathCoordinate(current);
	const previous = exactSvgPathCoordinate(control);
	return endpoint !== null &&
		previous !== null &&
		Math.abs(2 * endpoint - previous) <= 1000000
		? String(2 * endpoint - previous)
		: "";
};

// Blink's float32 tenth, which each decimal digit it reads is scaled by.
const SVG_FLOAT_TENTH = Math.fround(0.1);
// What `readSvgDecimal` last read: its exact digits at a decimal scale, or NaN
// digits outside safe integers, and the float32 Blink and Gecko each parse it to.
let svgDecimalMantissa = 0;
let svgDecimalScale = 0;
let svgBlinkFloat = 0;
let svgGeckoFloat = 0;
const svgFloatBits = new Float32Array(1);
// eslint-disable-next-line unicorn/no-unsafe-buffer-conversion
const svgFloatWords = new Uint32Array(svgFloatBits.buffer);
// The current point, the subpath start, then the last cubic control: Blink x, y
// and Gecko x, y floats; and the exact x digits, x scale, y digits and y scale.
const svgPathOrigins = new Float32Array(12);
const svgPathDecimals = new Float64Array(8);
// Each argument of the segment being read: its digits, scale, Blink and Gecko floats.
const svgPathArguments = new Float64Array(28);
// The rebase under way: its spellings, and each one's exact digits and scale.
/** @type {string[]} */
const svgRebasedArguments = [];
const svgRebasedDecimals = new Float64Array(14);

/**
 * Read a shortened SVG number's exact digits and the float32 each engine parses it to.
 * Blink and WebKit sum float32 digits; Gecko rounds correctly, so a value its direct and double rounding could split reads as NaN.
 * @param {string} value a shortened SVG number
 * @returns {boolean} whether its digits fit a safe integer, which exponent notation never does
 */
const readSvgDecimal = (value) => {
	const sign = value.charCodeAt(0) === 45 ? -1 : 1;
	const start = sign === -1 || value.charCodeAt(0) === 43 ? 1 : 0;
	let mantissa = 0;
	let integer = 0;
	let decimal = 0;
	let fraction = 1;
	let dot = -1;
	for (let i = start; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (code === 46 && dot === -1) {
			dot = i;
			integer = mantissa;
			continue;
		}
		const digit = code - 48;
		if (digit < 0 || digit > 9) {
			svgBlinkFloat = svgGeckoFloat = svgDecimalMantissa = Number.NaN;
			return false;
		}
		mantissa = mantissa * 10 + digit;
		if (dot !== -1) {
			fraction = Math.fround(fraction * SVG_FLOAT_TENTH);
			decimal = Math.fround(decimal + Math.fround(digit * fraction));
		}
	}
	if (dot === -1) {
		dot = value.length;
		integer = mantissa;
	}
	svgDecimalScale = value.length - dot - (dot < value.length ? 1 : 0);
	if (!Number.isSafeInteger(mantissa) || svgDecimalScale > 22) {
		svgBlinkFloat = svgGeckoFloat = svgDecimalMantissa = Number.NaN;
		return false;
	}
	// Blink sums integer digits right to left in float32, exactly below 2^24.
	if (integer >= 16777216) {
		integer = 0;
		let multiplier = 1;
		for (let i = dot - 1; i >= start; i--) {
			integer = Math.fround(
				integer + Math.fround(multiplier * (value.charCodeAt(i) - 48))
			);
			multiplier = Math.fround(multiplier * 10);
		}
	}
	svgDecimalMantissa = sign * mantissa;
	svgBlinkFloat = sign * Math.fround(integer + decimal);
	svgGeckoFloat = svgGeckoFloatOf(svgDecimalMantissa, svgDecimalScale);
	return true;
};

/**
 * Round exact decimal digits to float32 as Gecko does.
 * @param {number} mantissa a safe integer
 * @param {number} scale its decimal scale, at most 22
 * @returns {number} the float32, or NaN where direct and double rounding could disagree
 */
const svgGeckoFloatOf = (mantissa, scale) => {
	let power = 1;
	for (let i = 0; i < scale; i++) power *= 10;
	// An exact quotient of two exact doubles is the correctly rounded decimal.
	const number = mantissa / power;
	const rounded = Math.fround(number);
	if (rounded === number) return rounded;
	svgFloatBits[0] = rounded;
	svgFloatWords[0] += number > rounded === rounded > 0 ? 1 : -1;
	const middle = (rounded + svgFloatBits[0]) / 2;
	return Math.abs(number - middle) <= Math.abs(number) * Number.EPSILON
		? Number.NaN
		: rounded;
};

/**
 * Keep what `readSvgDecimal` reads of a segment's argument for its rebase and endpoint.
 * @param {number} index the argument's position in its segment
 * @param {string} value its shortened spelling
 * @returns {void}
 */
const readSvgPathArgument = (index, value) => {
	readSvgDecimal(value);
	svgPathArguments[index * 4] = svgDecimalMantissa;
	svgPathArguments[index * 4 + 1] = svgDecimalScale;
	svgPathArguments[index * 4 + 2] = svgBlinkFloat;
	svgPathArguments[index * 4 + 3] = svgGeckoFloat;
};

/**
 * Add two exact decimals at the larger of their scales.
 * @param {number} leftMantissa the first one's digits
 * @param {number} leftScale its decimal scale
 * @param {number} rightMantissa the second one's digits
 * @param {number} rightScale its decimal scale
 * @returns {number} the sum's digits at the larger scale, or NaN outside safe integers
 */
const sumSvgDecimals = (leftMantissa, leftScale, rightMantissa, rightScale) => {
	let left = leftMantissa;
	let right = rightMantissa;
	for (let scale = leftScale; scale < rightScale; scale++) left *= 10;
	for (let scale = rightScale; scale < leftScale; scale++) right *= 10;
	const sum = left + right;
	return Number.isSafeInteger(left) &&
		Number.isSafeInteger(right) &&
		Number.isSafeInteger(sum)
		? sum
		: Number.NaN;
};

/**
 * Count the characters `formatSvgDecimal` spells exact decimal digits with.
 * @param {number} mantissa a safe integer
 * @param {number} scale its decimal scale
 * @returns {number} the spelling's length
 */
const svgDecimalLength = (mantissa, scale) => {
	let magnitude = Math.abs(mantissa);
	while (scale > 0 && magnitude % 10 === 0) {
		magnitude /= 10;
		scale--;
	}
	let digits = 1;
	while (magnitude >= 10) {
		magnitude = Math.floor(magnitude / 10);
		digits++;
	}
	return (
		(mantissa < 0 ? 1 : 0) +
		(scale === 0 ? digits : (digits > scale ? digits - scale : 0) + 1 + scale)
	);
};

/**
 * Spell exact decimal digits as the shortest plain SVG number.
 * @param {number} mantissa a safe integer
 * @param {number} scale its decimal scale
 * @returns {string} the shortened spelling
 */
const formatSvgDecimal = (mantissa, scale) => {
	while (scale > 0 && mantissa % 10 === 0) {
		mantissa /= 10;
		scale--;
	}
	if (scale === 0) return String(mantissa);
	const digits = String(Math.abs(mantissa));
	const split = digits.length - scale;
	const body =
		split > 0
			? `${digits.slice(0, split)}.${digits.slice(split)}`
			: `.${"0".repeat(-split)}${digits}`;
	return mantissa < 0 ? `-${body}` : body;
};

/**
 * Move one axis of the tracked current point by a segment's endpoint.
 * @param {number} axis 0 for x, 1 for y
 * @param {number} index the endpoint coordinate's argument position
 * @param {boolean} absolute whether it is absolute
 * @returns {void}
 */
const advanceSvgPathOrigin = (axis, index, absolute) => {
	const mantissa = svgPathArguments[index * 4];
	const scale = svgPathArguments[index * 4 + 1];
	svgPathDecimals[axis * 2] = absolute
		? mantissa
		: sumSvgDecimals(
				svgPathDecimals[axis * 2],
				svgPathDecimals[axis * 2 + 1],
				mantissa,
				scale
			);
	svgPathDecimals[axis * 2 + 1] = absolute
		? scale
		: Math.max(svgPathDecimals[axis * 2 + 1], scale);
	svgPathOrigins[axis] = absolute
		? svgPathArguments[index * 4 + 2]
		: svgPathOrigins[axis] + svgPathArguments[index * 4 + 2];
	svgPathOrigins[axis + 2] = absolute
		? svgPathArguments[index * 4 + 3]
		: svgPathOrigins[axis + 2] + svgPathArguments[index * 4 + 3];
};

/**
 * Whether WebKit's quadratic-to-cubic steps stay exact in float32 around a value.
 * @param {number} value a float32 coordinate
 * @returns {boolean} whether it is a multiple of 1/8 no larger than 2^17
 */
const isExactSvgQuadraticValue = (value) =>
	Number.isInteger(value * 8) && Math.abs(value) <= 131072;

/**
 * Whether a tracked quadratic control is known and a small eighth.
 * @param {string} value its absolute spelling, or empty when unknown
 * @returns {boolean} whether WebKit reflects it exactly
 */
const isExactSvgQuadraticControl = (value) => {
	const control = exactSvgPathCoordinate(value);
	return control !== null && isExactSvgQuadraticValue(control);
};

/**
 * Whether a cubic's first control is the point every engine reflects for an `S`.
 * WebKit and Gecko take twice the current point less the last control; Blink adds their difference, rounding between.
 * @param {boolean} afterCubic whether a cubic segment came just before
 * @param {boolean} absolute whether the control is absolute
 * @returns {boolean} whether `S` reads the same control in both float models
 */
const reflectsSvgPathControl = (afterCubic, absolute) => {
	for (let model = 0; model < 2; model++) {
		for (let axis = 0; axis < 2; axis++) {
			const origin = svgPathOrigins[model * 2 + axis];
			const previous = svgPathOrigins[8 + model * 2 + axis];
			const value = svgPathArguments[axis * 4 + 2 + model];
			const control = absolute ? value : Math.fround(origin + value);
			if (
				afterCubic
					? control !== Math.fround(2 * origin - previous) ||
						control !== Math.fround(origin + Math.fround(origin - previous))
					: control !== origin
			) {
				return false;
			}
		}
	}
	return true;
};

/**
 * Keep a cubic's second control, which the next `S` reflects, in both float models.
 * @param {number} index the control's argument position
 * @param {boolean} absolute whether it is absolute
 * @returns {void}
 */
const advanceSvgPathControl = (index, absolute) => {
	for (let model = 0; model < 2; model++) {
		for (let axis = 0; axis < 2; axis++) {
			const value = svgPathArguments[(index + axis) * 4 + 2 + model];
			svgPathOrigins[8 + model * 2 + axis] = absolute
				? value
				: svgPathOrigins[model * 2 + axis] + value;
		}
	}
};

/**
 * Rebase decimals where both engines' floats give every point the source gives.
 * Engines accumulate relative points in float32, so exact decimals alone can drift.
 * @param {string} command an uppercase path command
 * @param {string[]} argumentsList its shortened arguments
 * @param {boolean} absolute whether authored arguments are absolute
 * @param {number} first the argument position the list starts at
 * @param {boolean} exactControl whether the control a smooth quadratic reflects is a small eighth
 * @returns {string[] | null} rebased arguments, or null where a reading would change
 */
const rebaseSvgPathDecimals = (
	command,
	argumentsList,
	absolute,
	first,
	exactControl
) => {
	// WebKit turns quadratics into cubics with different float steps per case,
	// which agree only while every value stays exact.
	const quadratic = command === "Q" || command === "T";
	if (
		quadratic &&
		!(
			(command === "Q" || exactControl) &&
			isExactSvgQuadraticValue(svgPathOrigins[0]) &&
			isExactSvgQuadraticValue(svgPathOrigins[1])
		)
	) {
		return null;
	}
	const rebased = svgRebasedArguments;
	rebased.length = 0;
	const start = command === "A" ? 5 : 0;
	let authored = 0;
	let written = 0;
	let zero = false;
	for (let i = 0; i < argumentsList.length; i++) {
		authored += argumentsList[i].length;
		if (i < start) {
			rebased.push(argumentsList[i]);
			written += argumentsList[i].length;
			continue;
		}
		const axis =
			command === "V" || (command !== "H" && (i - start) % 2 !== 0) ? 1 : 0;
		const reading = (first + i) * 4;
		const originScale = svgPathDecimals[axis * 2 + 1];
		const scale = Math.max(svgPathArguments[reading + 1], originScale);
		const mantissa = sumSvgDecimals(
			svgPathArguments[reading],
			svgPathArguments[reading + 1],
			absolute ? -svgPathDecimals[axis * 2] : svgPathDecimals[axis * 2],
			originScale
		);
		if (Number.isNaN(mantissa) || scale > 22) return null;
		svgRebasedDecimals[i * 2] = mantissa;
		svgRebasedDecimals[i * 2 + 1] = scale;
		zero = zero || mantissa === 0;
		written += svgDecimalLength(mantissa, scale);
	}
	// Separators move at most one character per argument, so skip what the caller rejects.
	if (
		!(zero && command === "L") &&
		written > authored + argumentsList.length + (absolute ? 2 : -4)
	) {
		return null;
	}
	for (let i = start; i < argumentsList.length; i++) {
		const axis =
			command === "V" || (command !== "H" && (i - start) % 2 !== 0) ? 1 : 0;
		const reading = (first + i) * 4;
		rebased.push(
			formatSvgDecimal(svgRebasedDecimals[i * 2], svgRebasedDecimals[i * 2 + 1])
		);
		const geckoOrigin = svgPathOrigins[axis + 2];
		const gecko = svgPathArguments[reading + 3];
		const geckoValue = svgGeckoFloatOf(
			svgRebasedDecimals[i * 2],
			svgRebasedDecimals[i * 2 + 1]
		);
		if (
			quadratic &&
			!(isExactSvgQuadraticValue(gecko) && isExactSvgQuadraticValue(geckoValue))
		) {
			return null;
		}
		if (
			(absolute ? gecko : Math.fround(geckoOrigin + gecko)) !==
			(absolute ? Math.fround(geckoOrigin + geckoValue) : geckoValue)
		) {
			return null;
		}
		readSvgDecimal(rebased[i]);
		const blinkOrigin = svgPathOrigins[axis];
		const blink = svgPathArguments[reading + 2];
		if (
			(absolute ? blink : Math.fround(blinkOrigin + blink)) !==
			(absolute ? Math.fround(blinkOrigin + svgBlinkFloat) : svgBlinkFloat)
		) {
			return null;
		}
	}
	// A zero-length arc is a line in WebKit only while its relative offsets are zero,
	// and Chromium orients its markers differently once rebased.
	if (command === "A") {
		for (let model = 2; model < 4; model++) {
			let coincident = true;
			for (let axis = 0; axis < 2; axis++) {
				const origin = svgPathOrigins[axis + (model - 2) * 2];
				const offset = svgPathArguments[(first + 5 + axis) * 4 + model];
				const point = absolute ? offset : Math.fround(origin + offset);
				coincident = coincident && point === origin;
			}
			if (coincident) return null;
		}
	}
	return rebased;
};

/**
 * Compact SVG path spelling without rounding or changing its segments.
 * @param {string} value decoded SVG path data
 * @param {boolean=} strict take a relative or absolute spelling only where it is shorter
 * @param {boolean=} retry retry strictly where relative runs outgrow the value, else keep them
 * @returns {string | null} its compact spelling, or null for unsupported syntax
 */
const shortenSvgPath = (value, strict = false, retry = true) => {
	if (S._svgPrecision !== -1) {
		const precision = S._svgPrecision;
		const rounded = roundSvgPath(value, precision);
		// The exact shortener spells the rounded points, relative only where every
		// engine's float32 sums land on them; data rounding cannot keep stays exact.
		S._svgPrecision = -1;
		try {
			// Rounded data is already packed: its runs are kept, measured against the source.
			const exact =
				rounded === null
					? shortenSvgPath(value)
					: shortenSvgPath(rounded, false, false);
			const result = exact === null ? rounded : exact;
			// Runs kept for compression can outgrow the source; then it is only shortened.
			if (result !== null && result.length > value.length) {
				const plain = shortenSvgPath(value);
				if (plain !== null && plain.length < result.length) return plain;
			}
			return result;
		} finally {
			S._svgPrecision = precision;
		}
	}
	const text = trimSvgValue(value);
	const number = /[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?/y;
	let position = 0;
	let command = "";
	let count = 0;
	let arity = 0;
	let output = "";
	let implicitCommand = "";
	let previousToken = "";
	let afterFlag = false;
	let absolute = false;
	let currentX = "0";
	let currentY = "0";
	let subpathX = "";
	let subpathY = "";
	svgPathOrigins.fill(0);
	svgPathDecimals.fill(0);
	let previousCurve = "";
	let firstControlX = "";
	let controlX = "";
	let controlY = "";
	// Hold a segment's endpoint x until its y completes the pair.
	let pendingX = "";
	let segmentPrefix = "";
	let segmentImplicitCommand = "";
	let segmentPreviousToken = "";
	/** @type {string[]} */
	const segmentArguments = [];
	/**
	 * Write one argument, separated from the one before only where they would merge.
	 * @param {string} token a shortened number or arc flag
	 * @returns {void}
	 */
	const writeToken = (token) => {
		const separator =
			previousToken !== "" &&
			!afterFlag &&
			token.charAt(0) !== "-" &&
			token.charAt(0) !== "+" &&
			!(token.charAt(0) === "." && /[.eE]/.test(previousToken));
		output += (separator ? " " : "") + token;
		previousToken = token;
	};
	/**
	 * Write a command letter unless a bare argument already continues it.
	 * @param {string} letter the segment's command
	 * @returns {void}
	 */
	const writeCommand = (letter) => {
		if (letter !== implicitCommand) {
			output += letter;
			previousToken = "";
			afterFlag = false;
		}
		implicitCommand = letter === "M" ? "L" : letter === "m" ? "l" : letter;
	};
	while (position < text.length) {
		const letter = text.charAt(position);
		// SVG commands are ASCII; Unicode case folding also maps long s to "S".
		const upper =
			letter >= "a" && letter <= "z" ? letter.toUpperCase() : letter;
		if (SVG_PATH_ARGUMENTS[upper] !== undefined) {
			if (
				(command !== "" &&
					arity !== 0 &&
					(count === 0 || count % arity !== 0)) ||
				(command === "" && upper !== "M")
			) {
				return null;
			}
			segmentPrefix = output;
			segmentImplicitCommand = implicitCommand;
			segmentPreviousToken = previousToken;
			segmentArguments.length = 0;
			command = letter === "l" ? letter : upper;
			absolute = letter === upper;
			arity = Number(SVG_PATH_ARGUMENTS[upper]);
			count = 0;
			if (arity === 0) {
				currentX = subpathX;
				currentY = subpathY;
				svgPathOrigins.copyWithin(0, 4, 8);
				svgPathDecimals.copyWithin(0, 4, 8);
				previousCurve = "";
			}
			// Lines and explicit curves wait until their first coordinate pair is known.
			if (upper !== "L" && upper !== "C" && upper !== "Q") {
				if (arity === 0) implicitCommand = "";
				writeCommand(arity === 0 ? "z" : letter);
			}
			position++;
			while (isXmlWhitespace(text.charCodeAt(position))) position++;
			continue;
		}
		if (command === "" || arity === 0) return null;
		let token;
		const argument = count % arity;
		if (
			argument === 0 &&
			count !== 0 &&
			command !== "M" &&
			command !== "L" &&
			command !== "l" &&
			command !== "C" &&
			command !== "Q"
		) {
			writeCommand(absolute ? command : command.toLowerCase());
		}
		if (command === "A" && (argument === 3 || argument === 4)) {
			if (letter !== "0" && letter !== "1") return null;
			token = letter;
			position++;
		} else {
			number.lastIndex = position;
			const match = number.exec(text);
			if (
				match === null ||
				(command === "A" && argument < 2 && match[0].charAt(0) === "-")
			) {
				return null;
			}
			token = shortenSvgNumber(match[0]);
			position = number.lastIndex;
		}
		segmentArguments.push(token);
		if ((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) {
			readSvgPathArgument(argument, token);
		}
		if (arity > 1 && argument === arity - 2) pendingX = token;
		const lineCommand =
			command === "M" && count >= 2 ? (absolute ? "L" : "l") : command;
		if (command === "C" || command === "Q") {
			if (argument === 0) {
				firstControlX = token;
			} else if (argument === 1) {
				// Reflecting an existing control can overflow even when its digits match.
				const shorthand =
					(previousCurve !== command ||
						(matchesSvgReflectedControl(
							currentX,
							controlX,
							firstControlX,
							absolute
						) &&
							matchesSvgReflectedControl(
								currentY,
								controlY,
								token,
								absolute
							))) &&
					(previousCurve === command ||
						(absolute
							? firstControlX === currentX && token === currentY
							: SVG_ZERO_NUMBER.test(firstControlX) &&
								SVG_ZERO_NUMBER.test(token)));
				const smooth =
					shorthand ||
					(command === "C" &&
						(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
						reflectsSvgPathControl(previousCurve === "C", absolute));
				const letter = smooth ? (command === "C" ? "S" : "T") : command;
				writeCommand(absolute ? letter : letter.toLowerCase());
				if (!smooth) {
					writeToken(firstControlX);
					writeToken(token);
				}
			} else {
				writeToken(token);
			}
		} else if (lineCommand !== "l" && lineCommand !== "L") {
			writeToken(token);
		} else if (argument === 1) {
			if (
				lineCommand === "l"
					? SVG_ZERO_NUMBER.test(pendingX)
					: pendingX === currentX
			) {
				// A zero offset on one axis is exactly the other axis's own command.
				writeCommand(lineCommand === "l" ? "v" : "V");
				writeToken(token);
			} else if (
				lineCommand === "l" ? SVG_ZERO_NUMBER.test(token) : token === currentY
			) {
				writeCommand(lineCommand === "l" ? "h" : "H");
				writeToken(pendingX);
			} else {
				writeCommand(lineCommand);
				writeToken(pendingX);
				writeToken(token);
			}
		}
		if (argument === arity - 1) {
			if ((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) {
				const writtenCommand =
					command === "M" && count === 1
						? absolute
							? "M"
							: "m"
						: implicitCommand;
				const upperCommand = writtenCommand.toUpperCase();
				const argumentsList =
					(command === "C" && upperCommand === "S") ||
					(command === "Q" && upperCommand === "T")
						? segmentArguments.slice(2)
						: (lineCommand === "L" || lineCommand === "l") &&
							  upperCommand === "H"
							? [pendingX]
							: (lineCommand === "L" || lineCommand === "l") &&
								  upperCommand === "V"
								? [token]
								: segmentArguments;
				const rebased = rebaseSvgPathDecimals(
					upperCommand,
					argumentsList,
					absolute,
					argumentsList.length === segmentArguments.length
						? 0
						: argumentsList.length === 1
							? upperCommand === "V"
								? 1
								: 0
							: 2,
					previousCurve !== "Q" ||
						(isExactSvgQuadraticControl(controlX) &&
							isExactSvgQuadraticControl(controlY))
				);
				if (rebased !== null) {
					const original = output;
					const lastToken = previousToken;
					output = segmentPrefix;
					implicitCommand = segmentImplicitCommand;
					previousToken = segmentPreviousToken;
					const axis = absolute && upperCommand === "L" && rebased.indexOf("0");
					if (axis === 0 || axis === 1) {
						rebased.splice(axis, 1);
						// The gate proved the unchanged axis exact, so its absolute command is too.
						const kept = argumentsList[1 - axis];
						const shorter = kept.length + 2 < rebased[0].length;
						if (shorter) rebased[0] = kept;
						writeCommand(
							axis === 0 ? (shorter ? "V" : "v") : shorter ? "H" : "h"
						);
					} else {
						writeCommand(
							absolute ? writtenCommand.toLowerCase() : upperCommand
						);
					}
					for (let i = 0; i < rebased.length; i++) {
						writeToken(rebased[i]);
						afterFlag = upperCommand === "A" && (i === 3 || i === 4);
					}
					// Inside a relative run a relative spelling may cost two more characters,
					// which compress away; a small switch back to absolute repeats more.
					if (
						(absolute &&
							output.length >
								original.length +
									(segmentPrefix === "" || strict
										? -1
										: segmentImplicitCommand >= "a"
											? 2
											: 0)) ||
						(!absolute && output.length > original.length - (strict ? 1 : 4))
					) {
						output = original;
						implicitCommand =
							writtenCommand === "M"
								? "L"
								: writtenCommand === "m"
									? "l"
									: writtenCommand;
						previousToken = lastToken;
					}
				}
			}
			const controlIndex =
				command === "C" ? 2 : command === "Q" || command === "S" ? 0 : -1;
			controlX =
				command === "T"
					? previousCurve === "Q"
						? reflectedSvgControl(currentX, controlX)
						: currentX
					: controlIndex === -1
						? ""
						: absoluteSvgCoordinate(
								segmentArguments[controlIndex],
								currentX,
								absolute
							);
			controlY =
				command === "T"
					? previousCurve === "Q"
						? reflectedSvgControl(currentY, controlY)
						: currentY
					: controlIndex === -1
						? ""
						: absoluteSvgCoordinate(
								segmentArguments[controlIndex + 1],
								currentY,
								absolute
							);
			previousCurve =
				command === "C" || command === "S"
					? "C"
					: command === "Q" || command === "T"
						? "Q"
						: "";
			if ((S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0) {
				if (command === "C" || command === "S") {
					advanceSvgPathControl(command === "C" ? 2 : 0, absolute);
				}
				if (command !== "V") {
					advanceSvgPathOrigin(0, command === "H" ? 0 : arity - 2, absolute);
				}
				if (command !== "H") advanceSvgPathOrigin(1, arity - 1, absolute);
				if (command === "M" && count === 1) {
					svgPathOrigins.copyWithin(4, 0, 4);
					svgPathDecimals.copyWithin(4, 0, 4);
				}
			}
			// Accumulate only bounded eighths; every other relative endpoint stays unknown.
			if (!absolute) {
				if (command !== "V") {
					const origin = exactSvgPathCoordinate(currentX);
					const offset = exactSvgPathCoordinate(
						command === "H" ? token : pendingX
					);
					currentX =
						origin !== null &&
						offset !== null &&
						Math.abs(origin + offset) <= 1000000
							? shortenSvgNumber(String(origin + offset))
							: "";
				}
				if (command !== "H") {
					const origin = exactSvgPathCoordinate(currentY);
					const offset = exactSvgPathCoordinate(token);
					currentY =
						origin !== null &&
						offset !== null &&
						Math.abs(origin + offset) <= 1000000
							? shortenSvgNumber(String(origin + offset))
							: "";
				}
			} else if (command === "H") {
				currentX = token;
			} else if (command === "V") {
				currentY = token;
			} else {
				currentX = pendingX;
				currentY = token;
			}
			if (command === "M" && count === 1) {
				subpathX = currentX;
				subpathY = currentY;
			}
		}
		afterFlag = command === "A" && (argument === 3 || argument === 4);
		count++;
		if (count % arity === 0) {
			segmentPrefix = output;
			segmentImplicitCommand = implicitCommand;
			segmentPreviousToken = previousToken;
			segmentArguments.length = 0;
		}
		while (isXmlWhitespace(text.charCodeAt(position))) position++;
		if (text.charAt(position) === ",") {
			position++;
			while (isXmlWhitespace(text.charCodeAt(position))) position++;
			if (
				position === text.length ||
				SVG_PATH_ARGUMENTS[text.charAt(position).toUpperCase()] !== undefined
			) {
				return null;
			}
		}
	}
	if (command === "" || (arity !== 0 && (count === 0 || count % arity !== 0))) {
		return null;
	}
	if (output.length <= value.length || !retry) return output;
	// Relative runs that grew past the original can still hold shorter segments.
	const shortest = strict
		? value
		: /** @type {string} */ (shortenSvgPath(value, true));
	return shortest.length < value.length ? shortest : value;
};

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

// One number of SVG path or point data, read where the last left off.
// SVG 2 requires a digit after a decimal point.
const SVG_DATA_NUMBER_REGEXP =
	/[\t\n\f\r ]*,?[\t\n\f\r ]*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)/y;

/**
 * Return an element's case-sensitive XML local name.
 * @param {HtmlNodeRef} node the element
 * @returns {string} its local name
 */
const svgLocalName = (node) => {
	const name = tagNameOf(node);
	return name.slice(name.indexOf(":") + 1);
};

/**
 * Whether an XML element is in a namespace that styles with CSS, read off the
 * `xmlns` declarations in scope for its prefix (Namespaces in XML §6.2).
 * @param {HtmlElement} node the element
 * @param {boolean=} svgOnly restrict the check to SVG elements
 * @returns {boolean} true for an SVG or XHTML element
 */
const xmlElementIsStyled = (node, svgOnly = false) => {
	const name = tagNameOf(node);
	const colon = name.indexOf(":");
	const declaration = colon === -1 ? "xmlns" : `xmlns:${name.slice(0, colon)}`;
	const namespace = xmlNamespaceInScope(node, declaration);
	if (namespace === null) return false;
	return svgOnly
		? namespace === "http://www.w3.org/2000/svg"
		: XML_STYLED_NAMESPACES.has(namespace);
};

// Per element and declaration, the namespace in scope: each asked once, as a
// deep tree asks it of every element above each one.
/** @type {Map<string, string | null>} */
const xmlNamespaceCache = new Map();

/**
 * The value of the nearest `xmlns` declaration of that name in scope.
 * @param {HtmlElement} node the element
 * @param {string} declaration `xmlns` or `xmlns:<prefix>`
 * @returns {string | null} the namespace, or null when none is declared
 */
const xmlNamespaceInScope = (node, declaration) => {
	if (xmlForeignCacheTree !== T._types || xmlForeignCacheInput !== S._input) {
		xmlForeignCache.clear();
		xmlNamespaceCache.clear();
		xmlForeignCacheTree = T._types;
		xmlForeignCacheInput = S._input;
	}
	/** @type {string[]} */
	const pending = [];
	/** @type {string | null} */
	let found = null;
	for (let n = node; n !== 0; n = T._parents[n]) {
		if (T._types[n] !== NodeType.Element) break;
		const key = `${n} ${declaration}`;
		const known = xmlNamespaceCache.get(key);
		if (known !== undefined) {
			found = known;
			break;
		}
		pending.push(key);
		let declared = false;
		const run = S._attrRuns === null ? undefined : S._attrRuns.get(n);
		const start = T._attrStarts[n];
		const count = run === undefined ? T._attrCounts[n] : run.length;
		for (let k = 0; k < count; k++) {
			const i = run === undefined ? start + k : run[k];
			if (T._attrNames[i] === declaration) {
				found = xmlAttributeValue(i);
				declared = true;
				break;
			}
		}
		if (declared) break;
	}
	for (const key of pending) xmlNamespaceCache.set(key, found);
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
		(xmlElementIsStyled(n) && !xmlElementIsStyled(n, true))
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
 * @param {HtmlElement} node an element
 * @returns {number} its `XML_*` flags, for it as an element above another
 */
const xmlForeignFlags = (node) => {
	// the columns are reused across parses, so the input names the tree too
	if (xmlForeignCacheTree !== T._types || xmlForeignCacheInput !== S._input) {
		xmlForeignCache.clear();
		xmlNamespaceCache.clear();
		xmlForeignCacheTree = T._types;
		xmlForeignCacheInput = S._input;
	}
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
 * An XML element's start tag: as written, or when minifying rebuilt with one
 * space between attributes and each value in its shortest well-formed spelling.
 * @param {HtmlPath} path positioned on the element
 * @param {boolean} minify whether minifying
 * @param {import("../util/printDoc").LayoutOptions=} options layout settings
 * @returns {string} the start tag, ending in `>` even for an empty element
 */
const xmlOpenTag = (path, minify, options = {}) => {
	const node = path.node;
	if (S._staleTags !== null) settleTag(node);
	if (!minify) {
		const source = getFormatStartTag()(openTagOf(path.node), true, options);

		// In `<a b=c/>` the `/` ends the unquoted value and closes nothing.
		if ((T._flags[node] & FLAG_SELF_CLOSING) !== 0) {
			return `${source.slice(0, -2)}>`;
		}
		return source;
	}
	let out = `<${tagNameOf(node)}`;
	const run = S._attrRuns === null ? undefined : S._attrRuns.get(node);
	const start = T._attrStarts[node];
	const count = run === undefined ? T._attrCounts[node] : run.length;
	const order =
		(S._minifyOptions & MINIFY_SORT_ATTRIBUTES) !== 0 && count > 1
			? sortedAttributes(path, count)
			: null;
	const rendering =
		S._renderEmbeddedSource !== undefined ||
		S._deferEmbeddedSource !== undefined;
	for (let index = 0; index < count; index++) {
		const k = order === null ? index : order[index];
		const i = run === undefined ? start + k : run[k];
		// A default the DTD supplies is the DTD's to keep supplying.
		if (T._attrNameStarts[i] === -1) continue;
		if (S._xmlRemovedAttributes !== null && S._xmlRemovedAttributes.has(i)) {
			continue;
		}
		let decoded =
			S._xmlShortenedNumbers !== null && S._xmlShortenedNumbers.has(i)
				? /** @type {string} */ (S._xmlShortenedNumbers.get(i))
				: xmlAttributeValue(i);
		// A DTD declaration can constrain the spelling, not only the geometry.
		const declared =
			S._xmlAttributeDeclarations === null
				? undefined
				: S._xmlAttributeDeclarations.get(tagNameOf(node));
		if (
			(S._minifyOptions & MINIFY_SHORTEN_SVG_PATH_DATA) !== 0 &&
			T._attrNames[i] === "d" &&
			svgLocalName(node) === "path" &&
			xmlElementIsStyled(node, true) &&
			(declared === undefined || !declared.has("d"))
		) {
			decoded = implySvgPathLines(decoded);
		}
		if (
			rendering &&
			T._attrNames[i] === "style" &&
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
		const name = T._attrNames[i];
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
		const attribute = ` ${T._attrNames[i]}=${writtenValue}`;
		out +=
			S._xmlColorAttributes !== null && S._xmlColorAttributes.has(i)
				? xmlColorAttribute(T._attrNames[i], decoded, attribute)
				: attribute;
	}
	return `${out}>`;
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
		(innerEmpty && namespaceOf(node) !== NS_HTML && spellsSelfClosing(open)) ||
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
			rangeAsciiCaseInsensitiveMatch(
				S._input,
				startOf(node) + 1,
				nameEndOf(node),
				name
			)
		) {
			return `</${name}>`;
		}
		return `</${asciiLowercase(closeTagOf(node).slice(2, -1)).trim() || name}>`;
	}
	const sourceClose = closeTagOf(node);
	return sourceClose === "" ? `</${name}>` : sourceClose;
};

/**
 * Whether a start tag's source sets the tokenizer's self-closing flag, which
 * closes a foreign element. Its spelling cannot tell: in `<math a=/>` the `/`
 * ends an unquoted value.
 * @param {string} open the start tag as the source wrote it
 * @returns {boolean} true when the tag is self-closing
 */
const spellsSelfClosing = (open) => {
	if (!open.endsWith("/>")) return false;
	let selfClosing = false;
	tokenize(open, 0, {
		openTag: (_input, _start, end, _nameStart, _nameEnd, flag) => {
			selfClosing = flag;
			return end;
		}
	});
	return selfClosing;
};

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
		S._printFromSource ||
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
		S._printFromSource ||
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
	const columns = T;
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
			/** @type {PrintContext} */ (tree._writer).options
		);
		tree._streamClose = `</${tagNameOf(path.node)}>`;
		return true;
	}
	const node = path.node;
	if (!minify && sourceIgnoredElement(path) !== undefined) return false;
	if (!minify && sourceCdataBody(path) !== undefined) return false;
	// Composed, so the contents its printer drops never stream out.
	if (minify && isRemovedSvgMetadata(node)) return false;
	// Folded into the `<style>` before it, which already printed its text, or
	// carrying nothing at all.
	if (
		minify &&
		((tree._absorbed !== null && tree._absorbed.has(node)) ||
			isRemovableEmptyElement(path, node))
	) {
		tree._streamOpen = "";
		tree._streamClose = "";
		return true;
	}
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
	const source = openTagSource(path);
	if (source.endsWith("/>")) return false;
	const tag =
		source === ""
			? source
			: minify
				? minifyOpenTag(path, source)
				: beautifyEmbeddedAttributes(path, source);
	if (minify && canOmitStartTag(path, name, node, source)) {
		tree._streamOpen = "";
		tree._streamClose = impliedCloseTag(path, name, node);
		// Held back as an implied one's is: whitespace printing first keeps it.
		if (opensImpliedShell(name)) {
			tree._streamCloseIfOpened = canOmitEndTag(path, name, node)
				? ""
				: `</${name}>`;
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
			tree._streamCloseIfOpened =
				minify && canOmitEndTag(path, name, node) ? "" : `</${name}>`;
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
			tree._streamClose =
				minify && canOmitEndTag(path, name, node) ? "" : `</${name}>`;
		}
		return true;
	}
	tree._streamOpen = tag;
	tree._streamClose = elementCloseTag(path, name, source, false, minify);
	return true;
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
		// An element the print drops writes no start tag, so it neither ends nor
		// keeps anything; counted, it moves a run whose printed form stays put.
		const dropped =
			(S._minifyOptions & MINIFY_REMOVE_EMPTY_ELEMENTS) !== 0 &&
			path.type(n) === NodeType.Element &&
			isRemovableEmptyElement(path, n);
		if (!dropped && path.type(n) === NodeType.Element) {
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
		const child = dropped ? 0 : firstChild(n);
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
		// Anything still open around it: the slice runs to where the source stopped,
		// so an end tag none of them was given cannot be invented after it.
		if (S._fosterOpenTail === null) S._fosterOpenTail = new Set();
		for (let a = holder; a !== 0; a = parentOf(a)) {
			S._fosterOpenTail.add(a);
			T._flags[a] |= FLAG_FOSTER_REGION;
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
 * and nothing else changed, so text kept as written still minifies the same
 * whichever way the source spelled a value.
 * @param {number} from start offset
 * @param {number} end end offset
 * @returns {string} the source, respelled
 */
const respellAttributes = (from, end) => {
	const input = S._input;
	const bare = S._transforms.normalizeAttributeQuotes;
	/** @type {number[]} */
	const tags = [];
	for (let n = 1; n <= T._nodeCount; n++) {
		if (
			T._types[n] === NodeType.Element &&
			T._attrCounts[n] !== 0 &&
			T._starts[n] >= from &&
			T._tagEnds[n] <= end &&
			hasSourceTag(n)
		) {
			tags.push(n);
		}
	}
	tags.sort((a, b) => T._starts[a] - T._starts[b]);
	let out = "";
	let read = from;
	for (const n of tags) {
		// A clone of a formatting element borrows its original's tag.
		if (T._starts[n] < read) continue;
		const tagEnd = T._tagEnds[n];
		const first = T._attrStarts[n];
		for (let a = first; a < first + T._attrCounts[n]; a++) {
			const nameStart = T._attrNameStarts[a];
			const valueStart = T._attrValueStarts[a];
			// One merged on from another tag, or written bare: nothing to respell.
			if (nameStart < read || nameStart > tagEnd || valueStart === -1) {
				continue;
			}
			const name = input.slice(nameStart, T._attrNameEnds[a]);
			const quote = input.charCodeAt(valueStart - 1);
			const quoted = quote === CC_QUOTATION_MARK || quote === CC_APOSTROPHE;
			const rawEnd = T._attrValueEnds[a];
			const valueEnd = rawEnd + (quoted ? 1 : 0);
			const rawValue = input.slice(valueStart, rawEnd);
			const decoded = rawValue.includes("&")
				? decodeEntities(rawValue, true)
				: null;
			// A template opener a reference spelled would be written out bare.
			if (
				decoded !== null &&
				templateOpenerCount(decoded) !== templateOpenerCount(rawValue)
			) {
				continue;
			}
			S._escapeTemplateOpeners = false;
			const last = name.charCodeAt(name.length - 1);
			const written =
				bare &&
				(decoded === null ? rawValue : decoded) === "" &&
				last !== CC_QUOTATION_MARK &&
				last !== CC_APOSTROPHE
					? { text: ` ${name}`, unquotedTail: false, named: true }
					: writeAttribute(
							name,
							rawValue,
							rawValue,
							decoded,
							quoted,
							quoted ? input[valueStart - 1] : ""
						);
			if (written === null) continue;
			// What follows is the source's: only a space or the tag's end parts the
			// new spelling from it, and a `/` only after a quote or a bare name.
			const next = input.charCodeAt(valueEnd);
			const ended =
				next === CC_GREATER_THAN ||
				isAsciiWhitespace(next) ||
				(next === CC_SOLIDUS && (!written.unquotedTail || "named" in written));
			if (!ended) continue;
			out += input.slice(read, nameStart) + written.text.slice(1);
			read = valueEnd;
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
	if (b === undefined || b.enter.length === 0) return true;
	tree._walkSkipped = false;
	tree._walkNode = node;
	const e = b.enter;
	for (let i = 0; i < e.length; i++) e[i](visitorPath);
	const skip = tree._walkSkipped;
	tree._walkSkipped = false;
	if (tree._walkStopped && tree._writer === undefined) throw WALK_STOPPED;
	return !skip;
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
		const c = text.charCodeAt(0);
		if (c === 0x09 || c === 0x0a || c === 0x0c || c === 0x0d || c === 0x20) {
			w.setPending(held - 1, `<${tree._printPendingNames[held - 1]}>`);
			tree._materializedPendingSlot = held - 1;
		}
		tree._printPendingNames.length = 0;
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
				tree._printClose[depth] =
					(columns._flags[node] & FLAG_FOSTER_REGION) !== 0 &&
					!endTagOutsideSpan(A)
						? ""
						: tree._streamClose;
				if (tree._streamImplied === "") {
					emitOpening(tree._streamOpen);
				} else {
					tree._printCloseIfOpened[depth] = tree._streamCloseIfOpened;
					tree._printPendingSlot[depth] = w.pushPending("");
					tree._printPendingNames.push(tree._streamImplied);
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
	for (let i = 0; i < x.length; i++) x[i](visitorPath);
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
	const depth = tree._printDepth;
	if (tree._printOpen[depth] === 1) {
		// Printed in pieces: its opener went out as it opened and its children as
		// they finished, so only its closer is left.
		const slot = tree._printPendingSlot[depth];
		// Its start tag printed after all, so the end tag is no longer the one a
		// transparent element leaves behind.
		emitPiece(
			slot !== -1 && slot === tree._materializedPendingSlot
				? tree._printCloseIfOpened[depth]
				: tree._printClose[depth]
		);
		// Nothing inside it printed, so its held-back opener never had to.
		if (slot !== -1 && writer.isPending(slot)) {
			tree._printPendingNames.pop();
			writer.dropPending();
		}
		return;
	}
	// Composed at once, but whatever holds it is being printed in pieces, so it
	// goes straight out rather than into the store for a read-back that will never
	// come.
	if (depth !== 0 && tree._printOpen[depth - 1] === 1) {
		emitOpening(writer.printPiece(visitorPath));
		return;
	}
	writer.printNode(node, visitorPath);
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
	T[key] = parkedColumns[key];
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
 * @property {(name: string, value: string | null, nameStart: number, nameEnd: number, valueStart: number, valueEnd: number) => number} makeAttr allocates an attribute
 * @property {(tagName: string, ns: number, attrs: AttributeRun, pos: TagPos | null | undefined) => HtmlElement} mkEl allocates an element
 * @property {(data: string, start: number, end: number) => HtmlNodeRef} makeTextNode allocates a text node
 * @property {(parent: HtmlNodeRef, node: HtmlNodeRef) => void} appendChild appends a detached node
 */

/**
 * The tree-building steps `syntax-parser.js` lends the compression plugin, which
 * cannot require the parser; each is installed as the parser loads.
 * @type {ParseSteps}
 */
const parseSteps = {
	makeAttr: parserNotLoaded,
	mkEl: parserNotLoaded,
	makeTextNode: parserNotLoaded,
	appendChild: parserNotLoaded
};

/** @type {import("./syntax-compression-plugin") | undefined} */
let compressionPlugin;

/**
 * Only a minifying print rewrites the tree, so others never load the plugin.
 * @returns {import("./syntax-compression-plugin")} the plugin
 */
const getCompressionPlugin = () => {
	if (compressionPlugin === undefined) {
		compressionPlugin = new (require("./syntax-compression-plugin"))();
	}
	return compressionPlugin;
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
 * Takes a node out of its parent's child links.
 * @param {HtmlNodeRef} parent the parent
 * @param {HtmlNodeRef} node the child
 * @returns {void}
 */
const unlinkChild = (parent, node) => {
	const next = T._nextSiblings[node];
	let previous = 0;
	for (let c = T._firstChildren[parent]; c !== node; c = T._nextSiblings[c]) {
		previous = c;
	}
	if (previous === 0) T._firstChildren[parent] = next;
	else T._nextSiblings[previous] = next;
	if (T._lastChildren[parent] === node) T._lastChildren[parent] = previous;
	T._nextSiblings[node] = 0;
	T._parents[node] = 0;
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
	if (S._editContext === undefined) {
		const { EditContext } = require("../util/SourceProcessor");

		S._editContext = new EditContext(
			getEditor().editableTreeOf(editedTree, walkSteps),
			[]
		);
	}
	S._editContext.tree.language = language;
	S._editContext.start();
	return S._editContext;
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
		return n < 0 ? n : S._ordinals[n];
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
	S[key] = parked[key];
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

module.exports.A = A;
module.exports.ALL_TRANSFORMS = ALL_TRANSFORMS;
module.exports.ATTRIBUTE_VALUE_NORMALIZED_BY_DTD =
	ATTRIBUTE_VALUE_NORMALIZED_BY_DTD;
module.exports.DEFAULT_TRANSFORMS = DEFAULT_TRANSFORMS;
module.exports.EMPTY_VISITORS = EMPTY_VISITORS;
module.exports.FLAG_FOSTER_REGION = FLAG_FOSTER_REGION;
module.exports.FLAG_HAS_TEMPLATE = FLAG_HAS_TEMPLATE;
module.exports.FLAG_SELF_CLOSING = FLAG_SELF_CLOSING;
module.exports.FLAG_SHADOW_ROOT = FLAG_SHADOW_ROOT;
module.exports.FOREIGN_ELEMENT = FOREIGN_ELEMENT;
module.exports.Field = Field;
module.exports.Flag = Flag;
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
module.exports.SHRINK_CAPACITY = SHRINK_CAPACITY;
module.exports.SVG_DATA_NUMBER_REGEXP = SVG_DATA_NUMBER_REGEXP;
module.exports.SVG_ZERO_NUMBER = SVG_ZERO_NUMBER;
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
module.exports.asciiLowercase = asciiLowercase;
module.exports.attrValueDecoded = attrValueDecoded;
module.exports.attrValueOf = attrValueOf;
module.exports.attributeCountOf = attributeCountOf;
module.exports.attributeList = attributeList;
module.exports.attributeQuote = attributeQuote;
module.exports.beautifyEmbeddedAttributes = beautifyEmbeddedAttributes;
module.exports.canOmitEndTag = canOmitEndTag;
module.exports.canOmitStartTag = canOmitStartTag;
module.exports.collapseWhitespaceRuns = collapseWhitespaceRuns;
module.exports.composeSvgTransform = composeSvgTransform;
module.exports.contentOpensOutside = contentOpensOutside;
module.exports.cssParser = cssParser;
module.exports.dataOf = dataOf;
module.exports.declineDeferredWrites = declineDeferredWrites;
module.exports.decodeEntities = decodeEntities;
module.exports.decodeXmlAttribute = decodeXmlAttribute;
module.exports.decodeXmlReferences = decodeXmlReferences;
module.exports.deferEmbedded = deferEmbedded;
module.exports.editedTree = editedTree;
module.exports.elementCloseTag = elementCloseTag;
module.exports.embeddedIndent = embeddedIndent;
module.exports.emitOpening = emitOpening;
module.exports.endOf = endOf;
module.exports.endTagOutsideSpan = endTagOutsideSpan;
module.exports.endTagReadsAsText = endTagReadsAsText;
module.exports.endTagStart = endTagStart;
module.exports.endsOutsideLineBox = endsOutsideLineBox;
module.exports.endsXmlReferenceName = endsXmlReferenceName;
module.exports.enterNode = enterNode;
module.exports.escapeAttribute = escapeAttribute;
module.exports.escapeXmlAttribute = escapeXmlAttribute;
module.exports.escapeXmlText = escapeXmlText;
module.exports.exactSvgPathCoordinate = exactSvgPathCoordinate;
module.exports.exitNode = exitNode;
module.exports.findAttr = findAttr;
module.exports.firstChild = firstChild;
module.exports.formNeedsPointerReset = formNeedsPointerReset;
module.exports.fosterRunMoves = fosterRunMoves;
module.exports.fosterRunReplays = fosterRunReplays;
module.exports.fosterSourceRegion = fosterSourceRegion;
module.exports.getCompressionPlugin = getCompressionPlugin;
module.exports.hasSourceTag = hasSourceTag;
module.exports.headLeftBefore = headLeftBefore;
module.exports.impliedCloseTag = impliedCloseTag;
module.exports.impliedTableGroupStartNeeded = impliedTableGroupStartNeeded;
module.exports.isAllAsciiWhitespace = isAllAsciiWhitespace;
module.exports.isBooleanAttribute = isBooleanAttribute;
module.exports.isCssStyleElement = isCssStyleElement;
module.exports.isEventHandlerAttribute = isEventHandlerAttribute;
module.exports.isFormatIgnored = isFormatIgnored;
module.exports.isHtmlTemplateEl = isHtmlTemplateEl;
module.exports.isRedundantAttribute = isRedundantAttribute;
module.exports.isRemovableEmptyAttribute = isRemovableEmptyAttribute;
module.exports.isRemovableEmptyElement = isRemovableEmptyElement;
module.exports.isSvgColor = isSvgColor;
module.exports.isSvgRoot = isSvgRoot;
module.exports.isWordSpan = isWordSpan;
module.exports.isXmlChar = isXmlChar;
module.exports.isXmlWellFormedText = isXmlWellFormedText;
module.exports.keepComment = keepComment;
module.exports.keepTemplateOpenersEscaped = keepTemplateOpenersEscaped;
module.exports.minifyOpenTag = minifyOpenTag;
module.exports.minifyStyleAttribute = minifyStyleAttribute;
module.exports.namespaceOf = namespaceOf;
module.exports.nextSibling = nextSibling;
module.exports.normalizeTokenList = normalizeTokenList;
module.exports.onlyTextChild = onlyTextChild;
module.exports.openStreamed = openStreamed;
module.exports.openTagSource = openTagSource;
module.exports.opensImpliedShell = opensImpliedShell;
module.exports.parentOf = parentOf;
module.exports.parseSrcset = parseSrcset;
module.exports.parseSteps = parseSteps;
module.exports.prescan = prescan;
module.exports.prescanUtf8 = prescanUtf8;
module.exports.printedAttributeCount = printedAttributeCount;
module.exports.printsNothing = printsNothing;
module.exports.readParsedTree = readParsedTree;
module.exports.refuseDuringRun = refuseDuringRun;
module.exports.releaseColumns = releaseColumns;
module.exports.renderEmbeddedOrNull = renderEmbeddedOrNull;
module.exports.renderedSheet = renderedSheet;
module.exports.rendersNow = rendersNow;
module.exports.respellAttributes = respellAttributes;
module.exports.returnLent = returnLent;
module.exports.roundSvgDecimal = roundSvgDecimal;
module.exports.setXmlAttributeValue = setXmlAttributeValue;
module.exports.settleUtf8 = settleUtf8;
module.exports.sheetClosing = sheetClosing;
module.exports.shortenSvgNumber = shortenSvgNumber;
module.exports.shortenSvgNumericValue = shortenSvgNumericValue;
module.exports.shortenSvgPath = shortenSvgPath;
module.exports.shortenSvgTransform = shortenSvgTransform;
module.exports.sourceCdataBody = sourceCdataBody;
module.exports.sourceCdataDocument = sourceCdataDocument;
module.exports.sourceIgnoredElement = sourceIgnoredElement;
module.exports.startsCharacterReference = startsCharacterReference;
module.exports.startsOutsideLineBox = startsOutsideLineBox;
module.exports.startsWithAsciiWhitespace = startsWithAsciiWhitespace;
module.exports.stripAsciiWhitespace = stripAsciiWhitespace;
module.exports.styleRunText = styleRunText;
module.exports.svgLocalName = svgLocalName;
module.exports.swapTrees = swapTrees;
module.exports.swapVisitorPath = swapVisitorPath;
module.exports.synthesizeOpenTag = synthesizeOpenTag;
module.exports.tagNameOf = tagNameOf;
module.exports.takeTree = takeTree;
module.exports.templateContentOf = templateContentOf;
module.exports.transformsFrom = transformsFrom;
module.exports.trimSvgValue = trimSvgValue;
module.exports.whitespaceInertUnder = whitespaceInertUnder;
module.exports.writeSvgAttribute = writeSvgAttribute;
module.exports.xmlAttributeValue = xmlAttributeValue;
module.exports.xmlBreaksOut = xmlBreaksOut;
module.exports.xmlCharacterData = xmlCharacterData;
module.exports.xmlElementIsStyled = xmlElementIsStyled;
module.exports.xmlForeignCache = xmlForeignCache;
module.exports.xmlForeignFlags = xmlForeignFlags;
module.exports.xmlNamespaceCache = xmlNamespaceCache;
module.exports.xmlOpenTag = xmlOpenTag;
