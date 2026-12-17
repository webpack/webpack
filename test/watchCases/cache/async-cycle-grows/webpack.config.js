"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node",
	cache: {
		type: "memory"
	},
	experiments: {
		topLevelAwait: true
	}
};
