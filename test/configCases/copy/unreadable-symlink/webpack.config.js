"use strict";

const { Compilation } = require("../../../../");

/** @import { IStats, StatsCallback } from "../../../../lib/fs/fs.js" */
/** @import { Configuration, Compiler } from "../../../../" */

/** @typedef {NonNullable<Compiler["inputFileSystem"]>} InputFileSystem */

const PLUGIN_NAME = "FileAsLinkPlugin";

/**
 * Hands the copy plugin an input file system whose `lstat` calls every file a
 * link, which `readlink` then refuses, and puts the real one back before
 * anything is emitted.
 */
class FileAsLinkPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const original = /** @type {InputFileSystem} */ (
				compiler.inputFileSystem
			);
			const originalLstat =
				/** @type {NonNullable<InputFileSystem["lstat"]>} */ (original.lstat);

			/**
			 * @param {string} target path to stat
			 * @param {StatsCallback} callback callback
			 * @returns {void}
			 */
			const lstat = (target, callback) => {
				originalLstat(target, (err, stats) => {
					if (err || !stats) return callback(err);
					/** @type {IStats} */
					const link = Object.create(stats, {
						isSymbolicLink: { value: () => true }
					});
					callback(null, link);
				});
			};

			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL - 1
				},
				() => {
					compiler.inputFileSystem = Object.create(original, {
						lstat: { value: lstat }
					});
				}
			);
			compilation.hooks.processAssets.tap(
				{ name: PLUGIN_NAME, stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
				() => {
					compiler.inputFileSystem = original;
				}
			);
		});
	}
}

/** @type {Configuration} */
module.exports = {
	output: {
		copy: [
			{
				from: "files/a.txt",
				globOptions: { followSymlinks: false }
			}
		]
	},
	plugins: [new FileAsLinkPlugin()]
};
