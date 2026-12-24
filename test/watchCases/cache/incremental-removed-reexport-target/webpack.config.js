"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	// `./t` resolves to the kept `t.mjs` once `t.js` is removed
	resolve: { extensions: [".js", ".mjs"] },
	optimization: { concatenateModules: false },
	experiments: { cacheUnaffected: true }
};
