"use strict";

const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<ConstructorParameters<typeof MiniCssExtractPlugin>[0]>} PluginOptions */

/** @type {PluginOptions["chunkFilename"][]} */
const chunkFilenames = [
	"[name]0.[fullhash:base62].css",
	() => "[name]1.[fullhash].css",
	() => "[name]2.[fullhash:base62].css",
	({ hash }) => `lazy3.${hash}.css`
];

// Editing the entry changes the compilation hash and leaves the stylesheet alone.
/** @type {Configuration[]} */
module.exports = chunkFilenames.map((chunkFilename, i) => ({
	name: `compiler-${i}`,
	target: "web",
	mode: "development",
	devtool: false,
	cache: { type: "memory" },
	experiments: { css: false },
	output: { filename: `bundle${i}.js`, clean: false },
	module: {
		rules: [
			{ test: /\.css$/, use: [MiniCssExtractPlugin.loader, "css-loader"] }
		]
	},
	plugins: [
		new MiniCssExtractPlugin({ chunkFilename }),
		new DefinePlugin({ NAME: JSON.stringify(`compiler-${i}`) })
	]
}));
