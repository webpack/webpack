"use strict";

const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: {
		filename: "bundle0.js"
	},
	node: {
		__dirname: false,
		__filename: false
	},
	devtool: false,
	module: {
		rules: [
			{
				test: /\.css$/i,
				use: [MiniCssExtractPlugin.loader, "css-loader"]
			}
		]
	},
	plugins: [
		new MiniCssExtractPlugin({
			filename: "style.css"
		}),
		new webpack.SourceMapDevToolPlugin({
			filename: "[file].map",
			append: () => "\n//# sourceMappingURL=[url]"
		})
	]
};
