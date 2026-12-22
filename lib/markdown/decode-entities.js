/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { NAMED_ENTITIES } = require("./data");

/**
 * Decode one CommonMark character reference starting at `&` in `input`.
 * @param {string} input source text
 * @param {number} start index of `&`
 * @returns {{ value: string, end: number } | null} decoded value and end, or null
 */
const readCharacterReference = (input, start) => {
	if (input.charCodeAt(start) !== 38) return null;
	const next = input.charCodeAt(start + 1);
	if (next === 35) {
		let i = start + 2;
		let code = 0;
		if (input.charCodeAt(i) === 120 || input.charCodeAt(i) === 88) {
			i++;
			const from = i;
			while (i < input.length && i - from < 6) {
				const cc = input.charCodeAt(i);
				if (cc >= 48 && cc <= 57) code = code * 16 + (cc - 48);
				else if (cc >= 65 && cc <= 70) code = code * 16 + (cc - 55);
				else if (cc >= 97 && cc <= 102) code = code * 16 + (cc - 87);
				else break;
				i++;
			}
			if (i === from || input.charCodeAt(i) !== 59) return null;
			return { value: codePointToString(code), end: i + 1 };
		}
		const from = i;
		while (i < input.length && i - from < 7) {
			const cc = input.charCodeAt(i);
			if (cc < 48 || cc > 57) break;
			code = code * 10 + (cc - 48);
			i++;
		}
		if (i === from || input.charCodeAt(i) !== 59) return null;
		return { value: codePointToString(code), end: i + 1 };
	}
	if (!((next >= 65 && next <= 90) || (next >= 97 && next <= 122))) {
		return null;
	}
	let i = start + 1;
	while (i < input.length) {
		const cc = input.charCodeAt(i);
		if (
			(cc >= 65 && cc <= 90) ||
			(cc >= 97 && cc <= 122) ||
			(cc >= 48 && cc <= 57)
		) {
			i++;
			continue;
		}
		break;
	}
	if (input.charCodeAt(i) !== 59) return null;
	const key = input.slice(start + 1, i + 1);
	const value = NAMED_ENTITIES.get(key);
	if (value === undefined) return null;
	return { value, end: i + 1 };
};

/**
 * @param {number} code a Unicode code point
 * @returns {string} the character, or U+FFFD when invalid
 */
const codePointToString = (code) => {
	if (code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) {
		return "\uFFFD";
	}
	if (code <= 0xffff) return String.fromCharCode(code);
	const n = code - 0x10000;
	return String.fromCharCode(0xd800 + (n >> 10), 0xdc00 + (n & 0x3ff));
};

/**
 * Decode CommonMark character references in `input`.
 * @param {string} input raw text
 * @param {boolean=} escapes whether to decode source backslash escapes in the same pass
 * @returns {string} decoded text
 */
const decodeMarkdownEntities = (input, escapes = false) => {
	if (!input.includes("&") && (!escapes || !input.includes("\\"))) return input;
	let out = "";
	let i = 0;
	while (i < input.length) {
		if (
			escapes &&
			input.charCodeAt(i) === 92 &&
			i + 1 < input.length &&
			isAsciiPunctuationLocal(input.charCodeAt(i + 1))
		) {
			out += input.charAt(i + 1);
			i += 2;
			continue;
		}
		if (input.charCodeAt(i) !== 38) {
			out += input.charAt(i);
			i++;
			continue;
		}
		const ref = readCharacterReference(input, i);
		if (ref === null) {
			out += "&";
			i++;
			continue;
		}
		out += ref.value;
		i = ref.end;
	}
	return out;
};

/**
 * Decode backslash escapes of ASCII punctuation (info strings, destinations).
 * @param {string} input raw text
 * @returns {string} decoded text
 */
const decodeMarkdownEscapes = (input) => {
	if (!input.includes("\\")) return input;
	let out = "";
	for (let i = 0; i < input.length; i++) {
		if (
			input.charCodeAt(i) === 92 &&
			i + 1 < input.length &&
			isAsciiPunctuationLocal(input.charCodeAt(i + 1))
		) {
			out += input.charAt(i + 1);
			i++;
		} else {
			out += input.charAt(i);
		}
	}
	return out;
};

/**
 * @param {number} cc a code point
 * @returns {boolean} whether it is ASCII punctuation
 */
const isAsciiPunctuationLocal = (cc) =>
	(cc >= 33 && cc <= 47) ||
	(cc >= 58 && cc <= 64) ||
	(cc >= 91 && cc <= 96) ||
	(cc >= 123 && cc <= 126);

module.exports = {
	decodeMarkdownEntities,
	decodeMarkdownEscapes,
	readCharacterReference
};
