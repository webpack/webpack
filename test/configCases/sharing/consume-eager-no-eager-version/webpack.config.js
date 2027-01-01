"use strict";

const { ConsumeSharedPlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		new ConsumeSharedPlugin({
			consumes: {
				eagerLoad: {
					import: "./fallback.js",
					eager: true,
					requiredVersion: false
				},
				eagerLoadVersion: {
					import: "./fallback.js",
					eager: true,
					requiredVersion: "^1.0.0",
					strictVersion: false
				},
				eagerLoadStrictVersion: {
					import: "./fallback.js",
					eager: true,
					requiredVersion: "^1.0.0",
					strictVersion: true
				},
				eagerLoadSingleton: {
					import: "./fallback.js",
					eager: true,
					singleton: true,
					requiredVersion: false
				},
				eagerLoadSingletonVersion: {
					import: "./fallback.js",
					eager: true,
					singleton: true,
					requiredVersion: "^1.0.0",
					strictVersion: false
				},
				eagerLoadStrictSingletonVersion: {
					import: "./fallback.js",
					eager: true,
					singleton: true,
					requiredVersion: "^1.0.0",
					strictVersion: true
				}
			}
		})
	]
};
