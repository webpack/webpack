"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	entry: {
		main: "./index.js",
		null: "./decoy.js",
		script: "./decoy.js"
	},
	output: { filename: "js/[name].js" }
};
