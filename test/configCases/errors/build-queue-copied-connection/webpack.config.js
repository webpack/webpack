"use strict";

/** @import { Compiler, Configuration, Module } from "../../../../" */

// A copied connection shares its dependency with the original, so dropping the
// unbuilt module it points to must remove each connection, not each dependency.
class CopyToUnbuilt {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap("CopyToUnbuilt", (compilation) => {
			compilation.buildQueue.hooks.beforeStart.tap(
				"CopyToUnbuilt",
				(module) => {
					if (/rejected\.js$/.test(module.identifier())) {
						throw new Error("the beforeStart tap failed");
					}
				}
			);
		});
		compiler.hooks.finishMake.tap("CopyToUnbuilt", (compilation) => {
			/**
			 * @param {RegExp} test the module's resource
			 * @returns {Module} the module
			 */
			const find = (test) =>
				/** @type {Module} */ (
					[...compilation.modules].find((module) =>
						test.test(module.identifier())
					)
				);
			compilation.moduleGraph.copyOutgoingModuleConnections(
				find(/index\.js$/),
				find(/other\.js$/),
				(connection) =>
					connection.module !== null &&
					/rejected\.js$/.test(connection.module.identifier())
			);
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "production",
	plugins: [new CopyToUnbuilt()]
};
