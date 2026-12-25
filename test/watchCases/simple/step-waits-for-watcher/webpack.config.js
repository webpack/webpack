"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration, Compiler } from "../../../../" */

const DELAY = 200;
// a file's time comes from a clock that can lag behind `Date.now()`
const CLOCK_LAG = 50;
// for how long watchpack reports a file again although its time is the same
const REPORT_WINDOW = 10;

// a step can be built twice, so its writes are counted, not its builds
let writes = 0;
let writtenAt = 0;
let readyAt = 0;
let writtenBeforeReady = false;
let receivedAt = 0;
let builtTooEarly = false;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		new webpack.DefinePlugin({
			WRITTEN_BEFORE_READY: webpack.DefinePlugin.runtimeValue(
				() => JSON.stringify(writtenBeforeReady),
				true
			),
			BUILT_TOO_EARLY: webpack.DefinePlugin.runtimeValue(
				() => JSON.stringify(builtTooEarly),
				true
			)
		}),
		/**
		 * @param {Compiler} compiler the compiler
		 * @returns {void}
		 */
		(compiler) => {
			const value = path.resolve(compiler.context, "value.js");
			const created = path.resolve(compiler.context, "created.js");

			compiler.hooks.watchRun.tap("StepWaitsForWatcher", () => {
				const { mtimeMs } = fs.statSync(value);
				if (mtimeMs === writtenAt) return;
				writtenAt = mtimeMs;
				writes++;
				writtenBeforeReady = writes > 1 && mtimeMs + CLOCK_LAG < readyAt;
				builtTooEarly =
					receivedAt > 0 && Date.now() <= receivedAt + REPORT_WINDOW;
			});

			// the first step's watcher starts late
			compiler.cache.hooks.storeBuildDependencies.tapAsync(
				"StepWaitsForWatcher",
				(_dependencies, _optionalDependencies, callback) => {
					if (writes !== 1) return callback();
					setTimeout(callback, DELAY);
				}
			);

			compiler.hooks.afterEnvironment.tap("StepWaitsForWatcher", () => {
				const { watchFileSystem } =
					/** @type {{ watchFileSystem: NonNullable<Compiler["watchFileSystem"]> }} */
					(compiler);
				const { watch } = watchFileSystem;
				watchFileSystem.watch = (...args) => {
					const watcher = watch.apply(watchFileSystem, args);
					readyAt = Date.now();
					const { getInfo } = watcher;
					receivedAt = 0;
					if (!getInfo) return watcher;
					// the second step's watcher learns of the created file late
					const learnsLate = writes === 2;
					if (learnsLate) readyAt += DELAY;
					watcher.getInfo = () => {
						const info = getInfo.call(watcher);
						const { changes } = info;
						if (receivedAt === 0 && changes && changes.has(value)) {
							receivedAt = Date.now();
						}
						if (learnsLate && Date.now() < readyAt) {
							info.fileTimeInfoEntries.set(created, null);
						}
						return info;
					};
					return watcher;
				};
			});
		}
	]
};
