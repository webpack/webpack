"use strict";

// What Rust allows: using the new owner, giving the old binding a value of its
// own again, and moving `Copy` values — numbers, strings, functions — freely.
// A function called again starts afresh: ownership is judged per value.

/**
 * @param {{ id: number }} input taken by value
 * @returns {number} its id
 */
const forward = (input) => {
	const owned = input;
	return owned.id;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ id: number; }>} */
		let current = { id: i };
		const previous = current;
		current = { id: previous.id + 1 };
		void current.id;
		const count = i;
		const copy = count;
		const log = forward;
		void (count + copy + log({ id: i }) + forward({ id: i }));
	}
};
