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
		emitOnErrors: true,
		splitChunks: {
			chunks: "all",
			minSize: 0
		}
	}
};
