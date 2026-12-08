/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const { safeToString } = require("./ErrorHelpers");
const WebpackError = require("./WebpackError");

class NonErrorEmittedError extends WebpackError {
	/**
	 * @param {ThrownValue} error value which is not an instance of Error
	 */
	constructor(error) {
		super();

		/** @type {string} */
		this.name = "NonErrorEmittedError";
		/** @type {string} */
		this.message = `(Emitted value instead of an instance of Error) ${safeToString(
			error
		)}`;
	}
}

makeSerializable(
	NonErrorEmittedError,
	"webpack/lib/errors/NonErrorEmittedError"
);

module.exports = NonErrorEmittedError;
