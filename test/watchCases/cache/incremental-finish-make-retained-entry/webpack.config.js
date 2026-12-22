"use strict";

/** @import { Compilation, Configuration, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			// one dependency for every build, so a reused graph keeps its entry
			const dependency = EntryPlugin.createDependency("./extra.js", {
				name: "extra"
			});
			/** @type {WeakMap<Compilation, { entry: boolean, modules: Set<Module> }>} */
			const reports = new WeakMap();
			compiler.hooks.thisCompilation.tap("ExtraEntry", (compilation) => {
				/** @type {{ entry: boolean, modules: Set<Module> }} */
				const report = { entry: false, modules: new Set() };
				reports.set(compilation, report);
				compilation.hooks.succeedEntry.tap("ExtraEntry", (entry) => {
					if (entry === dependency) report.entry = true;
				});
				compilation.hooks.succeedModule.tap("ExtraEntry", (module) => {
					report.modules.add(module);
				});
				compilation.hooks.stillValidModule.tap("ExtraEntry", (module) => {
					report.modules.add(module);
				});
			});
			compiler.hooks.finishMake.tapAsync(
				"ExtraEntry",
				(compilation, callback) => {
					compilation.addEntry(
						compiler.context,
						dependency,
						{ name: "extra" },
						(error) => callback(error)
					);
				}
			);
			compiler.hooks.afterCompile.tap("ExtraEntry", (compilation) => {
				const report =
					/** @type {{ entry: boolean, modules: Set<Module> }} */
					(reports.get(compilation));
				expect(compilation.entries.has("extra")).toBe(true);
				expect(report.entry).toBe(true);
				const module = compilation.moduleGraph.getModule(dependency);
				expect(module && report.modules.has(module)).toBe(true);
			});
		}
	]
};
