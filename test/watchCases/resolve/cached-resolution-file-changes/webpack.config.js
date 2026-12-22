"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compiler, Configuration } from "../../../../" */

// times `./pkg` is resolved per step while the importer stays the same:
// step 1 changes its package.json, step 4 rebuilds with unknown changes;
// each step changes one file, as a watcher may build two changes apart
const WATCHED_RESOLVES = [1, 1, 0, 0, 1];

/** @type {Configuration} */
module.exports = {
	plugins: [
		{
			/**
			 * @param {Compiler} compiler compiler
			 */
			apply(compiler) {
				let resolves = 0;
				/** @type {[Compiler["modifiedFiles"], Compiler["removedFiles"]] | undefined} */
				let hiddenChanges;
				// the compilation sees no changes, as after `watching.invalidate()`
				// without a file event; the watch test still needs them afterwards
				compiler.hooks.compile.tap("Test", () => {
					if (currentWatchStep.step !== "4") return;
					hiddenChanges = [compiler.modifiedFiles, compiler.removedFiles];
					compiler.modifiedFiles = undefined;
					compiler.removedFiles = undefined;
				});
				compiler.hooks.thisCompilation.tap("Test", () => {
					if (hiddenChanges === undefined) return;
					[compiler.modifiedFiles, compiler.removedFiles] = hiddenChanges;
					hiddenChanges = undefined;
				});
				compiler.hooks.normalModuleFactory.tap(
					"Test",
					(normalModuleFactory) => {
						resolves = 0;
						normalModuleFactory.hooks.beforeResolve.tap("Test", (data) => {
							if (data.request === "./pkg") resolves++;
						});
					}
				);
				compiler.hooks.afterCompile.tap("Test", (compilation) => {
					// the comparison build has no cache, so it resolves every time
					const expected =
						compiler.options.cache === false
							? 1
							: WATCHED_RESOLVES[Number(currentWatchStep.step)];
					if (resolves !== expected) {
						compilation.errors.push(
							new compiler.webpack.WebpackError(
								`resolved ./pkg ${resolves} times, expected ${expected}`
							)
						);
					}
				});
			}
		}
	]
};
