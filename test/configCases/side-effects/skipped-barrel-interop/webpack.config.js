"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(optimization: Configuration["optimization"]) => Configuration} */
const config = (optimization) => ({
	mode: "production",
	target: "node",
	module: {
		rules: [
			{ test: /(?:barrel\.m?js$|[\\/]targets[\\/])/, sideEffects: false },
			{ test: /\.txt$/, type: "asset/source" }
		]
	},
	externals: { external: "commonjs ./external.js" },
	experiments: { css: true },
	optimization
});

module.exports = [
	config({ sideEffects: false, concatenateModules: false }),
	config({ concatenateModules: false }),
	config({ concatenateModules: true }),
	config({ concatenateModules: { commonjs: true } })
];
