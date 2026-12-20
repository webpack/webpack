/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConcatenatedModule = require("../optimize/ConcatenatedModule");
const memoize = require("../util/memoize");
const ExternalModuleFactoryPlugin = require("./ExternalModuleFactoryPlugin");

const getExternalModule = memoize(() => require("./ExternalModule"));

/**
 * @import {
 * 	ExternalsType,
 * 	Externals
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../Compiler.js" */
/** @import { Imported } from "./ExternalModule.js" */
/** @import Dependency from "../graph/Dependency.js" */

const PLUGIN_NAME = "ExternalsPlugin";

/**
 * Returns whether an externals config contains a function that may read the issuer.
 * @param {Externals | undefined} externals externals config
 * @returns {boolean} true when a function external is present
 */
const externalsContainFunction = (externals) => {
	if (typeof externals === "function") return true;
	if (Array.isArray(externals)) {
		for (const item of externals) {
			if (externalsContainFunction(/** @type {Externals} */ (item))) {
				return true;
			}
		}
	}
	return false;
};

class ExternalsPlugin {
	/**
	 * Creates an instance of ExternalsPlugin.
	 * @param {ExternalsType | ((dependency: Dependency) => ExternalsType)} type default external type
	 * @param {Externals} externals externals config
	 * @param {boolean=} issuerSensitive true when an externals function may read the issuer
	 */
	constructor(type, externals, issuerSensitive) {
		this.type = type;
		/** @type {Externals} */
		this.externals = externals;
		/** @type {boolean} */
		this.issuerSensitive =
			issuerSensitive === undefined
				? externalsContainFunction(externals)
				: issuerSensitive;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compile.tap(PLUGIN_NAME, ({ normalModuleFactory }) => {
			if (this.issuerSensitive) {
				normalModuleFactory.disableCreateResultCache();
			}
			new ExternalModuleFactoryPlugin(
				this.type,
				this.externals,
				compiler.options.output
			).apply(normalModuleFactory);
		});

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const { concatenatedModuleInfo } =
				ConcatenatedModule.getCompilationHooks(compilation);
			concatenatedModuleInfo.tap(PLUGIN_NAME, (updatedInfo, moduleInfo) => {
				const rawExportMap = updatedInfo.rawExportMap;

				if (!rawExportMap) {
					return;
				}

				const { ModuleExternalInitFragment } = getExternalModule();
				const chunkInitFragments = moduleInfo.chunkInitFragments;
				/** @type {InstanceType<typeof ModuleExternalInitFragment>[]} */
				const moduleExternalInitFragments = chunkInitFragments
					? /** @type {(NonNullable<typeof chunkInitFragments>[number] | InstanceType<typeof ModuleExternalInitFragment>)[]} */
						(chunkInitFragments).filter(
							(fragment) => fragment instanceof ModuleExternalInitFragment
						)
					: [];

				let initFragmentChanged = false;

				for (const fragment of moduleExternalInitFragments) {
					const imported = fragment.getImported();

					if (Array.isArray(imported)) {
						const newImported =
							/** @type {Imported} */
							(
								imported.map(([specifier, finalName]) => [
									specifier,
									rawExportMap.has(specifier)
										? rawExportMap.get(specifier)
										: finalName
								])
							);
						fragment.setImported(newImported);
						initFragmentChanged = true;
					}
				}

				if (initFragmentChanged) {
					return true;
				}
			});
		});
	}
}

module.exports = ExternalsPlugin;
