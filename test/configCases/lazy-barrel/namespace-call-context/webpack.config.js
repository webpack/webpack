"use strict";

const checkBuildOrder = require("../_helpers/checkBuildOrder");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = checkBuildOrder({
	mode: "development",
	devtool: false,
	module: {
		parser: {
			javascript: {
				strictThisContextOnImports: true
			}
		}
	},
	optimization: {
		sideEffects: true,
		usedExports: true,
		concatenateModules: false
	}
});
