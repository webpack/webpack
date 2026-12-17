"use strict";

// Rust's `move ||` takes what it captures when it is made: using a captured
// value afterwards is E0382, unless the value is `Copy`, as a number is.

/**
 * @param {number} n a seed
 * @returns {number} what the closure and the function read
 */
const keep = (n) => {
	const list = [n];
	const count = n;
	const read = /** @type {MoveClosure<() => number>} */ (
		() => list.length + count
	);
	read();
	return list.length + count;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) keep(i);
};
