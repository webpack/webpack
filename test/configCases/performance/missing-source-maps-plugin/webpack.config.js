"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

const use = path.resolve(__dirname, "losing-loader.js");

/**
 * @param {Configuration["devtool"]} devtool the devtool
 * @param {NonNullable<Configuration["plugins"]>} plugins the plugins
 * @returns {Configuration} the configuration
 */
const config = (devtool, plugins) => ({
	mode: "development",
	target: "web",
	devtool,
	experiments: {
		css: true
	},
	module: {
		rules: [{ test: /(?:lost\.js|linked\.css)$/, use }]
	},
	plugins,
	performance: {
		hints: "warning",
		sourceMaps: true
	}
});

/** @type {Configuration[]} */
module.exports = [
	config(false, [
		new webpack.SourceMapDevToolPlugin({ filename: "[file].map" })
	]),
	config("eval-source-map", [
		new webpack.SourceMapDevToolPlugin({
			filename: "[file].map",
			test: /\.css$/
		})
	]),
	config(false, [new webpack.EvalSourceMapDevToolPlugin({})]),
	// Another plugin's own source maps
	config(false, [
		(compiler) => {
			compiler.hooks.compilation.tap("CustomPlugin", (compilation) => {
				compilation.hooks.buildModule.tap("CustomPlugin", (module) => {
					module.useSourceMap = true;
				});
			});
		}
	])
];
