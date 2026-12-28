"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// An entry point listing the module itself, a second plugin with the same
	// request from another context, one refusing a page with no script, and a
	// page a script depends on, which holds their runtime.
	entry: {
		a: ["./a.js", "./client.js"],
		markup: "./markup.html",
		held: "./held.html",
		"uses-held": { import: "./uses-held.js", dependOn: "held" }
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js"
	},
	optimization: { chunkIds: "named" },
	experiments: { html: true },
	plugins: [
		new webpack.RuntimeEntryPlugin(__dirname, "./client.js"),
		new webpack.RuntimeEntryPlugin(
			path.resolve(__dirname, "other"),
			"./client.js",
			{ filter: (name) => name !== "markup" }
		),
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
