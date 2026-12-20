"use strict";

/**
 * @param {number=} n definition count
 * @returns {string} adjacent multiline definitions followed by their uses
 */
exports.source = (n) => {
	if (n === undefined) n = 32;
	/** @type {string[]} */
	const definitions = [];
	/** @type {string[]} */
	const uses = [];
	for (let i = 0; i < n; i++) {
		definitions.push(`[r${i}]: /url "first\nsecond"`);
		uses.push(`[r${i}]`);
	}
	return `${definitions.join("\n")}\n\n${uses.join(" ")}\n`;
};
