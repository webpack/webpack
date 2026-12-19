/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import Module from "../module/Module.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */

/**
 * Error raised when executing module code from the module graph throws.
 */
class ModuleExecutionError extends WebpackError {
	/**
	 * Builds the message from the thrown error and the module it names.
	 * @param {WebpackError=} error the error the module code threw
	 * @param {RequestShortener=} requestShortener shortens the module identifier
	 */
	constructor(error, requestShortener) {
		// deserialization constructs with no arguments
		if (error === undefined) {
			super();
		} else {
			super(
				`Execution of module code from module graph (${
					/** @type {Module} */
					(error.module).readableIdentifier(
						/** @type {RequestShortener} */ (requestShortener)
					)
				}) failed: ${error.message}`,
				{ cause: error }
			);
		}

		/** @type {string} */
		this.name = "ModuleExecutionError";
		this.code = "ERR_WEBPACK_MODULE_EXECUTION";
		if (error !== undefined) {
			this.stack = error.stack;
			this.module = error.module;
		}
	}
}

makeSerializable(
	ModuleExecutionError,
	"webpack/lib/errors/ModuleExecutionError"
);

module.exports = ModuleExecutionError;
