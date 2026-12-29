"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * Every entry but one shares its image, so its runtime is read from that one's chunk.
 * @param {boolean} cacheUnaffected whether unaffected modules keep their code
 * @returns {Configuration} the configuration
 */
const swappedRuntimes = (cacheUnaffected) => {
	let context = "";
	return {
		name: `swapped-runtimes-${cacheUnaffected}`,
		mode: "development",
		devtool: false,
		target: ["web", "es2022"],
		cache: { type: "memory" },
		entry: {
			a1: { import: "./first.js", runtime: "a" },
			a2: { import: "./first.js", runtime: "a" },
			b1: { import: "./first.js", runtime: "b" },
			b2: { import: "./first.js", runtime: "b" },
			second: "./second.js"
		},
		output: {
			clean: false,
			module: true,
			filename: `swapped-${cacheUnaffected}/[name].mjs`,
			cssFilename: `swapped-${cacheUnaffected}/[name].css`,
			assetModuleFilename: `swapped-${cacheUnaffected}/[runtime]/[name][ext]`
		},
		module: { rules: [{ test: /\.png$/, type: "asset/resource" }] },
		experiments: { css: true, cacheUnaffected },
		plugins: [
			{
				apply(compiler) {
					({ context } = compiler);
				}
			}
		],
		optimization: {
			splitChunks: {
				cacheGroups: {
					default: false,
					defaultVendors: false,
					image: {
						name: "image",
						chunks: ({ name }) =>
							/^[ab][12]$/.test(/** @type {string} */ (name)) &&
							name !==
								fs.readFileSync(path.join(context, "alone.txt"), "utf8").trim(),
						enforce: true,
						test: /\.png$/
					}
				}
			}
		}
	};
};

/** @type {Configuration[]} */
module.exports = [
	{
		name: "test",
		mode: "development",
		target: "node",
		output: { clean: false, filename: "bundle.js" }
	},
	swappedRuntimes(true),
	swappedRuntimes(false),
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
