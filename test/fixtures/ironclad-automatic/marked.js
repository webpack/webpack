/** @ironclad dynamic */

"use strict";

/**
 * @param {number} count how many
 * @returns {number} their sum
 */
exports.sum = function sum(count) {
	let total = 0;
	for (let i = 0; i < count; i++) total += i;
	return total;
};
