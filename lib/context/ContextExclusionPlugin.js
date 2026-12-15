/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/** @import Compiler from "../Compiler.js" */

const PLUGIN_NAME = "ContextExclusionPlugin";

class ContextExclusionPlugin {
	/**
	 * Creates an instance of ContextExclusionPlugin.
	 * @param {RegExp} negativeMatcher Matcher regular expression
	 */
	constructor(negativeMatcher) {
		/** @type {RegExp} */
		this.negativeMatcher = negativeMatcher;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.contextModuleFactory.tap(PLUGIN_NAME, (cmf) => {
			cmf.hooks.contextModuleFiles.tap(PLUGIN_NAME, (files) =>
				files.filter(
					// Each filename starts at index zero, including for global and sticky regexps.
					// eslint-disable-next-line unicorn/prefer-regexp-test
					(filePath) => filePath.search(this.negativeMatcher) === -1
				)
			);
		});
	}
}

module.exports = ContextExclusionPlugin;
