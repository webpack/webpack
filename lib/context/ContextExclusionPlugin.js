/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const testRegExp = require("../util/testRegExp");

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
				files.filter((filePath) => !testRegExp(this.negativeMatcher, filePath))
			);
		});
	}
}

module.exports = ContextExclusionPlugin;
