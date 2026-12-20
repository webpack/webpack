/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when the copy plugin fails to copy a file.
 */
class CopyFailedError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} message the message of the error thrown while copying
	 * @param {string=} stack its stack, shown as details
	 */
	constructor(message, stack) {
		super(message);

		/** @type {string} */
		this.name = "CopyFailedError";
		this.code = "ERR_WEBPACK_COPY_FAILED";
		this.details = stack;
	}
}

makeSerializable(CopyFailedError, "webpack/lib/errors/CopyFailedError");

module.exports = CopyFailedError;
