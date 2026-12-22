"use strict";

const path = require("path");

/** @typedef {{ accepted: number | number[], entries?: number }} AcceptState */
/** @typedef {{ read: () => { value: number }, state: () => AcceptState, update: () => Promise<string[] | null> }} HmrRuntime */
/** @typedef {{ runtime?: HmrRuntime, state?: AcceptState }} RuntimeState */
/** @typedef {{ name: string, context: string, output: { path: string, filename: string } }} RuntimeOptions */
/** @typedef {{ STATE: Record<string, RuntimeState>, HMR_STATE?: RuntimeState, BUNDLE_PATH?: string }} RuntimeScope */

/**
 * The `test.config.js` of a watch case that applies each step as an HMR update to one runtime. Each step's `test.js` reads the runtime from `HMR_STATE` and the bundle from `BUNDLE_PATH`.
 * @param {Record<string, true | string>=} moduleGraphReuse per step, true to require a reused module graph or the fallback reason a rebuild must log
 * @returns {{ skipFreshCompilation: string, moduleGraphReuse: Record<string, true | string> | undefined, findBundle: (index: number, options: RuntimeOptions) => string, moduleScope: (scope: RuntimeScope, options: RuntimeOptions) => void }} test configuration
 */
module.exports = (moduleGraphReuse) => ({
	skipFreshCompilation:
		"HMR updates require the running bundle's history; apply them in one retained runtime and assert its state instead.",
	moduleGraphReuse,
	findBundle: (_index, options) => path.join(options.context, "test.js"),
	moduleScope(scope, options) {
		const state = scope.STATE;
		if (!state[options.name]) state[options.name] = {};
		scope.HMR_STATE = state[options.name];
		scope.BUNDLE_PATH = path.join(options.output.path, options.output.filename);
	}
});
