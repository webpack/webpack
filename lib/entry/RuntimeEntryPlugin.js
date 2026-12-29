/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { runsJavaScript } = require("../javascript/MergedEntryExports");
const { HTML_MODULE_TYPE } = require("../module/ModuleTypeConstants");
const EntryDependency = require("./EntryDependency");
const EntryPlugin = require("./EntryPlugin");

/** @import Compiler from "../Compiler.js" */
/** @import Compilation, { EntryData } from "../Compilation.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import { HtmlModuleBuildInfo } from "../html/HtmlModule.js" */

/**
 * @typedef {object} RuntimeEntryPluginOptions
 * @property {((name: string, compilation: Compilation) => boolean)=} filter which entry points, by name, get the module; a page with no script of its own is asked for by its own name
 */

/**
 * @typedef {object} RuntimeEntry
 * @property {string} context context path
 * @property {string} request the module's request
 * @property {(name: string, compilation: Compilation) => boolean} filter which entry points get it
 */

const PLUGIN_NAME = "RuntimeEntryPlugin";

/** @type {WeakMap<Compilation, RuntimeEntry[]>} */
const compilationRuntimeEntries = new WeakMap();

// The module each dependency a `RuntimeEntryPlugin` added stands for, which an
// entry point's own dependencies do not.
/** @type {WeakMap<Dependency, RuntimeEntry>} */
const runtimeEntryDependencies = new WeakMap();

