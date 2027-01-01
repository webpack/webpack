"use strict";

const { ConsumeSharedPlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

const common = {
	import: "./fallback.js",
	eager: true,
	requiredVersion: "^1.0.0"
};

/** @type {Configuration} */
module.exports = {
	optimization: { moduleIds: "named" },
	plugins: [
		new ConsumeSharedPlugin({
			consumes: {
				any: { ...common, requiredVersion: false },
				version: { ...common, strictVersion: false },
				"strict-version": { ...common, strictVersion: true },
				"any-no-fallback": {
					import: false,
					eager: true,
					requiredVersion: false
				},
				"any-no-fallback-async": {
					import: false,
					eager: true,
					requiredVersion: false
				},
				"version-no-fallback": {
					...common,
					import: false,
					strictVersion: false
				},
				"strict-version-no-fallback": {
					...common,
					import: false,
					strictVersion: true
				},
				singleton: { ...common, singleton: true, requiredVersion: false },
				"singleton-version": {
					...common,
					singleton: true,
					strictVersion: false
				},
				"strict-singleton-version": {
					...common,
					singleton: true,
					strictVersion: true
				}
			}
		})
	]
};
