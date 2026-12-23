"use strict";

const path = require("path");

/** @import { Compiler, Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		/**
		 * Retargets the imports of `a.js` to `b.js` and back, as an optimizer may.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("RoundTripPlugin", (compilation) => {
				compilation.hooks.optimizeDependencies.tap(
					"RoundTripPlugin",
					(modules) => {
						const { moduleGraph } = compilation;
						const byPath = new Map(
							[...modules].map((module) => [module.nameForCondition(), module])
						);
						const index = byPath.get(path.join(compiler.context, "index.js"));
						const a = byPath.get(path.join(compiler.context, "a.js"));
						const b = byPath.get(path.join(compiler.context, "b.js"));
						if (!index || !a || !b) return;
						for (const dependency of index.dependencies) {
							if (moduleGraph.getModule(dependency) !== a) continue;
							moduleGraph.updateModule(dependency, b);
							moduleGraph.updateModule(dependency, a);
						}
					}
				);
			});
		}
	]
};
