"use strict";

const path = require("path");
const checkBuildOrder = require("../_helpers/checkBuildOrder");

/** @import { Compiler, Configuration, NormalModule } from "../../../../" */

/**
 * Checks that make still defers the imports of a barrel no interop keeps.
 * @param {Compiler} compiler the compiler
 * @returns {void}
 */
const checkDeferred = (compiler) => {
	compiler.hooks.thisCompilation.tap("Test", (compilation) => {
		compilation.hooks.finishModules.tap("Test", (modules) => {
			const names = [...modules].map((module) =>
				path.basename(/** @type {NormalModule} */ (module).resource)
			);
			expect(names).toContain("value.js");
			expect(names).not.toContain("unneeded.js");
		});
	});
};

/** @type {Configuration[]} */
module.exports = [false, true].map((concatenateModules) =>
	checkBuildOrder(
		{
			entry: "./index.js",
			module: {
				parser: { javascript: { exportsPresence: false } }
			},
			optimization: {
				sideEffects: true,
				providedExports: true,
				usedExports: true,
				concatenateModules
			}
		},
		[checkDeferred]
	)
);
