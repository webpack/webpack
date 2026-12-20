/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when no module factory is registered for a dependency's type.
 */
class MissingDependencyFactoryError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} dependencyType the dependency's class name
	 */
	constructor(dependencyType) {
		super(
			`No dependency factory available for this dependency type: ${dependencyType}`
		);

		/** @type {string} */
		this.name = "MissingDependencyFactoryError";
		this.code = "ERR_WEBPACK_MISSING_DEPENDENCY_FACTORY";
	}
}

makeSerializable(
	MissingDependencyFactoryError,
	"webpack/lib/errors/MissingDependencyFactoryError"
);

module.exports = MissingDependencyFactoryError;
