"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: { page: "./src/page.html" },
	output: { html: true },
	optimization: { emitOnErrors: true },
	bail: false,
	experiments: { html: true },
	module: {
		parser: {
			html: {
				template() {
					// a number, not a string, on purpose: the case tests that error
					return /** @type {string} */ (/** @type {string | number} */ (42));
				}
			}
		}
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
