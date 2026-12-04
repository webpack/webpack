"use strict";

// The borrower keeps what it was lent mutably.
const buffers = [];

/**
 * @param {number[]} output lent mutably for the call
 */
const fill = (output) => {
	output.push(1);
	buffers.push(output);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		fill(/** @borrowMut */ []);
	}
};
