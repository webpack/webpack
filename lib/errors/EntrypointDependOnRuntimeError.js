/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Error raised when an entrypoint sets both `dependOn` and `runtime`.
 */
class EntrypointDependOnRuntimeError extends WebpackError {
	/**
	 * Builds the message from the entrypoint.
	 * @param {string} name the entrypoint
	 * @param {Chunk} chunk the entrypoint's chunk
	 */
	constructor(name, chunk) {
		super(`Entrypoint '${name}' has 'dependOn' and 'runtime' specified. This is not valid.
Entrypoints that depend on other entrypoints do not have their own runtime.
They will use the runtime(s) from referenced entrypoints instead.
Remove the 'runtime' option from the entrypoint.`);

		/** @type {string} */
		this.name = "EntrypointDependOnRuntimeError";
		this.code = "ERR_WEBPACK_ENTRYPOINT_DEPEND_ON_RUNTIME";
		/** @type {Chunk} */
		this.chunk = chunk;
	}
}

module.exports = EntrypointDependOnRuntimeError;
