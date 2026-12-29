"use strict";

const path = require("path");
const webpack = require("../../../../");
const builds = require("./builds");

// The runtime a build reads a chunk with has to load in the Node.js running it.
const [major] = process.versions.node.split(".", 1);

/** @import { Configuration } from "../../../../" */

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => [
	...builds.map(
		/**
		 * @param {builds.Build} build the build
		 * @returns {Configuration} the configuration
		 */
		({ name, format, entry, library, runtimeChunk, split }) => ({
			name,
			target:
				format === "web"
					? format
					: `${format === "async-node" ? format : "node"}${major}`,
			entry,
			output: {
				path: path.join(testPath, name),
				filename: "[name].js",
				module: format === "esm",
				...(library && { library: { type: library } })
			},
			plugins: [
				{
					/**
					 * @param {webpack.Compiler} compiler the compiler
					 */
					apply(compiler) {
						compiler.hooks.thisCompilation.tap("Test", (compilation) => {
							// The output directory is inside a CommonJS package.
							compilation.emitAsset(
								"package.json",
								new webpack.sources.RawSource(
									format === "esm" ? '{"type":"module"}' : "{}"
								)
							);
						});
					}
				}
			],
			optimization: {
				chunkIds: "named",
				minimize: false,
				runtimeChunk: runtimeChunk === "single" ? { name: "runtime" } : false,
				...(split && {
					splitChunks: {
						cacheGroups: {
							leaf: {
								name: "leaf",
								chunks: "all",
								test: /leaf\.js$/,
								enforce: true
							}
						}
					}
				})
			}
		})
	),
	{
		name: "test",
		target: "node",
		entry: "./index.js",
		output: { path: testPath, filename: "bundle.js" },
		node: { __dirname: false },
		plugins: [new webpack.DefinePlugin({ CASE: JSON.stringify(__dirname) })]
	}
];
