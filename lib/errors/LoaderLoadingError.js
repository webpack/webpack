/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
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

makeSerializable(LoaderLoadingError, "webpack/lib/errors/LoaderLoadingError");

module.exports = LoaderLoadingError;
