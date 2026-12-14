"use strict";

// A string parameter written to, as acorn's `raise` adds where the error is:
// the caller's string is only lent, so the function holds one of its own.
/**
 * @param {string} message what is wrong
 * @param {number} line where
 * @returns {string} it, placed
 */
const placed = (message, line) => {
	message += ` (${line})`;
	return message;
};
/**
 * @param {string} message what is wrong
 * @param {number} line where
 * @returns {never} nothing
 */
const raise = (message, line) => {
	message += ` (${line})`;
	throw new SyntaxError(message);
};
/**
 * @param {number} n which
 * @returns {string} it
 */
const run = (n) => {
	let out = "";
	for (let i = 0; i < n; i++) {
		out += placed(`m${i}`, i);
		try {
			raise(`e${i}`, i);
		} catch (error) {
			out += /** @type {Error} */ (error).message;
		}
	}
	return out;
};
module.exports = { run };
