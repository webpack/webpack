"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * An unquoted self-link from an index in a directory whose name ends in `=`:
 * its fragment is scoped in place, without opening a quote mid-value.
 * @type {Configuration}
 */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	entry: { page: "./eq=/index.html" },
	output: {
		filename: "[name].js",
		cssFilename: "[name].css"
	},
	module: {
		generator: {
			"css/auto": { localIdentName: "[id]-[local]" }
		}
	},
	experiments: {
		html: true,
		css: true
	},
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
