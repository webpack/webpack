"use strict";

// Rust's E0373: a closure that borrows a local of its function cannot outlive
// that function unless it is a `move` closure, which owns what it captures.

/**
 * @param {number} n a seed
 * @returns {() => number} reads a local of `make` after `make` returned
 */
const make = (n) => {
	const x = n + 1;
	return () => x;
};

/**
 * @param {number} n a seed
 * @returns {() => number} owns its copy of the local, as `move ||` does
 */
const makeMoved = (n) => {
	const y = n + 1;
	return /** @type {MoveClosure<() => number>} */ (() => y);
};

/**
 * @param {number[]} list numbers
 * @param {number} offset added to each
 * @returns {number[]} the shifted numbers: the callback ends with `map`
 */
const shift = (list, offset) => list.map((item) => item + offset);

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		make(i)();
		makeMoved(i)();
		shift([i], 1);
	}
};
