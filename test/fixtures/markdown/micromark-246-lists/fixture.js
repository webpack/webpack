"use strict";

/**
 * @param {number=} size a nested list count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "- a\n  - b\n".repeat(count);
};
