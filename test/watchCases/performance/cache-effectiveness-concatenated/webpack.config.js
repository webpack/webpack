"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	performance: {
		hints: "warning",
		cacheEffectiveness: true
	},
	module: {
		rules: [
			{ test: /changing-file\.js$/, use: require.resolve("./no-cache-loader") }
		]
	},
	optimization: {
		concatenateModules: true,
		usedExports: true,
		providedExports: true
	}
};
