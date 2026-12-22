"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", side: "virtual-target" },
	output: { filename: "[name].js" },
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
			compiler.hooks.done.tap("Select", (stats) => {
				if (!compiler.watchMode) return;
				const { compilation } = stats;
				const entry = compilation.entries.get("side");
				expect(entry).toBeDefined();
				const [dependency] = entry ? entry.dependencies : [];
				const module = compilation.moduleGraph.getModule(dependency);
				expect(module && module.nameForCondition()).toBe(
					path.join(
						compiler.context,
						currentWatchStep.step === "0" ? "x.js" : "y.js"
					)
				);
				if (currentWatchStep.step === "1") {
					expect(reusesModuleGraph(compilation)).toBe(true);
				}
			});
		}
	]
};
