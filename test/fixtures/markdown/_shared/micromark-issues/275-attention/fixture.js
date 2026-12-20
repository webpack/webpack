"use strict";

/**
 * @param {number=} size an unmatched delimiter count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "a* ".repeat(count);
};
