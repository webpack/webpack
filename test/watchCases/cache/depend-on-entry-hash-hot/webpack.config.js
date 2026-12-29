"use strict";

const path = require("path");
const { HotModuleReplacementPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => [
	{ name: "test", target: "node", output: { clean: false } },
	...["node", "async-node", "web"].map(
		(target) =>
			/** @type {Configuration} */ ({
				name: target,
				mode: "production",
				target,
				devtool: false,
				cache: { type: "memory" },
				entry: {
					base: "./base.js",
					shared: { import: "./shared.js", dependOn: "base" },
					server: { import: "./server.js", dependOn: "shared" }
				},
				output: {
					path: path.join(testPath, target),
					filename: "[name].[contenthash].js",
					chunkFilename: "[name].[contenthash].js",
					publicPath: "",
					// Node.js 10 and 12 can't load `node:fs`.
					environment: { nodePrefixForCoreModules: false },
					clean: false
				},
				plugins: [new HotModuleReplacementPlugin()],
				optimization: {
					minimize: false,
					chunkIds: "named",
					runtimeChunk: "single"
				}
			})
	)
];
