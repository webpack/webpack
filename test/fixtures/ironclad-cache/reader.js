"use strict";

const Box = require("./box");

/**
 * @param {Box} box a box
 * @returns {number} how many it holds
 */
const read = (box) => {
	return box.size();
};

module.exports = read;
