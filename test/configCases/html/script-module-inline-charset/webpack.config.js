"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

/** @type {WebpackPluginInstance} */
const copyTest = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "copy-test",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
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
};

/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		page: "./page.html",
		"utf8-page": "./utf8-page.html",
		inlined: "./inlined.html"
	},
	output: {
		htmlFilename: "[name].html",
		filename: "[name].js",
		// a chunk written into the page is in the page's encoding
		html: { inline: [/^inlined/] }
	},
	experiments: { html: true },
	plugins: [copyTest]
};
