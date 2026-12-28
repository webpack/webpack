"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		main: { import: "./index.js", worker: true }
	},
	optimization: {
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /shared/,
					name: "shared",
					chunks: "all",
					enforce: true
				}
			}
		}
	},
	output: {
		workerChunkFilename: "[fullhash].[name].js"
	}
};
