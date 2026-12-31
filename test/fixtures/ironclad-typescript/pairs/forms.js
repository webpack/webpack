"use strict";

/** @import { i32, f64, Borrowed, Mutable, Cell } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {Record<string, i32>} Table */
/** @typedef {(at: i32) => i32} Reader */
/** @typedef {"small" | "large"} Kind */

/**
 * @overload
 * @param {i32} count a number
 * @param {true} wide whether to give a number
 * @returns {i32} one more
 */
/**
 * @overload
 * @param {i32} count a number
 * @returns {string} it written out
 */
/**
 * @param {i32} count a number
 * @param {boolean=} wide whether to give a number
 * @returns {i32 | string} either
 */
function pick(count, wide = false) {
	return wide ? count + 1 : `${count}`;
}
/**
 * @template [T=i32]
 * @param {Borrowed<T[]>} values numbers
 * @returns {i32} the first one
 */
const first = (values) => values[0];
/**
 * @param {string=} text a text
 * @returns {i32} its length
 */
const sizeOf = (text) => /** @type {string} */ (text).length;
/**
 * @param {Kind} kind a kind
 * @returns {i32} its number
 */
const labelOf = (kind) => (kind === "small" ? 1 : 2);
const kinds = /** @type {const} */ ({ one: 1, two: 2 });
/**
 * @param {Reader} read reads
 * @param {i32} at a place
 * @returns {i32} what is there
 */
const applied = (read, at) => read(at);
/**
 * @param {...string} parts texts
 * @returns {i32} how many
 */
const joined = (...parts) => parts.length;
/**
 * @param {string} value a text
 * @returns {value is "large"} whether it is that
 */
function isLarge(value) {
	return value === "large";
}
/**
 * @returns {f64} a sum
 */
const main = () => {
	/** @type {Mutable<Table>} */
	const table = {};
	table["a"] = 4;
	/** @type {Mutable<i32[]>} */
	const items = [3, 4];
	items.push(5);
	const known = /** @type {i32} */ (table["a"]);
	/** @type {f64} */
	let total = 0;
	for (/** @type {i32} */ let i = 0; i < items.length; i++) total += items[i];
	return (
		total +
		known +
		pick(1, true) +
		pick(12).length +
		first(items) +
		sizeOf("abc") +
		labelOf("large") +
		kinds.two +
		applied((at) => at * 2, 5) +
		joined("a", "b") +
		(isLarge("large") ? 1 : 0)
	);
};

module.exports = { main };
