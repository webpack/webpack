"use strict";

const {
	source: originalSource
} = require("../kept-tree-a-block-past-the-stream-threshold-prints-again-and-again/fixture");

/**
 * @returns {string} blank gaps on both sides of streamed top-level blocks
 */
const source = () =>
	originalSource().replace("}@layer", "}\n\n@layer").replace("}.z", "}\n \n.z");

module.exports = { source };
