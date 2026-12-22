"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			const dependency = EntryPlugin.createDependency("./extra.js", {
				name: "extra"
			});
			// only the first build has the entry, whose modules import each other
			compiler.hooks.make.tapAsync("ExtraEntry", (compilation, callback) => {
				if (currentWatchStep.step !== "0") return callback();
				compilation.addEntry(
					compiler.context,
					dependency,
					{ name: "extra" },
					(error) => callback(error)
				);
			});
			compiler.hooks.afterCompile.tap("ExtraEntry", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const resources = [...compilation.modules].map((module) =>
					module.nameForCondition()
				);
				for (const file of ["extra.js", "cycle.js"]) {
					const resource = path.join(compiler.context, file);
					expect(resources).not.toContain(resource);
					expect(compilation.fileDependencies.has(resource)).toBe(false);
				}
			});
		}
	]
};
