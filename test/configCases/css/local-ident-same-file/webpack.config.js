"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {"development" | "production"} mode mode
 * @param {string=} localIdentName local ident name
 * @returns {Configuration} configuration
 */
const getConfig = (mode, localIdentName) => ({
	target: "web",
	mode,
	devtool: false,
	experiments: { css: true },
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
	}
});

/** @type {Configuration[]} */
module.exports = [
	getConfig("development"),
	getConfig("production"),
	getConfig("development", "[hash]-[local]")
];
