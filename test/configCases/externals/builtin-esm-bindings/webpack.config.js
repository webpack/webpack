"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [];
for (const target of ["node22.3", ["node22.3", "web"], ["node20.16", "web"]]) {
	for (const concatenateModules of [false, true]) {
		for (const externalsType of /** @type {const} */ ([
			"module",
			"module-import"
		])) {
			configurations.push({
				target,
				entry: { main: "./index.js", native: "./native.js" },
				output: {
					module: true,
					filename: `[name]${configurations.length}.mjs`
				},
				externalsType,
				externals: { fs: "fs", module: "module" },
				optimization: { concatenateModules, minimize: false },
				ignoreWarnings: [
					(warning) => warning.name === "UniversalBuiltinModuleWarning"
				]
			});
		}
	}
}

configurations.push({
	...configurations[4],
	output: { module: true, filename: `[name]${configurations.length}.mjs` },
	optimization: {
		concatenateModules: false,
		minimize: false,
		mangleExports: "size"
	}
});

module.exports = configurations;
