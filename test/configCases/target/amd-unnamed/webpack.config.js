"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		libraryTarget: "amd"
	},
	node: {
		__dirname: false,
		__filename: false
	},
	plugins: [
		new webpack.BannerPlugin({
			raw: true,
			// reads `deps` as a loader would, so a minimizer keeps the array
			banner: "function define(deps, fn) { fn.apply(null, deps); }\n"
		})
	]
};
