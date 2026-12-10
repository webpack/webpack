"use strict";

// The HTML tokenizer's module-level helpers, in its shapes: constants computed
// from constants, an enum object, a table filled by top-level code, arrow
// functions, regular expressions of one class and `module.exports.X = X`.

// As `lib/html/syntax-tokenizer.js` declares it: `number` to TypeScript.
/** @typedef {number} i32 */

const STATE_DATA = 0;
const STATE_RCDATA = 44;
const STATE_RAWTEXT = 48;
const STATE_SCRIPT_DATA = 52;
const STATE_PLAINTEXT = 70;

const CC_NULL = 0x00;
const CC_TAB = 0x09;
const CC_LF = 0x0a;
const CC_FF = 0x0c;
const CC_CR = 0x0d;
const CC_SPACE = 0x20;
const CC_QUOTATION_MARK = 0x22;
const CC_AMPERSAND = 0x26;
const CC_APOSTROPHE = 0x27;
const CC_SOLIDUS = 0x2f;
const CC_LESS_THAN = 0x3c;
const CC_EQUALS = 0x3d;
const CC_GREATER_THAN = 0x3e;
const CC_QUESTION_MARK = 0x3f;
const CC_LEFT_SQUARE_BRACKET = 0x5b;
const CC_RIGHT_SQUARE_BRACKET = 0x5d;
const CC_LOW_LINE = 0x5f;
const CC_GRAVE_ACCENT = 0x60;

const QUOTE_NONE = 0;
const QUOTE_DOUBLE = 1;
const QUOTE_SINGLE = 2;

const Quote = {
	None: QUOTE_NONE,
	Double: QUOTE_DOUBLE,
	Single: QUOTE_SINGLE
};

const CCLS_SPACE = 1;
const CCLS_DIGIT = 2;
const CCLS_UPPER = 4;
const CCLS_LOWER = 8;
const CCLS_HEX = 16;
const CCLS_TAG_NAME_TERM = 32;
const CCLS_ATTR_NAME_TERM = 64;
const CCLS_UNQUOTED_VALUE_TERM = 256;
const CCLS_ALPHA = CCLS_UPPER | CCLS_LOWER;
const CCLS_ALNUM = CCLS_ALPHA | CCLS_DIGIT;
const CHAR_CLASS = new Uint16Array(128);
for (let i = 0; i < 128; i++) {
	let f = 0;
	if (
		i === CC_TAB ||
		i === CC_LF ||
		i === CC_FF ||
		i === CC_CR ||
		i === CC_SPACE
	) {
		f |= CCLS_SPACE;
	}
	if (i >= 0x30 && i <= 0x39) f |= CCLS_DIGIT | CCLS_HEX;
	if (i >= 0x41 && i <= 0x5a) f |= CCLS_UPPER;
	if (i >= 0x61 && i <= 0x7a) f |= CCLS_LOWER;
	if ((i >= 0x41 && i <= 0x46) || (i >= 0x61 && i <= 0x66)) f |= CCLS_HEX;
	if (
		(f & CCLS_SPACE) !== 0 ||
		i === CC_SOLIDUS ||
		i === CC_GREATER_THAN ||
		i === CC_NULL
	) {
		f |= CCLS_TAG_NAME_TERM | CCLS_ATTR_NAME_TERM;
	}
	if (
		i === CC_EQUALS ||
		i === CC_QUOTATION_MARK ||
		i === CC_APOSTROPHE ||
		i === CC_LESS_THAN
	) {
		f |= CCLS_ATTR_NAME_TERM;
	}
	if (
		(f & CCLS_SPACE) !== 0 ||
		i === CC_AMPERSAND ||
		i === CC_GREATER_THAN ||
		i === CC_NULL ||
		i === CC_QUOTATION_MARK ||
		i === CC_APOSTROPHE ||
		i === CC_LESS_THAN ||
		i === CC_EQUALS ||
		i === CC_GRAVE_ACCENT
	) {
		f |= CCLS_UNQUOTED_VALUE_TERM;
	}
	CHAR_CLASS[i] = f;
}

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether it is an ASCII letter
 */
const isAsciiAlpha = (cc) => cc < 0x80 && (CHAR_CLASS[cc] & CCLS_ALPHA) !== 0;

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether it is an ASCII letter or digit
 */
const isAsciiAlphanumeric = (cc) =>
	cc < 0x80 && (CHAR_CLASS[cc] & CCLS_ALNUM) !== 0;

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether it is an ASCII hexadecimal digit
 */
