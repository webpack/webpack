"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			let failed = false;
			/** @type {string[]} */
			const messages = [];
			compiler.hooks.thisCompilation.tap("FailSeal", (compilation) => {
				compilation.hooks.processAssets.tapAsync(
					"FailSeal",
					(_assets, callback) => {
						if (
							!compiler.watchMode ||
							currentWatchStep.step !== "1" ||
							failed
						) {
							return callback();
						}
						failed = true;
						callback(new Error("Injected seal failure"));
					}
				);
			});
			compiler.hooks.finishMake.tap("FailSeal", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				for (const entry of compilation.logging.get("webpack.Incremental") ||
					[]) {
					messages.push((entry.args || []).join(" "));
				}
			});
			compiler.hooks.done.tap("FailSeal", () => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const [failedBuild, recoveryBuild, ...laterBuilds] = messages;
				expect(failedBuild).toBe("Reusing the module graph");
				expect(recoveryBuild).toBe(
					"Rebuilding the module graph: the previous build did not finish sealing"
				);
				// Windows can report the step's write again after the recovery.
				for (const message of laterBuilds) {
					expect(message).toBe("Reusing the module graph");
				}
			});
		}
	]
};
