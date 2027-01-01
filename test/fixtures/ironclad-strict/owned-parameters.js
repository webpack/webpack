"use strict";

// A parameter is moved, `Borrowed<T>` or `MutablyBorrowed<T>`: what is moved in
// is the function's own to write, as Rust's `mut list: Vec<f64>`.

// call: run(1)
// call: run(5)

/**
 * @param {number[]} list taken over
 * @param {number} count how many more it gets
 * @returns {number[]} the same list, given back
 */
const filled = (list, count) => {
	while (count > 0) list.push(count--);
	return list;
};

/**
 * @param {{ list: number[] }} state taken over, its list with it
 * @returns {number} how many items it had, and one more
 */
const grown = ({ list }) => {
	list.push(1);
	return list.length;
};

/**
 * @param {number} count how many items
 * @returns {number} what both made
 */
const run = (count) => {
	const list = filled([0.5], count);
	return list.length * 100 + grown({ list: [1.5] }) + list[count];
};

module.exports = { run };
