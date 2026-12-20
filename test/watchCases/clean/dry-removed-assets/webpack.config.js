"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, OutputFileSystem } from "../../../../" */

/** @typedef {NonNullable<OutputFileSystem["lstat"]>} LStat */
/** @typedef {Parameters<LStat>[2]} LStatCallback */

/** @type {Configuration} */
module.exports = {
	output: {
		clean: { dry: true }
	},
	plugins: [
		{
			apply(compiler) {
				const fs = /** @type {OutputFileSystem & { lstat: LStat }} */ (
					compiler.outputFileSystem
				);
				/** @type {string[]} */
				const checked = [];
				// the emit that follows the clean step checks its own files with lstat
				let cleaning = false;
				// records what CleanPlugin inspects without touching the shared fs module
				compiler.outputFileSystem = Object.create(fs, {
					lstat: {
						value: (
							/** @type {string} */ file,
							/** @type {LStatCallback} */ callback
						) => {
							if (cleaning) checked.push(path.basename(file));
							fs.lstat(file, callback);
						}
					}
				});
				compiler.hooks.thisCompilation.tap("Test", (compilation) => {
					checked.length = 0;
					cleaning = true;
					compilation.hooks.processAssets.tap("Test", () => {
						compilation.emitAsset(
							`extra.${currentWatchStep.step}.txt`,
							new compiler.webpack.sources.RawSource("extra")
						);
					});
				});
				compiler.hooks.emit.tap({ name: "Test", stage: Infinity }, () => {
					cleaning = false;
				});
				compiler.hooks.afterEmit.tap("Test", (compilation) => {
					const step = Number(currentWatchStep.step);
					const expected = Array.from(
						{ length: step },
						(_, i) => `extra.${i}.txt`
					).join(",");
					// nothing is removed in dry mode, so every earlier asset is reported again
					if (checked.sort().join(",") !== expected) {
						compilation.errors.push(
							new compiler.webpack.WebpackError(
								`checked [${checked.join(",")}], expected [${expected}]`
							)
						);
					}
				});
			}
		}
	]
};
