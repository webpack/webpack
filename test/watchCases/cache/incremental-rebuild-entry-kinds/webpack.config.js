"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			// the same module, first started with the entry, then only included;
			// after `EntryPlugin`, so both steps list `index.js` first
			compiler.hooks.make.tapAsync(
				{ name: "EntryKinds", stage: 100 },
				(compilation, callback) => {
					const dependency = EntryPlugin.createDependency("./side.js", {
						name: "main"
					});
					if (currentWatchStep.step === "0") {
						compilation.addEntry(
							compiler.context,
							dependency,
							"main",
							(error) => callback(error)
						);
					} else {
						compilation.addInclude(
							compiler.context,
							dependency,
							{ name: "main" },
							(error) => callback(error)
						);
					}
				}
			);
		}
	]
};
