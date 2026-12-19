"use strict";

const webpack = require("../../../../");

/** @import { Configuration, EntryObject } from "../../../../" */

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
				? { main: "./link.js", x: "./x.css" }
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
			})
		],
		node: { __dirname: false },
		experiments: { css: true }
	}));
