/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when the `createRequire` parser option is a string of the wrong shape.
 */
class InvalidCreateRequireOptionError extends WebpackError {
	/**
	 * Builds the message from the option value.
	 * @param {string} createRequire the `createRequire` parser option
	 */
	constructor(createRequire) {
		super(
			`Parsing javascript parser option "createRequire" failed, got ${JSON.stringify(
				createRequire
			)}`
		);

		/** @type {string} */
		this.name = "InvalidCreateRequireOptionError";
		this.code = "ERR_WEBPACK_INVALID_CREATE_REQUIRE_OPTION";
		/** @type {string} */
		this.details =
			'Expected string in format "createRequire from module", where "createRequire" is specifier name and "module" name of the module';
	}
}

module.exports = InvalidCreateRequireOptionError;
