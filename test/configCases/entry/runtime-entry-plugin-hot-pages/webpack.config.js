"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// Pages `output.html` writes for scripts, and HTML entry points: one linking
	// only a stylesheet, one a script depends on; under HMR, as JavaScript too.
	entry: {
		shared: "./shared.js",
		app: { import: "./app.js", dependOn: "shared" },
		page: "./page.html",
		styled: "./styled.html",
		held: "./held.html",
		"uses-held": { import: "./uses-held.js", dependOn: "held" },
		lazy: "./lazy.html"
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
