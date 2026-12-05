"use strict";

// From lib/util/memoize.js's shape: a returned closure that holds a borrowed
// parameter needs its lifetime named, Rust's `impl Fn() + 'a` (E0700).

/**
 * @borrow item
 * @param {{ id: number }} item an item
 * @returns {() => number} reads its id
 */
const reader = (item) => () => item.id;

/**
 * @borrow item 'a
 * @param {{ id: number }} item an item
 * @returns {() => number} 'a reads its id
 */
const namedReader = (item) => () => item.id;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		/** @mut */
		const item = { id: i };
		reader(item)();
		namedReader(item)();
	}
};
