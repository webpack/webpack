"use strict";

/**
 * @param {number=} size an incomplete title count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "[ (](".repeat(count);
};
