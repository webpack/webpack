"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */
/** @typedef {typeof import("../../../../../").javascript.jsMinify} JsMinify */
/** @typedef {NonNullable<Parameters<JsMinify>[2]>} JsMinifyOptions */

/**
 * Each emitted asset, the input it copies and the options `jsMinify` gets.
 * @type {[string, string, JsMinifyOptions][]}
 */
const ASSETS = [
	// What reads or prints a tree rather than code is refused.
	["parse-spidermonkey.js", "a.js", { parse: { spidermonkey: true } }],
	["format-ast.js", "a.js", { format: { ast: true } }],
	["format-spidermonkey.js", "a.js", { format: { spidermonkey: true } }],
	["format-no-code.js", "a.js", { format: { code: false } }],
	// The same options turned off are accepted.
	[
		"accepted.js",
		"a.js",
		{
			parse: { spidermonkey: false },
			format: { ast: false, spidermonkey: false, code: true }
		}
	],
	// A parse error is reported as one.
	["broken.js", "broken.js", {}]
];

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { pathinfo: false },
	optimization: {
		// Emit despite the refusals, so `index.js` checks the accepted asset.
		emitOnErrors: true,
		minimize: true,
		minimizer: [
			minifyEmittedAssets(
				__dirname,
				ASSETS.map(([name, input, minimizerOptions]) => ({
					name,
					input,
					minimizer: {
						minify: webpack.javascript.jsMinify,
						minimizerOptions,
						extractComments: false
					}
				}))
			)
		]
	}
};
