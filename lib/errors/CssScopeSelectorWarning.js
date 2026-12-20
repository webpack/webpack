/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for an ambiguous CSS Modules `:local` or `:global` selector.
 */
class CssScopeSelectorWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssScopeSelectorWarning";
		this.code = "WARN_WEBPACK_CSS_SCOPE_SELECTOR";
	}
}

makeSerializable(
	CssScopeSelectorWarning,
	"webpack/lib/errors/CssScopeSelectorWarning"
);

module.exports = CssScopeSelectorWarning;
