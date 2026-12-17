"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: { main: "./index.js", other: "./other.js" },
	output: { filename: "[name].js" },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				// Runs `jsMinify` in workers, which get it as source without its imports.
				parallel: 2,
				minify: webpack.javascript.jsMinify,
				extractComments: false,
				minimizerOptions: { format: { comments: /first|last/g } }
			})
		]
	}
};
