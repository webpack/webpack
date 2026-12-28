"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// The exports cache keeps what a kept module provided between builds
	cache: { type: "memory" },
	optimization: { concatenateModules: false, minimize: false }
};
