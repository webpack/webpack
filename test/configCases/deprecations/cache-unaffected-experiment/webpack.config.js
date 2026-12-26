"use strict";

/** @import { Configuration } from "../../../../" */

// A configuration written for an older webpack, which accepted this option.
const experiments = { css: true, cacheUnaffected: false };

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments
};
