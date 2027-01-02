/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Authors Ivan Kopeykin @vankop
*/

"use strict";

/** @import Compiler from "../Compiler.js" */
/** @import { PlatformTargetProperties } from "./target.js" */

const PLUGIN_NAME = "PlatformPlugin";

/**
 * Should be used only for "target === false" or
 * when you want to overwrite platform target properties
 */
class PlatformPlugin {
	/**
	 * Creates an instance of PlatformPlugin.
	 * @param {Partial<PlatformTargetProperties>} platform target properties
	 */
	constructor(platform) {
		/** @type {Partial<PlatformTargetProperties>} */
		this.platform = platform;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.environment.tap(PLUGIN_NAME, () => {
			// By descriptor, as a spread would resolve the lazy `browsers`.
			compiler.platform = Object.defineProperties(
				{},
				{
					...Object.getOwnPropertyDescriptors(compiler.platform),
					...Object.getOwnPropertyDescriptors(this.platform)
				}
			);
		});
	}
}

module.exports = PlatformPlugin;
