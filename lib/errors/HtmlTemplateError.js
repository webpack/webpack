/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error emitted as a string by the html `template` option.
 */
class HtmlTemplateError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} message the error message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "HtmlTemplateError";
		this.code = "ERR_WEBPACK_HTML_TEMPLATE";
	}
}

makeSerializable(HtmlTemplateError, "webpack/lib/errors/HtmlTemplateError");

module.exports = HtmlTemplateError;
