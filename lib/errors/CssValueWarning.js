/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a CSS Modules `@value` that webpack can't resolve or export.
 */
class CssValueWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssValueWarning";
		this.code = "WARN_WEBPACK_CSS_VALUE";
	}
}

makeSerializable(CssValueWarning, "webpack/lib/errors/CssValueWarning");

module.exports = CssValueWarning;
