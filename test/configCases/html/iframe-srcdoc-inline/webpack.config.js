"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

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

/** @type {Configuration[]} */
module.exports = [
	{
		name: "prod",
		mode: "production",
		target: "web",
		entry: {
			page: "./page.html"
		},
		output: {
			filename: "[name].[contenthash].js",
			htmlFilename: "prod.html",
			html: { inline: true }
		},
		experiments: { html: true, css: true },
		plugins: [copyTest]
	},
	{
		name: "js-imports-html",
		mode: "production",
		target: "web",
		entry: {
			main: "./main.js"
		},
		output: {
			filename: "[name].[contenthash].js",
			htmlFilename: "js-imports-html-wrapper.html",
			html: { inline: true }
		},
		experiments: { html: true, css: true },
		plugins: [copyTest]
	},
	{
		name: "dev",
		mode: "development",
		target: "web",
		entry: {
			page: "./page.html"
		},
		output: {
			filename: "[name].js",
			htmlFilename: "dev.html",
			html: { inline: true }
		},
		experiments: { html: true, css: true },
		plugins: [copyTest]
	}
];
