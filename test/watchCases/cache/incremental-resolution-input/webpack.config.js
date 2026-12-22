"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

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
				"Select",
				(normalModuleFactory) => {
					normalModuleFactory.hooks.beforeResolve.tap(
						"Select",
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
			compiler.hooks.finishMake.tap("Select", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const entries = compilation.logging.get("webpack.Incremental") || [];
				expect(entries.map((entry) => (entry.args || []).join(" "))).toEqual([
					'Rebuilding the module graph: resolving a request read "./selector.js"'
				]);
			});
		}
	]
};
