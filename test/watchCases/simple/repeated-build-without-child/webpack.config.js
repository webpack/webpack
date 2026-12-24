"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

let builds = 0;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.watchRun.tap("RepeatedBuild", () => {
				builds++;
			});
			// a file reported twice starts a build like this one, with no module to build
			compiler.hooks.done.tap("RepeatedBuild", () => {
				if (builds !== 2) return;
				setImmediate(() => {
					if (compiler.watching) compiler.watching.invalidate();
				});
			});
			// only the fresh build a step is compared with is run, not watched: it ends
			// after the repeated one
			compiler.hooks.beforeRun.tapAsync(
				"RepeatedBuild",
				(_compiler, callback) => {
					if (currentWatchStep.step !== "1") return callback();
					setTimeout(callback, 500);
				}
			);
		}
	]
};
