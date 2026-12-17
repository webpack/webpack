"use strict";

// One `&mut` after another, never overlapping, and a holder passing its own
// borrow on — a reborrow — are both what Rust allows.

/**
 * @param {Borrowed<{ count: number }>} state read
 * @returns {number} the count
 */
const read = (state) => state.count;

/**
 * @param {MutablyBorrowed<{ count: number }>} state written
 */
const bump = (state) => {
	state.count++;
};

/**
 * @param {MutablyBorrowed<{ count: number }>} state lent mutably, then reborrowed
 * @returns {number} the new count
 */
const bumpTwice = (state) => {
	bump(state);
	bump(state);
	return read(state);
};

module.exports.run = async () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ count: number; }>} */
		const state = { count: 0 };
		await bumpTwice(state);
		bump(state);
	}
};
