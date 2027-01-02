"use strict";

// Lending, written as tags: the same program as `lending.js`, to the byte.

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ size: i32, items: string[] }} Box */

/**
 * @borrow box
 * @param {Box} box read
 * @returns {i32} how much it holds
 */
const sizeOf = (box) => box.size + box.items.length;

/**
 * @b from
 * @bm to
 * @param {Box} from read
 * @param {Box} to written
 * @returns {void}
 */
const copy = (from, to) => {
	to.size = from.size;
	to.items.push(from.items[0]);
};

/**
 * @move box
 * @param {Box} box taken over
 * @returns {i32} what it held
 */
const taken = (box) => box.items.length;

/**
 * @borrow box 'a
 * @param {Box} box read
 * @returns {string[]} 'a its own items
 */
const itemsOf = (box) => box.items;

/**
 * @param {Box} box read, tagged where it is named
 * @returns {i32} how much it holds
 */
const inline = (/** @borrow */ box) => box.size;

/**
 * @borrow list
 * @param {string[]=} list read, when there is one
 * @returns {i32} how many it has
 */
const lengthOf = (list) => (list === undefined ? 0 : list.length);

/**
 * @returns {i32} what they all found
 */
const main = () => {
	/** @mut */
	/** @type {Box} */
	const first = { size: 1, items: ["a"] };
	/** @mut @type {Box} */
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
