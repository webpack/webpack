/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for an HTML parse error the tokenizer or tree builder recovers from.
 */
class HtmlParseWarning extends WebpackError {
	/**
	 * Builds the message from the parse error's code.
	 * @param {string} code the parse error's code
	 */
	constructor(code) {
		super(`HTML parse error: ${code}`);

		/** @type {string} */
		this.name = "HtmlParseWarning";
		this.code = "WARN_WEBPACK_HTML_PARSE";
	}
}

makeSerializable(HtmlParseWarning, "webpack/lib/errors/HtmlParseWarning");

module.exports = HtmlParseWarning;
