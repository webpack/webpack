/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when `output.html.integrity` is set without `output.crossOriginLoading`.
 */
class IntegrityWithoutCrossOriginWarning extends WebpackError {
	/**
	 * Builds the fixed message.
	 */
	constructor() {
		super(
			'output.html.integrity is set but output.crossOriginLoading is not. Browsers ignore Subresource Integrity on cross-origin requests made without CORS; set output.crossOriginLoading (e.g. "anonymous") if any asset is served from a different origin.'
		);

		/** @type {string} */
		this.name = "IntegrityWithoutCrossOriginWarning";
		this.code = "WARN_WEBPACK_INTEGRITY_WITHOUT_CROSS_ORIGIN";
	}
}

module.exports = IntegrityWithoutCrossOriginWarning;
