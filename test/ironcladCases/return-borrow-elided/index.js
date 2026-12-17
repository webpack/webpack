"use strict";

// Rust's lifetime elision: with one borrowed input, the output borrows from it.

/**
 * @param {Borrowed<{ id: number }[]>} items the items
 * @returns {{ id: number }} the first one
 */
const first = (items) => items[0];

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		void first([{ id: i }]).id;
	}
};
