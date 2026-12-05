"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Configuration, WebpackPluginInstance } from "../../../../../" */
/** @typedef {import("../../../../../").javascript.jsMinify} JsMinify */
/** @typedef {NonNullable<Parameters<JsMinify>[2]>} JsMinifyOptions */
/** @typedef {NonNullable<Parameters<JsMinify>[3]>} ExtractComments */
/** @import { ExtractCommentsOptions as PluginExtractComments } from "minimizer-webpack-plugin" */

/**
 * Each emitted asset: the input it copies and whether it carries a source map.
 * @type {[string, string, boolean][]}
 */
const ASSETS = [
	["comments-string.js", "comments.js", true],
	["comments-regexp.js", "comments.js", true],
	["lines.js", "lines.js", false],
	["lines-mapped.js", "lines.js", true],
	["handler.js", "handler.js", false],
	["handler-mapped.js", "handler.js", true],
	["nothing.js", "nothing.js", false]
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
					for (const [name, input, mapped] of ASSETS) {
						const code = fs.readFileSync(path.join(__dirname, input), "utf8");
						compilation.emitAsset(
							name,
							mapped
								? new webpack.sources.OriginalSource(code, input)
								: new webpack.sources.RawSource(code)
						);
					}
				}
			);
		});
	}
};

/**
 * @param {RegExp} test the assets it minifies
 * @param {JsMinifyOptions} minimizerOptions what `jsMinify` is handed
 * @param {ExtractComments} extractComments which comments move out
 * @returns {MinimizerPlugin<JsMinifyOptions>} a minimizer calling `jsMinify`
 */
const minimizer = (test, minimizerOptions, extractComments) =>
	new MinimizerPlugin({
		// Keep coverage counters in the process running the tests.
		parallel: false,
		test,
		minify: webpack.javascript.jsMinify,
		minimizerOptions,
		// The plugin's schema takes any string condition; its types name only two.
		extractComments: /** @type {PluginExtractComments} */ (extractComments)
	});

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "hidden-source-map",
	output: { pathinfo: false },
	plugins: [emitInputs],
	optimization: {
		minimize: true,
		minimizer: [
			// A string pattern matches comments as a RegExp of it does.
			minimizer(
				/^comments-string\.js$/,
				{ format: { comments: "first|last" } },
				{ condition: "@license" }
			),
			minimizer(
				/^comments-regexp\.js$/,
				{ format: { comments: /first|last/ } },
				{ condition: /@license/ }
			),
			// A line comment and a block comment written twice are extracted once each.
			minimizer(/^lines(?:-mapped)?\.js$/, {}, true),
			minimizer(/^handler(?:-mapped)?\.js$/, { as: "event-handler" }, true),
			// A handler printed as nothing is given back as written.
			minimizer(/^nothing\.js$/, { as: "event-handler" }, false)
		]
	}
};
