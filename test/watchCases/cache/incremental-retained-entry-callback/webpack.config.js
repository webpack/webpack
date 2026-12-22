"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration, Dependency } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			/** @type {Dependency | undefined} */
			let dependency;
			// the same dependency each build, as entry plugins keep theirs
			compiler.hooks.make.tapAsync("SecondEntry", (compilation, callback) => {
				if (dependency === undefined) {
					dependency = EntryPlugin.createDependency("./second.js", {
						name: "second"
					});
				}
				compilation.addEntry(
					compiler.context,
					dependency,
					{ name: "second" },
					(error, module) => {
						if (error) return callback(error);
						// the callback sees the entry's current build
						const source = /** @type {import("webpack").NormalModule} */ (
							module
						).originalSource();
						expect(source && source.source().toString()).toContain(
							`"${currentWatchStep.step}"`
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
