"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	// the failed import of the dropped `x.js` must not stop the build
	bail: true,
	optimization: { concatenateModules: false }
};
