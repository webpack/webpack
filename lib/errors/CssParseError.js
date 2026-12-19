/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised for a CSS parse error the tokenizer or parser reports.
 */
class CssParseError extends WebpackError {
	/**
	 * Builds the message from the parse error's code.
	 * @param {string} code the parse error's code
	 */
	constructor(code) {
		super(`CSS parse error: ${code}`);

		/** @type {string} */
		this.name = "CssParseError";
		this.code = "ERR_WEBPACK_CSS_PARSE";
	}
}

makeSerializable(CssParseError, "webpack/lib/errors/CssParseError");

module.exports = CssParseError;
