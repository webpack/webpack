"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	devtool: false,
	output: {
		module: true,
		workerChunkFilename: "[name].mjs"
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
