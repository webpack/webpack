"use strict";

const checkBuildOrder = require("../_helpers/checkBuildOrder");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = checkBuildOrder({
	mode: "development",
	devtool: false,
	optimization: {
		sideEffects: true,
		providedExports: false,
		concatenateModules: false
	}
});
