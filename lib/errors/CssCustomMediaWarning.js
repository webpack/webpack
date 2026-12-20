/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a custom media query webpack can't resolve.
 */
class CssCustomMediaWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssCustomMediaWarning";
		this.code = "WARN_WEBPACK_CSS_CUSTOM_MEDIA";
	}
}

makeSerializable(
	CssCustomMediaWarning,
	"webpack/lib/errors/CssCustomMediaWarning"
);

module.exports = CssCustomMediaWarning;
