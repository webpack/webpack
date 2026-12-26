"use strict";

/** @import { Compiler } from "../../../../" */

/**
 * Asserts which modules keep the scope log their build parse recorded.
 * @param {Record<string, boolean>} expected whether each file keeps its log
 * @returns {(compiler: Compiler) => void} the plugin
 */
const expectScopeLogs = (expected) => (compiler) => {
	compiler.hooks.compilation.tap("Test", (compilation) => {
		compilation.hooks.finishModules.tap("Test", (modules) => {
			for (const module of modules) {
				const name = Object.keys(expected).find((file) =>
					module.identifier().endsWith(`/${file}`)
				);
				if (name === undefined) continue;
				const { buildInfo } =
					/** @type {import("../../../../").NormalModule} */ (module);
				const kept = Boolean(buildInfo && buildInfo.scopeLog);
				if (kept !== expected[name]) {
					compilation.errors.push(
						new (require("../../../../").WebpackError)(
							`${name} ${kept ? "kept" : "dropped"} its scope log`
						)
					);
				}
			}
		});
	});
};

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{
		optimization: { concatenateModules: true },
		plugins: [
			expectScopeLogs({ "esm.js": true, "strict.js": true, "sloppy.js": false })
		]
	},
	{
		optimization: { concatenateModules: { commonjs: false } },
		plugins: [
			expectScopeLogs({
				"esm.js": true,
				"strict.js": false,
				"sloppy.js": false
			})
		]
	}
];
