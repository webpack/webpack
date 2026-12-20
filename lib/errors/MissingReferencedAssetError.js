/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when a cached asset references a hash no asset in the compilation has.
 */
class MissingReferencedAssetError extends WebpackError {
	/**
	 * Creates the error.
	 * @param {string} message the error message
	 */
	constructor(message) {
		super(message);

		/** @type {string} */
		this.name = "MissingReferencedAssetError";
		this.code = "ERR_WEBPACK_MISSING_REFERENCED_ASSET";
	}
}

makeSerializable(
	MissingReferencedAssetError,
	"webpack/lib/errors/MissingReferencedAssetError"
);

module.exports = MissingReferencedAssetError;
