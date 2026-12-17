"use strict";

/**
 * @param {number=} size a heading count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "a\n=\n".repeat(count);
};
