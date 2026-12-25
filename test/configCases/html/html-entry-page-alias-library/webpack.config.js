"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration, EntryObject } from "../../../../" */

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
 * @param {string} name the build's name, which prefixes its files
 * @param {EntryObject} entry its entries
 * @param {WebpackPluginInstance[]} plugins plugins besides the test's own
 * @returns {Configuration} the build
 */
const config = (name, entry, plugins = []) => ({
	name,
	target: "web",
	mode: "development",
	devtool: false,
	entry,
	output: {
		filename: `${name}-[name].js`,
		htmlFilename: `${name}-[name].html`,
		publicPath: ""
	},
	experiments: { html: true },
	plugins: [...plugins, copyTest]
});

const library = { import: "./page.html", library: { type: "commonjs2" } };

// Two names for one page, only one of them a library: the order of the
// names decides nothing, with hot reloading or without.
/** @type {Configuration[]} */
module.exports = [
	config("page-first", { page: "./page.html", lib: library }),
	config("library-first", { lib: library, page: "./page.html" }),
	config("hot", { page: "./page.html", lib: library }, [
		new webpack.HotModuleReplacementPlugin()
	])
];
