"use strict";

// A value moved on one side of a choice is gone after it: refused with rustc's code.

/**
 * @param {string[]} words some words, taken
 * @returns {number} how many
 */
const count = (words) => words.length;

/**
 * @param {boolean} counts whether to count them
 * @returns {number} a number
 */
const after = (counts) => {
	const words = ["one", "two"];
	const given = counts ? count(words) : 0;
	return given + words.length; // refused: E0382
};

/**
 * @param {boolean} counts whether to count them
 * @returns {number} a number
 */
const looped = (counts) => {
	const words = ["one", "two"];
	let sum = 0;
	for (let i = 0; i < 2; i++) {
		sum += counts ? count(words) : 0; // refused: E0382
	}
	return sum;
};

/**
 * @returns {number} a number
 */
const run = () => after(true) + looped(false);

module.exports = { run };
