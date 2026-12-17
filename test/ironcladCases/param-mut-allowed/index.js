"use strict";

// `@mut entry` is Rust's `mut entry: Entry`; `@borrowMut` is `&mut`, and a
// `/** @mut */` before a name marks just that one.

/**
 * @param {Mutable<{ state: string }>} entry what to reset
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
const retry = (/** @mut */ retries) => --retries;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		reset({ state: "done" });
		grow([]);
		retry(3);
	}
};
