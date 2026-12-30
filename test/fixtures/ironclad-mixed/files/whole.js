/** @ironclad strict */

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} value a number
 * @returns {i32} how many times it halves
 */
function timesHalved(value) {
	let count = 0;
	for (let left = value; left > 1; left = left >> 1) count++;
	return count;
}

module.exports = timesHalved;
