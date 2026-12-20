/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const escapeControlCharacters = require("../util/escapeControlCharacters");
const WebpackError = require("./WebpackError");

class ESMLinkingError extends WebpackError {
	/** @param {string} message Error message, with export names from the user's files */
	constructor(message) {
		super(escapeControlCharacters(message));
		/** @type {string} */
		this.name = "ESMLinkingError";
		this.code = "ERR_WEBPACK_ESM_LINKING";
		/** @type {boolean} */
		this.hideStack = true;
	}
}

module.exports = ESMLinkingError;
