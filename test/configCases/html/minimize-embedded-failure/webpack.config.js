"use strict";

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");
const webpack = require("../../../../");
const htmlMinify = require("../../../../lib/html/html-minify");
const xmlMinify = require("../../../../lib/html/xml-minify");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */
/** @import { DefinedDefaultMinimizerAndOptions } from "minimizer-webpack-plugin" */

/** @type {WebpackPluginInstance} */
const copyTest = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "copy-test",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					compilation.emitAsset(
						"test.js",
						new webpack.sources.RawSource(
							fs.readFileSync(path.resolve(__dirname, "test.js"))
						)
					);
				}
			);
		});
	}
};

/**
 * A CSS minifier that fails on everything it is handed.
 * @returns {never} never returns
 */
const failingCssMinify = () => {
	throw new Error("failing CSS minifier");
};
failingCssMinify.getTypes = () => ["css"];
failingCssMinify.filter = (/** @type {string} */ name) => name.endsWith(".css");

/**
 * @template T
 * @param {DefinedDefaultMinimizerAndOptions<T>} options the minify functions and their options
 * @returns {WebpackPluginInstance} the minimizer
 */
const inProcess = (options) => ({
	apply: (compiler) => {
		// In-process, so the coverage instrument sees the minify run: the worker
		// pool is another process and reports nothing.
		new MinimizerPlugin({
			test: /\.(?:html|svg)$/,
			parallel: false,
			...options
		}).apply(compiler);
	}
});

/** @type {(suffix: string, minimizer: WebpackPluginInstance) => Configuration} */
const config = (suffix, minimizer) => ({
	target: "web",
	mode: "production",
	entry: { page: "./page.html" },
	output: {
		pathinfo: false,
		htmlFilename: `[name]${suffix}.html`,
		assetModuleFilename: `[name]${suffix}[ext]`
	},
	optimization: {
		minimize: true,
		minimizer: [minimizer],
		// The pages are checked for what the failed minifiers left as written.
		emitOnErrors: true
	},
	experiments: {
		html: true,
		css: true
	},
	plugins: [copyTest]
});

/** @type {Configuration[]} */
module.exports = [
	// The caller's CSS minifier fails, so webpack's own does not get a try.
	config(
		"-caller",
		inProcess({
			minify: [htmlMinify, failingCssMinify],
			minimizerOptions: [{}, {}]
		})
	),
	// Webpack's own CSS minifier fails: `unusedSymbols` that is no list stands in
	// for anything that makes it throw.
	config(
		"-builtin",
		inProcess({
			// @ts-expect-error `unusedSymbols` is no list on purpose, to make the minifier throw
			minify: [htmlMinify, xmlMinify],
			minimizerOptions: [
				{ css: { unusedSymbols: 42 } },
				{ css: { unusedSymbols: 42 } }
			]
		})
	)
];
