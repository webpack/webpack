"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration, Compiler } from "../../../../" */

const DELAY = 200;
// a file's time comes from a clock that can lag behind `Date.now()`
const CLOCK_LAG = 50;

let builds = 0;
let readyAt = 0;
let writtenBeforeReady = false;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		new webpack.DefinePlugin({
			WRITTEN_BEFORE_READY: webpack.DefinePlugin.runtimeValue(
				() => JSON.stringify(writtenBeforeReady),
				true
			)
		}),
		/**
		 * @param {Compiler} compiler the compiler
		 * @returns {void}
		 */
		(compiler) => {
			const created = path.resolve(compiler.context, "created.js");

			compiler.hooks.watchRun.tap("StepWaitsForWatcher", () => {
				builds++;
				const { mtimeMs } = fs.statSync(
					path.resolve(compiler.context, "value.js")
				);
				writtenBeforeReady = builds > 1 && mtimeMs + CLOCK_LAG < readyAt;
			});

			// the first build's watcher starts late
			compiler.cache.hooks.storeBuildDependencies.tapAsync(
				"StepWaitsForWatcher",
				(_dependencies, _optionalDependencies, callback) => {
					if (builds !== 1) return callback();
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
					// the second build's watcher learns of the created file late
					if (builds !== 2 || !getInfo) return watcher;
					readyAt += DELAY;
					watcher.getInfo = () => {
						const info = getInfo.call(watcher);
						if (Date.now() < readyAt) {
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
