"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// Pages `output.html` writes for scripts, an HTML entry point and one linking
	// only a stylesheet, under HMR, where a page's module builds JavaScript too.
	entry: {
		shared: "./shared.js",
		app: { import: "./app.js", dependOn: "shared" },
		page: "./page.html",
		styled: "./styled.html"
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js",
		html: true
	},
	optimization: { chunkIds: "named" },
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
