"use strict";

// Two instances are told apart only as `const`s of one function that alone own
// all they reach: a counted one, a parameter or a callee's write may be the same.

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, ReferenceCounted } from "../../../tooling/ironclad/ironclad" */

class Box {
	constructor() {
		/** @type {i32[]} */
		this.items = [1, 2];
	}

	/**
	 * @returns {Borrowed<i32[]>} its items
	 */
	all() {
		return this.items;
	}

	/**
	 * @returns {void}
	 */
	empty() {
		this.items = [];
	}
}

class Counted {
	constructor() {
		/** @type {i32[]} */
		this.items = [1, 2];
	}

	/**
	 * @returns {Borrowed<i32[]>} its items
	 */
	all() {
		return this.items;
	}
}

/**
 * @returns {i32} a number
 */
const same = () => {
	/** @type {Mutable<Box>} */
	const box = new Box();
	const items = box.all();
	box.items = []; // refused: E0506
	return items.length;
};

/**
 * @returns {i32} a number
 */
const inCallee = () => {
	const box = new Box();
	/** @type {Mutable<Box>} */
	const other = new Box();
	const items = box.all();
	other.empty(); // refused: E0502
	return items.length;
};

/**
 * @param {Borrowed<Box>} box a box
 * @param {MutablyBorrowed<Box>} other perhaps another
 * @returns {i32} a number
 */
const lent = (box, other) => {
	const items = box.all();
	other.items = []; // refused: E0506
	return items.length;
};

/**
 * @returns {i32} a number
 */
const counted = () => {
	/** @type {Mutable<ReferenceCounted<Counted>>} */
	const box = new Counted();
	/** @type {Mutable<ReferenceCounted<Counted>>} */
	const other = box;
	const items = box.all();
	other.items = []; // refused: E0506
	return items.length;
};

module.exports = { counted, inCallee, lent, same };
