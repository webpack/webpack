"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	target: "web",
	entry: { index: "./index.html", "pages/sub": "./sub.html" },
	output: {
		filename: "assets/[name].[contenthash:8].mjs",
		chunkFilename: "assets/[name].[contenthash:8].mjs",
		htmlFilename: (pathData) =>
			/sub\.html$/.test(/** @type {string} */ (pathData.filename))
				? "pages/sub.html"
				: "index.html",
		publicPath: "",
		module: true,
		chunkImportMap: true
	},
	optimization: {
		minimize: false,
		splitChunks: {
			chunks: "all",
			minSize: 0,
			cacheGroups: {
				shared: { test: /shared/, name: "shared", enforce: true }
			}
		}
	},
	experiments: { html: true, outputModule: true },
	plugins: [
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
