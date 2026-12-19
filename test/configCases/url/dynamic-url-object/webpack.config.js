"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	"web",
	"node",
	"webworker",
	"electron-main",
	"bun",
	"deno",
	"universal"
]
	.map((target) =>
		[false, true].map((relative) => ({
			target,
			entry: {
				main: {
					import: "./index.js",
					baseUri: "https://example.com/base/"
				}
			},
			output: {
				assetModuleFilename: "[name][ext][query][fragment]",
				publicPath: "assets/",
				module: target === "deno" || target === "universal"
			},
			module: {
				parser: {
					javascript: {
						url: /** @type {"relative" | true} */ (relative ? "relative" : true)
					}
				}
			}
		}))
	)
	.reduce((configs, variants) => [...configs, ...variants], []);
