"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Compiler, Configuration } from "../../../../../" */

const { htmlMinify } = webpack.html;

/** @typedef {Parameters<typeof htmlMinify>} MinifyArguments */

/**
 * `htmlMinify` bare of `getEmbeddedTypes`, so the plugin hands it no renderer
 * and it minifies every embedded body itself.
 * @param {MinifyArguments} args what the plugin calls it with
 * @returns {ReturnType<typeof htmlMinify>} what it returns
 */
const minify = (...args) => htmlMinify(...args);

/**
 * The pages minified as they are written, and those minified with
 * `minifyConditionalComments`.
 */
const PAGES = {
	plain: [
		"data-url-iframe.html",
		"srcdoc-comment.html",
		"srcdoc-unquoted.html",
		"srcdoc-table-in-paragraph.html",
		"every-embedded-site.html"
	],
	conditional: [
		"conditional-head.html",
		"conditional-in-table.html",
		"conditional-after-body.html",
		"conditional-in-select.html",
		"conditional-before-text.html"
	]
};

/**
 * @param {string[]} pages the pages it minifies
 * @returns {RegExp} what matches exactly those
 */
const only = (pages) =>
	new RegExp(
		`^(?:${pages.map((page) => page.replace(/\./g, "\\.")).join("|")})$`
	);

const minifyPages = {
	pages: [...PAGES.plain, ...PAGES.conditional],
	/**
	 * Emits every page and minifies it with no renderer.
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
					for (const name of this.pages) {
						compilation.emitAsset(
							name,
							new webpack.sources.RawSource(
								fs.readFileSync(path.join(__dirname, name), "utf8")
							)
						);
					}
				}
			);
		});
		new MinimizerPlugin({
			test: only(PAGES.plain),
			parallel: false,
			extractComments: false,
			minify,
			minimizerOptions: {}
		}).apply(compiler);
		new MinimizerPlugin({
			test: only(PAGES.conditional),
			parallel: false,
			extractComments: false,
			minify,
			minimizerOptions: { minifyConditionalComments: true }
		}).apply(compiler);
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.js",
	output: { pathinfo: false },
	optimization: { minimize: true, minimizer: [minifyPages] }
};
