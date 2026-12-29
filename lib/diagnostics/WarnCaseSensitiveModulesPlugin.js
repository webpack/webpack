/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/** @import NormalModule from "../module/NormalModule.js" */

const CaseSensitiveModulesWarning = require("../errors/CaseSensitiveModulesWarning");

const PLUGIN_NAME = "WarnCaseSensitiveModulesPlugin";

/**
 * Whether a build has the modules of an earlier one, in the same order and with the same identifiers.
 * A watch rebuild usually keeps them, and then no two identifiers can newly differ only in case.
 * @param {Set<Module>} modules the modules of this build
 * @param {{ modules: Module[], identifiers: string[] }} previous the modules and identifiers of the earlier build
 * @returns {boolean} true, when they are the same
 */
const isSameModules = (modules, previous) => {
	if (modules.size !== previous.modules.length) return false;
	let index = 0;
	for (const module of modules) {
		if (
			module !== previous.modules[index] ||
			module.identifier() !== previous.identifiers[index]
		) {
			return false;
		}
		index++;
	}
	return true;
};

class WarnCaseSensitiveModulesPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		/**
		 * Lowercased identifiers, kept across watch rebuilds, which reuse unchanged modules.
		 * @type {WeakMap<Module, { identifier: string, lowerIdentifier: string }>}
		 */
		const lowerIdentifiers = new WeakMap();
		/**
		 * The modules and identifiers of the latest build without collisions, in order.
		 * @type {{ modules: Module[], identifiers: string[] } | undefined}
		 */
		let previousWithoutCollisions;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.seal.tap(PLUGIN_NAME, () => {
				if (
					previousWithoutCollisions !== undefined &&
					isSameModules(compilation.modules, previousWithoutCollisions)
				) {
					return;
				}
				previousWithoutCollisions = undefined;
				/**
				 * One module per lowercased identifier; a map only once identifiers collide.
				 * @type {Map<string, Module | Map<string, Module>>}
				 */
				const moduleWithoutCase = new Map();
				let hasCollisions = false;
				for (const module of compilation.modules) {
					const identifier = module.identifier();

					// Ignore `data:` URLs, because it's not a real path
					const { resourceResolveData } = /** @type {NormalModule} */ (module);
					if (
						resourceResolveData !== undefined &&
						resourceResolveData.encodedContent !== undefined
					) {
						continue;
					}

					let cached = lowerIdentifiers.get(module);
					if (cached === undefined || cached.identifier !== identifier) {
						cached = { identifier, lowerIdentifier: identifier.toLowerCase() };
						lowerIdentifiers.set(module, cached);
					}
					const { lowerIdentifier } = cached;
					const existing = moduleWithoutCase.get(lowerIdentifier);
					if (existing === undefined) {
						moduleWithoutCase.set(lowerIdentifier, module);
					} else if (existing instanceof Map) {
						existing.set(identifier, module);
					} else if (existing.identifier() !== identifier) {
						// runtime modules of several runtimes can share one identifier
						/** @type {Map<string, Module>} */
						const map = new Map([
							[existing.identifier(), existing],
							[identifier, module]
						]);
						moduleWithoutCase.set(lowerIdentifier, map);
						hasCollisions = true;
					} else {
						// the last module of an identifier represents it, as in a collision map
						moduleWithoutCase.set(lowerIdentifier, module);
					}
				}
				if (!hasCollisions) {
					const modules = [...compilation.modules];
					previousWithoutCollisions = {
						modules,
						identifiers: modules.map((module) => module.identifier())
					};
					return;
				}
				for (const entry of moduleWithoutCase.values()) {
					if (entry instanceof Map) {
						compilation.warnings.push(
							new CaseSensitiveModulesWarning(
								entry.values(),
								compilation.moduleGraph
							)
						);
					}
				}
			});
		});
	}
}

module.exports = WarnCaseSensitiveModulesPlugin;
