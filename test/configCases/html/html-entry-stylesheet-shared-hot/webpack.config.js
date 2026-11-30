"use strict";

// Two pages link one stylesheet under one name, each before a different script:
// under HMR only one script can carry it, and the build must not fail over it.

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		a: "./a.html",
		b: "./b.html"
	},
	output: {
		filename: "[name].js"
	},
	experiments: {
		html: true,
		css: true
	},
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		{
			apply(compiler) {
				// A free-standing runner: the pages' own output carries no `it()`.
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
