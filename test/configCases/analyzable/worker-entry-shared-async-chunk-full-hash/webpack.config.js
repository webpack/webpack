"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		worker: { import: "./worker.js", worker: true },
		main: "./index.js"
	},
	optimization: {
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[\\/]shared\.js$/,
					name: "shared",
					chunks: "all",
					enforce: true
				}
			}
		}
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].js",
		workerChunkFilename: "[fullhash].[name].js"
	}
};
