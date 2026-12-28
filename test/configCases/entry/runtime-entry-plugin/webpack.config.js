"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	entry: {
		a: "./a.js",
		b: { import: "./b.js", dependOn: "a" },
		skipped: "./skipped.js",
		style: "./style.css",
		page: "./page.html",
		markup: "./markup.html",
		parent: "./parent.html",
		child: { import: "./child.html", dependOn: "parent" }
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js"
	},
	optimization: { chunkIds: "named" },
	experiments: { css: true, html: true },
	plugins: [
		new webpack.RuntimeEntryPlugin(__dirname, "./client.js", {
			filter: (name, compilation) =>
				name !== "skipped" && compilation.entries.has(name)
		}),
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
