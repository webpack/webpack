"use strict";

/** @import { Compilation, Configuration, Module } from "webpack" */

/**
 * Counts the resolutions a build records for the module of `index.js`.
 * @param {Compilation} compilation a build
 * @returns {number | undefined} how many it keeps, unless the build records none
 */
const probesOfIndex = (compilation) => {
	// WHY: a re-resolved import's old probe watches no path its new one misses,
	// so only the records a reused graph carries forward show it piling up.
	const incremental =
		/** @type {Compilation & { _incremental?: { resolutionProbes: Map<Module, { cacheable: boolean }[]> } }} */ (
			compilation
		)._incremental;
	if (incremental === undefined) return;
	for (const module of compilation.modules) {
		if ((module.nameForCondition() || "").endsWith("index.js")) {
			const list = incremental.resolutionProbes.get(module);
			return list === undefined ? 0 : list.length;
		}
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			/** @type {number | undefined} */
			let first;
			compiler.hooks.done.tap("ResolvedAgainProbes", ({ compilation }) => {
				if (!compiler.watchMode) return;
				const count = probesOfIndex(compilation);
				if (first === undefined) {
					first = count;
					expect(first).toBe(1);
				} else {
					expect(count).toBe(first);
				}
			});
		}
	]
};
