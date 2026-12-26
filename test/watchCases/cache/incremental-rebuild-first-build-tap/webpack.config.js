"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let first = true;
			compiler.hooks.compilation.tap("FirstBuildTap", (compilation) => {
				if (!first) return;
				first = false;
				// shapes only the first build's chunks, so its seal can't be reused
				compilation.hooks.afterOptimizeChunks.tap("FirstBuildTap", () => {});
			});
		}
	]
};
