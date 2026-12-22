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
			// a new dependency each build builds the entry again during `make`
			compiler.hooks.make.tapAsync("SecondEntry", (compilation, callback) => {
				compilation.addEntry(
					compiler.context,
					EntryPlugin.createDependency("./second.js", { name: "second" }),
					{ name: "second" },
					(error) => callback(error)
				);
			});
			compiler.hooks.afterCompile.tap("SecondEntry", (compilation) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const dropped = path.join(compiler.context, "dropped.js");
				expect(
					[...compilation.modules].map((module) => module.nameForCondition())
				).not.toContain(dropped);
				expect(compilation.fileDependencies.has(dropped)).toBe(false);
			});
		}
	]
};
