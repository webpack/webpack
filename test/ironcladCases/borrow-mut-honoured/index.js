"use strict";

// A mutable borrow may be written to, as long as it is not kept.

/**
 * @borrowMut output
 * @param {number[]} output lent mutably for the call
 */
const fill = (output) => {
	output.push(1, 2, 3);
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		fill([]);
	}
};
