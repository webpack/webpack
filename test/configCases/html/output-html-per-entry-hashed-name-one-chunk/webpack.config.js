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

// Both pages are named `index.[contenthash].html` and `splitChunks` moves them
// into one chunk, so only the hashes tell their names apart.
/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		a: "./src/a/index.html",
		b: { import: "./src/b/index.html", html: { csp: true } }
	},
	output: {
		filename: "[name].[contenthash].js",
		htmlFilename: "[name].[contenthash].html"
	},
	optimization: {
		minimize: false,
		realContentHash: true,
		splitChunks: {
			chunks: "all",
			minSize: 0,
			cacheGroups: {
				pages: { test: /index\.html$/, name: "pages", enforce: true }
			}
		}
	},
	experiments: { html: true },
	plugins: [copyTest]
};
