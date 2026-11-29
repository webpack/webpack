"use strict";

// The library entry of `html-entry-library-js-asset` under HMR, which links the
// page into its script's chunk: the entry's own JS asset is still the library.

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
		chunkFilename: "[name].chunk.js",
		library: {
			type: "commonjs2"
		},
		// A hint naming this entry covers both halves of the page: its own
		// library JavaScript and the script the parser extracted from it.
		resourceHints: [{ rel: "preload", as: "script", entry: "page" }]
	},
	optimization: {
		chunkIds: "named"
	},
	experiments: {
		html: true
	},
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		{
			apply(compiler) {
				// Provide a free-standing test runner; the html entry's JS asset
				// exports the page markup and carries no `it()` calls of its own.
				compiler.hooks.compilation.tap("Test", (compilation) => {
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
