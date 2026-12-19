/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when conditional CSS `@import` rules reach more chains of conditions than webpack copies.
 */
class CssImportCopiesLimitError extends WebpackError {
	/**
	 * Builds the message from the limit.
	 * @param {number} limit the most extra chains of conditions copied
	 */
	constructor(limit) {
		super(
			`Conditional CSS @import rules reach stylesheets under more than ${limit} extra chains of conditions; the remaining imports were merged into the first copy of their stylesheet`
		);

		/** @type {string} */
		this.name = "CssImportCopiesLimitError";
		this.code = "ERR_WEBPACK_CSS_IMPORT_COPIES_LIMIT";
	}
}

module.exports = CssImportCopiesLimitError;
