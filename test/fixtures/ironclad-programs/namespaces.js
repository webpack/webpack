"use strict";

// A namespace of functions, `steps.double = (value) => …` on a
// `Record<string, F>`, each called by its name; and a map of records.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @type {Record<string, (value: i32) => i32>} */
const steps = {};

steps.double = (value) => value * 2;

/**
 * @param {i32} value a value
 * @returns {i32} it doubled, plus one
 */
steps.next = (value) => steps.double(value) + 1;

/**
 * @param {i32} n a number
 * @returns {i32} what the namespace's functions and a map of records give
 */
function run(n) {
	/**
	 * @type {Map<string, { text: string, cost: i32 }>}
	 * @mut
	 */
	const memo = new Map();
	memo.set("a", { text: "x", cost: n });
	const found = memo.get("a");
	return steps.next(n) + (found === undefined ? 0 : found.cost + found.text.length);
}

module.exports = { run };
