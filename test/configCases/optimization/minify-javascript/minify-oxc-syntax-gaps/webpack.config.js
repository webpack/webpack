"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const jsMinify = require("../../../../../lib/javascript/js-minify");

/** @import { MinifyOptions } from "../../../../../lib/javascript/syntax-printer.js" */
/** @import { Configuration } from "../../../../../" */

/** @type {MinifyOptions[]} */
const minimizerOptions = [
	{ compress: { passes: 2, pure_conversions: false }, mangle: false },
	{ compress: { pure_conversions: false } },
	{
		compress: { pure_conversions: false },
		format: { keep_quoted_props: true }
	},
	{ compress: { side_effects: false, pure_conversions: false } }
];

/** @type {Configuration[]} */
module.exports = minimizerOptions.map((options, index) => ({
	mode: "production",
	target: ["web", "es2022"],
	experiments: { futureDefaults: true },
	output: { filename: `bundle${index}.js`, module: false },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				// Keep coverage counters in the process running the tests.
				parallel: false,
				minify: jsMinify,
				minimizerOptions: options
			})
		]
	}
}));
