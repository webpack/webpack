"use strict";

// A callback written inline has no contract of its own, as Rust infers a
// closure's parameter types from the call it is passed to.

/**
 * @borrow items
 * @param {{ id: number }[]} items lent for the call
 * @returns {number} the sum of their ids
 */
const sum = (items) => {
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
