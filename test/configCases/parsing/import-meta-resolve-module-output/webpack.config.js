"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "web",
		output: {
			assetModuleFilename: "[name][ext]"
		},
		experiments: {
			futureDefaults: true
		}
	},
	{
		target: "web",
		output: {
			module: true,
			assetModuleFilename: "[name][ext]"
		},
		experiments: {
			outputModule: true
		}
	}
];
