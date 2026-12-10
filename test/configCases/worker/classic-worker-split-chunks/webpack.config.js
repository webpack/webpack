"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	target: "web",
	module: {
		parser: { javascript: { classicWorker: "preserve" } }
	},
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
