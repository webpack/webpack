"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		main: "./index.js",
		null: "./decoy.js",
		image: "./decoy.js",
		form: "./decoy.js"
	},
	output: { filename: "[name].js" }
};
