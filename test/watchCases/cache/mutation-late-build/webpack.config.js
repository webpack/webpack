"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const createWatchMutation = require("../../../helpers/createWatchMutation");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, ConfigurationEnv } from "webpack" */

/** @typedef {{ testPath: string }} TestOptions */

/**
 * Step 1's stale build is followed by one more watch build, which rebuilds
 * `value.js`; the fresh compilation comparing the stale one waits for it, so
 * it always ends while that comparison is pending.
 * The recovery build suspends watching, so no later result can complete the step.
 * @param {ConfigurationEnv | undefined} env environment
 * @param {TestOptions} options test paths
 * @returns {Configuration} watch configuration
 */
module.exports = (env, { testPath }) => {
	// each compiler loads this file anew, so the two meet through a file
	const marker = path.join(testPath, "late-build-done");
	let started = false;
	return {
		mode: "development",
		devtool: false,
		cache: { type: "memory" },
		output: { pathinfo: false },
		optimization: { minimize: false, moduleIds: "named", chunkIds: "named" },
		plugins: [
			createWatchMutation({
				name: "ignored invalidation",
				detector: "comparison",
				fault: "invalidation"
			}),
			{
				apply(compiler) {
					compiler.hooks.done.tap("LateBuild", () => {
						if (!compiler.watchMode || currentWatchStep.step !== "1") return;
						if (!started) {
							started = true;
							const watching = compiler.watching;
							process.nextTick(() => watching && watching.invalidate());
						} else if (!fs.existsSync(marker)) {
							const watching = compiler.watching;
							assert(watching);
							watching.suspend();
						}
					});
					compiler.hooks.afterDone.tap("LateBuild", () => {
						const watching = compiler.watching;
						if (
							watching &&
							watching.suspended &&
							currentWatchStep.step === "1"
						) {
							// The watch handler received B before comparison A can finish.
							fs.writeFileSync(marker, "");
						}
					});
					compiler.hooks.run.tapPromise("LateBuild", async () => {
						while (currentWatchStep.step === "1" && !fs.existsSync(marker)) {
							await /** @type {Promise<void>} */ (
								new Promise((resolve) => {
									setTimeout(resolve, 10);
								})
							);
						}
					});
				}
			}
		]
	};
};
