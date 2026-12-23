"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} name directory the bundles are emitted to
 * @param {Configuration["output"]=} output output options
 * @param {Configuration["optimization"]=} optimization optimization options
 * @returns {Configuration} the configuration
 */
const config = (name, output, optimization) => ({
	name,
	mode: "development",
	devtool: false,
	target: "node",
	entry: {
		test: "./index.js",
		direct: "./direct.js",
		transitive: "./transitive.js",
		"handled-cycle": "./handled-cycle.js",
		"handled-leaf": "./handled-leaf.js",
		"handled-member": "./handled-member.js"
	},
	output: {
		...output,
		filename: `${name}/[name].js`,
		chunkFilename: `${name}/[name].chunk.js`
	},
	optimization
});

/** @type {Configuration[]} */
module.exports = [
	config("inline-runtime"),
	config("runtime-chunk", undefined, { runtimeChunk: "single" }),
	config("strict-errors", { strictModuleErrorHandling: true })
];
