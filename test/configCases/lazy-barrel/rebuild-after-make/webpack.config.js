"use strict";

const path = require("path");
const checkBuildOrder = require("../_helpers/checkBuildOrder");

/** @import { Compilation, Module, NormalModule } from "../../../../" */

/**
 * Returns the module of the compilation built from the file, if any.
 * @param {Compilation} compilation the compilation
 * @param {string} file absolute path of the file
 * @returns {Module | undefined} the module
 */
const findModule = (compilation, file) => {
	for (const module of compilation.modules) {
		if (/** @type {NormalModule} */ (module).resource === file) return module;
	}
};

module.exports = checkBuildOrder(
	{
		entry: "./index.js",
		optimization: {
			sideEffects: true,
			providedExports: true
		}
	},
	[
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.finishModules.tap("Test", () => {
					// make deferred the unrequested re-export
					expect(
						findModule(compilation, path.join(__dirname, "b.js"))
					).toBeUndefined();
				});
				// the forced rebuild rewrites the barrel's cache entry on every build,
				// and lazy barrel acts the same with or without the persistent cache
				const { cache } = compiler.options;
				if (cache && cache.type === "filesystem") return;
				// WHY: make has finished, so a rebuilt barrel builds every dependency
				// rather than deferring one no request can activate anymore.
				compilation.hooks.optimizeTree.tapAsync(
					"Test",
					(chunks, modules, callback) => {
						const barrel = /** @type {Module} */ (
							findModule(compilation, path.join(__dirname, "barrel.js"))
						);
						compilation.rebuildModule(barrel, (err) => {
							if (err) return callback(err);
							expect(
								findModule(compilation, path.join(__dirname, "b.js"))
							).toBeDefined();
							callback();
						});
					}
				);
			});
		}
	]
);
