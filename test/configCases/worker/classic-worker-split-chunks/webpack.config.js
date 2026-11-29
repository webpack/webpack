"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		module: true,
		filename: "[name].mjs"
	},
	optimization: {
		splitChunks: {
			chunks: "all",
			minSize: 0
		}
	}
};
