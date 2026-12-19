/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when an asynchronous `DefinePlugin` runtime value was not resolved before parsing.
 */
class UnresolvedAsyncRuntimeValueError extends WebpackError {
	/**
	 * Builds the message from the defined key.
	 * @param {string=} key the defined key
	 */
	constructor(key) {
		super(
			key === undefined
				? undefined
				: `DefinePlugin: the asynchronous runtime value for "${key}" was not resolved before the module was parsed.`
		);

		/** @type {string} */
		this.name = "UnresolvedAsyncRuntimeValueError";
		this.code = "ERR_WEBPACK_UNRESOLVED_ASYNC_RUNTIME_VALUE";
	}
}

makeSerializable(
	UnresolvedAsyncRuntimeValueError,
	"webpack/lib/errors/UnresolvedAsyncRuntimeValueError"
);

module.exports = UnresolvedAsyncRuntimeValueError;
