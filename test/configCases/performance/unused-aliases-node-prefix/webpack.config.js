"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	performance: {
		hints: "warning",
		unusedConfig: true
	},
	resolve: {
		alias: {
			"node:fs": path.resolve(__dirname, "real.js"),
			"node:os": path.resolve(__dirname, "real.js"),
			"node:path": [path.resolve(__dirname, "real.js")],
			tty: path.resolve(__dirname, "other.js"),
			"node:tty": path.resolve(__dirname, "real.js")
		}
	}
};
