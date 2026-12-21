"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const cssMinify = require("../../../../lib/css/css-minify");
const jsMinify = require("../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	// `devtool` gives the emitted `.css` an input source map (native CSS -> the
	// original module), which the minimizer hands to `cssMinify`; its own map is
	// then chained back so the final `.css.map` points at the original source.
	devtool: "source-map",
	output: {
		pathinfo: false
	},
	optimization: {
		minimize: true,
		minimizer: [
			{
				apply: (compiler) => {
					new MinimizerPlugin({
						extractComments: false,
						test: /\.(?:[cm]?js|css)(\?.*)?$/i,
						minify: [jsMinify, cssMinify],
						minimizerOptions: [{ compress: { passes: 2 } }, {}]
					}).apply(compiler);
				}
			}
		]
	},
	experiments: {
		css: true
	}
};
