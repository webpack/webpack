"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.ContextReplacementPlugin(/replaced.src$/, "../other", true)
	],
	resolve: {
		alias: {
			alias: "pkg/lang",
			several: ["pkg/lang", "plain"],
			mixed: [path.join(__dirname, "node_modules/pkg/cjs"), "plain"],
			directory: path.join(__dirname, "node_modules/pkg/cjs")
		},
		extensionAlias: { ".js": [".ts", ".js"] }
	}
};
