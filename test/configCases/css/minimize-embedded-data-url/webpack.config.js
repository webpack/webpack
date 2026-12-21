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
	output: { pathinfo: false },
	module: {
		// `url` / `import` off, so a `data:` URL stays in the stylesheet rather
		// than becoming an asset module of its own — which is what puts the
		// payload where only the serializer can reach it.
		parser: { "css/auto": { url: false, import: false } }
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
