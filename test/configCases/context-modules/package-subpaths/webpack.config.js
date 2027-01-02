"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.ContextReplacementPlugin(/replaced.src$/, "../other", true),
		new webpack.ContextExclusionPlugin(/^skipped/)
	],
	resolve: {
		alias: {
			alias: "pkg/lang",
			several: ["pkg/lang", "plain"],
			mixed: [path.join(__dirname, "node_modules/pkg/cjs"), "plain"],
			fallback: [path.join(__dirname, "src/lang"), "pkg/lang"],
			overlapping: [path.join(__dirname, "src/lang"), "overlap/lang"],
			directory: path.join(__dirname, "node_modules/pkg/cjs")
		},
		extensionAlias: { ".js": [".ts", ".js"] }
	}
};
