"use strict";

const fs = require("fs");

/** @import { Compilation, Stats } from "../../" */

const REUSED = "Reusing the module graph";
const REBUILT = "Rebuilding the module graph: ";

/**
 * How a watch build made its module graph, as the `webpack.Incremental` log says.
 * @param {Compilation} compilation a build
 * @returns {true | string | undefined} true when it reused the graph, the fallback reason when it rebuilt it, otherwise undefined
 */
const moduleGraphReuse = (compilation) => {
	const entries = compilation.logging.get("webpack.Incremental");
	if (entries === undefined) return;
	for (const entry of entries) {
		const message = entry.args !== undefined ? `${entry.args[0]}` : "";
		if (message === REUSED) return true;
		if (message.startsWith(REBUILT)) return message.slice(REBUILT.length);
	}
};

/**
 * Checks a watch step's builds against `moduleGraphReuse` in a case's `test.config.js`, and appends each outcome to the file `WATCH_GRAPH_REUSE_REPORT` names.
 * @param {Stats[]} builds the step's final build of each compiler that built in it
 * @param {string} caseName test case name
 * @param {string} step watch step
 * @param {Record<string, true | string> | undefined} expected outcome per step: true to require reuse, a reason to require that fallback
 * @param {(stats: Stats) => boolean} builtOnce whether that compiler built once in this step
 * @returns {void}
 */
moduleGraphReuse.assert = (builds, caseName, step, expected, builtOnce) => {
	const report = process.env.WATCH_GRAPH_REUSE_REPORT;
	for (const stats of builds) {
		const outcome = moduleGraphReuse(stats.compilation);
		if (report) {
			fs.appendFileSync(
				report,
				`${caseName}\t${step}\t${outcome === true ? "reused" : outcome || "-"}\n`
			);
		}
		const expectation = expected !== undefined ? expected[step] : undefined;
		// a batch the watcher split builds twice, each with its own outcome
		if (expectation === undefined || !builtOnce(stats)) continue;
		if (outcome !== expectation) {
			const describe = (/** @type {true | string | undefined} */ value) =>
				value === true ? "a reused module graph" : `"${value}"`;
			throw new Error(
				`Step ${step} expected ${describe(expectation)}, the build logged ${describe(outcome)}`
			);
		}
	}
};

module.exports = moduleGraphReuse;
