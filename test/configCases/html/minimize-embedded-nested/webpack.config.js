"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const cssMinify = require("../../../../lib/css/css-minify");
const htmlMinify = require("../../../../lib/html/html-minify");
const jsMinify = require("../../../../lib/javascript/js-minify");
const svgMinify = require("../../../helpers/svgMinify");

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
					new MinimizerPlugin({
						extractComments: false,
						test: /\.(?:[cm]?js|css|html|json|svg)(\?.*)?$/i,
						minify: [
							jsMinify,
							cssMinify,
							htmlMinify,
							MinimizerPlugin.jsonMinify,
							svgMinify
						],
						minimizerOptions: [{ compress: { passes: 2 } }, {}, {}, {}, {}]
					}).apply(compiler);
				}
			}
		]
	},
	experiments: { css: true, html: true }
};
