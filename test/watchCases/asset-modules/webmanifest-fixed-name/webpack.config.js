"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	experiments: { html: true },
	node: { __dirname: false },
	output: {
		assetModuleFilename: "[name][ext]",
		clean: true
	},
	module: {
		rules: [
			{
				test: /\.svg$/,
				type: "asset/resource",
				generator: { filename: "[contenthash][ext]" }
			}
		]
	}
};
