"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const target = path.join(compiler.context, "x.js");
			// the factory reads the target it resolved before to pick a target
			compiler.hooks.normalModuleFactory.tap(
				"Select",
				(normalModuleFactory) => {
					normalModuleFactory.hooks.beforeResolve.tap(
						"Select",
						(resolveData) => {
							if (resolveData.request !== "virtual-target") return;
							const source = fs.readFileSync(target, "utf8");
							resolveData.request = source.includes("moved")
								? "./y.js"
								: "./x.js";
							resolveData.fileDependencies.add(target);
						}
					);
				}
			);
			let checked = false;
			compiler.hooks.done.tap("Select", (stats) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				// Windows may report one write twice, and the second build changes nothing.
				if (checked) return;
				checked = true;
				expect(reusesModuleGraph(stats.compilation)).toBe(true);
			});
		}
	]
};
