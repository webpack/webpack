"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	entry: "./src/main.js",
	optimization: {
		minimize: false
	}
};