const isAsciiHexDigit = (cc) => cc < 0x80 && (CHAR_CLASS[cc] & CCLS_HEX) !== 0;

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether it is ASCII whitespace
 */
const isAsciiWhitespace = (cc) =>
	cc < 0x80 && (CHAR_CLASS[cc] & CCLS_SPACE) !== 0;

/**
 * @param {i32} cc a code unit
 * @returns {i32} its character classes, as bits
 */
const classesOf = (cc) =>
	cc < 0x80 &&
	(CHAR_CLASS[cc] &
		(CCLS_TAG_NAME_TERM | CCLS_ATTR_NAME_TERM | CCLS_UNQUOTED_VALUE_TERM)) !==
		0
		? CHAR_CLASS[cc]
		: 0;

/**
 * @param {i32} code a code point
 * @returns {boolean} whether it is a noncharacter
 */
const isNoncharacter = (code) =>
	(code >= 0xfdd0 && code <= 0xfdef) || (code & 0xfffe) === 0xfffe;

/**
 * @param {i32} code a code point
 * @returns {boolean} whether a character reference to it is a control-character error
 */
const isControlReference = (code) =>
	code === 0x0d ||
	((code <= 0x1f || (code >= 0x7f && code <= 0x9f)) &&
		code !== CC_TAB &&
		code !== CC_LF &&
		code !== CC_FF &&
		code !== CC_SPACE);

/**
 * @param {string} name a lowercase tag name
 * @param {boolean} scripting whether scripting is on
 * @returns {i32} the tokenizer state its content starts in
 */
const getContentModeForTag = (name, scripting) => {
	switch (name) {
		case "textarea":
		case "title":
			return STATE_RCDATA;
		case "style":
		case "xmp":
		case "iframe":
		case "noembed":
		case "noframes":
			return STATE_RAWTEXT;
		case "script":
			return STATE_SCRIPT_DATA;
		case "plaintext":
			return STATE_PLAINTEXT;
		case "noscript":
			return scripting === true ? STATE_RAWTEXT : STATE_DATA;
		default:
			return STATE_DATA;
	}
};

const ASCII_UPPER_REGEXP = /[A-Z]/;

/**
 * @param {string} input the input
 * @param {i32} start where the range starts
 * @param {i32} end where it ends
 * @param {string} lit a lowercase literal
 * @returns {boolean} whether the range spells it, ignoring ASCII case
 */
const rangeAsciiCaseInsensitiveMatch = (input, start, end, lit) => {
	if (end - start !== lit.length) return false;
	if (input.startsWith(lit, start)) return !ASCII_UPPER_REGEXP.test(lit);
	for (let i = 0; i < lit.length; i++) {
		let c = input.charCodeAt(start + i);
		if (c >= 0x41 && c <= 0x5a) c += 0x20;
		if (c !== lit.charCodeAt(i)) return false;
	}
	return true;
};

/**
 * @param {string} input the input
 * @param {i32} start where a tag name starts
 * @param {i32} end where it ends
 * @param {boolean} scripting whether scripting is on
 * @returns {i32} the tokenizer state its content starts in
 */
const getContentModeForRange = (input, start, end, scripting) => {
	switch (end - start) {
		case 3:
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "xmp")) {
				return STATE_RAWTEXT;
			}
			return STATE_DATA;
		case 5:
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "title")) {
				return STATE_RCDATA;
			}
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "style")) {
				return STATE_RAWTEXT;
			}
			return STATE_DATA;
		case 6:
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "script")) {
				return STATE_SCRIPT_DATA;
			}
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "iframe")) {
				return STATE_RAWTEXT;
			}
			return STATE_DATA;
		case 8:
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "textarea")) {
				return STATE_RCDATA;
			}
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "Textarea")) {
				return STATE_RCDATA;
			}
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "noframes")) {
				return STATE_RAWTEXT;
			}
			if (
				scripting &&
				rangeAsciiCaseInsensitiveMatch(input, start, end, "noscript")
			) {
				return STATE_RAWTEXT;
			}
			return STATE_DATA;
		case 9:
			if (rangeAsciiCaseInsensitiveMatch(input, start, end, "plaintext")) {
				return STATE_PLAINTEXT;
			}
			return STATE_DATA;
		default:
			return STATE_DATA;
	}
};

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether XML counts it as whitespace
 */
