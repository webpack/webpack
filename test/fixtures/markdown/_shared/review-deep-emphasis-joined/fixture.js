"use strict";

/**
 * @param {number=} n nested Strong count
 * @returns {string} a paragraph with matching wide delimiter runs
 */
exports.source = (n) => {
	if (n === undefined) n = 2;
	const run = "**".repeat(n);
	return `${run}x\nx${run}\n`;
};
