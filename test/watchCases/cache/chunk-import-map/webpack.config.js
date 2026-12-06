"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [true, false].map((realContentHash, index) => ({
	name: `compiler-${index}`,
	mode: "production",
	target: "node",
	cache: { type: "filesystem" },
	entry: {
		bundle: { import: "./index.js", filename: `bundle${index}.mjs` },
		main: "./main.js",
		other: "./other.js"
	},
	output: {
		module: true,
		filename: `[name]-${index}.[contenthash].mjs`,
		chunkFilename: `[name]-${index}.[contenthash].mjs`,
		chunkImportMap: { fileName: `importmap-${index}.json` },
		clean: false
	},
	plugins: [new DefinePlugin({ NAME: JSON.stringify(`compiler-${index}`) })],
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports: "always" },
		realContentHash,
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
}));
