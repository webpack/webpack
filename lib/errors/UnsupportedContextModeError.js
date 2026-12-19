/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a context module gets a mode it doesn't know, e.g. from `require.context`.
 */
class UnsupportedContextModeError extends WebpackError {
	/**
	 * Builds the message from the mode.
	 * @param {string} mode the unsupported mode
	 */
	constructor(mode) {
		super(`Unsupported mode "${mode}" in context`);

		/** @type {string} */
		this.name = "UnsupportedContextModeError";
		this.code = "ERR_WEBPACK_UNSUPPORTED_CONTEXT_MODE";
	}
}

module.exports = UnsupportedContextModeError;
