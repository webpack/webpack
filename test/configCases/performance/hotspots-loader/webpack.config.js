"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{
				test: /src[\\/]m\d\.js$/,
				use: path.resolve(__dirname, "slow-loader.js")
			}
		]
	},
	performance: {
		hints: "warning",
		hotspots: true
	},
	// Cached builds skip the loader, but unrelated plugins can still cross
	// the reporting threshold on a busy runner.
	ignoreWarnings: [
		(warning) =>
			warning.name === "HotspotsWarning" &&
			!warning.message.includes("loader ./slow-loader.js")
	]
};
