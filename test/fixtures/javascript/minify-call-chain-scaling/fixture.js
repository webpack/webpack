"use strict";

/**
 * @param {number=} size how many calls to chain
 * @returns {string} a chain of method calls
 */
module.exports.source = (size) => {
	const count = size === undefined ? 4 : size;
	return `a${".b()".repeat(count)};`;
};
