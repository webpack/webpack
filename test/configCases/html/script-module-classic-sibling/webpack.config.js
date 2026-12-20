"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: ["web", "es2022"],
	entry: {
		page: "./page.html",
		"no-space-defer": "./no-space-defer.html",
		"no-space": "./no-space.html",
		"type-last": "./type-last.html",
		attrs: "./attrs.html",
		nbsp: "./nbsp.html",
		"entry-adjacent-async": "./entry-adjacent-async.html",
		"entry-adjacent-defer": "./entry-adjacent-defer.html",
		"slash-async": "./slash-async.html",
		"slash-defer": "./slash-defer.html"
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js",
		htmlFilename: "[name].html"
	},
	optimization: { chunkIds: "named", runtimeChunk: "single" },
	experiments: { html: true },
	plugins: [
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
