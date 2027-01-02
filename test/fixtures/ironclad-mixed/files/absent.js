/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { Borrowed, i32, Mutable } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ name: string, size: i32 }} Item */

class Shelf {
	/**
	 * @param {boolean} isFull whether it has all
	 */
	constructor(isFull) {
		/** @type {Mutable<i32[]> | null | undefined} */
		this.numbers = isFull ? [1, 2, 3] : null;
		/** @type {string | null | undefined} */
		this.label = isFull ? "full" : undefined;
	}
}

/**
 * @param {i32} count how many, a negative number for none
 * @returns {i32[] | null | undefined} them
 */
const listOf = (count) => {
	if (count < 0) return null;
	/** @type {Mutable<i32[]>} */
	const made = [];
	for (let i = 0; i < count; i++) made.push(i);
	return made;
};

/**
 * @param {i32} count how many, a negative number for none
 * @returns {Map<string, i32> | null | undefined} them by name
 */
const mapOf = (count) => {
	if (count < 0) return undefined;
	/** @type {Mutable<Map<string, i32>>} */
	const made = new Map();
	for (let i = 0; i < count; i++) made.set(`k${i}`, i);
	return made;
};

/**
 * @param {i32} count how many, a negative number for none
 * @returns {Set<i32> | null | undefined} them
 */
const setOf = (count) => {
	if (count < 0) return null;
	/** @type {Mutable<Set<i32>>} */
	const made = new Set();
	for (let i = 0; i < count; i++) made.add(i * i);
	return made;
};

/**
 * @param {i32} size its size, a negative number for none
 * @returns {Item | null | undefined} a record
 */
const itemOf = (size) =>
	size < 0 ? undefined : { name: `item ${size}`, size };

/**
 * @param {Borrowed<i32[]> | null | undefined} items numbers
 * @returns {i32} how many, `-1` for none
 */
const countOf = (items) => (items ? items.length : -1);

module.exports = { Shelf, countOf, itemOf, listOf, mapOf, setOf };
