/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised for an html option webpack ignores in its context.
 */
class IgnoredHtmlOptionWarning extends WebpackError {
	/**
	 * Creates the warning.
	 * @param {string} message the warning message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "IgnoredHtmlOptionWarning";
		this.code = "WARN_WEBPACK_IGNORED_HTML_OPTION";
	}
}

makeSerializable(
	IgnoredHtmlOptionWarning,
	"webpack/lib/errors/IgnoredHtmlOptionWarning"
);

module.exports = IgnoredHtmlOptionWarning;
