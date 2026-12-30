"use strict";

// Regular expressions beyond one class, run by `regexps.js`: alternation,
// groups, quantifiers, lookahead, backreferences, case folding, and the
// `lastIndex` a global or sticky one keeps.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:e[+-]?\d+)?$/i;
const KEYWORD = /\b(?:let|const|var)\b(?!\s*=)/;
const REPEATED = /(\w)\1/;
const WORDS = /[a-z]+/g;
const TAG = /<[a-z][\w-]*/y;

/**
 * @param {string} text a text
 * @returns {i32} which of the patterns it matches, one bit each
 */
function kinds(text) {
	let bits = 0;
	if (NUMBER.test(text)) bits |= 1;
	if (KEYWORD.test(text)) bits |= 2;
	if (REPEATED.test(text)) bits |= 4;
	if (/^(?:https?|ftp):\/\//.test(text)) bits |= 8;
	if (/colou?r/i.test(text)) bits |= 16;
	// One class, written in place: scanned, as a module-level one is.
	if (/[0-9]/.test(text)) bits |= 32;
	if (/[a-z]*/y.test(text)) bits |= 64;
	return bits;
}

/**
 * @param {string} text a text
 * @returns {i32} how many runs of lowercase letters it holds, counted from `lastIndex`
 */
function countWords(text) {
	WORDS.lastIndex = 0;
	let count = 0;
	while (WORDS.test(text)) count++;
	return count + WORDS.lastIndex;
}

/**
 * @param {string} text a text
 * @param {i32} from where a tag may start
 * @returns {i32} where the tag's name ends, `-1` when none starts there
 */
function tagEnd(text, from) {
	TAG.lastIndex = from;
	return TAG.test(text) ? TAG.lastIndex : -1;
}

module.exports = { countWords, kinds, tagEnd };
