/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when a value that is not a `Dependency` is passed as one.
 */
class InvalidDependencyError extends WebpackError {
	/**
	 * Creates the error.
	 */
	constructor() {
		super("Parameter 'dependency' must be a Dependency");

		/** @type {string} */
		this.name = "InvalidDependencyError";
		this.code = "ERR_WEBPACK_INVALID_DEPENDENCY";
	}
}

makeSerializable(
	InvalidDependencyError,
	"webpack/lib/errors/InvalidDependencyError"
);

module.exports = InvalidDependencyError;
