"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Configuration, WebpackPluginInstance } from "../../../../../" */

/** @type {WebpackPluginInstance} */
const emitBytes = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "emit-bytes",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					// A Buffer source reaches `xmlMinify` as a Buffer, read as UTF-8.
					compilation.emitAsset(
						"data.xml",
						new webpack.sources.RawSource(
							fs.readFileSync(path.join(__dirname, "data.xml"))
						)
					);
				}
			);
		});
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { pathinfo: false },
	plugins: [emitBytes],
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				// Keep coverage counters in the process running the tests.
				parallel: false,
				test: /\.xml$/,
				minify: webpack.html.xmlMinify
			})
		]
	}
};
