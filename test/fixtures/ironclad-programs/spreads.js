"use strict";

// `[...items]`: an array's or a set's items appended, from a binding, a
// module-level set or a set made for the spread and released after.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const WORDS = new Set(["a", "b", "a"]);

/**
 * @param {i32} n a number
 * @returns {i32} what the spread arrays hold
 */
function spread(n) {
	/** @type {i32[]} */
	const numbers = [n, 2];
	const all = [...numbers, 3, ...numbers];
	/** @type {string[]} */
	const names = ["x", "y", "x"];
	const unique = [...new Set(names)];
	const words = [...WORDS, "c"];
	let total = 0;
	for (const value of all) total += value;
	return total * 100 + unique.length * 10 + words.length;
}

module.exports = { spread };
