"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */

const { htmlMinify } = webpack.html;

/** @typedef {Parameters<typeof htmlMinify>} MinifyArguments */
/** @typedef {(...args: MinifyArguments) => ReturnType<typeof htmlMinify>} BareMinify */
/** @typedef {NonNullable<MinifyArguments[2]>["renderEmbeddedSource"]} Renderer */

/**
 * @typedef {object} Page
 * @property {string} input the file in this directory the page is read from
 * @property {string} renderer what its renderer does, which names the asset
 * @property {(offers: string[]) => Renderer} render builds its renderer, which may record into `offers`
 * @property {NonNullable<MinifyArguments[2]>=} options further minimizer options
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

/** @type {() => Renderer} */
const emptyLater = () => () => Promise.resolve("");

/** @type {() => Renderer} */
const answerLater = () => (source, info) =>
	Promise.resolve(info.type === "css" ? "color:red" : "a()");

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
	},
	{
		input: "cloned-tag.html",
		renderer: "answers-later",
		render: answerLater
	},
	{ input: "cloned-tag.html", renderer: "offers", render: recordOffers },
	{
		input: "merged-body.html",
		renderer: "answers-later",
		render: answerLater
	},
	{ input: "merged-body.html", renderer: "offers", render: recordOffers },
	{
		input: "cloned-tag.html",
		renderer: "answers-later-quoted",
		render: answerLater,
		options: { normalizeAttributeQuotes: false }
	},
	{
		input: "cloned-before-equals.html",
		renderer: "empty-later",
		render: emptyLater
	},
	{
		input: "merged-first-body.html",
		renderer: "answers-later",
		render: answerLater,
		options: { removeEmptyAttributes: true }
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
		PAGES.map(({ input, renderer, render, options: given }) => {
			const name = input.replace(/\.html$/, `.${renderer}.html`);
			// One log across every compiler this configuration builds.
			const log = offers[name] || (offers[name] = []);
			// Bare of `getEmbeddedTypes`, so the plugin hands this renderer on
			// rather than its own. A run the persistent cache answers calls
			// nothing, so only a run that minifies empties the log.
			/** @type {BareMinify} */
			const minify = (page, map, options, extractComments) => {
				log.length = 0;
				return htmlMinify(page, map, options, extractComments);
			};
			return {
				name,
				input,
				minimizer: {
					extractComments: false,
					minify,
					minimizerOptions: { ...given, renderEmbeddedSource: render(log) }
				}
			};
		})
	),
	{ offers }
);

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.js",
	output: { pathinfo: false },
	optimization: { minimize: true, minimizer: [minifyPages] }
};
