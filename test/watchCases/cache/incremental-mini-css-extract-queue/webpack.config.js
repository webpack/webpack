"use strict";

const MiniCssExtractPlugin = require("mini-css-extract-plugin");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	module: {
		rules: [
			{
				test: /\.css$/,
				use: [MiniCssExtractPlugin.loader, "css-loader"],
				type: "javascript/auto"
			}
		]
	},
	plugins: [
		// its version for older Node.js runs a child compiler by default
		new MiniCssExtractPlugin({ experimentalUseImportModule: true }),
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				// kept modules pass a watched queue alongside the rebuilds
				compilation.buildQueue.hooks.added.tap("Test", () => {});
			});
		}
	]
};
