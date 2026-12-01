"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			m$: path.resolve(__dirname, "x!y/m.js"),
			amd$: path.resolve(__dirname, "x!y/amd.js"),
			"new-url$": path.resolve(__dirname, "x!y/url.js")
		}
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	node: {
		__filename: true,
		__dirname: true
	}
};
