/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when `EnvironmentPlugin` finds neither a variable nor its default.
 */
class EnvVariableNotDefinedError extends WebpackError {
	/**
	 * Builds the message from the missing variable.
	 * @param {string} key the environment variable
	 */
	constructor(key) {
		super(
			`EnvironmentPlugin - ${key} environment variable is undefined.\n\n` +
				"You can pass an object with default values to suppress this warning.\n" +
				"See https://webpack.js.org/plugins/environment-plugin for example."
		);

		/** @type {string} */
		this.name = "EnvVariableNotDefinedError";
		this.code = "ERR_WEBPACK_ENV_VARIABLE_NOT_DEFINED";
	}
}

module.exports = EnvVariableNotDefinedError;
