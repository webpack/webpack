"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const cssMinify = require("../../../../lib/css/css-minify");
const jsMinify = require("../../../../lib/javascript/js-minify");
const svgMinify = require("../../../helpers/svgMinify");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "production",
	output: { pathinfo: false },
	module: {
		rules: [{ test: /\.(?:svg|css)$/, type: "asset/inline" }]
	},
	optimization: {
		minimize: true,
		minimizer: [
			{
				apply: (compiler) => {
					new MinimizerPlugin({
						test: /\.(?:[cm]?js|css|svg)(\?.*)?$/i,
						minify: [jsMinify, cssMinify, svgMinify],
						minimizerOptions: [{ compress: { passes: 2 } }, {}, {}]
					}).apply(compiler);
				}
			}
		]
	},
	experiments: { css: true }
};
