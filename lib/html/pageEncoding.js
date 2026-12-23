/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { TextDecoder } = require("../util/nodeApi");
const {
	documentEncoding: { escapeHtmlCodePoint, getCharacterEncoder, toDocument },
	parser: { declaredCharset, declaredEncoding }
} = require("./syntax");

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
	const encode = getCharacterEncoder(encoding);
	for (const char of text) {
		if (char.charCodeAt(0) >= 0x80 && encode(char) === undefined) return true;
	}
	return false;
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

/**
 * The characters of a page held one character per byte (see `decodeDocument`),
 * when the encoding its `<meta>` declares reads them and writes them back.
 * @param {string} text the page's bytes, one character per byte
 * @returns {{ encoding: string, text: string } | undefined} its encoding and characters
 */
const decodePage = (text) => {
	// a NUL is read as U+FFFD, which a script could only hold as text of its own
	if (text.includes("\0") || /[^\0-\u00FF]/.test(text)) return;
	const label = declaredCharset(text);
	if (label === undefined) return;
	/** @type {string} */
	let encoding;
	/** @type {string} */
	let decoded;
	try {
		const decoder = new TextDecoder(label.trim(), { fatal: true });
		encoding = decoder.encoding;
		if (encoding.startsWith("utf-") || encoding === "iso-2022-jp") return;
		decoded = decoder.decode(Buffer.from(text, "latin1"));
	} catch (_err) {
		return;
	}
	// Keep the original bytes when the encoding cannot round-trip them.
	if (encodePage(decoded, encoding) !== text) return;
	return { encoding, text: decoded };
};

/**
 * Whether a page declares an encoding other than UTF-8 and holds anything that
 * reads differently in it: a byte past printable ASCII, or a character reference.
 * @param {string} text the page
 * @returns {boolean} whether it has to be decoded before it is minified
 */
const needsDecoding = (text) =>
	declaredEncoding(text) === "other" && /[^\t\n\f\r -~]|&/.test(text);

/**
 * A page as characters, and the way back to its own encoding.
 * @typedef {object} Page
 * @property {string} text the page's characters
 * @property {(text: string) => string} write writes characters in the page's encoding
 * @property {((answer: string, source: string) => boolean)=} accepts whether a script or stylesheet can be written as `answer`, where a character reference would be text; undefined where any can
 */

/**
 * Read a page in the encoding it declares, so that nothing after this asks for it.
 * @param {string} text the page as webpack holds it
 * @returns {Page | undefined} the page, or undefined when its bytes cannot be read and written back
 */
const readPage = (text) => {
	if (!needsDecoding(text)) {
		return {
			text,
			write: (output) => output,
			// An ASCII page in another encoding has no way to write anything else.
			accepts:
				declaredEncoding(text) === "other"
					? (answer) => !NON_ASCII_REGEXP.test(answer)
					: undefined
		};
	}
	const decoded = decodePage(text);
	if (decoded === undefined) return;
	const { encoding } = decoded;
	return {
		text: decoded.text,
		write: (output) => encodePage(output, encoding),
		accepts: (answer, source) =>
			!lacksCharacter(answer, encoding) || lacksCharacter(source, encoding)
	};
};

module.exports.decodePage = decodePage;
module.exports.encodePage = encodePage;
module.exports.lacksCharacter = lacksCharacter;
module.exports.needsDecoding = needsDecoding;
module.exports.readPage = readPage;
