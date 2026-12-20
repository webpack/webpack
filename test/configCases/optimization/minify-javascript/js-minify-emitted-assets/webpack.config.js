"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */
/** @import { MinifiedAsset } from "../../../../helpers/minimizerCases.js" */
/** @typedef {typeof import("../../../../../").javascript.jsMinify} JsMinify */
/** @typedef {NonNullable<Parameters<JsMinify>[2]>} JsMinifyOptions */
/** @typedef {NonNullable<Parameters<JsMinify>[3]>} ExtractComments */
/** @import { ExtractCommentsOptions as PluginExtractComments } from "minimizer-webpack-plugin" */

/**
 * @param {string} name the asset
 * @param {string} input the file it copies
 * @param {boolean} mapped whether it carries a source map
 * @param {JsMinifyOptions} minimizerOptions what `jsMinify` is handed
 * @param {ExtractComments} extractComments which comments move out
 * @returns {MinifiedAsset<JsMinifyOptions>} the asset, minified by `jsMinify`
 */
const asset = (name, input, mapped, minimizerOptions, extractComments) => ({
	name,
	input,
	source: mapped ? "mapped" : "text",
	minimizer: {
		minify: webpack.javascript.jsMinify,
		minimizerOptions,
		// The plugin's schema takes any string condition; its types name only two.
		extractComments: /** @type {PluginExtractComments} */ (extractComments)
	}
});

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "hidden-source-map",
	output: { pathinfo: false },
	optimization: {
		minimize: true,
		minimizer: [
			minifyEmittedAssets(__dirname, [
				// A string pattern matches comments as a RegExp of it does.
				asset(
					"comments-string.js",
					"comments.js",
					true,
					{ format: { comments: "first|last" } },
					{ condition: "@license" }
				),
				asset(
					"comments-regexp.js",
					"comments.js",
					true,
					{ format: { comments: /first|last/ } },
					{ condition: /@license/ }
				),
				// A global or sticky pattern still matches every comment.
				asset(
					"comments-global.js",
					"comments.js",
					true,
					{ format: { comments: /first|last/g } },
					{ condition: /@license/g }
				),
				asset(
					"comments-sticky.js",
					"comments.js",
					true,
					{ format: { comments: /.*(?:first|last)/y } },
					{ condition: /.*@license/y }
				),
				// A line comment and a block comment written twice are extracted once each.
				asset("lines.js", "lines.js", false, {}, true),
				asset("lines-mapped.js", "lines.js", true, {}, true),
				asset("handler.js", "handler.js", false, { as: "event-handler" }, true),
				asset(
					"handler-mapped.js",
					"handler.js",
					true,
					{ as: "event-handler" },
					true
				),
				// A handler printed as nothing is given back as written.
				asset("nothing.js", "nothing.js", false, { as: "event-handler" }, false)
			])
		]
	}
};
