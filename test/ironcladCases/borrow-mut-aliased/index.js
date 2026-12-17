"use strict";

// Rust's `merge(&mut x, &x)`: the same object, mutably and shared, in one call.

/**
 * @param {MutablyBorrowed<Record<string, number>>} target written to
 * @param {Borrowed<Record<string, number>>} source read from
 */
const merge = (target, source) => {
	for (const key of Object.keys(source)) target[key] = source[key] + 1;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ depth: number; }>} */
		const options = { depth: i };
		merge(options, options);
	}
};
