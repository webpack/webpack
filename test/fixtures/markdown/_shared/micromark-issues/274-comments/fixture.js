"use strict";

/**
 * @param {number=} size an unclosed comment count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "a <!-- b\n".repeat(count);
};
