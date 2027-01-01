"use strict";

// What a function takes over is its own to write, as Rust's `mut entry: Entry`
// lets it, and `MutablyBorrowed<T>` is `&mut T`.

/**
 * @param {{ state: string }} entry what to reset, taken over
 */
const reset = (entry) => {
	entry.state = "idle";
};

/**
 * @param {MutablyBorrowed<number[]>} list grown
 */
const grow = (list) => {
	list.push(1);
};

/**
 * @param {number} retries how many retries are left
 * @returns {number} one fewer
 */
const retry = (retries) => --retries;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		reset({ state: "done" });
		grow([]);
		retry(3);
	}
};