class RuntimeEntryPlugin {
	/**
	 * Adds a module that runs first wherever an entry point runs JavaScript,
	 * once per runtime: an entry point depending on another runs it there.
	 * A page with no script of its own gets a script running it.
	 * @param {string} context context path
	 * @param {string} request the module's request
	 * @param {RuntimeEntryPluginOptions=} options options
	 */
	constructor(context, request, options = {}) {
		/** @type {string} */
		this.context = context;
		/** @type {string} */
		this.request = request;
		/** @type {RuntimeEntryPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const { context, request } = this;
		const { filter = () => true } = this.options;
		/** @type {RuntimeEntry} */
		const runtimeEntry = { context, request, filter };

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.dependencyFactories.set(
					EntryDependency,
					normalModuleFactory
				);
			}
		);

		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const entries = compilationRuntimeEntries.get(compilation);
			if (entries === undefined) {
				compilationRuntimeEntries.set(compilation, [runtimeEntry]);
			} else {
				entries.push(runtimeEntry);
			}
		});

		// After the entries other plugins add as `make` finishes, an HTML page's
		// scripts among them.
		compiler.hooks.finishMake.tapAsync(
			{ name: PLUGIN_NAME, stage: 100 },
			(compilation, callback) => {
				if (!compilationRuntimeEntries.has(compilation)) return callback();
				const { entries, globalEntry, moduleGraph } = compilation;
				/**
				 * @param {EntryData} data an entry
				 * @returns {boolean} true when it is a page, whose scripts are entry points of their own, and asks for no exports
				 */
				const isPage = (data) =>
					(data.options.library === undefined
						? compilation.options.output.library
						: data.options.library) === undefined &&
					data.dependencies.length > 0 &&
					data.dependencies.every((dependency) => {
						const module = moduleGraph.getModule(dependency);
						return module !== null && module.type === HTML_MODULE_TYPE;
					});
				/**
				 * @param {EntryData} data an entry
				 * @returns {boolean} true when one of its pages names a script
				 */
				const pageHasScript = (data) =>
					data.dependencies.some((dependency) => {
						const module = moduleGraph.getModule(dependency);
						const { htmlEntries } = /** @type {HtmlModuleBuildInfo} */ (
							(module !== null && module.buildInfo) || {}
						);
						return Boolean(
							htmlEntries &&
							((htmlEntries.script && htmlEntries.script.length > 0) ||
								(htmlEntries["script-module"] &&
									htmlEntries["script-module"].length > 0))
						);
					});
				// Those a script depends on, followed through the pages in between, and
				// pages with no script that only pages depend on: they hold the runtime.
				/** @type {Set<string>} */
				const dependedOn = new Set();
				/** @type {Set<string>} */
				const seen = new Set();
				/** @type {[string, boolean][]} */
				const queue = [];
				for (const data of entries.values()) {
					const fromScript = !isPage(data);
					for (const name of data.options.dependOn || []) {
						queue.push([name, fromScript]);
					}
				}
				while (queue.length > 0) {
					const [name, fromScript] =
						/** @type {[string, boolean]} */
						(queue.pop());
					const key = `${fromScript}:${name}`;
					if (seen.has(key)) continue;
					seen.add(key);
					const data = entries.get(name);
					const page = data !== undefined && isPage(data);
					if (!fromScript && (!page || pageHasScript(data))) continue;
					dependedOn.add(name);
					if (page) {
						for (const next of data.options.dependOn || []) {
							queue.push([next, fromScript]);
						}
					}
				}
				/**
				 * @param {EntryData} data an entry
				 * @returns {boolean} true when one of its modules builds JavaScript
				 */
				const entryRunsJavaScript = (data) =>
					[...data.dependencies, ...data.includeDependencies].some(
						(dependency) => {
							const module = moduleGraph.getModule(dependency);
							return module !== null && runsJavaScript(module);
						}
					);
				// What every entry point holds besides its own gives each a script.
				const globalRunsJavaScript = entryRunsJavaScript(globalEntry);
				/** @type {(string | undefined)[]} */
				const names = [];
				for (const [name, data] of entries) {
					// The entry point it depends on runs it, in the runtime they share.
					if (data.options.dependOn) continue;
					// A page's scripts get it, unless a script depends on the page: then
					// the page holds their runtime. Its JavaScript side under HMR only
					// carries its markup.
					if (!dependedOn.has(name) && isPage(data)) continue;
					// The script a page with none was given runs what that page took, and
					// an entry point holding this module already gets it once.
					if (
						data.dependencies.every((dependency) =>
							runtimeEntryDependencies.has(dependency)
						) ||
						data.dependencies.some(
							(dependency) =>
								runtimeEntryDependencies.get(dependency) === runtimeEntry
						)
					) {
						continue;
					}
					// One others depend on holds their runtime, whatever it builds.
					if (
						!globalRunsJavaScript &&
						!dependedOn.has(name) &&
						!entryRunsJavaScript(data)
					) {
						continue;
					}
					if (!filter(name, compilation)) continue;
					names.push(name);
				}
				// With none yet, every entry point a plugin adds later gets it.
				if (entries.size === 0) names.push(undefined);
				Promise.all(
					names.map(
						(name) =>
							new Promise((resolve, reject) => {
								const dependency = RuntimeEntryPlugin.createDependency(
									runtimeEntry,
									name
								);
								compilation.addEntry(context, dependency, { name }, (err) => {
									if (err) return reject(err);
									// Before the entry point's own modules: the last one gives a
									// library its exports, and an error one throws stops what
									// comes after it.
									const data =
										name === undefined ? globalEntry : entries.get(name);
									if (data !== undefined) {
										const { dependencies } = data;
										dependencies.splice(dependencies.indexOf(dependency), 1);
										// After those of plugins applied before this one.
										let index = 0;
										while (runtimeEntryDependencies.has(dependencies[index])) {
											index++;
										}
										dependencies.splice(index, 0, dependency);
									}
									resolve(undefined);
								});
							})
					)
				).then(() => callback(), callback);
			}
		);
	}

	/**
	 * Creates the dependency an entry point runs a module of this plugin through.
	 * @param {RuntimeEntry} runtimeEntry the module, as `getRuntimeEntries` lists it
	 * @param {string | undefined} name the entry point's name
	 * @returns {EntryDependency} the dependency
	 */
	static createDependency(runtimeEntry, name) {
		const dependency = EntryPlugin.createDependency(runtimeEntry.request, {
			name
		});
		runtimeEntryDependencies.set(dependency, runtimeEntry);
		return dependency;
	}

	/**
	 * Whether this plugin added a dependency, rather than the entry point's own.
	 * @param {Dependency} dependency an entry dependency
	 * @returns {boolean} true when it did
	 */
	static isRuntimeEntryDependency(dependency) {
		return runtimeEntryDependencies.has(dependency);
	}

	/**
	 * Orders an entry's dependencies as its startup runs them: what this plugin
	 * added goes before the global entry's, the entry's own after.
	 * @param {Dependency[]} globalDependencies the global entry's dependencies
	 * @param {Dependency[]} dependencies the entry's dependencies
	 * @returns {Dependency[]} all of them, in order
	 */
	static getOrderedDependencies(globalDependencies, dependencies) {
		let leading = 0;
		while (
			leading < dependencies.length &&
			runtimeEntryDependencies.has(dependencies[leading])
		) {
			leading++;
		}
		return [
			...dependencies.slice(0, leading),
			...globalDependencies,
			...dependencies.slice(leading)
		];
	}

	/**
	 * The modules a compilation's entry points get, for a page with no script
	 * of its own to run.
	 * @param {Compilation} compilation the compilation
	 * @returns {RuntimeEntry[]} the modules, with what decides who gets them
	 */
	static getRuntimeEntries(compilation) {
		return compilationRuntimeEntries.get(compilation) || [];
	}
}

module.exports = RuntimeEntryPlugin;
