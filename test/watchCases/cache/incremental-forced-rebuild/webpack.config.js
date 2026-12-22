"use strict";

const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "memory" },
	optimization: { sideEffects: false, concatenateModules: false },
	module: {
		rules: [{ test: /forced\.js$/, use: path.join(__dirname, "loader.js") }]
	},
	plugins: [
		(compiler) => {
			// a plugin watching the build queue builds this module every time
			compiler.hooks.thisCompilation.tap("ForceBuild", (compilation) => {
				compilation.buildQueue.hooks.beforeStart.tapAsync(
					"ForceBuild",
					(module, callback) => {
						if (
							module.nameForCondition() ===
							path.join(compiler.context, "forced.js")
						) {
							module.invalidateBuild();
						}
						callback();
					}
				);
			});
		}
	]
};
