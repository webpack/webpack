"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	entry: "./index.mjs",
	cache: { type: "memory" },
	optimization: {
		concatenateModules: false
	}
};
