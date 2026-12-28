"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			// the factory picks a target on every build and says so
			compiler.hooks.normalModuleFactory.tap(
				"Select",
				(normalModuleFactory) => {
					normalModuleFactory.hooks.beforeResolve.tap(
						"Select",
						(resolveData) => {
							if (resolveData.request !== "virtual-target") return;
							resolveData.request =
								currentWatchStep.step === "0" ? "./x.js" : "./y.js";
							resolveData.cacheable = false;
						}
					);
				}
			);
			compiler.hooks.finishMake.tap("Select", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const entries = compilation.logging.get("webpack.Incremental") || [];
				// the kept importer resolves the request again and gets the new target
				expect(entries.map((entry) => (entry.args || []).join(" "))).toEqual([
					"Reusing the module graph"
				]);
			});
		}
	]
};
