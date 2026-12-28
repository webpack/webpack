"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	// A module listed by hand, a second plugin from another context, a refused
	// page, pages a script depends on (directly or through a page), a library.
	entry: {
		a: ["./a.js", "./client.js"],
		markup: "./markup.html",
		held: "./held.html",
		"uses-held": { import: "./uses-held.js", dependOn: "held" },
		root: "./root.css",
		middle: { import: "./middle.html", dependOn: "root" },
		chained: { import: "./chained.js", dependOn: "middle" },
		library: {
			import: "./library.html",
			library: { type: "var", name: "pageLibrary" }
		}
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
