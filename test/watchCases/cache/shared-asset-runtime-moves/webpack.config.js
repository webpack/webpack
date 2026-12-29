"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		name: "test",
		mode: "development",
		target: "node",
		output: { clean: false, filename: "bundle.js" }
	},
	...[true, false].map(
		/**
		 * @param {boolean} cacheUnaffected whether unaffected modules keep their code
		 * @returns {Configuration} the configuration
		 */
		(cacheUnaffected) => ({
			name: `cache-unaffected-${cacheUnaffected}`,
			mode: "development",
			devtool: false,
			target: ["web", "es2022"],
			cache: { type: "memory" },
			entry: { first: "./first.js", second: "./second.js" },
			output: {
				clean: false,
				module: true,
				filename: `${cacheUnaffected}/[name].mjs`,
				cssFilename: `${cacheUnaffected}/[name].css`,
				assetModuleFilename: `${cacheUnaffected}/[runtime]/[name][ext]`
			},
			module: { rules: [{ test: /\.png$/, type: "asset/resource" }] },
			experiments: { css: true, cacheUnaffected },
			optimization: {
				splitChunks: {
					cacheGroups: {
						image: {
							name: "image",
							chunks: "all",
							minChunks: 2,
							enforce: true,
							test: /\.png$/
						}
					}
				}
			}
		})
	)
];
