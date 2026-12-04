"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");
const calls = require("./calls");

/** @import { Configuration, WebpackPluginInstance } from "../../../../../" */
/** @import { ExtractCommentsOptions } from "minimizer-webpack-plugin" */

/**
 * @typedef {object} CommentInfo
 * @property {string} value the comment's text, without its delimiters
 * @property {number} line its line, from 1
 * @property {number} col its column, from 0
 */

/**
 * One stylesheet minified on its own, under the name its asset is emitted as.
 * @typedef {object} Run
 * @property {string} input the stylesheet in this directory it reads
 * @property {ExtractCommentsOptions} extractComments the plugin's `extractComments`
 * @property {Record<string, unknown>=} minimizerOptions what `cssMinify` is given as `optimization.minimize.css`
 */

/**
 * @template {unknown[]} A
 * @template R
 * @param {string} name the key its calls are kept under in `calls.js`
 * @param {(...args: A) => R} fn the function
 * @returns {(...args: A) => R} it, keeping each distinct call with its answer
 */
const recorded = (name, fn) => {
	/** @type {string[]} */
	const kept = (calls[name] = []);
	return (...args) => {
		const value = fn(...args);
		// A rebuild that minifies again makes the same calls, kept once.
		const call = JSON.stringify([args, value]);
		if (!kept.includes(call)) kept.push(call);
		return value;
	};
};

/** @type {Record<string, Run>} */
const RUNS = {
	// The plugin's own `extractComments`: `true` and `{}` take what `some`
	// takes, a banner or license once each, and the pragma goes too.
	true: { input: "licenses.css", extractComments: true },
	"empty-object": { input: "licenses.css", extractComments: {} },
	regexp: { input: "licenses.css", extractComments: /license/ },
	string: {
		input: "licenses.css",
		// The plugin's schema takes a pattern string; its type names only two.
		extractComments: /** @type {ExtractCommentsOptions} */ (
			/** @type {unknown} */ ("^!")
		)
	},
	"condition-all": {
		input: "licenses.css",
		extractComments: { condition: "all" }
	},
	// A condition nothing meets extracts nothing, yet the rest still goes.
	"condition-false": {
		input: "licenses.css",
		extractComments: { condition: false }
	},
	false: { input: "licenses.css", extractComments: false },
	some: { input: "licenses.css", extractComments: "some" },
	"condition-function": {
		input: "licenses.css",
		extractComments: {
			condition: recorded(
				"extractTwo",
				/** @type {(comment: CommentInfo) => boolean} */
				(comment) => comment.value.includes("two")
			)
		}
	},
	// `optimization.minimize.css.extractComments` wins over the plugin's.
	"minimize-true": {
		input: "licenses.css",
		extractComments: false,
		minimizerOptions: { extractComments: true }
	},
	"minimize-all": {
		input: "licenses.css",
		extractComments: false,
		minimizerOptions: { extractComments: "all" }
	},
	"minimize-regexp": {
		input: "licenses.css",
		extractComments: false,
		minimizerOptions: { extractComments: /license/ }
	},
	"minimize-false": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { extractComments: false }
	},
	"minimize-function": {
		input: "licenses.css",
		extractComments: false,
		minimizerOptions: {
			extractComments: recorded(
				"extractOne",
				/** @type {(comment: CommentInfo) => boolean} */
				(comment) => comment.value.includes("one")
			)
		}
	},
	// `comments` decides what stays of the comments not extracted.
	"comments-true": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { comments: true }
	},
	"comments-all": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { comments: "all" }
	},
	"comments-false": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { comments: false }
	},
	"comments-string": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { comments: "plain" }
	},
	"comments-regexp": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: { comments: /plain/ }
	},
	"comments-function": {
		input: "licenses.css",
		extractComments: true,
		minimizerOptions: {
			comments: recorded(
				"keepPlain",
				/** @type {(comment: string) => boolean} */
				(comment) => comment.includes("plain")
			)
		}
	},
	// A predicate is handed each comment's text, line and column.
	positions: {
		input: "positions.css",
		extractComments: true,
		minimizerOptions: {
			extractComments: recorded(
				"extractNone",
				/** @type {(comment: CommentInfo) => boolean} */
				() => false
			)
		}
	},
	// `some` is terser's: `/**!`, `@licence` too, but not IE's `@cc_on`.
	"terser-some": { input: "terser-some.css", extractComments: "some" },
	"keep-some": {
		input: "keep-some.css",
		extractComments: true,
		minimizerOptions: { extractComments: /foo/, comments: "some" }
	},
	// A sheet ending inside a value is closed before the banner is appended.
	"open-string": { input: "open-string.css", extractComments: true },
	"open-block": { input: "open-block.css", extractComments: true }
};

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
					for (const name of Object.keys(RUNS)) {
						compilation.emitAsset(
							`${name}.css`,
							new webpack.sources.RawSource(
								fs.readFileSync(path.join(__dirname, RUNS[name].input), "utf8")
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
	devtool: "source-map",
	optimization: {
		minimize: true,
		minimizer: Object.keys(RUNS).map(
			(name) =>
				new MinimizerPlugin({
					test: new RegExp(`^${name}\\.css$`),
					// Keep coverage counters in the process running the tests.
					parallel: false,
					minify: webpack.css.cssMinify,
					minimizerOptions: RUNS[name].minimizerOptions || {},
					extractComments: RUNS[name].extractComments
				})
		)
	},
	plugins: [emitInputs]
};
