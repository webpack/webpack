"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: ["node22.3", "web"],
	entry: {
		main: "./index.js",
		app: "./app.js"
	},
	output: {
		module: true,
		filename: "[name].mjs"
	}
};
