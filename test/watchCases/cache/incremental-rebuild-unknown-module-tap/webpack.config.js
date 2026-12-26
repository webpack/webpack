"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("UnknownModulesTap", (compilation) => {
				// still runs on a reused seal, where a chunk it adds would get no id
				compilation.hooks.optimizeModules.tap("UnknownModulesTap", () => {});
			});
		}
	]
};
