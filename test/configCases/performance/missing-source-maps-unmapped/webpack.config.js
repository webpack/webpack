"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "source-map",
	node: {
		__dirname: false
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	optimization: {
		minimize: false
	},
	experiments: {
		css: true,
		html: true
	},
	module: {
		rules: [
			{
				test: /[/\\](?:lost\.js|data\.json|page\.html|page-imported(?:-deep)?\.css)$/,
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /shaken\.js$/,
				sideEffects: false,
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				// The style written in the page
				mimetype: "text/css",
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /custom-type\.js$/,
				type: "assetized-text",
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /emitted\.css$/,
				type: "asset/resource",
				generator: { binary: false },
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /image\.svg$/,
				type: "asset/resource",
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /inline\.svg$/,
				type: "asset/inline",
				generator: { binary: false },
				use: path.resolve(__dirname, "losing-loader.js")
			},
			{
				test: /\.txt$/,
				type: "asset/source",
				use: path.resolve(__dirname, "losing-loader.js")
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"CustomTypePlugin",
				(compilation, { normalModuleFactory }) => {
					// A plugin's own type, printed as JavaScript.
					normalModuleFactory.hooks.createParser
						.for("assetized-text")
						.tap("CustomTypePlugin", () =>
							normalModuleFactory.getParser("javascript/auto")
						);
					normalModuleFactory.hooks.createGenerator
						.for("assetized-text")
						.tap("CustomTypePlugin", () =>
							normalModuleFactory.getGenerator("javascript/auto")
						);
				}
			);
		}
	],
	performance: {
		hints: "warning",
		sourceMaps: true
	}
};
