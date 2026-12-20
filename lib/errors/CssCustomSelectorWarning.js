/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a custom selector webpack can't resolve.
 */
class CssCustomSelectorWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssCustomSelectorWarning";
		this.code = "WARN_WEBPACK_CSS_CUSTOM_SELECTOR";
	}
}

makeSerializable(
	CssCustomSelectorWarning,
	"webpack/lib/errors/CssCustomSelectorWarning"
);

module.exports = CssCustomSelectorWarning;
