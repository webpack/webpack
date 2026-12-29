"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @typedef {{ target: string, runtimeChunk: "single" | "multiple" | false, realContentHash: boolean }} Build */

/** @type {Build[]} */
const builds = [
	{ target: "node", runtimeChunk: "single", realContentHash: true },
	{ target: "node", runtimeChunk: "single", realContentHash: false },
	{ target: "node", runtimeChunk: false, realContentHash: true },
	{ target: "node", runtimeChunk: "multiple", realContentHash: true },
	{ target: "async-node", runtimeChunk: "single", realContentHash: true },
	{ target: "async-node", runtimeChunk: false, realContentHash: false },
	{ target: "webworker", runtimeChunk: "single", realContentHash: true },
	{ target: "webworker", runtimeChunk: false, realContentHash: true },
	{ target: "web", runtimeChunk: false, realContentHash: true }
];

/**
 * A second process restoring the first one's cache, as separate `webpack` runs do.
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => [
	{ name: "test", target: "node", output: { clean: false } },
	...builds.map(
		({ target, runtimeChunk, realContentHash }, index) =>
			/** @type {Configuration} */ ({
				name: `${target} ${runtimeChunk} ${realContentHash}`,
				mode: "production",
				target,
				devtool: false,
				cache: { type: "filesystem" },
				entry: {
					base: "./base.js",
					shared: { import: "./shared.js", dependOn: "base" },
					styles: { import: "./styles.css", dependOn: "shared" },
					server: { import: "./server.js", dependOn: "styles" }
				},
				output: {
					path: path.join(testPath, `build-${index}`),
					filename: "[name].[contenthash].js",
					chunkFilename: "[name].[contenthash].js",
					publicPath: "",
					// Node.js 10 and 12 can't load `node:fs`.
					environment: { nodePrefixForCoreModules: false },
					// Kept, so a stale name loads the former code instead of nothing.
					clean: false
				},
				experiments: { css: true },
				optimization: {
					minimize: false,
					chunkIds: "named",
					realContentHash,
					runtimeChunk,
					splitChunks: {
						cacheGroups: {
							helper: {
								name: "helper",
								chunks: "all",
								test: /helper\.js$/,
								enforce: true
							}
						}
					}
				}
			})
	)
];
