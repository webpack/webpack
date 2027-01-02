"use strict";

const Box = require("./box");

/**
 * @param {number} count how many
 * @param {number} limit at most
 * @returns {number} how many more fit
 */
function left(count, limit) {
	if (count == limit) return 0;
	return limit - count;
}

module.exports = { Box, left };
