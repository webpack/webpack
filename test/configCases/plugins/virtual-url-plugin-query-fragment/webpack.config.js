"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "webpack" */

const { VirtualUrlPlugin } = webpack.experiments.schemes;

/** @type {Configuration} */
const config = {
	plugins: [
		new VirtualUrlPlugin({
			app(loaderContext) {
				const label =
					`${loaderContext.resourceQuery}${loaderContext.resourceFragment}` ||
					"plain";
				return `export const app = ${JSON.stringify(label)};`;
			},
			data: {
				source(loaderContext) {
					return loaderContext.resourceQuery === "?raw"
						? "raw-asset-content"
						: "export default 'from-js';";
				}
			},
			fragTarget() {
				return "fragment-asset-content";
			},
			loaderTarget() {
				return "placeholder";
			},
			"logo.svg": {
				type: ".svg",
				source() {
					return "<svg />";
				}
			},
			versioned: {
				version: "v1",
				source(loaderContext) {
					return `export const value = ${JSON.stringify(`${loaderContext.resourceQuery}${loaderContext.resourceFragment}`)};`;
				}
			}
		})
	],
	module: {
		rules: [
			{
				resourceQuery: /^\?raw$/,
				type: "asset/source"
			},
			{
				resourceFragment: /^#special$/,
				type: "asset/source"
			},
			{
				test: /\.svg/,
				type: "asset/resource"
			},
			{
				test: /loaderTarget$/,
				use: [
					{
						loader: require.resolve("./loader.js")
					}
				]
			}
		]
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	validate: true
};

module.exports = config;
