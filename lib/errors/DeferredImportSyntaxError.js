/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Error raised when a deferred import binds anything but a namespace.
 */
class DeferredImportSyntaxError extends WebpackError {
	/**
	 * Creates the error at the deferred import.
	 * @param {DependencyLocation=} loc location of the code
	 */
	constructor(loc) {
		super(
			"Deferred import can only be used with `import * as namespace from '...'` syntax."
		);

		/** @type {string} */
		this.name = "DeferredImportSyntaxError";
		this.code = "ERR_WEBPACK_DEFERRED_IMPORT_SYNTAX";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	DeferredImportSyntaxError,
	"webpack/lib/errors/DeferredImportSyntaxError"
);

module.exports = DeferredImportSyntaxError;
