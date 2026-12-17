"use strict";

// From lib/util/memoize.js's shape: a returned closure that holds a borrowed
// parameter needs its lifetime named, Rust's `impl Fn() + 'a` (E0700).

/**
 * @param {Borrowed<{ id: number }>} item an item
 * @returns {() => number} reads its id
 */
const reader = (item) =>
	/** @type {MoveClosure<() => number>} */ (() => item.id);

/**
 * @param {Borrowed<{ id: number }, "a">} item an item
 * @returns {() => number} 'a reads its id
 */
const namedReader = (item) =>
	/** @type {MoveClosure<() => number>} */ (() => item.id);

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @type {Mutable<{ id: number; }>} */
		const item = { id: i };
		reader(item)();
		namedReader(item)();
	}
};
