/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

// a global only from Node.js 11, and `lib` runs on 10.13
// eslint-disable-next-line n/prefer-global/text-decoder
const { TextDecoder } = require("util");
const {
	escapeHtmlCodePoint,
	getEncoder,
	toDocument
} = require("./documentEncoding");
const { declaredCharset } = require("./syntax-parser");

// What the HTML minifier needs of a page in another encoding, which webpack
// hands it one character per byte (see `documentEncoding`).

const NON_ASCII_REGEXP = /[^\0-\u007F]/;

/**
 * Whether text holds a character the encoding has no bytes for.
 * @param {string} text the characters
 * @param {string} encoding the encoding
 * @returns {boolean} whether one is missing
 */
const lacksCharacter = (text, encoding) => {
	if (encoding.startsWith("utf-16") || !NON_ASCII_REGEXP.test(text)) {
		return false;
	}
	const encoder = getEncoder(encoding);
	for (const char of text) {
		if (char.charCodeAt(0) >= 0x80 && !encoder.has(char)) return true;
	}
	return false;
};

/**
 * The characters of a page held one character per byte (see `decodeDocument`),
 * when the encoding its `<meta>` declares reads them and writes them back.
 * @param {string} text the page's bytes, one character per byte
 * @returns {{ encoding: string, text: string } | undefined} its encoding and characters
 */
const decodePage = (text) => {
	// a NUL is read as U+FFFD, which a script could only hold as text of its own
	if (text.includes("\0") || /[^\0-\u00FF]/.test(text)) return;
	const label = declaredCharset(text.slice(0, 1024));
	if (label === undefined) return;
	/** @type {string} */
	let encoding;
	/** @type {string} */
	let decoded;
	try {
		encoding = new TextDecoder(label.trim()).encoding;
		decoded = new TextDecoder(encoding, { fatal: true }).decode(
			Buffer.from(text, "latin1")
		);
	} catch (_err) {
		return;
	}
	// ISO-2022-JP's escapes, which a reference to ESC would write too, or a
	// byte that is one of two for a character
	if (
		encoding.startsWith("utf-") ||
		encoding === "iso-2022-jp" ||
		toDocument(decoded, encoding, escapeHtmlCodePoint) !== text
	) {
		return;
	}
	return { encoding, text: decoded };
};

/**
 * Characters written back into a page in another encoding: each one it holds
 * as its bytes, any other as a character reference.
 * @param {string} text the characters
 * @param {string} encoding the page's encoding
 * @returns {string} the page's bytes, one character per byte
 */
const encodePage = (text, encoding) =>
	toDocument(text, encoding, escapeHtmlCodePoint);

module.exports.decodePage = decodePage;
module.exports.encodePage = encodePage;
module.exports.lacksCharacter = lacksCharacter;
