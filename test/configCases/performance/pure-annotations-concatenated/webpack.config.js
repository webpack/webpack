"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	performance: {
		hints: "warning",
		pureAnnotations: true
	},
	optimization: {
		concatenateModules: true,
		usedExports: true,
		providedExports: true
	}
};
