"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	target: "web",
	devtool: false,
	output: {
		module: true,
		workerChunkFilename: "[name].mjs",
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [
			{
				test: /legacy-caller\.js$/,
				parser: { classicWorker: "preserve" }
			}
		]
	}
};
