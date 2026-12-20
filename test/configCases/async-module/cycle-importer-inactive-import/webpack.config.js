"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	target: "node",
	entry: {
		first: "./first.js",
		second: "./second.js"
	},
	output: {
		filename: "[name].js"
	},
	optimization: {
		minimize: false,
		concatenateModules: false,
		splitChunks: {
			cacheGroups: {
				// `x.js` renders once, in a chunk both runtimes load
				shared: {
					test: /x\.js$/,
					chunks: "all",
					name: "shared",
					enforce: true
				}
			}
		}
	},
	module: {
		rules: [{ test: /b\.js$/, sideEffects: false }]
	}
};
