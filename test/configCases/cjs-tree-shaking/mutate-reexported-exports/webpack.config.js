"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {Configuration} options configuration options
 * @returns {Configuration} configuration
 */
const variant = (options) => ({
	devtool: false,
	target: "node",
	...options,
	module: {
		rules: [
			{
				test: path.resolve(__dirname, "sef-settings.cjs"),
				sideEffects: false
			}
		]
	}
});

/** @type {Configuration[]} */
module.exports = [
	variant({
		mode: "production",
		optimization: {
			concatenateModules: false,
			mangleExports: false,
			minimize: false,
			moduleIds: "named"
		}
	}),
	variant({
		mode: "production",
		optimization: {
			concatenateModules: { commonjs: true },
			mangleExports: "deterministic",
			minimize: false
		}
	}),
	variant({
		mode: "production",
		optimization: {
			concatenateModules: { commonjs: true },
			mangleExports: "size",
			minimize: true
		}
	}),
	variant({ mode: "development" })
];
