"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => {
	/**
	 * @param {string} name name of the build
	 * @param {Configuration} options what differs from the other ones
	 * @returns {Configuration} the configuration
	 */
	const library = (name, options) => ({
		name,
		mode: "production",
		target: "node",
		experiments: { css: true },
		...options,
		output: {
			path: path.join(testPath, name),
			filename: "[name].js",
			library: { type: "commonjs2" },
			...options.output
		},
		optimization: { minimize: false, ...options.optimization }
	});
	return [
		library("global", {
			entry: { main: "./app.js" },
			plugins: [
				new webpack.EntryPlugin(__dirname, "./app.js", {}),
				new webpack.RuntimeEntryPlugin(__dirname, "./client.js")
			]
		}),
		library("css-between", {
			target: "web",
			entry: { main: ["./app.js", "./style.css", "./app"] }
		}),
		library("css-last", {
			target: "web",
			entry: { main: ["./app.js", "./style.css"] }
		}),
		library("css-single-runtime", {
			entry: { main: ["./app.js", "./style.css", "./app"] },
			optimization: { runtimeChunk: "single" }
		}),
		...["first", "second"].map((name) =>
			library(`export-${name}`, {
				entry: { main: "./app.js" },
				output: {
					module: true,
					filename: "[name].[chunkhash].mjs",
					library: { type: "module", export: name }
				},
				optimization: { usedExports: false, concatenateModules: false }
			})
		),
		{
			name: "test",
			target: "node",
			entry: "./index.js",
			output: { path: testPath, filename: "bundle.js" },
			node: { __dirname: false }
		}
	];
};
