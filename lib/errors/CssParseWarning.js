/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for a CSS parse error the tokenizer or parser recovers from.
 */
class CssParseWarning extends WebpackError {
	/**
	 * Builds the message from the parse error's code.
	 * @param {string} code the parse error's code
	 */
	constructor(code) {
		super(`CSS parse error: ${code}`);

		/** @type {string} */
		this.name = "CssParseWarning";
		this.code = "WARN_WEBPACK_CSS_PARSE";
	}
}

makeSerializable(CssParseWarning, "webpack/lib/errors/CssParseWarning");

module.exports = CssParseWarning;
