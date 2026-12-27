"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		parser: { javascript: { exportsPresence: false } },
		rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }]
	},
	optimization: { concatenateModules: false }
};
