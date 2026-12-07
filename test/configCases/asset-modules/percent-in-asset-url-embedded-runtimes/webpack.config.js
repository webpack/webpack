"use strict";

const { RawSource } = require("webpack-sources");

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "node",
	devtool: false,
	entry: { alpha: "./index", beta: "./index" },
	output: { module: true, filename: "[name].mjs", publicPath: "" },
	optimization: {
		chunkIds: "named",
		concatenateModules: false,
		splitChunks: false
	},
	module: {
		parser: { javascript: { importMeta: { resolve: true } } },
		rules: [
			{
				test: /\.txt$/,
				type: "asset/resource",
				generator: {
					filename: "asset%50.txt",
					publicPath: ({ runtime }) => `./${runtime}/`
				}
			},
			{ test: /\.svg$/, type: "asset/inline" }
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("RewriteInlineAsset", (compilation) => {
					compilation.hooks.renderEmbeddedSource.tap(
						"RewriteInlineAsset",
						() => new RawSource('<svg id="rewritten"/>')
					);
					compilation.hooks.embeddedSourceHash.tap(
						"RewriteInlineAsset",
						(_module, hash) => hash.update("RewriteInlineAsset")
					);
				});
			}
		}
	]
};
