"use strict";

// A shared borrow is read-only: writing through it breaks the borrow even
// though nothing keeps it.

/**
 * @borrow input
 * @param {{ size: number }} input lent for the call
 * @returns {number} its new size
 */
const grow = (input) => ++input.size;

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		grow({ size: i });
	}
};
