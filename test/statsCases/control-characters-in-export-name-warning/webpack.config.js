"use strict";

/** @import { Configuration } from "../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: "./index.js",
	stats: {
		all: false,
		errors: true,
		warnings: true
	}
};
