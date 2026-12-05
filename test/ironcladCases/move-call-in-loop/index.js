"use strict";

// Rust's "value moved here, in previous iteration of loop": the second call
// passes a value the first one already took.

/**
 * @param {{ size: number }} options taken by value
 * @returns {number} its size
 */
const consume = (options) => options.size;

module.exports.run = () => {
	const options = { size: 1 };
	for (let i = 0; i < 3; i++) {
		consume(options);
	}
};
