"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} name configuration name
 * @param {string} devtoolNamespace namespace under test
 * @param {Configuration=} options more options
 * @returns {Configuration} webpack configuration
 */
const createConfig = (name, devtoolNamespace, options) => ({
	name,
	target: "node",
	mode: "development",
	devtool: "source-map",
	entry: { alpha: "./index.js", beta: "./index.js" },
	experiments: { css: true },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	output: {
		filename: `${name}-[name].js`,
		chunkFilename: `${name}-[name].js`,
		uniqueName: "app",
		devtoolNamespace
	},
	...options
});

/** @type {Configuration[]} */
module.exports = [
	createConfig("named", "library-[name]"),
	createConfig("unique", "[uniqueName]-[id]"),
	createConfig("fixed", "library-fixed"),
	createConfig("chunkhash", "[uniqueName]-[chunkhash]"),
	createConfig("concatenated", "library-[name]", {
		optimization: { concatenateModules: true, usedExports: true }
	}),
	createConfig("runtime-chunk", "library-[name]", {
		optimization: { runtimeChunk: "single" }
	})
];
