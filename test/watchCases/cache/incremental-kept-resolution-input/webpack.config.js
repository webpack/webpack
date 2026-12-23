"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const selector = path.join(compiler.context, "selector.js");
			// the factory picks a target by what a bundled module holds
			compiler.hooks.normalModuleFactory.tap(
				"KeptSelect",
				(normalModuleFactory) => {
					normalModuleFactory.hooks.beforeResolve.tap(
						"KeptSelect",
						(resolveData) => {
							if (resolveData.request !== "virtual-target") return;
							const source = fs.readFileSync(selector, "utf8");
							resolveData.request = source.includes('"y"')
								? "./y.js"
								: "./x.js";
							resolveData.fileDependencies.add(selector);
						}
					);
				}
			);
		}
	]
};
