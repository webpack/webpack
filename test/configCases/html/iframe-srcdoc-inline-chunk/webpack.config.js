"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

/** @type {WebpackPluginInstance} */
const copyTest = {
	apply(compiler) {
		const { name } = compiler.options;
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "copy-test",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					compilation.emitAsset(
						`${name}-test.js`,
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
 * @param {"development" | "production"} mode the build mode
 * @returns {Configuration} the build
 */
const config = (mode) => ({
	name: mode,
	target: "web",
	mode,
	devtool: false,
	entry: { page: "./page.html", main: "./main.js" },
	output: {
		filename: `${mode}-[name].js`,
		cssFilename: `${mode}-[name].css`,
		htmlFilename: `${mode}-[name].html`,
		html: { inline: true }
	},
	experiments: { html: true, css: true },
	plugins: [copyTest]
});

// Code inlined into an `<iframe srcdoc>` holds quotes, which must not end the
// attribute, at any nesting level; minified, it holds other quotes.
/** @type {Configuration[]} */
module.exports = [config("development"), config("production")];
