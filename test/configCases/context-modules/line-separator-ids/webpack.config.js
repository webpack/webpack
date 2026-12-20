"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	output: {
		pathinfo: false
	},
	optimization: {
		moduleIds: "named"
	},
	plugins: [
		new webpack.ContextReplacementPlugin(
			/[\\/]dir$/,
			path.resolve(__dirname, "dir"),
			{
				"./x\u2028y": "./x.js"
			}
		)
	]
};
