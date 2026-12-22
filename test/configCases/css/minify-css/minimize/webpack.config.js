"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const cssMinify = require("../../../../../lib/css/css-minify");
const jsMinify = require("../../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	output: {
		// Mirror a real production build: no per-module pathinfo banners.
		pathinfo: false
	},
	optimization: {
		minimize: true,
		// The default minimizer is replaced by the harness, so wire the CSS minify
		// function in the same way `lib/config/defaults.js` does: an array of minify
		// functions, each routed by its own `filter`, in one instance.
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
