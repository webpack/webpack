"use strict";

// A tag that says nothing where it is, a name misspelled included, is reported.

/**
 * @borrow lists
 * @param {number[]} list read
 * @returns {number} how many it has
 */
const count = (list) => list.length;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		count(/** @borrow */ [i]);
	}
};
