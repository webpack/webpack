"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			theme$: `${path.resolve(__dirname, "x!y/theme.txt")}?a!b`
		}
	},
	module: {
		rules: [
			{
				test: /theme\.txt$/,
				use: [
					path.resolve(__dirname, "pitch.js"),
					path.resolve(__dirname, "x!y/loader.js")
				]
			}
		]
	}
};
