"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} name the output directory
 * @param {Configuration["optimization"]} optimization extra optimization options
 * @returns {Configuration} configuration
 */
const config = (name, optimization) => ({
	name,
	mode: "production",
	devtool: false,
	target: "node",
	entry: {
		first: "./first.js",
		second: "./second.js"
	},
	output: {
		filename: `${name}/[name].js`
	},
	optimization: {
		minimize: false,
		concatenateModules: false,
		...optimization
	},
	module: {
		rules: [{ test: /[pq]\.js$/, sideEffects: false }]
	}
});

module.exports = [
	config("separate", {}),
	// The cycle's modules render once, in a chunk both runtimes load.
	config("shared", {
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[abmnxy]\.js$|tla\.js$/,
					chunks: "all",
					name: "shared",
					enforce: true
				}
			}
		}
	})
];
