"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * Returns the configuration for one way of naming the chunks.
 * @param {number} index the configuration index
 * @param {NonNullable<Configuration["output"]>} output the output options under test
 * @returns {Configuration} configuration
 */
const config = (index, output) => ({
	mode: "production",
	target: "node",
	entry: {
		bundle: { import: "./index.js", filename: `bundle${index}.mjs` },
		main: "./main.js",
		other: "./other.js"
	},
	output: { module: true, ...output },
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports: "always" },
		splitChunks: {
			cacheGroups: {
				lib: {
					name: "lib",
					chunks: (chunk) => chunk.name !== "bundle",
					test: /lib\.js$/,
					enforce: true
				},
				shared: {
					name: "shared",
					chunks: "async",
					test: /shared\.js$/,
					enforce: true
				}
			}
		}
	}
});

module.exports = [
	config(0, {
		filename: "[name].[contenthash:8].mjs",
		chunkFilename: "c/[name].[contenthash:8].mjs",
		chunkImportMap: true
	}),
	config(1, {
		filename: "[name].[chunkhash].mjs",
		chunkFilename: "[name].[chunkhash].[fullhash:6].mjs",
		chunkImportMap: { baseUrl: "/app/", fileName: "maps/importmap.json" }
	}),
	config(2, {
		publicPath: "https://cdn.example/assets/",
		filename: "[name].[contenthash].mjs",
		// a function names each chunk on its own in the runtime
		chunkFilename: (pathData) =>
			pathData.chunk && pathData.chunk.name === "a"
				? "a/[name].[contenthash:base64url:10].mjs"
				: "[name].[contenthash].mjs",
		chunkImportMap: { fileName: "importmap-2.json" }
	})
];
