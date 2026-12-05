"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/**
 * Returns the configuration for one way of placing the entry chunk.
 * @param {number} index the configuration index
 * @param {{ runtimeChunk?: boolean, hashed?: boolean, publicPath?: string, initialSplit?: boolean, library?: boolean }} variant what differs
 * @returns {Configuration} configuration
 */
const config = (
	index,
	{ runtimeChunk, hashed, publicPath = "auto", initialSplit, library }
) => ({
	mode: "production",
	target: "node",
	entry: { [`bundle${index}`]: "./index.js" },
	stats: { optimizationBailout: true },
	output: {
		module: true,
		chunkFormat: "module",
		publicPath,
		filename: hashed ? "[name].[contenthash].mjs" : "[name].mjs",
		chunkFilename: `[name]-${index}.chunk.mjs`,
		library: library ? { type: "module" } : undefined
	},
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports: "always" },
		runtimeChunk: runtimeChunk ? { name: `runtime-${index}` } : false,
		splitChunks: initialSplit
			? {
					cacheGroups: {
						initial: {
							test: /[\\/]initial[\\/]/,
							name: `initial-${index}`,
							chunks: "initial",
							minSize: 0,
							enforce: true
						}
					}
				}
			: false
	}
});

module.exports = [
	// the runtime is in the entry chunk
	config(0, {}),
	// the entry chunk imports a runtime chunk
	config(1, { runtimeChunk: true }),
	// an importer can't name a file whose hash comes after its own
	config(2, { hashed: true }),
	// on-demand chunks resolve against a public path the entry may not share
	config(3, { publicPath: "./" }),
	// the entry imports its initial chunk first
	config(4, { initialSplit: true }),
	// a library's live exports need the entry inlined at the top level
	config(5, { runtimeChunk: true, library: true })
];
