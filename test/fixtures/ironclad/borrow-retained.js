"use strict";

// The borrower keeps what it was only lent.
const remembered = [];

/**
 * @param {{ size: number }} input lent for the call
 * @returns {number} its size
 */
const measure = (input) => {
	remembered.push(input);
	return input.size;
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		measure(/** @borrow */ { size: i }); // violation
	}
};
