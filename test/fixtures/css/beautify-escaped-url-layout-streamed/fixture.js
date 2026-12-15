"use strict";

const {
	source: originalSource
} = require("../kept-tree-a-block-past-the-stream-threshold-prints-again-and-again/fixture");

/**
 * @returns {string} an authored escaped URL list inside a streamed block
 */
const source = () =>
	originalSource().replace(
		"margin:0px",
		"background:no-repeat url(https://example.com/\\)\\).jpg),\n    no-repeat url(other.png)"
	);

module.exports = { source };
