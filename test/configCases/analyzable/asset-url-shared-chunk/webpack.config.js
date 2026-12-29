"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// Code is generated per set of entries, and here the asset's set is not the one its
// consumer has: one of the two sits in a chunk both entries load, the other in each.

/**
 * @param {number} index the index of the configuration
 * @param {RegExp} shared the module to put into the shared chunk
 * @param {boolean} sharedConsumer whether that is the consumer, instead of the asset
 * @returns {Configuration} the configuration
 */
const config = (index, shared, sharedConsumer) => ({
	target: ["web", "es2022"],
	mode: "development",
	devtool: false,
	entry: { first: "./first.js", second: "./second.js" },
	externals: { fs: "node-commonjs fs", path: "node-commonjs path" },
	output: {
		module: true,
		filename: `[name]-${index}.mjs`,
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	},
	optimization: {
		splitChunks: {
			cacheGroups: {
				default: false,
				defaultVendors: false,
				shared: { name: "shared", chunks: "all", enforce: true, test: shared }
			}
		}
	},
	plugins: [new webpack.DefinePlugin({ SHARED_CONSUMER: sharedConsumer })]
});

module.exports = [config(0, /asset\.txt$/, false), config(1, /url\.js$/, true)];
