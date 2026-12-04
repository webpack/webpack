"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Compiler, Configuration } from "../../../../../" */
/** @import { ExtractCommentsOptions } from "minimizer-webpack-plugin" */

const { htmlMinify } = webpack.html;

/** @typedef {Parameters<typeof htmlMinify>} MinifyArguments */
/** @typedef {(...args: MinifyArguments) => ReturnType<typeof htmlMinify>} BareMinify */
/** @typedef {NonNullable<MinifyArguments[2]>} HtmlMinifyOptions */

/**
 * @typedef {object} Page
 * @property {string} name the asset the page is emitted and minified as
 * @property {string} input the file in this directory it is read from
 * @property {HtmlMinifyOptions} options what `htmlMinify` is handed
 * @property {ExtractCommentsOptions} extractComments the plugin's own
 */

/**
 * What the `predicate.html` predicate was handed.
 * @type {unknown[]}
 */
const handed = [];

/** @type {Page[]} */
const PAGES = [
	{
		name: "some-and-named.html",
		input: "some-and-named.html",
		options: { extractComments: /foo/, comments: "some" },
		extractComments: false
	},
	{
		name: "predicate.html",
		input: "predicate.html",
		options: {
			extractComments: (comment) => {
				handed.push(comment);
				return false;
			}
		},
		extractComments: false
	},
	{
		name: "nested-document.html",
		input: "nested-document.html",
		options: { comments: "all" },
		extractComments: true
	},
	{
		name: "cc-on.html",
		input: "cc-on.html",
		options: { comments: "cc_on" },
		extractComments: true
	},
	{
		name: "kinds.none.html",
		input: "kinds.html",
		options: {},
		extractComments: false
	},
	{
		name: "kinds.true.html",
		input: "kinds.html",
		options: { extractComments: true },
		extractComments: false
	},
	{
		name: "kinds.some.html",
		input: "kinds.html",
		options: { extractComments: "some" },
		extractComments: false
	},
	{
		name: "kinds.all.html",
		input: "kinds.html",
		options: { extractComments: "all" },
		extractComments: false
	},
	{
		name: "kinds.regexp.html",
		input: "kinds.html",
		options: { extractComments: /license/ },
		extractComments: false
	},
	{
		name: "kinds.string.html",
		input: "kinds.html",
		options: { extractComments: "^!" },
		extractComments: false
	},
	{
		name: "kinds.function.html",
		input: "kinds.html",
		options: {
			extractComments: (comment) => comment.value.includes("one")
		},
		extractComments: false
	},
	{
		name: "kinds.plugin-condition.html",
		input: "kinds.html",
		options: {},
		extractComments: { condition: /license/ }
	},
	{
		name: "kinds.plugin-plain-comments.html",
		input: "kinds.html",
		options: { comments: "plain" },
		extractComments: true
	},
	{
		name: "kinds.plugin-overridden.html",
		input: "kinds.html",
		options: { extractComments: false },
		extractComments: true
	}
];

const minifyPages = {
	handed,
	pages: PAGES.map(({ name }) => name),
	/**
	 * Emits every page and minifies each with options of its own.
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap("minify-pages", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "minify-pages",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					for (const { name, input } of PAGES) {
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
		for (const { name, options, extractComments } of PAGES) {
			// A run the persistent cache answers calls nothing, so only a run
			// that minifies empties what the predicate was handed.
			/** @type {BareMinify} */
			const minify = (page, map, given, plugin) => {
				if (name === "predicate.html") handed.length = 0;
				return htmlMinify(page, map, given, plugin);
			};
			new MinimizerPlugin({
				test: new RegExp(`^${name.replace(/\./g, "\\.")}$`),
				parallel: false,
				extractComments,
				minify: Object.assign(minify, htmlMinify),
				minimizerOptions: options
			}).apply(compiler);
		}
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.js",
	output: { pathinfo: false },
	optimization: { minimize: true, minimizer: [minifyPages] }
};
