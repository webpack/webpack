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

// Each entry's page ends up outside its entry's chunk: `splitChunks` moves
// one, the `dependOn` parent holds the other. Their entries still own them.
/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		split: { import: "./src/split.html", html: { csp: true } },
		shared: "./src/shared.js",
		depend: {
			import: "./src/depend.html",
			dependOn: "shared",
			html: { csp: true }
		},
		plain: "./src/plain.html"
	},
	output: { filename: "[name].js" },
	optimization: {
		minimize: false,
		splitChunks: {
			chunks: "all",
			minSize: 0,
			cacheGroups: {
				pages: { test: /split\.html$/, name: "pages", enforce: true }
			}
		}
	},
	experiments: { html: true },
	plugins: [copyTest]
};
