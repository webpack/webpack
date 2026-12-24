"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

// The fresh build a step is compared with loads this file again, so it reaches
// the watched compiler through an event.
const REPEAT_BUILD = "test:repeat-build";

/** @type {(() => void) | undefined} */
let onRepeated;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.watchRun.tap("RepeatedBuild", () => {
				if (process.listenerCount(REPEAT_BUILD) > 0) return;
				process.on(REPEAT_BUILD, (/** @type {() => void} */ callback) => {
					onRepeated = callback;
					// as a file reported twice does, starts a build with no module to build
					if (compiler.watching) compiler.watching.invalidate();
				});
			});
			// runs once the harness was given the build
			compiler.hooks.afterDone.tap("RepeatedBuild", () => {
				if (onRepeated) onRepeated();
				onRepeated = undefined;
			});
			compiler.hooks.watchClose.tap("RepeatedBuild", () => {
				process.removeAllListeners(REPEAT_BUILD);
			});
			// only the fresh build is run, not watched
			compiler.hooks.beforeRun.tapAsync(
				"RepeatedBuild",
				(_compiler, callback) => {
					if (currentWatchStep.step !== "1") return callback();
					process.emit(REPEAT_BUILD, callback);
				}
			);
		}
	]
};
