"use strict";

// Rust's E0106: with two borrowed inputs, the output borrows from neither
// unless `@returns` names one.

/**
 * @param {Borrowed<{ id: number }>} left one item
 * @param {Borrowed<{ id: number }>} right another
 * @returns {{ id: number }} the one with the larger id
 */
const larger = (left, right) => (left.id > right.id ? left : right);

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		void larger({ id: i }, { id: 1 }).id;
	}
};
