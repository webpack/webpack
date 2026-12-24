"use strict";

/** @import { Compilation, Configuration, Module } from "webpack" */

/** @typedef {{ constructor: { name: string } } | undefined} RecordedPaths */

/**
 * @typedef {object} RecordedProbes
 * @property {RecordedPaths} fileDependencies files resolving read
 * @property {RecordedPaths} contextDependencies directories resolving read
 * @property {RecordedPaths} missingDependencies paths resolving found missing
 */

/**
 * Lists the kinds of path records the build keeps for what it resolved.
 * @param {Compilation} compilation a build
 * @returns {string[]} the constructor name of each record, or "none"
 */
const recordKinds = (compilation) => {
	const incremental =
		/** @type {{ _incremental?: { resolutionProbes: Map<Module, RecordedProbes[]> } }} */ (
			/** @type {unknown} */ (compilation)
		)._incremental;
	/** @type {string[]} */
	const kinds = [];
	if (incremental === undefined) return kinds;
	for (const list of incremental.resolutionProbes.values()) {
		for (const probes of list) {
			for (const paths of [
				probes.fileDependencies,
				probes.contextDependencies,
				probes.missingDependencies
			]) {
				kinds.push(paths === undefined ? "none" : paths.constructor.name);
			}
		}
	}
	return kinds;
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("CompactProbes", ({ compilation }) => {
				if (!compiler.watchMode) return;
				const kinds = recordKinds(compilation);
				expect(kinds.length).toBeGreaterThan(0);
				// a lazy set wrapping the sets it only queued is dropped for them
				expect(kinds).not.toContain("LazySet");
			});
		}
	]
};
