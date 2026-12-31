"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

const use = path.resolve(__dirname, "losing-loader.js");

/** @type {("javascript" | "css")[]} */
const types = ["javascript", "css"];

/** @type {Configuration[]} */
module.exports = types.map((type) => ({
	mode: "development",
	target: "web",
	devtool: [{ type, use: "source-map" }],
	experiments: {
		css: true
	},
	module: {
		rules: [
			{ test: /lost\.js$/, use },
			{ test: /linked\.css$/, use },
			{ test: /text\.css$/, use, parser: { exportType: "text" } }
		]
	},
	performance: {
		hints: "warning",
		sourceMaps: true
	}
}));
