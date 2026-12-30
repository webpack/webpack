/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const escapeControlCharacters = require("../util/escapeControlCharacters");
const WebpackError = require("./WebpackError");

class URLNamespaceWarning extends WebpackError {
	/**
	 * @param {string} request request passed to new URL()
	 */
	constructor(request) {
		super(
			`new URL() received a module namespace for '${escapeControlCharacters(request)}' instead of an asset URL. To emit the file, exclude URL dependencies from the javascript/auto rule with dependency: { not: ["url"] }.`
		);
		/** @type {string} */
		this.name = "URLNamespaceWarning";
		this.code = "WARN_WEBPACK_URL_NAMESPACE";
		this.hideStack = true;
	}
}

module.exports = URLNamespaceWarning;
