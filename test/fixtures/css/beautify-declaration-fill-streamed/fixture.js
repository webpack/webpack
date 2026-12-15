"use strict";

const {
	source: originalSource
} = require("../kept-tree-a-block-past-the-stream-threshold-prints-again-and-again/fixture");

/**
 * @returns {string} a wrapped declaration inside a block large enough to stream
 */
const source = () =>
	originalSource().replace(
		"margin:0px",
		"background:transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat"
	);

module.exports = { source };
