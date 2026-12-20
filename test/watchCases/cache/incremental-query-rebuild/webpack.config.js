"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, ModuleGraph } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			/** @type {ModuleGraph | undefined} */
			let previousGraph;
			compiler.hooks.afterCompile.tap("CheckQueryRebuild", (compilation) => {
				if (!compiler.watchMode) return;
				/** @type {Set<string>} */
				const resources = new Set();
				for (const module of compilation.modules) {
					const name = module.nameForCondition();
					if (name) resources.add(path.relative(compiler.context, name));
				}
				// both query variants of value.js rebuild; neither keeps old.js
				expect(resources.has("old.js")).toBe(currentWatchStep.step === "0");
				expect(resources.has("new.js")).toBe(currentWatchStep.step === "1");
				if (previousGraph) {
					expect(compilation.moduleGraph === previousGraph).toBe(
						compiler.options.experiments.incremental === true
					);
				}
				previousGraph = compilation.moduleGraph;
			});
		}
	]
};
