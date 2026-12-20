/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when a `DefinePlugin` runtime value returns a Promise without being declared asynchronous.
 */
class UndeclaredAsyncRuntimeValueError extends WebpackError {
	/**
	 * Builds the message from the defined key.
	 * @param {string=} key the defined key
	 */
	constructor(key) {
		super(
			key === undefined
				? undefined
				: `DefinePlugin: the runtime value for "${key}" returned a Promise, but the generator was not declared asynchronous. Declare it with \`async\`, or set \`async: true\` in its options, so webpack can resolve it before the module is parsed.`
		);

		/** @type {string} */
		this.name = "UndeclaredAsyncRuntimeValueError";
		this.code = "ERR_WEBPACK_UNDECLARED_ASYNC_RUNTIME_VALUE";
	}
}

makeSerializable(
	UndeclaredAsyncRuntimeValueError,
	"webpack/lib/errors/UndeclaredAsyncRuntimeValueError"
);

module.exports = UndeclaredAsyncRuntimeValueError;
