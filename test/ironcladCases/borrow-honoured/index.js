"use strict";

// The caller keeps its value; the borrower only reads it. Rust: `fn measure(input: &T)`.

/**
 * @param {Borrowed<{ size: number }>} input read, never kept
 * @returns {number} its size
 */
const measure = (input) => input.size;

/** @type {InteriorMutable<{ size: number }[]>} */
const owned = [];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Owned<{ size: number }, "static">} */
		const value = { size: i };
		owned.push(value);
		measure(value);
	}
};
