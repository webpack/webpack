"use strict";

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// The default target, for which the minifier may print arrows.
	target: "web",
	output: { filename: "bundle0.js" },
	// The minimizer production mode sets, which a case naming none does not get.
	optimization: { minimize: true, minimizer: ["..."] }
};
