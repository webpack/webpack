/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Error raised for an `import.meta.webpackContext()` call webpack cannot statically analyze.
 */
class ImportMetaContextError extends WebpackError {
	/**
	 * Creates the error from what is wrong with the call.
	 * @param {string=} message the problem found
	 * @param {DependencyLocation=} loc location of the code
	 */
	constructor(message, loc) {
		super(message);

		/** @type {string} */
		this.name = "ImportMetaContextError";
		this.code = "ERR_WEBPACK_IMPORT_META_CONTEXT";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	ImportMetaContextError,
	"webpack/lib/errors/ImportMetaContextError"
);

module.exports = ImportMetaContextError;
