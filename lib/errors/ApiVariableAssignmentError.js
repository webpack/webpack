/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Error raised when code assigns to a read-only webpack API variable.
 */
class ApiVariableAssignmentError extends WebpackError {
	/**
	 * Builds the message from the assigned variable.
	 * @param {string=} key the API variable, such as `__webpack_require__`
	 * @param {DependencyLocation=} loc location of the assignment
	 * @param {string=} how how the assignment is spelled, where only that spelling
	 * of it is refused
	 */
	constructor(key, loc, how) {
		super(
			key === undefined
				? undefined
				: `${key} must not be assigned${how === undefined ? "" : ` ${how}`}`
		);

		/** @type {string} */
		this.name = "ApiVariableAssignmentError";
		this.code = "ERR_WEBPACK_API_VARIABLE_ASSIGNMENT";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	ApiVariableAssignmentError,
	"webpack/lib/errors/ApiVariableAssignmentError"
);

module.exports = ApiVariableAssignmentError;
