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
		shared: "./shared.js",
		one: "./one.js",
		two: "./two.js",
		declares: { import: "./declares.html", dependOn: "shared" },
		plain: "./plain.html",
		first: { import: "./first.html", dependOn: "one" },
		second: { import: "./second.html", dependOn: "two" },
		leads: { import: "./leads.html", dependOn: "shared" },
		follows: "./follows.html",
		links: { import: "./links.html", dependOn: "shared" },
		twiceOne: { import: "./twice.html", dependOn: "one" },
		twiceTwo: { import: "./twice.html", dependOn: "two" }
	},
	output: {
		filename: "[name].js",
		chunkFilename: "[name].chunk.js",
		htmlFilename: "[name].html"
	},
	module: {
		parser: {
			html: {
				sources: ["...", { tag: "a", attribute: "href", type: "html" }]
			}
		}
	},
	optimization: { chunkIds: "named" },
	experiments: { html: true },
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
