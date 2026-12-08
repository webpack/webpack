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
						`${compilation.options.output.htmlFilename}`.startsWith("utf16/")
							? "utf16/test.js"
							: "test.js",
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
 * @param {boolean} utf16 whether the page is turned into UTF-16
 * @returns {Configuration} configuration
 */
const config = (utf16) => {
	const dir = utf16 ? "utf16/" : "";
	return {
		target: "web",
		mode: "development",
		devtool: false,
		entry: { page: "./page.html" },
		output: {
			htmlFilename: `${dir}[name].html`,
			filename: `${dir}[name].js`,
			cssFilename: `${dir}[name].[chunkhash].css`
		},
		// the same stylesheet, so only the page's encoding can change its name
		module: {
			rules: utf16
				? [
						{
							test: /page\.html$/,
							loader: path.resolve(__dirname, "to-utf16.js")
						}
					]
				: []
		},
		experiments: { html: true, css: true },
		plugins: [copyTest]
	};
};

module.exports = [config(false), config(true)];
