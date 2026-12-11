"use strict";

// Regular expressions `regexps.js` does not run yet, each refused where it is.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

const BEHIND = /(?<=a)b/;
const UNICODE = /\p{L}/u;
const FOLDED_BACK = /(a)\1/i;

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

module.exports = { multiline, tested };
