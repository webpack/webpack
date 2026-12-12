"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		name: "base64 in a template",
		output: {
			filename: "bundle0.[contenthash:base64url].js",
			chunkFilename: "[id].[chunkhash:base64].js"
		}
	},
	{
		name: "no inline digest",
		output: {
			chunkFilename: "[id]-plain.[chunkhash].js"
		}
	},
	{
		name: "safe digest in a template",
		output: {
			filename: "bundle2.[contenthash:base64safe].js",
			chunkFilename: "[id]-plain.[chunkhash].js"
		}
	},
	{
		name: "real content hash in a template",
		mode: "production",
		output: {
			filename: "bundle3.js",
			chunkFilename: "rehash.[contenthash:base64].js"
		}
	},
	{
		name: "deleted asset with a base64 digest",
		output: {
			filename: "bundle4.js",
			chunkFilename: "deleted.[chunkhash:base64].js"
		},
		plugins: [
			function apply() {
				this.hooks.compilation.tap("Test", (compilation) => {
					compilation.hooks.processAssets.tap("Test", () => {
						const name = Object.keys(compilation.assets).find(
							(name) =>
								!name.endsWith(".LICENSE.txt") && name.startsWith("deleted.")
						);
						expect(name).toBeDefined();
						delete compilation.assets[/** @type {string} */ (name)];
					});
				});
			}
		]
	}
];
