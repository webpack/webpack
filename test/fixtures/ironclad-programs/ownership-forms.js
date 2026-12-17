"use strict";

// Ownership written in types where a pattern or a cast takes the value:
// each field's wrapper marks its name, and a cast's wrapper its binding.

/** @typedef {{ list: number[], size: number }} Bag */

/**
 * @param {i32} count how many to add
 * @returns {i32} how many the bag holds
 */
function fill(count) {
	/** @type {Mutable<Bag>} */
	const bag = { list: [], size: 2 };
	/** @type {{ list: MutablyBorrowed<number[]>, size: number }} */
	const { list, size } = bag;
	for (let i = 0; i < count; i++) list.push(i + size);
	return bag.list.length;
}

/**
 * @param {i32} count how many to add
 * @returns {i32} the last one added, `-1` for none
 */
function lastAdded(count) {
	const items = /** @type {Mutable<number[]>} */ ([]);
	for (let i = 0; i < count; i++) items.push(i * 3);
	return items.length === 0 ? -1 : items[items.length - 1];
}

module.exports = { fill, lastAdded };
