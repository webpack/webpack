"use strict";

// The caller keeps its value; the borrower only reads it. Rust: `fn measure(input: &T)`.

/**
 * @borrow input
 * @param {{ size: number }} input read, never kept
 * @returns {number} its size
 */
const measure = (input) => input.size;

const owned = /** @mut */ [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const value = /** 'static */ { size: i };
		owned.push(value);
		measure(value);
	}
};
