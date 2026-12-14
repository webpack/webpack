"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	performance: {
		hints: "warning",
		unusedConfig: true
	},
	resolve: {
		alias: {
			"@alias/used$": path.resolve(__dirname, "real.js"),
			exact$: path.resolve(__dirname, "real.js"),
			"#internal$": path.resolve(__dirname, "real.js"),
			"literal#section$": path.resolve(__dirname, "real.js"),
			"@alias/never": path.resolve(__dirname, "real.js"),
			"raw-loader$": path.resolve(__dirname, "real.js")
		}
	}
};
