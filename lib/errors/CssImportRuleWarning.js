/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a CSS `@import` or ICSS `:import` webpack can't process.
 */
class CssImportRuleWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssImportRuleWarning";
		this.code = "WARN_WEBPACK_CSS_IMPORT_RULE";
	}
}

makeSerializable(
	CssImportRuleWarning,
	"webpack/lib/errors/CssImportRuleWarning"
);

module.exports = CssImportRuleWarning;
