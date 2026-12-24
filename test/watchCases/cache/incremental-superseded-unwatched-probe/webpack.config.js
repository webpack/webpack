"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compiler, Configuration } from "webpack" */

/** @typedef {{ staleBuilds: number }} Events */

/** @type {Events} */
const events = { staleBuilds: 0 };

const supersedePlugin = {
	events,
	/**
	 * In step 1, creates `lib/x`, which resolving `./lib/x` found missing,
	 * edits `data.txt`, then invalidates the build before its files are watched.
	 * @param {Compiler} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		let interrupted = false;
		compiler.hooks.done.tap("SupersedePlugin", (stats) => {
			if (!compiler.watchMode || !interrupted) return;
			for (const module of stats.compilation.modules) {
				if (/[\\/]lib[\\/]x\.js$/.test(module.identifier())) {
					events.staleBuilds++;
				}
			}
		});
		compiler.hooks.thisCompilation.tap("SupersedePlugin", (compilation) => {
			compilation.hooks.processAssets.tapAsync(
				"SupersedePlugin",
				(_assets, callback) => {
					if (
						!compiler.watchMode ||
						currentWatchStep.step !== "1" ||
						interrupted
					) {
						return callback();
					}
					interrupted = true;
					const watching = compiler.watching;
					assert(watching && watching.pausedWatcher);
					const { getInfo } = watching.pausedWatcher;
					assert(getInfo);
					const data = path.join(compiler.context, "data.txt");
					const before = getInfo().fileTimeInfoEntries.get(data);
					fs.writeFileSync(
						path.join(compiler.context, "lib", "x"),
						'export default "x";\n'
					);
					fs.writeFileSync(data, "1\n");
					const deadline = Date.now() + 5000;
					/** @returns {void} invalidates once the old watcher saw `data.txt` */
					const waitForChange = () => {
						if (getInfo().fileTimeInfoEntries.get(data) !== before) {
							if (compiler.inputFileSystem && compiler.inputFileSystem.purge) {
								compiler.inputFileSystem.purge();
							}
							watching.invalidate();
							return callback();
						}
						if (Date.now() >= deadline) {
							return callback(new Error("The watcher did not see data.txt"));
						}
						setTimeout(waitForChange, 10);
					};
					waitForChange();
				}
			);
		});
	}
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]data\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { concatenateModules: false },
	plugins: [supersedePlugin]
};
