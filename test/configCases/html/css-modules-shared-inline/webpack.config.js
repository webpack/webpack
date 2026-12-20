"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * Two pages with the same inline `<style module>` each scope it as their own.
 * @type {Configuration}
 */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	entry: { a: "./a.html", b: "./b.html" },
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
