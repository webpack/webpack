"use strict";

// The two sides of `c ? a : b` move the same value: one of them runs, as in
// Rust's `if c { f(x) } else { g(x) }`.

// call: chosen(true, "a,b")
// call: chosen(false, "a,b,c")
// call: nested(0)
// call: nested(1)
// call: nested(2)

/**
 * @param {string[]} words some words, taken
 * @returns {number} how many
 */
const count = (words) => words.length;

/**
 * @param {string[]} words some words, taken
 * @returns {number} the first one's length
 */
const first = (words) => words[0].length;

/**
 * @param {boolean} counts whether to count them
 * @param {string} text words between commas
 * @returns {number} what one of the two gives
 */
const chosen = (counts, text) => {
	const words = text.split(",");
	return counts ? count(words) : first(words);
};

/**
 * @param {number} which which one
 * @returns {number} what it gives
 */
const nested = (which) => {
	const words = ["one", "three"];
	const given =
		which === 0 ? count(words) : which === 1 ? first(words) + 10 : 0;
	return given;
};

module.exports = { chosen, nested };
