"use strict";

// Naming the lifetime says which input the output borrows from.

/**
 * @borrow left 'a
 * @borrow right
 * @param {{ id: number }} left one item
 * @param {{ id: number }} right another
 * @returns {{ id: number }} 'a `left`, when `right` agrees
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
