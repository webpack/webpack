/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Florent Cailhol @ooflorent
*/

"use strict";

const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const RuntimeModule = require("../../runtime/RuntimeModule");
const Template = require("../../template/Template");

/** @import { Attached } from "../../runtime/RuntimeModule.js" */

class SystemRuntimeModule extends RuntimeModule {
	constructor() {
		super("system");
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
	 * @this {Attached<SystemRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		return Template.asString([
			`${RuntimeGlobals.system} = {`,
			Template.indent(
				compilation.runtimeTemplate.method(
					"import",
					"",
					"throw new Error('System.import cannot be used indirectly');"
				)
			),
			"};"
		]);
	}
}

module.exports = SystemRuntimeModule;
