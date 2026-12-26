"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compilation, Configuration } from "webpack" */

// per watch step: whether the rebuild reused the previous chunk graph
const EXPECTED = [false, true];

/**
 * Whether a build logged that it reused the chunk graph.
 * @param {Compilation} compilation a build
 * @returns {boolean} true, when it reused it
 */
const reusedChunkGraph = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation") || [];
	return entries.some(
		(entry) =>
			entry.args !== undefined && entry.args[0] === "Reusing the chunk graph"
	);
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	entry: "./page.html",
	output: {
		filename: "[name].js",
		htmlFilename: "[name].html",
		cssFilename: "[name].css"
	},
	experiments: { html: true, css: true },
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap(
				"IncrementalRebuild",
				(compilation) => {
					compilation.hooks.processAssets.tap("IncrementalRebuild", () => {
						compilation.emitAsset(
							"test.js",
							new compiler.webpack.sources.RawSource(
								fs.readFileSync(path.resolve(__dirname, "test.js"))
							)
						);
					});
				}
			);
			let step = 0;
			compiler.hooks.done.tap("IncrementalRebuild", ({ compilation }) => {
				expect(reusedChunkGraph(compilation)).toBe(EXPECTED[step++]);
			});
		}
	]
};
