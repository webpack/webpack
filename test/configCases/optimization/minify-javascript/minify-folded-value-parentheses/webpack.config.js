"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const jsMinify = require("../../../../../lib/javascript/js-minify");

module.exports = {
	mode: "production",
	output: { filename: "bundle0.js" },
	optimization: {
		minimize: true,
		minimizer: [
			new MinimizerPlugin({
				parallel: false,
				minify: jsMinify,
				minimizerOptions: {
					// What throws unread stays, its parentheses with it.
					compress: { pure_conversions: false },
					mangle: false
				}
			})
		]
	}
};
