"use strict";

// Assigning an element of the array a loop reads is Rust's E0502 too: a
// `Vec` element is written through `IndexMut`, a method.
module.exports.run = () => {
	/** @type {Mutable<number[]>} */
	const sizes = [1, 2, 3];
	for (const size of sizes) {
		sizes[0] = size * 2;
	}
};
