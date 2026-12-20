"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [/dont/, /dont/g, /.*dont/y].map((pattern) => ({
	plugins: [new webpack.ContextExclusionPlugin(pattern)]
}));
