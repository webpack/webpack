"use strict";

// A browser percent decodes `%50` in a url to `P`, so every url a page or a hint
// writes for an emitted file has to spell its `%` as `%25`.

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: ["web", "es2022"],
	entry: { page: "./page.html" },
	output: {
		filename: "[name]%50.mjs",
		chunkFilename: "[name]%50.chunk.mjs",
		htmlFilename: "[name]%50.html",
		module: true
	},
	module: {
		parser: {
			html: {
				sources: ["...", { tag: "a", attribute: "href", type: "html" }]
			}
		}
	},
	stats: { chunkGroupResourceHints: true },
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
