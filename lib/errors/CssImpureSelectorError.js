/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised for a selector with no local class or id in pure CSS Modules mode.
 */
class CssImpureSelectorError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} message the error message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssImpureSelectorError";
		this.code = "ERR_WEBPACK_CSS_IMPURE_SELECTOR";
	}
}

makeSerializable(
	CssImpureSelectorError,
	"webpack/lib/errors/CssImpureSelectorError"
);

module.exports = CssImpureSelectorError;
