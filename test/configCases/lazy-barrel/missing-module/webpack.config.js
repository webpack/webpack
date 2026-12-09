"use strict";

const path = require("path");
const webpack = require("../../../../");
const checkBuildOrder = require("../_helpers/checkBuildOrder");

/** @import { Compilation, Module, NormalModule } from "../../../../" */

const { ModuleDependency } = webpack.dependencies;

/**
 * Returns the module of the compilation built from the file.
 * @param {Compilation} compilation the compilation
 * @param {string} file absolute path of the file
 * @returns {Module} the module
 */
const getModule = (compilation, file) => {
	for (const module of compilation.modules) {
		if (/** @type {NormalModule} */ (module).resource === file) return module;
	}
	throw new Error(`${file} was not built`);
};

module.exports = checkBuildOrder(
	{
		entry: "./index.js",
		optimization: {
			sideEffects: true,
			providedExports: true
		},
		module: {
			rules: [{ test: /barrel\.js$/, sideEffects: false }]
		}
	},
	[
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				// WHY: a connection added after make, as a webpack bug could add one,
				// puts the barrel into a chunk while lazy barrel still defers `./b`.
				compilation.hooks.finishModules.tap("Test", () => {
					const entry = getModule(
						compilation,
						path.join(__dirname, "index.js")
					);
					const barrel = getModule(
						compilation,
						path.join(__dirname, "barrel.js")
					);
					const dependency = new ModuleDependency("./barrel");
					const { moduleGraph } = compilation;
					entry.addDependency(dependency);
					moduleGraph.setParents(
						dependency,
						entry,
						entry,
						entry.dependencies.length - 1
					);
					moduleGraph.setResolvedModule(entry, dependency, barrel);
					// the persistent cache can't serialize the dependency
					compilation.hooks.afterChunks.tap("Test", () => {
						moduleGraph.removeConnection(dependency);
						entry.removeDependency(dependency);
					});
				});
			});
		}
	]
);
