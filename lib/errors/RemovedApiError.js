/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when code reads a webpack API that has been removed.
 */
class RemovedApiError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} api the removed API's name
	 */
	constructor(api) {
		super(`${api} has been removed`);

		/** @type {string} */
		this.name = "RemovedApiError";
		this.code = "ERR_WEBPACK_REMOVED_API";
	}
}

makeSerializable(RemovedApiError, "webpack/lib/errors/RemovedApiError");

module.exports = RemovedApiError;
