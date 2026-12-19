/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const WebpackError = require("./WebpackError");

class LoaderLoadingError extends WebpackError {
	/**
	 * @param {string} message message
	 */
	constructor(message) {
		super(message);
		this.name = "LoaderRunnerError";
		this.code = "ERR_WEBPACK_LOADER_LOADING";
	}
}

module.exports = LoaderLoadingError;
