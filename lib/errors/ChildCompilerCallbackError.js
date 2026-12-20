/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when the callback of `compiler.runAsChild` throws.
 */
class ChildCompilerCallbackError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {ThrownValue} error the thrown value
	 */
	constructor(error) {
		super(`compiler.runAsChild callback error: ${error}`, { cause: error });

		/** @type {string} */
		this.name = "ChildCompilerCallbackError";
		this.code = "ERR_WEBPACK_CHILD_COMPILER_CALLBACK";
	}
}

makeSerializable(
	ChildCompilerCallbackError,
	"webpack/lib/errors/ChildCompilerCallbackError"
);

module.exports = ChildCompilerCallbackError;
