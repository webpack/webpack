"use strict";

// Lending, written as types: the same program as `lending.tags.js`.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ size: i32, items: string[] }} Box */

/**
 * @param {Borrowed<Box>} box read
 * @returns {i32} how much it holds
 */
const sizeOf = (box) => box.size + box.items.length;

/**
 * @param {Borrowed<Box>} from read
 * @param {MutablyBorrowed<Box>} to written
 * @returns {void}
 */
const copy = (from, to) => {
	to.size = from.size;
	to.items.push(from.items[0]);
};

/**
 * @param {Box} box taken over
 * @returns {i32} what it held
 */
const taken = (box) => box.items.length;

/**
 * @param {Borrowed<Box, "a">} box read
 * @returns {Borrowed<string[], "a">} its own items
 */
const itemsOf = (box) => box.items;

/**
 * @param {Borrowed<Box>} box read
 * @returns {i32} how much it holds
 */
const inline = (box) => box.size;

/**
 * @param {Borrowed<string[]>=} list read, when there is one
 * @returns {i32} how many it has
 */
const lengthOf = (list) => (list === undefined ? 0 : list.length);

/**
 * @returns {i32} what they all found
 */
const main = () => {
	/** @type {Mutable<Box>} */
	const first = { size: 1, items: ["a"] };
	/** @type {Mutable<Box>} */
	const second = { size: 2, items: [] };
	copy(first, second);
	first.size = 5;
	const items = itemsOf(first);
	const held = items.length;
	return (
		sizeOf(first) * 100 +
		inline(second) * 10 +
		held +
		lengthOf() +
		lengthOf(second.items) +
		taken(second)
	);
};

module.exports = { main };
