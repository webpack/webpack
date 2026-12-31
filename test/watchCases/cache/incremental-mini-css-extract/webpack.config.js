"use strict";

const MiniCssExtractPlugin = require("mini-css-extract-plugin");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	// an entry builds before the rebuild looks for changed modules
	entry: ["./style.css", "./index.js"],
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
		new MiniCssExtractPlugin({ experimentalUseImportModule: true })
	]
};
