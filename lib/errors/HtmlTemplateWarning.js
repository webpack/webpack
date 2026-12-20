/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning emitted as a string by the html `template` option.
 */
class HtmlTemplateWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "HtmlTemplateWarning";
		this.code = "WARN_WEBPACK_HTML_TEMPLATE";
	}
}

makeSerializable(HtmlTemplateWarning, "webpack/lib/errors/HtmlTemplateWarning");

module.exports = HtmlTemplateWarning;
