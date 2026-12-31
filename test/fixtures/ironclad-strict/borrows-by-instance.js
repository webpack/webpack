"use strict";

// What one local's instance lends stays borrowed while the same field of another
// local's own instance is given another value: Rust borrows places, not classes.

// call: apart()
// call: items()
// call: looped(4)

/** @import { Borrowed, i32, Mutable } from "../../../tooling/ironclad/ironclad" */

class Box {
	/**
	 * @param {i32} first its first item
	 */
	constructor(first) {
		/** @type {i32[][]} */
		this.items = [[first, 2], [3]];
	}

	/**
	 * @returns {Borrowed<i32[][]>} its items
	 */
	all() {
		return this.items;
	}

	/**
	 * @param {i32} index a place
	 * @returns {Borrowed<i32[]>} the item there
	 */
	at(index) {
		return this.items[index];
	}
}

/**
 * @returns {i32} a number
 */
const apart = () => {
	const box = new Box(1);
	/** @type {Mutable<Box>} */
	const other = new Box(5);
	const items = box.all();
	const first = items[0];
	other.items = [];
	return items.length * 10 + first[1] + other.items.length;
};

/**
 * @returns {i32} a number
 */
const items = () => {
	const box = new Box(1);
	/** @type {Mutable<Box>} */
	const other = new Box(5);
	const last = box.at(1);
	other.items = [[7]];
	return last[0] * 10 + other.at(0)[0];
};

/**
 * @param {i32} count how many turns
 * @returns {i32} a number
 */
const looped = (count) => {
	/** @type {Mutable<Box>} */
	const other = new Box(5);
	let sum = 0;
	for (let i = 0; i < count; i++) {
		const box = new Box(i);
		const all = box.all();
		other.items = [[i]];
		sum += all[0][0] + other.items[0][0];
	}
	return sum;
};

module.exports = { apart, items, looped };
