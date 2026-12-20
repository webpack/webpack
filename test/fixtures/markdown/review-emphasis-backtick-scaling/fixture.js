"use strict";

/**
 * @param {number=} n strong nesting depth
 * @returns {string} soft-joined emphasis without backticks
 */
exports.source = (n) => {
	if (n === undefined) n = 32;
	return `${"**".repeat(n)}x\nx${"**".repeat(n)}\n`;
};
