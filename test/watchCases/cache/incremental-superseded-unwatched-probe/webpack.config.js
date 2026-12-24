"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const moduleGraphReuse = require("../../../helpers/moduleGraphReuse");

/** @import { Compiler, Configuration } from "webpack" */

/** @typedef {true | string | undefined} Reuse */
/** @typedef {{ staleBuilds: number, reasons: Record<string, Reuse> }} Events */

/** @type {Events} */
const events = { staleBuilds: 0, reasons: {} };

const supersedePlugin = {
	events,
	/**
	 * In step 1, creates `lib/x` and edits `data.txt` while a build runs, then
	 * invalidates it; in step 2, invalidates from `afterDone` before the watcher starts.
	 * @param {Compiler} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		let interrupted = false;
		let tappedAfterDone = false;
		/** @type {string | undefined} */
		let replacedStep;
		/** @returns {void} starts the next build before this one is watched */
		const invalidate = () => {
			replacedStep = currentWatchStep.step;
			/** @type {NonNullable<Compiler["watching"]>} */ (
				compiler.watching
			).invalidate();
		};
		compiler.hooks.done.tap("SupersedePlugin", (stats) => {
			if (!compiler.watchMode) return;
			// the harness checks a step's first build, not the one this started
			if (replacedStep !== undefined) {
				events.reasons[replacedStep] = moduleGraphReuse(stats.compilation);
				replacedStep = undefined;
			}
			if (!interrupted) return;
			for (const module of stats.compilation.modules) {
				if (/[\\/]lib[\\/]x\.js$/.test(module.identifier())) {
					events.staleBuilds++;
				}
			}
		});
		compiler.hooks.thisCompilation.tap("SupersedePlugin", (compilation) => {
			if (!compiler.watchMode) return;
			if (currentWatchStep.step === "2" && !tappedAfterDone) {
				tappedAfterDone = true;
				// after the taps webpack added; `Watching` starts the watcher next tick
				compiler.hooks.afterDone.tap("SupersedePlugin", () => {
					if (replacedStep === undefined && !("2" in events.reasons)) {
						invalidate();
					}
				});
			}
			compilation.hooks.processAssets.tapAsync(
				"SupersedePlugin",
				(_assets, callback) => {
					if (currentWatchStep.step !== "1" || interrupted) return callback();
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
							invalidate();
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
