"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string | RegExp} sourceTest loader source condition
 * @param {string} name configuration name
 * @returns {Configuration} webpack configuration
 */
const createConfig = (sourceTest, name) => ({
	name,
	mode: "development",
	devtool: false,
	cache: { type: "filesystem" },
	// Parallel children share the output directory.
	output: { filename: `bundle-${name}.js`, clean: false },
	module: {
		rules: [
			{
				test: /value\.js$/,
				use: [
					{
						loader: path.resolve(
							__dirname,
							"../../../configCases/loaders/source-test/transform-loader.js"
						),
						options: { value: "filtered" },
						sourceTest
					}
				]
			}
		]
	}
});

module.exports = [
	createConfig("// marker", "string"),
	createConfig(/marker/, "regexp")
];
