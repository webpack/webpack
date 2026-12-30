"use strict";

// Regular expressions made by `new RegExp`, their patterns built from other
// constants, a function and an import, all known when the program compiles;
// and lookbehind, `\p{…}` under `u`, and a backreference under `i`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { KEYWORDS } = require("./made-regexps-words");

const UNITS = "px|em|rem";
const NAMES = new Set(["before", "after"]);

/**
 * @param {string} word a word
 * @returns {string} a pattern matching it in either case
 */
function anyCase(word) {
	return [...word]
		.map((letter) => `[${letter}${letter.toUpperCase()}]`)
		.join("");
}

const LENGTH = new RegExp(`^\\d+(?:${UNITS})$`);
const PSEUDO = new RegExp(`::?(?:${[...NAMES].map(anyCase).join("|")})$`);
const KEYWORD = new RegExp(`^(?:${KEYWORDS.join("|")})\\b`, "i");
const AFTER_SLASH = /(?<=\/)\w+/;
const NOT_ESCAPED = /(?<!\\)!/g;
const IDENTIFIER = /^\p{ID_Start}\p{ID_Continue}*$/u;
const QUOTED = /(["']?)#(\w+)\1/i;

/**
 * @param {string} text a text
 * @returns {i32} which of the patterns it matches, one bit each
 */
function kinds(text) {
	let bits = 0;
	if (LENGTH.test(text)) bits |= 1;
	if (PSEUDO.test(text)) bits |= 2;
	if (KEYWORD.test(text)) bits |= 4;
	if (AFTER_SLASH.test(text)) bits |= 8;
	if (IDENTIFIER.test(text)) bits |= 16;
	if (QUOTED.test(text)) bits |= 32;
	return bits;
}

/**
 * @param {string} text a text
 * @returns {string} what follows its first `/`
 */
function afterSlash(text) {
	const found = AFTER_SLASH.exec(text);
	return found === null ? "" : found[0];
}

/**
 * @param {string} text a text
 * @returns {string} it, each `!` not escaped doubled
 */
function bangs(text) {
	return text.replace(NOT_ESCAPED, "!!");
}

module.exports = { afterSlash, bangs, kinds };
