/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { compareModulesByIdentifier } = require("../util/comparators");
const {
	assignAscendingModuleIds,
	assignNames,
	getLongModuleName,
	getShortModuleName,
	getUsedModuleIdsAndModules
} = require("./IdHelpers");

/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/** @import { HashFunction } from "../util/Hash.js" */

/**
 * Defines the named module ids plugin options type used by this module.
 * @typedef {object} NamedModuleIdsPluginOptions
 * @property {string=} context context
 */

/**
 * The names a compiler's last build gave its modules and what they came from.
 * @typedef {object} AssignedModuleNames
 * @property {string} context the context the names are relative to
 * @property {HashFunction} hashFunction the hash function of long names
 * @property {string[]} usedIds the ids taken before naming
 * @property {Module[]} modules the modules to name, in order
 * @property {string[]} shortNames their short names
 * @property {(string | undefined)[]} names the name each got, undefined when it got none
 * @property {Module[]} unnamedModules the modules that got no name, in order
 */

const PLUGIN_NAME = "NamedModuleIdsPlugin";

/**
 * Whether a build names the same modules from the same inputs as the last one,
 * so naming them again would give each the same name.
 * @param {AssignedModuleNames} previous the last build's names
 * @param {Set<string>} usedIds the ids taken before naming
 * @param {Module[]} modules the modules to name
 * @param {string[]} shortNames their short names
 * @returns {boolean} true, when the inputs are the same
 */
const hasSameInputs = (previous, usedIds, modules, shortNames) => {
	if (
		previous.modules.length !== modules.length ||
		previous.usedIds.length !== usedIds.size
	) {
		return false;
	}
	for (const id of previous.usedIds) {
		if (!usedIds.has(id)) return false;
	}
	for (let i = 0; i < modules.length; i++) {
		if (
			previous.modules[i] !== modules[i] ||
			previous.shortNames[i] !== shortNames[i]
		) {
			return false;
		}
	}
	return true;
};

class NamedModuleIdsPlugin {
	/**
	 * Creates an instance of NamedModuleIdsPlugin.
	 * @param {NamedModuleIdsPluginOptions=} options options
	 */
	constructor(options = {}) {
		/** @type {NamedModuleIdsPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const { root } = compiler;
		// Keyed by compiler: child compilations run this hook too
		/** @type {WeakMap<Compiler, AssignedModuleNames>} */
		const assignedNames = new WeakMap();
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hashFunction = compilation.options.output.hashFunction;
			compilation.hooks.moduleIds.tap(PLUGIN_NAME, () => {
				const chunkGraph = compilation.chunkGraph;
				const context = this.options.context
					? this.options.context
					: compiler.context;

				const [usedIds, modules] = getUsedModuleIdsAndModules(compilation);
				const shortNames = modules.map((m) =>
					getShortModuleName(m, context, root, compilation.moduleGraph)
				);
				const previous = assignedNames.get(compilation.compiler);
				/** @type {Module[]} */
				let unnamedModules;
				if (
					previous !== undefined &&
					previous.context === context &&
					previous.hashFunction === hashFunction &&
					hasSameInputs(previous, usedIds, modules, shortNames)
				) {
					const { names } = previous;
					for (let i = 0; i < modules.length; i++) {
						const name = names[i];
						if (name === undefined) continue;
						chunkGraph.setModuleId(modules[i], name);
						usedIds.add(name);
					}
					unnamedModules = previous.unnamedModules;
				} else {
					const usedIdsBefore = [...usedIds];
					/** @type {Map<Module, string>} */
					const assigned = new Map();
					unnamedModules = assignNames(
						modules,
						(m) =>
							getShortModuleName(m, context, root, compilation.moduleGraph),
						(m, shortName) =>
							getLongModuleName(shortName, m, context, hashFunction, root),
						compareModulesByIdentifier,
						usedIds,
						(m, name) => {
							chunkGraph.setModuleId(m, name);
							assigned.set(m, name);
						}
					);
					assignedNames.set(compilation.compiler, {
						context,
						hashFunction,
						usedIds: usedIdsBefore,
						modules,
						shortNames,
						names: modules.map((m) => assigned.get(m)),
						unnamedModules
					});
				}
				if (unnamedModules.length > 0) {
					assignAscendingModuleIds(usedIds, unnamedModules, compilation);
				}
			});
		});
	}
}

module.exports = NamedModuleIdsPlugin;
