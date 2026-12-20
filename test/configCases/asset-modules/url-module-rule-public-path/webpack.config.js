"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [false, true].map((outputModule) => ({
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		main: { import: "./index.js", baseUri: "https://example.com/app/" }
	},
	output: {
		module: outputModule,
		publicPath: "assets/",
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [
			{
				test: /\.png$/,
				type: "asset/resource",
				generator: { publicPath: "images/" }
			},
			{
				test: /\.jpg$/,
				type: "asset/resource",
				generator: { publicPath: () => "images/", emit: false }
			},
			{
				test: /\.svg$/,
				type: "asset/resource",
				generator: { publicPath: "/images/" }
			}
		]
	}
}));
