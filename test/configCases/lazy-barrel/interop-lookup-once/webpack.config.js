"use strict";

const path = require("path");

/** @import { Compilation, Compiler, Configuration, Dependency, NormalModule } from "../../../../" */

const IMPORTERS = 10;

/**
 * Checks that the names requested from a barrel are looked up once, not once per importer.
 * @param {Compiler} compiler the compiler
 * @returns {void}
 */
const checkLookups = (compiler) => {
	/** @type {Map<Dependency, number>} */
	const lookups = new Map();
	/** @type {Compilation["moduleGraph"]["getModule"]} */
	let getModule;
	compiler.hooks.finishMake.tap("Test", ({ moduleGraph }) => {
		lookups.clear();
		getModule = moduleGraph.getModule;
		moduleGraph.getModule = (dependency) => {
			lookups.set(dependency, (lookups.get(dependency) || 0) + 1);
			return getModule.call(moduleGraph, dependency);
		};
	});
	compiler.hooks.thisCompilation.tap("Test", (compilation) => {
		compilation.hooks.finishModules.tap(
			{ name: "Test", stage: -Infinity },
			(modules) => {
				const { moduleGraph } = compilation;
				moduleGraph.getModule = getModule;
				const resources = new Map(
					[...modules].map((module) => [
						path.relative(
							__dirname,
							/** @type {NormalModule} */ (module).resource
						),
						module
					])
				);
				// the barrel still defers an import, so make has to check it
				expect(resources.has(path.join("lib", "unneeded.js"))).toBe(false);
				const barrel = resources.get(path.join("lib", "index.js"));
				const value = resources.get(path.join("lib", "value.js"));
				if (barrel === undefined || value === undefined) {
					throw new Error("the barrel and its value should be built");
				}
				const counts = barrel.dependencies
					.filter((dependency) => moduleGraph.getModule(dependency) === value)
					.map((dependency) => lookups.get(dependency) || 0);
				expect(Math.max(...counts)).toBeGreaterThan(0);
				expect(Math.max(...counts)).toBeLessThan(IMPORTERS);
			}
		);
	});
};

/** @type {Configuration} */
module.exports = {
	optimization: {
		sideEffects: true,
		providedExports: true,
		usedExports: true
	},
	plugins: [checkLookups]
};
