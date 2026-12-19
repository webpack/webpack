/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when a consumed shared module has no required version and none can be read.
 */
class MissingRequiredVersionWarning extends WebpackError {
	/**
	 * Builds the message from why no version was found.
	 * @param {string} file the shared module, as `shared module <request>`
	 * @param {string} details why no version was found
	 */
	constructor(file, details) {
		super(
			`No required version specified and unable to automatically determine one. ${details}`
		);

		/** @type {string} */
		this.name = "MissingRequiredVersionWarning";
		this.code = "WARN_WEBPACK_MISSING_REQUIRED_VERSION";
		/** @type {string} */
		this.file = file;
	}
}

module.exports = MissingRequiredVersionWarning;
