"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const jsMinify = require("../../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { filename: "bundle0.js" },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				// Keep coverage counters in the process running the tests.
				parallel: false,
				minify: jsMinify,
				// `/*!` comments stay where they are, for the minifier to keep.
				extractComments: false,
				// `v-0>>>1` names another error for a BigInt than `v>>>1`.
				minimizerOptions: {
					compress: { pure_conversions: true },
					mangle: false
				}
			})
		]
	}
};
