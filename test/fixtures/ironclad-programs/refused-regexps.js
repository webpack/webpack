"use strict";

// Regular expressions `regexps.js` does not run yet, each refused where it is.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const BEHIND = /(?<=a)b/u;
const UNICODE = /\p{L}/iu;
const FOLDED_BACK = /(a)(?<=\1)/i;

/**
 * @param {string} text a text
 * @returns {i32} which match
 */
function tested(text) {
	let bits = 0;
	if (BEHIND.test(text)) bits |= 1;
	if (UNICODE.test(text)) bits |= 2;
	if (FOLDED_BACK.test(text)) bits |= 4;
	return bits;
}

/**
 * @param {string} text a text
 * @returns {boolean} whether a line of it is `a`
 */
function multiline(text) {
	return /^a$/m.test(text);
}

const STICKY = /a/y;
const DYNAMIC = new RegExp(process.argv[0]);

/**
 * @param {string} text a text
 * @returns {string} its first `a` replaced where `lastIndex` points
 */
function stickyReplace(text) {
	return text.replace(STICKY, "b");
}

/**
 * @param {string} text a text
 * @returns {string} each `a` doubled by its group's name
 */
function namedReplace(text) {
	return text.replace(/(?<letter>a)/g, "$<letter>$<letter>");
}

/**
 * @param {string} text a text
 * @param {RegExp} pattern a pattern known only when the program runs
 * @param {boolean} first whether to take the sticky one
 * @returns {i32} what calls the checker cannot type give
 */
function untyped(text, pattern, first) {
	const alias = STICKY;
	text.match(alias);
	text.match(first ? STICKY : /b/);
	STICKY.compile("a");
	text.replace(STICKY);
	STICKY.exec();
	return STICKY.toString().length;
}

/**
 * @param {string} text a text
 * @returns {i32} the length of what a match does not have
 */
function input(text) {
	const found = /a/.exec(text);
	if (found === null) return 0;
	found.input;
	return 1;
}

/**
 * @param {string} text a text
 * @returns {i32} where `search` given too many arguments finds `a`
 */
function searchFrom(text) {
	return text.search(/a/, 1);
}

/**
 * @returns {boolean} whether a pattern known only when the program runs matches
 */
function dynamic() {
	return DYNAMIC.test("a");
}

module.exports = {
	dynamic,
	input,
	multiline,
	namedReplace,
	searchFrom,
	stickyReplace,
	tested,
	untyped
};
