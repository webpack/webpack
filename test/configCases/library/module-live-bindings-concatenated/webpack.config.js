"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration["optimization"]} */
const sharedRuntime = { runtimeChunk: "single" };

/** @type {Configuration["optimization"]} */
const ownRuntimes = {
	splitChunks: {
		cacheGroups: {
			shared: {
				test: /(barrel|first|second)\.js$/,
				chunks: "all",
				name: "shared",
				enforce: true
			}
		}
	}
};

/** @type {[string, Configuration["optimization"]][]} */
const cases = [
	["./index.js", sharedRuntime],
	["./late.js", sharedRuntime],
	["./index.js", { ...sharedRuntime, mangleExports: false }],
	["./late.js", { ...sharedRuntime, mangleExports: false }],
	["./runtimes.js", ownRuntimes]
];

/** @type {Configuration[]} */
module.exports = cases.map(([main, optimization], index) => ({
	mode: "production",
	target: "node14",
	entry: {
		main,
		library: { import: "./library.js", library: { type: "module" } },
		other: { import: "./library.js", library: { type: "module" } }
	},
	output: {
		module: true,
		filename: `[name]-${index}.mjs`,
		chunkFilename: `[name]-${index}.chunk.mjs`
	},
	optimization,
	plugins: [
		new webpack.DefinePlugin({
			LIBRARY: JSON.stringify(`./library-${index}.mjs`),
			OTHER: JSON.stringify(`./other-${index}.mjs`)
		})
	]
}));
