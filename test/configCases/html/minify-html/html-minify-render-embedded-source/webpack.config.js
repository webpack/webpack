"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");

/** @import { Compiler, Configuration } from "../../../../../" */

const { htmlMinify } = webpack.html;

/** @typedef {Parameters<typeof htmlMinify>} MinifyArguments */
/** @typedef {(...args: MinifyArguments) => ReturnType<typeof htmlMinify>} BareMinify */
/** @typedef {NonNullable<MinifyArguments[2]>["renderEmbeddedSource"]} Renderer */

/**
 * @typedef {object} Page
 * @property {string} input the file in this directory the page is read from
 * @property {string} renderer what its renderer does, which names the asset
 * @property {(offers: string[]) => Renderer} render builds its renderer, which may record into `offers`
 */

/**
 * @param {string[]} offers where each offer is written as `type/as:"source"`
 * @returns {Renderer} a renderer declining every body it records
 */
const recordOffers = (offers) => (source, info) => {
	offers.push(
		`${info.type}${info.as === undefined ? "" : `/${info.as}`}:${JSON.stringify(source)}`
	);
	return undefined;
};

/**
 * @param {Record<string, string>} table answers by `type/as`, or by `type`
 * @returns {() => Renderer} a renderer answering from it and declining the rest
 */
const answer = (table) => () => (source, info) => {
	const key = `${info.type}/${info.as}`;
	return table[
		Object.prototype.hasOwnProperty.call(table, key) ? key : info.type
	];
};

/** @type {() => Renderer} */
const decline = () => () => undefined;

/** @type {() => Renderer} */
const declineLater = () => () => Promise.resolve(undefined);

/** @type {Page[]} */
const PAGES = [
	{
		input: "svg-style-quoted.html",
		renderer: "answers",
		render: answer({ "css/block-contents": "margin:0 auto" })
	},
	{ input: "svg-style-quoted.html", renderer: "offers", render: recordOffers },
	{
		input: "svg-style-bare.html",
		renderer: "answers",
		render: answer({ "css/block-contents": "margin:0 auto" })
	},
	{ input: "svg-style-bare.html", renderer: "offers", render: recordOffers },
	{
		input: "srcdoc-name-opening.html",
		renderer: "offers",
		render: recordOffers
	},
	{
		input: "style-name-opening.html",
		renderer: "offers",
		render: recordOffers
	},
	{ input: "style-spaced.html", renderer: "offers", render: recordOffers },
	{ input: "style-inner-space.html", renderer: "offers", render: recordOffers },
	{ input: "srcdoc-after-slash.html", renderer: "declines", render: decline },
	{
		input: "srcdoc-after-slash.html",
		renderer: "offers",
		render: recordOffers
	},
	{ input: "style-after-slash.html", renderer: "offers", render: recordOffers },
	{ input: "style-data-url.html", renderer: "offers", render: recordOffers },
	{ input: "style-then-slash.html", renderer: "offers", render: recordOffers },
	{
		input: "srcdoc-quoted-entities.html",
		renderer: "declines-later",
		render: declineLater
	},
	{
		input: "handler-top-level.html",
		renderer: "answers",
		render: answer({ "javascript/event-handler": "return!1" })
	},
	{ input: "handler-top-level.html", renderer: "offers", render: recordOffers },
	{
		input: "srcdoc-bare.html",
		renderer: "declines-later",
		render: declineLater
	}
];

const minifyPages = {
	/**
	 * What each page's renderer was offered, by asset.
	 * @type {Record<string, string[]>}
	 */
	offers: {},
	/**
	 * Emits every page and minifies each with a renderer of its own.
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
					for (const { input, renderer } of PAGES) {
						compilation.emitAsset(
							input.replace(/\.html$/, `.${renderer}.html`),
							new webpack.sources.RawSource(
								fs.readFileSync(path.join(__dirname, input), "utf8")
							)
						);
					}
				}
			);
		});
		for (const { input, renderer, render } of PAGES) {
			const name = input.replace(/\.html$/, `.${renderer}.html`);
			// One log across every compiler this configuration builds.
			const log = this.offers[name] || (this.offers[name] = []);
			// Bare of `getEmbeddedTypes`, so the plugin hands this renderer on
			// rather than its own. A run the persistent cache answers calls
			// nothing, so only a run that minifies empties the log.
			/** @type {BareMinify} */
			const minify = (page, map, options, extractComments) => {
				log.length = 0;
				return htmlMinify(page, map, options, extractComments);
			};
			new MinimizerPlugin({
				test: new RegExp(`^${name.replace(/\./g, "\\.")}$`),
				parallel: false,
				extractComments: false,
				minify,
				minimizerOptions: { renderEmbeddedSource: render(log) }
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
