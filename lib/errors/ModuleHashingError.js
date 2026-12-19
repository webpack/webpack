/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Module from "../module/Module.js" */

class ModuleHashingError extends WebpackError {
	/**
	 * Create a new ModuleHashingError
	 * @param {Module} module related module
	 * @param {Error} error Original error
	 */
	constructor(module, error) {
		super();

		/** @type {string} */
		this.name = "ModuleHashingError";
		this.code = "ERR_WEBPACK_MODULE_HASHING";
		/** @type {Error} */
		this.error = error;
		/** @type {string} */
		this.message = error.message;
		/** @type {string | undefined} */
		this.details = error.stack;
		/** @type {Module} */
		this.module = module;
	}
}

/** @type {typeof ModuleHashingError} */
module.exports = ModuleHashingError;
