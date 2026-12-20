"use strict";

const {
	source: originalSource
} = require("../kept-tree-a-block-past-the-stream-threshold-prints-again-and-again/fixture");

/**
 * @returns {string} a comma list inside a block large enough to stream
 */
const source = () =>
	originalSource().replace(
		"margin:0px",
		"box-shadow:0 1rem 6rem rgba(0,0,0,0.18),0 0.3rem 1rem rgba(0,0,0,0.17)"
	);

module.exports = { source };