const isXmlWhitespace = (cc) =>
	cc <= CC_SPACE &&
	(cc === CC_SPACE || cc === CC_TAB || cc === CC_LF || cc === CC_CR);

const XML_NAME_REGEXP = /[^\t\n\r />=<"'[?]*/y;

/**
 * @param {string} input the input
 * @param {i32} pos where a name starts
 * @returns {i32} where it ends: at whitespace, `/`, `>`, `=`, `<`, a quote, `[` or `?`
 */
const xmlNameEnd = (input, pos) => {
	XML_NAME_REGEXP.lastIndex = pos;
	XML_NAME_REGEXP.test(input);
	return XML_NAME_REGEXP.lastIndex;
};

/**
 * @param {i32} cc a code unit
 * @returns {boolean} whether an XML name may start with it
 */
const isXmlNameStart = (cc) =>
	cc >= 0x80 ||
	(cc >= 0x41 && cc <= 0x5a) ||
	(cc >= 0x61 && cc <= 0x7a) ||
	cc === CC_LOW_LINE ||
	cc === 0x3a;

/**
 * @param {string} input the input
 * @param {i32} pos where to start
 * @returns {i32} past the XML whitespace there
 */
const skipXmlWhitespace = (input, pos) => {
	const len = input.length;
	let end = pos;
	while (end < len && isXmlWhitespace(input.charCodeAt(end))) end++;
	return end;
};

/**
 * @param {string} input the input
 * @param {i32} pos inside a DOCTYPE's internal subset
 * @returns {i32} where its `]` is, past quoted strings, comments and processing instructions
 */
const xmlInternalSubsetEnd = (input, pos) => {
	const len = input.length;
	let at = pos;
	while (at < len) {
		const cc = input.charCodeAt(at);
		if (cc === CC_RIGHT_SQUARE_BRACKET) return at;
		if (cc === CC_QUOTATION_MARK || cc === CC_APOSTROPHE) {
			const close = input.indexOf(cc === CC_APOSTROPHE ? "'" : '"', at + 1);
			at = close === -1 ? len : close + 1;
		} else if (input.startsWith("<!--", at)) {
			const close = input.indexOf("-->", at + 4);
			at = close === -1 ? len : close + 3;
		} else if (input.startsWith("<?", at)) {
			const close = input.indexOf("?>", at + 2);
			at = close === -1 ? len : close + 2;
		} else {
			at++;
		}
	}
	return len;
};

/**
 * @param {string} input the input
 * @param {i32} pos where a quoted value may start
 * @returns {i32} where its closing quote is, `-1` when no quote starts there
 */
const xmlQuotedEnd = (input, pos) => {
	const cc = input.charCodeAt(pos);
	if (cc !== CC_QUOTATION_MARK && cc !== CC_APOSTROPHE) return -1;
	const close = input.indexOf(cc === CC_APOSTROPHE ? "'" : '"', pos + 1);
	return close === -1 ? input.length : close;
};

/**
 * @param {i32} quote a quote kind
 * @returns {i32} the next kind, through the enum
 */
const nextQuote = (quote) =>
	quote === Quote.None
		? Quote.Double
		: quote === Quote.Double
			? Quote.Single
			: Quote.None;

/**
 * @param {i32} a an offset
 * @param {i32} b another
 * @param {i32} c a third
 * @returns {i32} the nearest, as the tokenizer picks its next stop
 */
const nearest = (a, b, c) => Math.min(a, b, c);

module.exports.CCLS_ALNUM = CCLS_ALNUM;
module.exports.nearest = nearest;
module.exports.getContentModeForRange = getContentModeForRange;
module.exports.getContentModeForTag = getContentModeForTag;
module.exports.classesOf = classesOf;
module.exports.isAsciiAlpha = isAsciiAlpha;
module.exports.isAsciiAlphanumeric = isAsciiAlphanumeric;
module.exports.isAsciiHexDigit = isAsciiHexDigit;
module.exports.isAsciiWhitespace = isAsciiWhitespace;
module.exports.isControlReference = isControlReference;
module.exports.isNoncharacter = isNoncharacter;
module.exports.isXmlNameStart = isXmlNameStart;
module.exports.nextQuote = nextQuote;
module.exports.skipXmlWhitespace = skipXmlWhitespace;
module.exports.xmlInternalSubsetEnd = xmlInternalSubsetEnd;
module.exports.xmlNameEnd = xmlNameEnd;
module.exports.xmlQuotedEnd = xmlQuotedEnd;
