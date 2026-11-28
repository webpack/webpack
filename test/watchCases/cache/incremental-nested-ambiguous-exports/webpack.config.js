"use strict";

/** @type {import("webpack").Configuration[]} */
module.exports = [false, "memory", "filesystem"].map((cacheType, index) => ({
	mode: "development",
	cache:
		cacheType === false
			? false
			: { type: cacheType === "filesystem" ? "filesystem" : "memory" },
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	output: { filename: `${index}.js`, clean: false },
	plugins: [
		(compiler) => {
			/** @type {import("webpack").ModuleGraph | undefined} */
			let previousGraph;
			compiler.hooks.finishMake.tap("CheckAmbiguousGraph", (compilation) => {
				if (!compiler.watchMode) return;
				if (previousGraph) {
					expect(compilation.moduleGraph === previousGraph).toBe(
						compiler.options.experiments.incremental === true
					);
				}
				previousGraph = compilation.moduleGraph;
			});
		}
	]
}));
