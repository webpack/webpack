/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised for an HTML parse error the tokenizer or tree builder reports.
 */
class HtmlParseError extends WebpackError {
	/**
	 * Builds the message from the parse error's code.
	 * @param {string} code the parse error's code
	 */
	constructor(code) {
		super(`HTML parse error: ${code}`);

		/** @type {string} */
		this.name = "HtmlParseError";
		this.code = "ERR_WEBPACK_HTML_PARSE";
	}
}

makeSerializable(HtmlParseError, "webpack/lib/errors/HtmlParseError");

module.exports = HtmlParseError;
