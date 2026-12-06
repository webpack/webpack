"use strict";

// The borrower keeps what it was only lent.
/** @cell */
const remembered = [];

/**
 * @borrow input
 * @param {{ size: number }} input lent for the call
 * @returns {number} its size
 */
function measure(input) {
	remembered.push(input);
	return input.size;
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		measure({ size: i });
	}
};

module.exports.dispose = () => {
	remembered.length = 0;
};
