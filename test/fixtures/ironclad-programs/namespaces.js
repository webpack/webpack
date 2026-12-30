"use strict";

// A namespace of functions, `steps.double = (value) => …` on a
// `Record<string, F>`, each called by its name; and a map of records.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @type {Record<string, (value: i32) => i32>} */
const steps = {};

steps.double = (value) => value * 2;

/** @typedef {{ size: i32 }} Sized */

/** @type {Record<string, (sized: Sized) => i32>} */
const measures = {};

// Typed by the namespace alone, it borrows what it is given.
measures.size = (sized) => sized.size;

/** @typedef {{ name: string }} Named */

/**
 * @param {i32} n a number
 * @returns {Named | null} a record for a positive number, else none
 */
function named(n) {
	if (n === 0) return null;
	return n > 0 ? { name: `n${n}` } : null;
}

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
	 * @type {Mutable<Map<string, { text: string, cost: i32 }>>}
	 */
	const memo = new Map();
	memo.set("a", { text: "x", cost: n });
	const found = memo.get("a");
	/** @type {Sized} */
	const sized = { size: n };
	const made = named(n);
	return (
		steps.next(n) +
		(found === undefined ? 0 : found.cost + found.text.length) +
		measures.size(sized) +
		measures.size(sized) +
		(made === null ? 100 : made.name.length)
	);
}

module.exports = { run };
