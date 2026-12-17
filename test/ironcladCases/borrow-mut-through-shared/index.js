"use strict";

// Rust's "cannot borrow as mutable behind a `&` reference": a shared borrower
// passes what it was lent to a function that borrows it mutably.

/**
 * @param {MutablyBorrowed<number[]>} list written
 */
const sortInPlace = (list) => {
	list.sort();
};

/**
 * @param {Borrowed<number[]>} list lent shared
 * @returns {number} the smallest
 */
const smallest = (list) => {
	sortInPlace(list);
	return list[0];
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		smallest([3, 1, 2]);
	}
};
