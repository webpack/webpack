"use strict";

// One file of both modes: what has tags is checked and owned, the rest is
// plain JavaScript with the collector.

/**
 * @borrow list
 * @param {number[]} list read
 * @returns {number} their sum
 */
const sum = (list) => {
	let total = 0;
	for (const item of list) total += item;
	return total;
};

/**
 * @borrowMut list
 * @param {number[]} list written
 * @param {number} value what to add
 * @returns {void}
 */
const add = (list, value) => {
	list.push(value);
};

const describe = (value, ...rest) =>
	`${typeof value}:${JSON.stringify(rest)}`;

module.exports.run = () => {
	const list = [1, 2];
	add(list, 3);
	return [sum(list), list, describe(list, 1, { a: 2 })];
};
module.exports.sum = sum;
