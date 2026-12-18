/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Module from "../module/Module.js" */

class BuildCycleError extends WebpackError {
	/**
	 * Creates an instance of BuildCycleError.
	 * @param {Module} module the module starting the cycle
	 */
	constructor(module) {
		super(
			"There is a circular build dependency, which makes it impossible to create this module"
		);

		/** @type {string} */
		this.name = "BuildCycleError";
		this.code = "ERR_WEBPACK_BUILD_CYCLE";
		/** @type {Module} */
		this.module = module;
	}
}

/** @type {typeof BuildCycleError} */
module.exports = BuildCycleError;
