/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised when a CSS module imports a name its target does not export.
 */
class CssReferencedNameNotFoundWarning extends WebpackError {
	/**
	 * Builds the message from the name and the request.
	 * @param {string} importName the imported name
	 * @param {string} userRequest the request naming the target
	 */
	constructor(importName, userRequest) {
		super(`Referenced name "${importName}" in "${userRequest}" not found`);

		/** @type {string} */
		this.name = "CssReferencedNameNotFoundWarning";
		this.code = "WARN_WEBPACK_CSS_REFERENCED_NAME_NOT_FOUND";
	}
}

makeSerializable(
	CssReferencedNameNotFoundWarning,
	"webpack/lib/errors/CssReferencedNameNotFoundWarning"
);

module.exports = CssReferencedNameNotFoundWarning;
