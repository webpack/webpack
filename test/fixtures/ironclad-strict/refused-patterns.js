"use strict";

// A name a pattern takes of module state borrows it, as `const item = POOL.item` does.

/** @import { Borrowed, i32, Mutable } from "../../../tooling/ironclad/ironclad" */

class Item {
	/**
	 * @param {i32} value its value
	 */
	constructor(value) {
		/** @type {i32} */
		this.value = value;
	}
}

class Pool {
	constructor() {
		/** @type {Item | null} */
		this.item = null;
		/** @type {i32[]} */
		this.counts = [];
	}
}

/** @type {Mutable<Pool>} */
const POOL = new Pool();
/** @type {Mutable<Item[]>} */
const ITEMS = [];

/**
 * @param {i32} value a value
 * @returns {void}
 */
const fill = (value) => {
	POOL.item = new Item(value);
};

/**
 * @returns {void}
 */
const clear = () => {
	ITEMS.length = 0;
};

/**
 * @returns {i32} what was freed
 */
const taken = () => {
	const { item } = POOL;
	if (item === null) return 0;
	fill(2); // refused: E0502
	return item.value;
};

/**
 * @param {Borrowed<Pool>} pool a pool
 * @returns {i32} what was freed
 */
const given = (pool) => {
	const { item } = pool;
	if (item === null) return 0;
	fill(2); // refused: E0502
	return item.value;
};

/**
 * @returns {i32} what was freed
 */
const first = () => {
	const [item] = ITEMS;
	clear(); // refused: E0502
	return item.value;
};

/**
 * Its borrows end before, or are of another field.
 * @returns {i32} what is still there
 */
const allowed = () => {
	const { item, counts } = POOL;
	const value = item === null ? 0 : item.value;
	fill(2);
	return value + counts.length;
};

module.exports = { allowed, clear, fill, first, given, taken };
