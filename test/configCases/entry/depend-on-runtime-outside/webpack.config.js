"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration} the configuration
 */
module.exports = (env, { testPath }) => ({
	target: "node",
	entry: {
		base: "./base.js",
		main: { import: "./index.js", dependOn: "base" }
	},
	node: { __filename: false },
	output: {
		path: path.join(testPath, "output"),
		allowOutside: true,
		// Only a function can return a name with a leading slash.
		filename: ({ chunk }) =>
			chunk && chunk.name === "runtime"
				? "/../runtime-files/runtime.js"
				: "[name].js"
	},
	optimization: { runtimeChunk: "single" }
});
