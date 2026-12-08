"use strict";

const path = require("path");

const { WebpackError } = require("../../../../");

/** @import { Configuration, Module } from "../../../../" */

const sizeLoader = path.resolve(
	__dirname,
	"../named-size-reduction/size-loader.js"
);

const variants = [
	{
		name: "three-consumers",
		entry: "./three",
		minSizeReduction: 50000,
		sharedJsChunks: 1,
		cssChunks: 1
	},
	{
		name: "css-below-reduction",
		minSizeReduction: 50000,
		sharedJsChunks: 1,
		cssChunks: 2
	},
	{
		name: "empty-min-size",
		minSize: {},
		minSizeReduction: 50000,
		sharedJsChunks: 1,
		cssChunks: 2
	},
	{
		name: "js-below-reduction",
		minSizeReduction: { javascript: 130000, css: 30000 },
		sharedJsChunks: 2,
		cssChunks: 1
	},
	{
		name: "both-below-reduction",
		minSizeReduction: 130000,
		sharedJsChunks: 2,
		cssChunks: 2
	},
	{
		name: "both-above-reduction",
		minSizeReduction: 1000,
		sharedJsChunks: 1,
		cssChunks: 1
	},
	{
		name: "zero-css-reduction",
		minSizeReduction: { javascript: 50000, css: 0 },
		sharedJsChunks: 1,
		cssChunks: 1
	},
	{
		name: "candidate-update",
		entry: "./update",
		update: true,
		minSizeReduction: 50000,
		sharedJsChunks: 1,
		cssChunks: 3
	}
];

/** @type {Configuration[]} */
module.exports = variants.map(
	({
		name,
		minSizeReduction,
		minSize = 1000,
		entry = "./index",
		update,
		sharedJsChunks,
		cssChunks
	}) => ({
		name,
		mode: "development",
		target: "web",
		entry,
		experiments: {
			css: true
		},
		module: {
			rules: [
				{
					test: /[\\/]shared\.js$/,
					loader: sizeLoader,
					options: { size: 60000 }
				},
				{
					test: /\.css$/,
					loader: sizeLoader,
					options: { size: 24000 }
				}
			]
		},
		optimization: {
			splitChunks: {
				chunks: "all",
				minSize,
				minSizeReduction,
				maxAsyncRequests: Infinity,
				maxInitialRequests: Infinity,
				cacheGroups: {
					defaultVendors: false,
					...(update && {
						firstCss: {
							test: /[\\/]shared\.css$/,
							name: "first-css",
							priority: 10,
							enforce: true
						}
					})
				}
			}
		},
		plugins: [
			{
				apply(compiler) {
					compiler.hooks.compilation.tap("Test", (compilation) => {
						compilation.hooks.afterSeal.tap("Test", () => {
							const { chunkGraph, chunks, modules } = compilation;
							const sharedJs = /** @type {Module} */ (
								[...modules].find((module) =>
									/[\\/]shared\.js$/.test(module.nameForCondition() || "")
								)
							);
							const actualSharedJsChunks =
								chunkGraph.getNumberOfModuleChunks(sharedJs);
							const actualCssChunks = [...chunks].filter(
								(chunk) =>
									chunkGraph.getChunkModulesIterableBySourceType(
										chunk,
										"css"
									) !== undefined
							).length;
							if (
								actualSharedJsChunks !== sharedJsChunks ||
								actualCssChunks !== cssChunks
							) {
								compilation.errors.push(
									new WebpackError(
										`${name}: shared.js should be in ${sharedJsChunks} chunks and CSS in ${cssChunks}, got ${actualSharedJsChunks} and ${actualCssChunks}`
									)
								);
							}
						});
					});
				}
			}
		]
	})
);
