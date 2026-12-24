"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", other: "./other.js" },
	output: { filename: "[name].js" },
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("RemovedEntry", (compilation) => {
				// kept modules then pass the build queue, which must skip the removed one
				compilation.buildQueue.hooks.started.tap("RemovedEntry", () => {});
				compilation.hooks.buildModule.tap("RemovedEntry", (module) => {
					if (compiler.watchMode && currentWatchStep.step === "1") {
						expect(module.nameForCondition()).not.toMatch(/other\.js$/);
					}
				});
			});
		}
	]
};
