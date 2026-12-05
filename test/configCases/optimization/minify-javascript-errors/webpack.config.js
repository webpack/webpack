"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../");

/** @import { Configuration, WebpackPluginInstance } from "../../../../" */
/** @typedef {import("../../../../").javascript.jsMinify} JsMinify */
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

/** @type {WebpackPluginInstance} */
const emitInputs = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "emit-inputs",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					for (const [name, input] of ASSETS) {
						compilation.emitAsset(
							name,
							new webpack.sources.RawSource(
								fs.readFileSync(path.join(__dirname, input), "utf8")
							)
						);
					}
				}
			);
		});
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { pathinfo: false },
	plugins: [emitInputs],
	optimization: {
		// Emit despite the refusals, so `index.js` checks the accepted asset.
		emitOnErrors: true,
		minimize: true,
		minimizer: ASSETS.map(
			([name, , minimizerOptions]) =>
				new MinimizerPlugin({
					// Keep coverage counters in the process running the tests.
					parallel: false,
					test: name,
					minify: webpack.javascript.jsMinify,
					minimizerOptions,
					extractComments: false
				})
		)
	}
};
