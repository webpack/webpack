"use strict";

const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			// a file only a plugin watches: no module records reading it
			compiler.hooks.compilation.tap("WatchExtra", (compilation) => {
				compilation.hooks.finishModules.tap("WatchExtra", () => {
					compilation.fileDependencies.add(
						path.join(compiler.context, "extra.txt")
					);
				});
			});
		}
	]
};
