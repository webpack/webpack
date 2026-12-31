"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }]
	},
	optimization: {
		concatenateModules: false,
		innerGraph: true,
		sideEffects: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			let builds = 0;
			let compilations = 0;
			compiler.hooks.watchRun.tap("Test", () => {
				builds = 0;
				compilations = 0;
			});
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilations++;
				compilation.hooks.buildModule.tap("Test", (module) => {
					const file = module.nameForCondition();
					if (file && path.basename(file) === "format.js") builds++;
				});
			});
			compiler.hooks.done.tap("Test", () => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				// Windows can report the step's write again in a later rebuild
				if (compilations !== 2) return;
				// the fresh compilation takes what the dropped one built
				expect(builds).toBe(1);
			});
		}
	]
};
