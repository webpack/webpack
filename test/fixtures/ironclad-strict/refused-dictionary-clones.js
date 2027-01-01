"use strict";

// Node.js shares an array two dictionaries hold; compiled, each owns its own.

/**
 * @returns {number} how many
 */
const arrays = () => {
	/** @type {Record<string, number[]>} */
	const lists = { a: [1] };
	/** @type {Record<string, number[]>} */
	const copy = { ...lists }; // refused: its arrays, records and instances would need a clone
	return Object.keys(copy).length;
};

module.exports = { arrays };
