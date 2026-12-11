"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration[]} */
module.exports = [
	{
		output: {
			libraryTarget: "global"
		},
		externals: {
			external: ["process", "version"]
		},
		plugins: [
			new webpack.DefinePlugin({
				// the expression, not its value: a value would put the Node.js version
				// into the bundle, which then changes with every Node.js release
				EXPECTED: "process.version"
			})
		]
	},
	{
		externals: {
			external: ["Array", "isArray"]
		},
		plugins: [
			new webpack.DefinePlugin({
				EXPECTED: "Array.isArray"
			})
		]
	}
];
