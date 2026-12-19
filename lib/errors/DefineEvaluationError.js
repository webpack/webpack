/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when evaluating a `DefinePlugin` value throws something other than an `Error`.
 */
class DefineEvaluationError extends WebpackError {
	/**
	 * Builds the message from the failing definition and what it threw.
	 * @param {string=} prefix names the defined key and its value
	 * @param {ThrownValue=} error the thrown value, which can be any value
	 */
	constructor(prefix, error) {
		super(prefix === undefined ? undefined : `${prefix}: ${error}`);

		/** @type {string} */
		this.name = "DefineEvaluationError";
		this.code = "ERR_WEBPACK_DEFINE_EVALUATION";
	}
}

makeSerializable(
	DefineEvaluationError,
	"webpack/lib/errors/DefineEvaluationError"
);

module.exports = DefineEvaluationError;
