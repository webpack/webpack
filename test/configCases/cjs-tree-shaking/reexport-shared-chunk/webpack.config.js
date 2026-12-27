"use strict";

/**
 * @param {number} i config index, which names the bundles
 * @param {import("../../../../").Configuration["optimization"]} optimization optimization options
 * @returns {import("../../../../").Configuration} configuration
 */
const config = (i, optimization) => ({
	mode: "production",
	target: "node",
	entry: { reader: "./reader.js", other: "./other.js" },
	output: { filename: `[name].${i}.js` },
	module: {
		rules: [{ test: /(pure|inline)\.js$/, sideEffects: false }]
	},
	optimization: {
		...optimization,
		splitChunks: {
			cacheGroups: {
				// one copy of the re-exporting module for both runtimes
				shared: {
					name: `shared.${i}`,
					test: /reexport\.js$/,
					chunks: "all",
					enforce: true
				}
			}
		}
	}
});

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	config(0, { concatenateModules: false, minimize: false }),
	config(1, { concatenateModules: { commonjs: true }, minimize: false }),
	config(2, {})
];
