"use strict";

// The borrower keeps what it was only lent.
/** @type {InteriorMutable<{ size: number }[]>} */
const remembered = [];

/**
 * @param {Borrowed<{ size: number }>} input lent for the call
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
