"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	entry: "./page.html",
	output: {
		filename: "[name].js",
		htmlFilename: "[name].html"
	},
	experiments: { html: true },
	plugins: [
		(compiler) => {
			// a global entry, as a dev server adds its client, which the HTML
			// plugin moves into the page's script before chunks are created
			new compiler.webpack.EntryPlugin(compiler.context, "./client.js", {
				name: undefined
			}).apply(compiler);
			compiler.hooks.thisCompilation.tap(
				"IncrementalRebuild",
				(compilation) => {
					compilation.hooks.processAssets.tap("IncrementalRebuild", () => {
						// a reused seal skips `beforeChunks`, yet the entries match its chunks
						const scripts = [...compilation.entries.values()].filter((data) =>
							data.dependencies.some((dependency) =>
								/client\.js$/.test(
									/** @type {import("webpack").dependencies.ModuleDependency} */ (
										dependency
									).request
								)
							)
						);
						if (
							compilation.globalEntry.dependencies.length !== 0 ||
							scripts.length !== 1
						) {
							compilation.errors.push(
								new compiler.webpack.WebpackError(
									"the client is not moved into the page's script entry"
								)
							);
						}
						compilation.emitAsset(
							"test.js",
							new compiler.webpack.sources.RawSource(
								fs.readFileSync(path.resolve(__dirname, "test.js"))
							)
						);
					});
				}
			);
		}
	]
};
