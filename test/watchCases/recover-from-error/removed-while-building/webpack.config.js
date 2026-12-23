"use strict";

const fs = require("fs");
const path = require("path");
const { WebpackError } = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let removed = false;
			compiler.hooks.thisCompilation.tap("ReportsRemoval", (compilation) => {
				if (!removed) return;
				removed = false;
				const file = path.join(compiler.context, "b.js");
				if (!compiler.removedFiles || !compiler.removedFiles.has(file)) {
					compilation.errors.push(
						new WebpackError("the removal was not reported")
					);
				}
			});
			// The paused watcher sees the removal before the next one replaces it.
			compiler.hooks.afterCompile.tapPromise(
				"RemoveWhileBuilding",
				async () => {
					const file = path.join(compiler.context, "b.js");
					const { watching } = compiler;
					if (
						!watching ||
						currentWatchStep.step !== "1" ||
						!fs.existsSync(file)
					) {
						return;
					}
					fs.unlinkSync(file);
					removed = true;
					const watcher = watching.pausedWatcher;
					if (!watcher || !watcher.getInfo) {
						throw new Error("no paused watcher");
					}
					const deadline = Date.now() + 5000;
					for (;;) {
						const { removals } = watcher.getInfo();
						if (removals && removals.has(file)) return;
						if (Date.now() > deadline) throw new Error("removal not observed");
						await /** @type {Promise<void>} */ (
							new Promise((resolve) => {
								setTimeout(resolve, 10);
							})
						);
					}
				}
			);
		}
	]
};
