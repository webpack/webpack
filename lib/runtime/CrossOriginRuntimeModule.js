/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("./RuntimeGlobals");
const RuntimeModule = require("./RuntimeModule");

/** @import Compilation from "../Compilation.js" */

class CrossOriginRuntimeModule extends RuntimeModule {
	constructor() {
		super("crossOrigin");
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @returns {string} runtime code
	 */
	generate() {
		const compilation = /** @type {Compilation} */ (this.compilation);

		return `${RuntimeGlobals.crossOriginLoading} = ${JSON.stringify(
			compilation.options.output.crossOriginLoading
		)};`;
	}
}

module.exports = CrossOriginRuntimeModule;
