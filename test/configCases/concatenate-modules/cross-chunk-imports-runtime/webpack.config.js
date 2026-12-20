"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/**
 * Returns the configuration for one value of the option.
 * @param {number} index the configuration index
 * @param {true | "always"} crossChunkImports the option value
 * @param {boolean=} strictModuleErrorHandling whether a failed module rethrows its error
 * @returns {Configuration} configuration
 */
const config = (index, crossChunkImports, strictModuleErrorHandling) => ({
	mode: "production",
	target: "node",
	entry: "./index.js",
	stats: { optimizationBailout: true },
	output: {
		module: true,
		chunkFormat: "module",
		publicPath: "./",
		filename: `bundle${index}.mjs`,
		chunkFilename: `[name]-${index}.chunk.mjs`,
		strictModuleErrorHandling
	},
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports },
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[\\/]shared[\\/]/,
					name: "shared",
					chunks: "async",
					minChunks: 2,
					minSize: 0,
					enforce: true
				}
			}
		}
	}
});

module.exports = [
	config(0, "always"),
	config(1, true),
	config(2, "always", true)
];
