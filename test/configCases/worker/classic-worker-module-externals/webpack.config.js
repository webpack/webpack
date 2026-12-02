"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [];
for (const target of ["web", "webworker", "node", "universal"]) {
	for (const concatenateModules of [false, true]) {
		for (const externalsType of /** @type {const} */ ([
			"module",
			"module-import"
		])) {
			configurations.push({
				target,
				devtool: false,
				output: {
					module: true
				},
				module: {
					parser: { javascript: { classicWorker: "preserve" } }
				},
				externalsType,
				externals: { "external-dep": "external-dep" },
				optimization: {
					concatenateModules,
					usedExports: false,
					emitOnErrors: true
				}
			});
		}
	}
}

module.exports = configurations;
