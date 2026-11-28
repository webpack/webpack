"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			/** @type {import("webpack").ModuleGraph | undefined} */
			let previousGraph;
			compiler.hooks.afterCompile.tap(
				"CheckPrunedDependencies",
				(compilation) => {
					if (!compiler.watchMode) return;
					const step = currentWatchStep.step;
					if (step === "2" || step === "3") {
						const resources = ["a.js", "b.js", "c.js", "index.js"].filter(
							(file) =>
								compilation.fileDependencies.has(
									path.join(compiler.context, file)
								)
						);
						expect(resources).toEqual(["c.js", "index.js"]);
						for (const request of ["a", "b"]) {
							expect(
								compilation.missingDependencies.has(
									path.join(compiler.context, request)
								)
							).toBe(false);
						}
					}
					if (previousGraph) {
						expect(compilation.moduleGraph === previousGraph).toBe(
							compiler.options.experiments.incremental === true && step !== "2"
						);
					}
					previousGraph = compilation.moduleGraph;
				}
			);
		}
	]
};
