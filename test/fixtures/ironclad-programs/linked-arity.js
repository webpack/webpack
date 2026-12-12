"use strict";

// Calls another file's function with fewer arguments than it takes: refused.

const { orDash } = require("./linked-parts");

/**
 * @returns {string} a call that leaves out the text
 */
function none() {
	return orDash();
}

module.exports = { none };
