"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration, NormalModule } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			// a new dependency each build, with another request for the same file
			compiler.hooks.make.tapAsync("SecondEntry", (compilation, callback) => {
				const request =
					currentWatchStep.step === "0" ? "./second.js" : "./second";
				compilation.addEntry(
					compiler.context,
					EntryPlugin.createDependency(request, { name: "second" }),
					{ name: "second" },
					(error, module) => {
						if (error) return callback(error);
						// the kept module takes what the factory created this build
						expect(/** @type {NormalModule} */ (module).rawRequest).toBe(
							request
						);
						callback();
					}
				);
			});
			compiler.hooks.done.tap("SecondEntry", (stats) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				expect(reusesModuleGraph(stats.compilation)).toBe(true);
			});
		}
	]
};
