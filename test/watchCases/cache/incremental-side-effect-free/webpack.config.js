"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: { rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }] },
	optimization: { concatenateModules: false }
};
