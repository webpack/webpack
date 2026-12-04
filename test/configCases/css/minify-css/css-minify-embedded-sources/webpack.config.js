"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../../");
const offers = require("./offers");

/** @import { Configuration, WebpackPluginInstance } from "../../../../../" */
/** @import { BasicMinimizerImplementation, MinimizeFunctionHelpers } from "minimizer-webpack-plugin" */
/** @typedef {BasicMinimizerImplementation<Record<string, unknown>> & MinimizeFunctionHelpers} MinifyFunction */
/**
 * What an SVG minimizer answers a body with: its text, or that with warnings.
 * @typedef {string | { code: string, warnings: string[] }} SvgAnswer
 */

/**
 * One stylesheet minified on its own, under the name its asset is emitted as.
 * @typedef {object} Run
 * @property {string} input the stylesheet in this directory it reads
 * @property {Record<string, unknown>} minimizerOptions what `cssMinify` is given as `optimization.minimize.css`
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
		minimizer: Object.keys(RUNS).map((name) => {
			const { minimizerOptions, svg } = RUNS[name];
			const beside = svg === undefined ? [] : [svgMinimizer(name, svg)];
			return new MinimizerPlugin({
				test: new RegExp(`^${name}\\.css$`),
				// Keep coverage counters in the process running the tests.
				parallel: false,
				minify: [webpack.css.cssMinify, ...beside],
				minimizerOptions: [minimizerOptions, ...beside.map(() => ({}))]
			});
		})
	},
	plugins: [emitInputs]
};
