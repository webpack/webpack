"use strict";

// `Mutable<Entry>` is Rust's `mut entry: Entry` and `MutablyBorrowed<T>` is
// `&mut T`, each parameter marked by its own type.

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
 * @param {Mutable<number>} retries how many retries are left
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
