"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments: { deferImport: true },
	optimization: { sideEffects: false, concatenateModules: false }
};
