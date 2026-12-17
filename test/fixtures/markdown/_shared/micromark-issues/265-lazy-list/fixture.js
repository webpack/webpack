"use strict";

/**
 * @param {number=} size a lazy line count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "- a\n" + "a\n".repeat(count);
};
