"use strict";

const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
const config = {
	entry: "./example.js",
	output: {
		module: true,
		path: path.join(__dirname, "dist"),
		filename: "[name].js",
		chunkFilename: "[name].js",
		publicPath: "/dist/"
	},
	module: {
		parser: {
			javascript: {
				// keep `type: "classic"` workers as scripts instead of module workers
				classicWorker: "preserve"
			}
		},
		rules: [{ test: /legacy-lib\.js$/, type: "asset/resource" }]
	},
	optimization: {
		chunkIds: "deterministic" // To keep filename consistent between different modes (for example building only)
	},
	target: "browserslist: last 2 Chrome versions"
};

module.exports = config;
