/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

class NonErrorEmittedError extends WebpackError {
	/**
	 * @param {ThrownValue} error value which is not an instance of Error
	 */
	constructor(error) {
		super();

		/** @type {string} */
		this.name = "NonErrorEmittedError";
		this.code = "ERR_WEBPACK_NON_ERROR_EMITTED";
		/** @type {string} */
		/** @type {string} */
		let text;
		try {
			// `String`, unlike a template literal, also converts a symbol
			text = String(error);
		} catch (_err) {
			// an object with no `toString`, such as one without a prototype
			text = Object.prototype.toString.call(error);
		}
		this.message = `(Emitted value instead of an instance of Error) ${text}`;
	}
}

makeSerializable(
	NonErrorEmittedError,
	"webpack/lib/errors/NonErrorEmittedError"
);

module.exports = NonErrorEmittedError;
