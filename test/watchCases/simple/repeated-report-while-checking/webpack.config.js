"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, WebpackPluginInstance, Compiler } from "../../../../" */

// The fresh build a step is compared with loads this file again, so it reaches
// the watched compiler through an event.
const REPEAT_REPORT = "test:repeat-report";

/** @returns {Configuration} watch configuration */
module.exports = () => ({
	mode: "development",
	plugins: [
		/** @type {WebpackPluginInstance & { reported: boolean }} */ ({
			reported: false,
			/**
			 * @this {{ reported: boolean }}
			 * @param {Compiler} compiler compiler
			 * @returns {void}
			 */
			apply(compiler) {
				const file = path.join(compiler.context, "value.js");
				/** @type {(() => void) | undefined} */
				let repeat;
				const watchFileSystem =
					/** @type {NonNullable<Compiler["watchFileSystem"]>} */ (
						compiler.watchFileSystem
					);
				const watch = watchFileSystem.watch.bind(watchFileSystem);
				watchFileSystem.watch = (
					files,
					directories,
					missing,
					startTime,
					options,
					callback,
					callbackUndelayed
				) => {
					const watcher = watch(
						files,
						directories,
						missing,
						startTime,
						options,
						callback,
						callbackUndelayed
					);
					repeat = () => {
						const { fileTimeInfoEntries, contextTimeInfoEntries } =
							/** @type {NonNullable<typeof watcher.getInfo>} */ (
								watcher.getInfo
							)();
						callback(
							null,
							fileTimeInfoEntries,
							contextTimeInfoEntries,
							new Set([compiler.context]),
							new Set()
						);
					};
					return watcher;
				};
				const onRepeat = () => {
					// the watcher of the step's build is created once that build is reported
					if (repeat) repeat();
					else setImmediate(onRepeat);
				};
				compiler.hooks.watchRun.tap("RepeatedReport", () => {
					repeat = undefined;
					this.reported = Boolean(
						compiler.modifiedFiles && compiler.modifiedFiles.has(file)
					);
					if (process.listenerCount(REPEAT_REPORT) === 0) {
						process.on(REPEAT_REPORT, onRepeat);
					}
				});
				compiler.hooks.watchClose.tap("RepeatedReport", () => {
					process.removeListener(REPEAT_REPORT, onRepeat);
				});
				// only the fresh build is run, not watched
				compiler.hooks.beforeRun.tap("RepeatedReport", () => {
					if (currentWatchStep.step === "1") process.emit(REPEAT_REPORT);
				});
			}
		})
	]
});
