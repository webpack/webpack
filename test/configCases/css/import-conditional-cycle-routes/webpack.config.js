"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = ["link", "text"].map((exportType, i) => ({
	target: "web",
	mode: "development",
	devtool: false,
	entry:
		exportType === "link"
			? {
					main: "./link.js",
					order: "./order.css",
					witness: "./witness.css",
					roots: "./roots.js",
					nested: "./nested.js",
					async: "./async.js"
				}
			: { main: "./text.js" },
	output: {
		uniqueName: `routes-${exportType}`,
		filename: `bundle${i}-[name].js`,
		chunkFilename: `bundle${i}-[name].js`,
		cssFilename: `bundle${i}-[name].css`,
		cssChunkFilename: `bundle${i}-[name].css`
	},
	module: {
		rules: [{ test: /\.css$/, type: "css", parser: { exportType } }]
	},
	plugins: [
		new webpack.DefinePlugin({ EXPORT_TYPE: JSON.stringify(exportType) })
	],
	node: { __dirname: false },
	experiments: { css: true }
}));
