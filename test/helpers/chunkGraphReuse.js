"use strict";

/** @import { Compilation, Stats } from "../../" */

const REUSED = "Reusing the chunk graph";

/**
 * Whether a watch build copied the previous build's chunk graph, as the `webpack.Compilation` log says.
 * @param {Compilation} compilation a build
 * @returns {boolean} true when it reused the chunk graph
 */
const chunkGraphReuse = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation");
	if (entries === undefined) return false;
	return entries.some(
		(entry) => entry.args !== undefined && entry.args[0] === REUSED
	);
};

/**
 * Checks a watch step's builds against `chunkGraphReuse` in a case's `test.config.js`.
 * @param {Stats[]} builds the step's final build of each compiler that built in it
 * @param {string} step watch step
 * @param {Record<string, boolean> | undefined} expected per step, whether the build reuses the chunk graph
 * @param {(stats: Stats) => boolean} builtOnce whether that compiler built once in this step
 * @returns {void}
 */
chunkGraphReuse.assert = (builds, step, expected, builtOnce) => {
	const expectation = expected !== undefined ? expected[step] : undefined;
	if (expectation === undefined) return;
	for (const stats of builds) {
		// a batch the watcher split builds twice, each with its own outcome
		if (!builtOnce(stats)) continue;
		const outcome = chunkGraphReuse(stats.compilation);
		if (outcome !== expectation) {
			throw new Error(
				`Step ${step} expected ${expectation ? "a reused" : "a new"} chunk graph, the build made ${outcome ? "a reused" : "a new"} one`
			);
		}
	}
};

module.exports = chunkGraphReuse;
