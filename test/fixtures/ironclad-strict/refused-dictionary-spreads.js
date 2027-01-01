"use strict";

// A dictionary takes the entries of one of its own type, and only values it can hold once more.

/**
 * @returns {number} an entry of another type
 */
const entry = () => {
	/** @type {Record<string, string>} */
	const texts = { a: "1" };
	const all = { ...texts, b: 2 }; // refused: `2` does not fit in `string`
	return Object.keys(all).length;
};

/**
 * @returns {number} a dictionary of another type
 */
const other = () => {
	/** @type {Record<string, number>} */
	const numbers = { a: 1 };
	/** @type {Record<string, string>} */
	const texts = { ...numbers }; // refused: a dictionary takes the entries of one of its own type
	return Object.keys(texts).length;
};

module.exports = { entry, other };
