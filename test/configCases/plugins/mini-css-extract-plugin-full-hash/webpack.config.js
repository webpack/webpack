"use strict";

const MiniCssExtractPlugin = require("mini-css-extract-plugin");

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<ConstructorParameters<typeof MiniCssExtractPlugin>[0]>} PluginOptions */

/**
 * @param {number} i the index of the configuration
 * @param {PluginOptions["chunkFilename"]} chunkFilename names the lazy stylesheet
 * @returns {Configuration} the configuration
 */
const build = (i, chunkFilename) => ({
	target: "web",
	mode: "development",
	devtool: false,
	experiments: { css: false },
	output: { chunkFilename: `[name]${i}.js` },
	module: {
		rules: [
			{ test: /\.css$/, use: [MiniCssExtractPlugin.loader, "css-loader"] }
		]
	},
	plugins: [new MiniCssExtractPlugin({ chunkFilename })]
});

/** @type {Configuration[]} */
module.exports = [
	build(0, () => "[name]0.[fullhash].css"),
	build(1, () => "[name]1.[fullhash:6].css"),
	build(2, () => "[name]2.[fullhash:base62].css"),
	build(3, "[name]3.[fullhash:base62].css"),
	build(4, ({ hash }) => `lazy4.${hash}.css`)
];
