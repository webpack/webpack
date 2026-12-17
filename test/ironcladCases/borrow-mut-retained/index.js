"use strict";

// The borrower keeps what it was lent mutably.
/** @type {InteriorMutable<number[][]>} */
const buffers = [];

/**
 * @param {MutablyBorrowed<number[]>} output lent mutably for the call
 */
const fill = (output) => {
	output.push(1);
	buffers.push(output);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		fill([]);
	}
};

module.exports.dispose = () => {
	buffers.length = 0;
};
