"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "production",
	devtool: false,
	cache: { type: "memory" },
	output: {
		module: true,
		filename: "bundle.mjs",
		chunkFilename: "[name].[contenthash].mjs"
	},
	externalsType: "module",
	externals: ["node:os", "node:fs"],
	optimization: {
		concatenateModules: false,
		minimize: false,
		// The file name then comes from the module hashes, not the content.
		realContentHash: false,
		chunkIds: "named",
		splitChunks: {
			cacheGroups: {
				big: {
					test: /[\\/](big|dep)\.js$/,
					chunks: "async",
					name: "big",
					minSize: 0,
					enforce: true
				}
			}
		}
	}
};
