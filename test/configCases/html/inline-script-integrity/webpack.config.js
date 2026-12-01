"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {(outputModule: boolean) => Configuration} */
const config = (outputModule) => ({
	target: "web",
	entry: { page: "./page.html" },
	output: {
		module: outputModule,
		filename: "[name].[contenthash].js",
		htmlFilename: outputModule ? "module.html" : "classic.html",
		crossOriginLoading: "anonymous",
		html: { integrity: true }
	},
	experiments: { html: true },
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.thisCompilation.tap("Test", (compilation) => {
					compilation.hooks.processAssets.tap("Test", () => {
						compilation.emitAsset(
							"test.js",
							new compiler.webpack.sources.RawSource(
								fs.readFileSync(path.resolve(__dirname, "test.js"))
							)
						);
					});
				});
			}
		}
	]
});

/** @type {Configuration[]} */
module.exports = [config(false), config(true)];
