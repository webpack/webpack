/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Error raised when an entrypoint's `runtime` names another entrypoint.
 */
class EntrypointAsRuntimeError extends WebpackError {
	/**
	 * Builds the message from the entrypoint and the runtime it names.
	 * @param {string} name the entrypoint
	 * @param {string} runtime the other entrypoint its `runtime` names
	 * @param {Chunk} chunk the entrypoint's chunk
	 */
	constructor(name, runtime, chunk) {
		super(`Entrypoint '${name}' has a 'runtime' option which points to another entrypoint named '${runtime}'.
It's not valid to use other entrypoints as runtime chunk.
Did you mean to use 'dependOn: ${JSON.stringify(
			runtime
		)}' instead to allow using entrypoint '${name}' within the runtime of entrypoint '${runtime}'? For this '${runtime}' must always be loaded when '${name}' is used.
Or do you want to use the entrypoints '${name}' and '${runtime}' independently on the same page with a shared runtime? In this case give them both the same value for the 'runtime' option. It must be a name not already used by an entrypoint.`);

		/** @type {string} */
		this.name = "EntrypointAsRuntimeError";
		this.code = "ERR_WEBPACK_ENTRYPOINT_AS_RUNTIME";
		/** @type {Chunk} */
		this.chunk = chunk;
	}
}

module.exports = EntrypointAsRuntimeError;
