"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [false, true, { commonjs: true }].map(
	(concatenateModules) => ({
		entry: "./index.mjs",
		mode: "production",
		optimization: { minimize: false, concatenateModules }
	})
);
