"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "web",
		mode: "development",
		devtool: false,
		plugins: [new webpack.HotModuleReplacementPlugin()],
		experiments: {
			css: true
		}
	},
	{
		target: "web",
		mode: "development",
		devtool: false,
		output: {
			module: true
		},
		module: {
			parser: {
				"css/auto": { exportType: "style" }
			}
		},
		plugins: [new webpack.HotModuleReplacementPlugin()],
		experiments: {
			css: true,
			outputModule: true
		}
	}
];
