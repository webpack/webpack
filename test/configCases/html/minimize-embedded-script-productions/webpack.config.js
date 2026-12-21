"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const cssMinify = require("../../../../lib/css/css-minify");
const htmlMinify = require("../../../../lib/html/html-minify");
const jsMinify = require("../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	output: { pathinfo: false, assetModuleFilename: "[name][ext]" },
	module: {
		rules: [{ test: /\.html$/, type: "asset/resource" }]
	},
	optimization: {
		minimize: true,
		minimizer: [
			{
				apply: (compiler) => {
					// Each `<script>` and handler reaches the JavaScript minifier with an
					// `as` naming its production.
					new MinimizerPlugin({
						extractComments: false,
						test: /\.(?:[cm]?js|css|html)(\?.*)?$/i,
						minify: [jsMinify, cssMinify, htmlMinify],
						minimizerOptions: [{ compress: { passes: 2 } }, {}, {}]
					}).apply(compiler);
				}
			}
		]
	},
	experiments: { css: true, html: true }
};
