"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	entry: { bundle0: "./index.js", style: "./style.css" },
	output: { filename: "[name].js", cssFilename: "[name].css" },
	node: { __dirname: false, __filename: false },
	experiments: { css: true },
	externalsPresets: { node: true },
	module: {
		rules: [
			{
				test: /\.svg$/,
				oneOf: [
					{ resourceQuery: /auto/, type: "asset" },
					{
						resourceQuery: /text/,
						type: "asset/inline",
						generator: { dataUrl: { encoding: false } }
					},
					{
						resourceQuery: /custom/,
						type: "asset/inline",
						generator: { dataUrl: () => "data:custom" }
					},
					{ type: "asset/inline" }
				]
			}
		]
	}
};
