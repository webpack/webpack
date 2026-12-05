"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */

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

const minifyPages = Object.assign(
	minifyEmittedAssets(__dirname, [
		...PAGES.plain.map((name) => ({
			name,
			input: name,
			minimizer: { extractComments: false, minify, minimizerOptions: {} }
		})),
		...PAGES.conditional.map((name) => ({
			name,
			input: name,
			minimizer: {
				extractComments: false,
				minify,
				minimizerOptions: { minifyConditionalComments: true }
			}
		}))
	]),
	{ pages: [...PAGES.plain, ...PAGES.conditional] }
);

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.js",
	output: { pathinfo: false },
	optimization: { minimize: true, minimizer: [minifyPages] }
};
