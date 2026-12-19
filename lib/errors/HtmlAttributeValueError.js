/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when an HTML attribute's value fails to parse.
 */
class HtmlAttributeValueError extends WebpackError {
	/**
	 * Builds the message from the attribute, its element and the parse failure.
	 * @param {string} attributeName the attribute's name
	 * @param {string} elementName the element's name
	 * @param {string} reason the parse failure's message
	 */
	constructor(attributeName, elementName, reason) {
		super(
			`Bad value for attribute "${attributeName}" on element "${elementName}": ${reason}`
		);

		/** @type {string} */
		this.name = "HtmlAttributeValueError";
		this.code = "ERR_WEBPACK_HTML_ATTRIBUTE_VALUE";
	}
}

makeSerializable(
	HtmlAttributeValueError,
	"webpack/lib/errors/HtmlAttributeValueError"
);

module.exports = HtmlAttributeValueError;
