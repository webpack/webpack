"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */
/** @import { BasicMinimizerImplementation, MinimizeFunctionHelpers } from "minimizer-webpack-plugin" */

// Claims SVG and no asset, so the plugin hands it only the SVG body
// `cssMinify` offers, and answers it with a warning beside the code.
/** @type {BasicMinimizerImplementation<Record<string, never>> & MinimizeFunctionHelpers} */
const svgMinimizer = () =>
	Promise.resolve({ code: "<svg></svg>", warnings: ["renderer warns"] });
svgMinimizer.getTypes = () => ["svg"];
svgMinimizer.filter = () => false;

/** @type {Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		minimize: true,
		minimizer: [
			minifyEmittedAssets(__dirname, [
				{
					name: "a.css",
					input: "two-urls.css",
					minimizer: {
						// What the SVG minimizer reports beside its answer reaches the build.
						minify: [webpack.css.cssMinify, svgMinimizer],
						minimizerOptions: [{}, {}]
					}
				}
			])
		]
	}
};
