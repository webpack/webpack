"use strict";

// A page with no `<script src>` and no `<link rel="stylesheet">`: the emitted
// `.html` file is the entry's whole output.

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		page: "./page.html"
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js"
	},
	optimization: {
		chunkIds: "named"
	},
	experiments: {
		html: true
	},
	plugins: [
		{
			apply(compiler) {
				// The entry emits no JavaScript, so the assertions ride in on an
				// asset of their own.
				compiler.hooks.compilation.tap("Test", (compilation) => {
					const hooks =
						compiler.webpack.html.HtmlModulesPlugin.getCompilationHooks(
							compilation
						);
					hooks.injectTags.intercept({
						call: (tags, context) => {
							compilation.emitAsset(
								"intercepted.txt",
								new webpack.sources.RawSource(context.outputName)
							);
						}
					});
					compilation.hooks.processAssets.tap(
						{
							name: "copy-test",
							stage:
								compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
						},
						() => {
							const data = fs.readFileSync(path.resolve(__dirname, "test.js"));
							compilation.emitAsset(
								"test.js",
								new webpack.sources.RawSource(data)
							);
						}
					);
				});
			}
		}
	]
};
