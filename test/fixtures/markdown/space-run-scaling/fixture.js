"use strict";

/**
 * @param {number=} n how many spaces the run holds
 * @returns {string} a paragraph whose words a long run of spaces parts, inline and in a table cell
 */
exports.source = (n) => {
	if (n === undefined) n = 32;
	const run = " ".repeat(n);
	return `a${run}x\n\n| a${run}x |\n| --- |\n| b${run}y |\n`;
};
