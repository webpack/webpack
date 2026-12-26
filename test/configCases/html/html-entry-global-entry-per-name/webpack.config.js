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
 * @param {Partial<Configuration>} options the rest of it
 * @returns {Configuration} the build
 */
const config = (name, entry, options = {}) => ({
	name,
	target: "web",
	mode: "development",
	devtool: false,
	entry,
	...options,
	output: {
		filename: `${name}-[name].js`,
		htmlFilename: `${name}-[name].html`,
		...options.output
	},
	experiments: { html: true },
	plugins: [
		// Startup code every entry runs, but not a page-only entry.
		new webpack.EntryPlugin(__dirname, "./startup.js", { name: undefined }),
		copyTest
	]
});

const library = { import: "./page.html", library: { type: "commonjs2" } };

// Two names for one page, only one of them a library: each is judged on its
// own, in either order. Then a page inlining its script, which goes once
// nothing else loads it, a global entry's code in it or not.
/** @type {Configuration[]} */
module.exports = [
	config("page-first", { page: "./page.html", lib: library }),
	config("library-first", { lib: library, page: "./page.html" }),
	config(
		"inline",
		{ page: "./page.html" },
		{ mode: "production", output: { html: { inline: true } } }
	)
];
