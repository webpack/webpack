"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "production",
	devtool: false,
	// Code generation is reused across rebuilds only with a cache.
	cache: { type: "memory" },
	output: { module: true, filename: "bundle.mjs" },
	externalsType: "module",
	externals: ["node:os", "node:fs"],
	optimization: { concatenateModules: false, minimize: false }
};
