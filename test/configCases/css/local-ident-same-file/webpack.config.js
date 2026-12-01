"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {"development" | "production"} mode mode
 * @param {string=} localIdentName local ident name
 * @param {"named" | "deterministic"=} moduleIds module ids
 * @returns {Configuration} configuration
 */
const getConfig = (mode, localIdentName, moduleIds) => ({
	target: "web",
	mode,
	devtool: false,
	experiments: { css: true },
	optimization: moduleIds ? { moduleIds } : undefined,
	module: {
		generator: localIdentName ? { "css/auto": { localIdentName } } : undefined,
		rules: [
			{
				test: /\.css$/,
				type: "css/auto",
				oneOf: [
					{
						resourceQuery: /^\?inline$/,
						parser: { exportType: "text" }
					}
				]
			}
		]
	},
	plugins: [
		new webpack.DefinePlugin({
			// A numeric module id and a module hash belong to each module, not
			// to its file, so those names differ between modules of one file.
			SAME_NAMES: JSON.stringify(
				moduleIds !== "deterministic" &&
					!(localIdentName || "").includes("[modulehash]")
			)
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	getConfig("development"),
	getConfig("production"),
	getConfig("development", "[hash]-[local]"),
	getConfig("development", "[id]-[local]", "deterministic"),
	getConfig("development", "[id]-[modulehash]-[local]")
];
