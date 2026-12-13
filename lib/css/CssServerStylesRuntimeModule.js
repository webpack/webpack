/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const Template = require("../template/Template");

/** @import { Attached } from "../runtime/RuntimeModule.js" */

class CssServerStylesRuntimeModule extends RuntimeModule {
	constructor() {
		super("css server styles");
	}

	/**
	 * Returns true, if the runtime module should get it's own scope.
	 * When false, `generate()` must emit complete statements ending with `;`
	 * so a following runtime IIFE is not parsed as a call (ASI).
	 * @returns {boolean} true, if the runtime module should get it's own scope
	 */
	shouldIsolate() {
		return false;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<CssServerStylesRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const cst = runtimeTemplate.renderRuntimeDeclaration();

		return Template.asString([
			`${RuntimeGlobals.getCssServerStyles} = ${runtimeTemplate.basicFunction(
				"",
				[
					`${cst} registry = ${runtimeTemplate.cssServerStyleRegistry()};`,
					'var css = "";',
					// keys are string-prefixed at the write site, so this yields
					// insertion order rather than ascending numeric module id order
					"for (var key in registry) css += registry[key];",
					// The string is written into a `<style>` element, which a `</style`
					// in a string or comment would close; `<\/` reads the same in CSS.
					'return css.replace(/<\\/(style)/gi, "<\\\\/$1");'
				]
			)};`
		]);
	}
}

module.exports = CssServerStylesRuntimeModule;
