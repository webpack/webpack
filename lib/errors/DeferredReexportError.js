/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Error raised for `export defer * as namespace from "..."`, which the Import Defer proposal lacks.
 */
class DeferredReexportError extends WebpackError {
	/**
	 * Creates the error at the deferred re-export.
	 * @param {DependencyLocation=} loc location of the code
	 */
	constructor(loc) {
		super(
			"Deferred re-export (`export defer * as namespace from '...'`) is not a part of the Import Defer proposal.\nUse the following code instead:\n    import defer * as namespace from '...';\n    export { namespace };"
		);

		/** @type {string} */
		this.name = "DeferredReexportError";
		this.code = "ERR_WEBPACK_DEFERRED_REEXPORT";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	DeferredReexportError,
	"webpack/lib/errors/DeferredReexportError"
);

module.exports = DeferredReexportError;
