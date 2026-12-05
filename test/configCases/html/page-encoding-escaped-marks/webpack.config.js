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
	mode: "development",
	devtool: false,
	entry: {
		srcdoc: "./srcdoc.html",
		esc: "./esc.html",
		held: "./held.js"
	},
	output: {
		htmlFilename: "[name].html",
		filename: "[name].js",
		chunkFilename: "[name].chunk.js",
		cssFilename: "[name].css"
	},
	optimization: { chunkIds: "named" },
	experiments: { html: true, css: true },
	plugins: [copyTest]
};
