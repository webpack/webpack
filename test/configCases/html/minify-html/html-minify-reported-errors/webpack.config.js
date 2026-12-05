"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */

const { htmlMinify } = webpack.html;

/** @typedef {Parameters<typeof htmlMinify>} MinifyArguments */
/** @typedef {(...args: MinifyArguments) => ReturnType<typeof htmlMinify>} BareMinify */
/** @typedef {NonNullable<MinifyArguments[2]>} HtmlMinifyOptions */

/**
 * @typedef {object} Page
 * @property {string} name the asset the page is emitted and minified as
 * @property {string} input the file in this directory it is read from
 * @property {(offers: string[]) => HtmlMinifyOptions} options what `htmlMinify` is handed, whose renderer may record into `offers`
 */

/** @type {Page[]} */
const PAGES = [
	{
		name: "handler.throws.html",
		input: "handler.html",
		options: () => ({
			renderEmbeddedSource: () => {
				throw new Error("renderer throws");
			}
		})
	},
	{
		name: "handler.offers.html",
		input: "handler.html",
		options: (offers) => ({
			renderEmbeddedSource: (source, info) => {
				offers.push(`${info.type}/${info.as}:${JSON.stringify(source)}`);
				return undefined;
			}
		})
	},
	{
		name: "embedded-code.html",
		input: "embedded-code.html",
		// @ts-expect-error `unusedSymbols` is no list on purpose, to make webpack's own CSS minifier throw
		options: () => ({ css: { unusedSymbols: 42 } })
	}
];

/**
 * What each page's renderer was offered, by asset.
 * @type {Record<string, string[]>}
 */
const offers = {};

const minifyPages = Object.assign(
	minifyEmittedAssets(
		__dirname,
		PAGES.map(({ name, input, options }) => {
			// One log across every compiler this configuration builds.
			const log = offers[name] || (offers[name] = []);
			// Bare of `getEmbeddedTypes`, so the plugin hands the page's renderer
			// on rather than its own. A run the persistent cache answers calls
			// nothing, so only a run that minifies empties the log.
			/** @type {BareMinify} */
			const minify = (page, map, given, extractComments) => {
				log.length = 0;
				return htmlMinify(page, map, given, extractComments);
			};
			return {
				name,
				input,
				minimizer: {
					extractComments: false,
					minify,
					minimizerOptions: options(log)
				}
			};
		})
	),
	{ offers }
);

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { pathinfo: false },
	optimization: {
		minimize: true,
		minimizer: [minifyPages],
		// The pages are checked for what the failed renderer and minifier left.
		emitOnErrors: true
	}
};
