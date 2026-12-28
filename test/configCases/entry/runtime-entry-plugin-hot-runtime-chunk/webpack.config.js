"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// A page linking only a stylesheet, under HMR, where its entry point
	// already has a runtime when the page gets its script.
	entry: { styled: "./styled.html" },
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js",
		html: true
	},
	optimization: { chunkIds: "named", runtimeChunk: "single" },
	experiments: { css: true, html: true },
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		new webpack.RuntimeEntryPlugin(__dirname, "./client.js"),
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("Test", (compilation) => {
					compilation.hooks.processAssets.tap(
						{
							name: "copy-test",
							stage:
								compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
						},
						() => {
							compilation.emitAsset(
								"test.js",
								new webpack.sources.RawSource(
									fs.readFileSync(path.resolve(__dirname, "test.js"))
								)
							);
						}
					);
				});
			}
		}
	]
};
