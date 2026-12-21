"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const jsMinify = require("../../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../../" */

/**
 * @param {number} index the bundle's number
 * @param {boolean} extractComments how comments are taken out
 * @param {((node: number, comment: { value: string }) => boolean)=} comments which comments the minifier keeps
 * @returns {Configuration} the configuration
 */
const config = (index, extractComments, comments) => ({
	mode: "production",
	output: { filename: `bundle${index}.js` },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				// Keep coverage counters in the process running the tests.
				parallel: false,
				minify: jsMinify,
				extractComments,
				minimizerOptions: {
					compress: { passes: 2 },
					mangle: false,
					format: { comments }
				}
			})
		]
	}
});

module.exports = [
	// Extraction hands the minifier a callback keeping no comment.
	config(0, true),
	config(1, false, (node, comment) => comment.value.includes("kept"))
];
