"use strict";

const webpack = require("../../../../");

/** @import { Compiler, Configuration, EntryObject } from "../../../../" */

// The root and two stylesheets on each of 10 levels: every path to a sheet
// has the same chain of conditions, so each is built once.
const CSS_MODULES = 21;

/** @type {Configuration[]} */
module.exports =
	/** @satisfies {("link" | "style" | "text" | "css-style-sheet")[]} */ ([
		"link",
		"style",
		"text",
		"css-style-sheet"
	]).map((exportType, i) => ({
		target: "web",
		mode: "development",
		devtool: false,
		entry: /** @type {EntryObject} */ (
			exportType === "link"
				? { main: "./link.js", root: "./root.css" }
				: { main: "./index.js" }
		),
		output: {
			uniqueName: exportType,
			filename: `bundle${i}-[name].js`,
			cssFilename: `bundle${i}-[name].css`
		},
		module: {
			rules: [{ test: /\.css$/, type: "css", parser: { exportType } }]
		},
		plugins: [
			new webpack.DefinePlugin({
				CASE: { exportType: JSON.stringify(exportType) }
			}),
			/**
			 * @param {Compiler} compiler the compiler
			 */
			(compiler) => {
				compiler.hooks.compilation.tap("count-css-modules", (compilation) => {
					compilation.hooks.finishModules.tap(
						"count-css-modules",
						(modules) => {
							let count = 0;
							for (const module of modules) if (module.is("css")) count++;
							if (count !== CSS_MODULES) {
								compilation.errors.push(
									new webpack.WebpackError(
										`Expected ${CSS_MODULES} css modules, got ${count}`
									)
								);
							}
						}
					);
				});
			}
		],
		node: { __dirname: false },
		experiments: { css: true }
	}));
