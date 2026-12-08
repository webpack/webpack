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
						`${compilation.options.output.htmlFilename}`.startsWith("min/")
							? "min/test.js"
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
 * @param {boolean} minimize whether to minimize
 * @returns {Configuration} configuration
 */
const config = (minimize) => {
	const dir = minimize ? "min/" : "";
	return {
		target: "web",
		mode: "development",
		devtool: false,
		entry: {
			srcdoc: "./srcdoc.html",
			esc: "./esc.html",
			held: "./held.js"
		},
		output: {
			htmlFilename: `${dir}[name].html`,
			filename: `${dir}[name].js`,
			chunkFilename: `${dir}[name].chunk.js`,
			cssFilename: `${dir}[name].css`
		},
		// webpack's own minimizers, which read CSS and HTML too
		optimization: { minimize, minimizer: ["..."], chunkIds: "named" },
		experiments: { html: true, css: true },
		plugins: [copyTest]
	};
};

module.exports = [config(false), config(true)];
