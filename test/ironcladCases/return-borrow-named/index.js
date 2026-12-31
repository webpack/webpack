"use strict";

// Naming the lifetime says which input the output borrows from.

/**
 * @param {Borrowed<{ id: number }, "a">} left one item
 * @param {Borrowed<{ id: number }>} right another
 * @returns {Borrowed<{ id: number }, "a">} `left`, when `right` agrees
 */
const checked = (left, right) => {
	void right.id;
	return left;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		void checked({ id: i }, { id: 1 }).id;
	}
};
