"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	entry: "./page.html",
	output: {
		filename: "[name].js",
		htmlFilename: "[name].html"
	},
	experiments: { html: true },
	plugins: [
		(compiler) => {
			// the script that becomes the page's first one reloads it under HMR
			new compiler.webpack.HotModuleReplacementPlugin().apply(compiler);
			compiler.hooks.thisCompilation.tap(
				"IncrementalRebuild",
				(compilation) => {
					compilation.hooks.processAssets.tap("IncrementalRebuild", () => {
						compilation.emitAsset(
							"test.js",
							new compiler.webpack.sources.RawSource(
								fs.readFileSync(path.resolve(__dirname, "test.js"))
							)
						);
					});
				}
			);
		}
	]
};
