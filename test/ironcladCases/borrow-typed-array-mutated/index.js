"use strict";

// A typed array is written both by index and by its methods.

/**
 * @param {Borrowed<Uint8Array>} bytes lent for the call
 */
const zeroFirst = (bytes) => {
	bytes[0] = 0;
};

/**
 * @param {Borrowed<Uint8Array>} bytes lent for the call
 */
const clear = (bytes) => {
	bytes.fill(0);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		zeroFirst(new Uint8Array([1, 2]));
		clear(new Uint8Array([1, 2]));
	}
};
