"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: "source-map",
	entry: {
		main: "./index.js",
		style: "./style.css"
	},
	output: {
		filename: "[name].js",
		// The written file has no extension, but the asset is still CSS.
		cssFilename: "[name]?b.css"
	},
	node: { __dirname: false, __filename: false },
	experiments: { css: true }
};
