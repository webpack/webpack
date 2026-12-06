"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");
const offers = require("./offers");

/** @import { Configuration } from "../../../../../" */
/** @import { BasicMinimizerImplementation, MinimizeFunctionHelpers } from "minimizer-webpack-plugin" */
/** @typedef {BasicMinimizerImplementation<Record<string, never>> & MinimizeFunctionHelpers} MinifyFunction */
/** @typedef {NonNullable<Parameters<typeof webpack.css.cssMinify>[2]>} CssMinifyOptions */
/**
 * What an SVG minimizer answers a body with: its text, or that with warnings.
 * @typedef {string | { code: string, warnings: string[] }} SvgAnswer
 */

/**
 * One stylesheet minified on its own, under the name its asset is emitted as.
 * @typedef {object} Run
 * @property {string} input the stylesheet in this directory it reads
 * @property {CssMinifyOptions} minimizerOptions what `cssMinify` is given as `optimization.minimize.css`
 * @property {SvgAnswer | null=} svg what an SVG minimizer beside it answers, declining at `null`; none beside it where absent
 */

/**
 * A minimizer claiming SVG and no asset, so the plugin hands it only the SVG
 * bodies `cssMinify` offers through `renderEmbeddedSource`.
 * @param {string} name the key its offers are kept under in `offers.js`
 * @param {SvgAnswer | null} answer what it answers each body with, declining at `null`
 * @returns {MinifyFunction} the minimizer
 */
const svgMinimizer = (name, answer) => {
	/** @type {string[]} */
	const kept = (offers[name] = []);
	/** @type {MinifyFunction} */
	const minify = (input) => {
		const offer = `svg:${JSON.stringify(Object.keys(input).map((key) => input[key])[0])}`;
		// A rebuild that minifies again makes the same offers, kept once.
		if (!kept.includes(offer)) kept.push(offer);
		return Promise.resolve(
			answer === null
				? {}
				: typeof answer === "string"
					? { code: answer }
					: answer
		);
	};
	minify.getTypes = () => ["svg"];
	minify.filter = () => false;
	return minify;
};

/** @type {Record<string, Run>} */
const RUNS = {
	// An SVG `data:` URL is offered to the minimizer claiming SVG, which
	// declines; the CSS one is minified by `cssMinify` itself.
	offers: { input: "two-urls.css", minimizerOptions: {}, svg: null },
	// What it answers is printed in the body's place.
	answers: {
		input: "two-urls.css",
		minimizerOptions: {},
		svg: "<svg id=x/>"
	},
	// With `svg`, an SVG it declines is minified by webpack's own.
	"svg-declined": {
		input: "two-urls.css",
		minimizerOptions: { svg: true },
		svg: null
	},
	// A non-ASCII SVG keeps the `@charset` it needs.
	"svg-non-ascii": {
		input: "non-ascii-svg.css",
		minimizerOptions: { svg: true }
	},
	// An ASCII sheet needs `@charset` only once an answer brings a non-ASCII
	// character, which is known only when the answer settles.
	"ascii-declined": {
		input: "ascii-svg.css",
		minimizerOptions: {},
		svg: null
	},
	"ascii-answers-non-ascii": {
		input: "ascii-svg.css",
		minimizerOptions: {},
		svg: "<svg>é</svg>"
	},
	"ascii-answers-ascii": {
		input: "ascii-svg.css",
		minimizerOptions: {},
		svg: "<svg>y</svg>"
	},
	// The space before a minified SVG's `url()` stays.
	"svg-space": {
		input: "space-before-svg.css",
		minimizerOptions: { svg: true }
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "source-map",
	optimization: {
		minimize: true,
		minimizer: [
			minifyEmittedAssets(
				__dirname,
				Object.keys(RUNS).map((name) => {
					const { input, minimizerOptions, svg } = RUNS[name];
					const beside = svg === undefined ? [] : [svgMinimizer(name, svg)];
					return {
						name: `${name}.css`,
						input,
						minimizer: {
							minify: [webpack.css.cssMinify, ...beside],
							minimizerOptions: [minimizerOptions, ...beside.map(() => ({}))]
						}
					};
				})
			)
		]
	}
};
