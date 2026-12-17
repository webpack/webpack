"use strict";

/**
 * @param {number=} size a closed container count
 * @returns {string} the upstream issue shape
 */
exports.source = (size) => {
	const count = size === undefined ? 8 : size;
	return "> A quote with *emphasis*.\n\n".repeat(count);
};
