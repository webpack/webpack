"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

// A page parsed as a `<tbody>`'s inner HTML is minified in that context too:
// read as a whole document, its bare `<tr><td>` would be dropped.
/** @type {Configuration} */
module.exports = {
	entry: {
		rows: "./rows.html"
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [
			{
				test: /rows\.html$/,
				parser: {
					as: "tbody"
				}
			}
		]
	},
	optimization: {
		minimize: true,
		minimizer: ["..."]
	},
	experiments: {
		html: true
	},
	plugins: [
		{
			/**
			 * @param {Compiler} compiler the compiler
			 * @returns {void}
			 */
			apply(compiler) {
				// The page holds no `it()` of its own, so the test runs from a copy.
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
