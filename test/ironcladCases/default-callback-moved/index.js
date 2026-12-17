"use strict";

// A callback's parameter that says nothing is taken by value, like any other;
// `forEach` over a borrowed array hands it borrowed elements, which cannot be
// moved. Rust rejects `|item: T|` over `iter()` the same way.

/**
 * @param {Borrowed<{ id: number }[]>} items lent for the call
 * @returns {number} the sum of their ids
 */
const sum = (items) => {
	/** @type {Mutable<number>} */
	let total = 0;
	items.forEach((item) => {
		total += item.id;
	});
	return total;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		sum([{ id: i }, { id: i + 1 }]);
	}
};
