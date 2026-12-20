"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [false, true].map((outputModule) => ({
	target: "node",
	mode: "development",
	devtool: false,
	entry: {
		main: {
			import: outputModule ? "./index.js" : "./function.js",
			baseUri: "https://example.com/app/"
		}
	},
	output: {
		module: outputModule,
		publicPath: () => "https://example.com/global/",
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "asset/resource",
				generator: { publicPath: "images/" }
			}
		]
	}
}));
