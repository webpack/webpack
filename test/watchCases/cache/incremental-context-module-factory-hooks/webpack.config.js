"use strict";

/** @import { Compilation } from "../../../../" */

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"ListedBy",
				(compilation, { contextModuleFactory }) => {
					/** @type {Set<Compilation>} */
					const listedBy = new Set();
					contextModuleFactory.hooks.contextModuleFiles.tap(
						"ListedBy",
						(files) => {
							listedBy.add(compilation);
							return files;
						}
					);
					compilation.hooks.finishModules.tap("ListedBy", (modules) => {
						for (const module of modules) {
							if (
								module.is("context") &&
								compilation.builtModules.has(module)
							) {
								// a kept context module lists through this build's factory
								expect(listedBy.has(compilation)).toBe(true);
							}
						}
					});
				}
			);
		}
	]
};
