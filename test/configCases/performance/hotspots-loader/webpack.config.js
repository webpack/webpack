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
	// A loaded runner can hold the thread in webpack's own plugins for longer
	// than the hint's floor, even when a warm cache skips the loader.
	ignoreWarnings: [
		(warning) =>
			warning.name === "HotspotsWarning" &&
			!warning.message.includes("slow-loader.js")
	]
};
