"use strict";

// The fix: the callback says it only borrows what it is handed.

/**
 * @param {Borrowed<{ id: number }[]>} items lent for the call
 * @returns {number} the sum of their ids
 */
const sum = (items) => {
	/** @type {Mutable<number>} */
	let total = 0;
	items.forEach(/** @param {Borrowed<{ id: number }>} item */ (item) => {
		total += item.id;
	});
	return total;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		sum([{ id: i }, { id: i + 1 }]);
	}
};
