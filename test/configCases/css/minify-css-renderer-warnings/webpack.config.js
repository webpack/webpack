"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../");

/** @import { Configuration, WebpackPluginInstance } from "../../../../" */
/** @import { BasicMinimizerImplementation, MinimizeFunctionHelpers } from "minimizer-webpack-plugin" */

/** @type {WebpackPluginInstance} */
const emitInput = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "emit-input",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					compilation.emitAsset(
						"a.css",
						new webpack.sources.RawSource(
							fs.readFileSync(path.join(__dirname, "two-urls.css"), "utf8")
						)
					);
				}
			);
		});
	}
};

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
			new MinimizerPlugin({
				test: /^a\.css$/,
				// Keep coverage counters in the process running the tests.
				parallel: false,
				// What the SVG minimizer reports beside its answer reaches the build.
				minify: [webpack.css.cssMinify, svgMinimizer],
				minimizerOptions: [{}, {}]
			})
		]
	},
	plugins: [emitInput]
};
