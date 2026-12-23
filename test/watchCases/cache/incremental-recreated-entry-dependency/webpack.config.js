"use strict";

const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			compiler.hooks.make.tapAsync(
				"RecreatedEntry",
				(compilation, callback) => {
					// a new dependency each build, as plugins adding entries in `make` do
					const dependency = EntryPlugin.createDependency("./extra.js", {
						name: "extra",
						filename: "extra.js"
					});
					compilation.addEntry(
						compiler.context,
						dependency,
						{ name: "extra", filename: "extra.js" },
						(error) => callback(error)
					);
				}
			);
			/** @type {number | undefined} */
			let issuersSet;
			compiler.hooks.finishMake.tap("RecreatedEntry", (compilation) => {
				const { moduleGraph } = compilation;
				const setIssuer = moduleGraph.setIssuer;
				issuersSet = 0;
				// pruning sets the issuer of every module it reaches
				moduleGraph.setIssuer = (module, issuer) => {
					/** @type {number} */ (issuersSet)++;
					setIssuer.call(moduleGraph, module, issuer);
				};
				compilation.hooks.finishModules.tap("RecreatedEntry", () => {
					moduleGraph.setIssuer = setIssuer;
				});
			});
			compiler.hooks.done.tap("RecreatedEntry", ({ compilation }) => {
				if (!compiler.watchMode || !reusesModuleGraph(compilation)) return;
				expect(issuersSet).toBe(0);
				const extra = compilation.entries.get("extra");
				expect(extra && extra.dependencies).toHaveLength(1);
			});
		}
	]
};
