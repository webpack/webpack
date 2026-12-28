"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(concatenateModules: boolean) => Configuration} */
const config = (concatenateModules) => ({
	mode: "production",
	module: { rules: [{ test: /barrel\.js$/, sideEffects: false }] },
	optimization: { concatenateModules, moduleIds: "named" }
});

module.exports = [config(false), config(true)];
