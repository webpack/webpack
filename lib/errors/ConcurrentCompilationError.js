/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Maksim Nazarjev @acupofspirt
*/

"use strict";

const WebpackError = require("./WebpackError");

class ConcurrentCompilationError extends WebpackError {
	constructor() {
		super(
			"You ran Webpack twice. Each instance only supports a single concurrent compilation at a time."
		);

		/** @type {string} */
		this.name = "ConcurrentCompilationError";
		this.code = "ERR_WEBPACK_CONCURRENT_COMPILATION";
	}
}

module.exports = ConcurrentCompilationError;
