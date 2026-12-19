/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const WebpackError = require("./WebpackError");

class UnsupportedWebAssemblyFeatureError extends WebpackError {
	/**
	 * Creates an instance of UnsupportedWebAssemblyFeatureError.
	 * @param {string} message Error message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "UnsupportedWebAssemblyFeatureError";
		this.code = "ERR_WEBPACK_UNSUPPORTED_WEB_ASSEMBLY_FEATURE";
		/** @type {boolean} */
		this.hideStack = true;
	}
}

module.exports = UnsupportedWebAssemblyFeatureError;
