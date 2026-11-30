"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Compiler } from "../../../../" */

const PLUGIN_NAME = "LinkReplacingCachedFilePlugin";

/** @type {Configuration} */
module.exports = {
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { RawSource } = compiler.webpack.sources;
			// the same Source in every build, so a build leaves its file as it is
			const file = new RawSource("file");
			const other = new RawSource("other");
			let linked = false;
			compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
				compilation.hooks.processAssets.tap(PLUGIN_NAME, () => {
					compilation.emitAsset("file.txt", file);
					compilation.emitAsset("other.txt", other);
					// the first build of step 2 adds a link at the same file, the
					// build after it drops the link again
					if (currentWatchStep.step === "2" && !linked) {
						linked = true;
						compilation.emitAsset("file.txt?link", new RawSource(""), {
							symlink: { target: "other.txt", isDirectory: false }
						});
					}
				});
			});
			compiler.hooks.afterEmit.tap(PLUGIN_NAME, (compilation) => {
				// an unchanged file is not written again
				if (
					currentWatchStep.step === "1" &&
					compilation.emittedAssets.has("file.txt")
				) {
					compilation.errors.push(
						new compiler.webpack.WebpackError(
							"file.txt was written again, expected it left as it is"
						)
					);
				}
			});
		}
	]
};
