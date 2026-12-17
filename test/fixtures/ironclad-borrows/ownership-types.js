"use strict";

// Ownership written as types, `Borrowed<T>` for `@borrow`: the same errors as
// the tags give, at the write through a borrow and at the binding left immutable.

class Box {
	constructor() {
		/** @type {number} */
		this.size = 0;
	}
}

/**
 * @param {Borrowed<Box>} box a box, lent
 * @returns {void}
 */
function shrink(box) {
	box.size = 0;
}

/**
 * @param {MutablyBorrowed<Box>} box a box, lent to change
 * @returns {void}
 */
function grow(box) {
	box.size += 1;
}

/**
 * @returns {number} how many items a list kept
 */
function kept() {
	/** @type {Mutable<number[]>} */
	const list = [];
	list.push(1);
	/** @type {number[]} */
	const fixed = [];
	fixed.push(2);
	return list.length + fixed.length;
}

module.exports = { Box, grow, kept, shrink };
