"use strict";

// An `.html` entry left unextracted under HMR: the page is a JavaScript string,
// so linking it into its script's chunk must not emit it as a page after all.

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
		filename: "[name].js"
	},
	module: {
		generator: {
			html: {
				extract: false
			}
		}
	},
	experiments: {
		html: true
	},
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		{
			apply(compiler) {
				// A free-standing runner: the page entry's own output carries no `it()`.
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
