/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a CSS Modules `composes` declaration webpack can't apply.
 */
class CssCompositionWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "CssCompositionWarning";
		this.code = "WARN_WEBPACK_CSS_COMPOSITION";
	}
}

makeSerializable(
	CssCompositionWarning,
	"webpack/lib/errors/CssCompositionWarning"
);

module.exports = CssCompositionWarning;
