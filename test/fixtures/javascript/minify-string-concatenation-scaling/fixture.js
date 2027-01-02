"use strict";

/**
 * @param {number=} size how many names and strings to join
 * @returns {string} a string joined from names and strings
 */
module.exports.source = (size) => {
	const count = size === undefined ? 4 : size;
	return `x=${Array.from({ length: count }, (_, i) => `a${i}+"s${i}"+`).join("")}b;`;
};
