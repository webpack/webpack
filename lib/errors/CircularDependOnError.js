/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Error raised when two entrypoints depend on each other through `dependOn`.
 */
class CircularDependOnError extends WebpackError {
	/**
	 * Builds the message from the two entrypoints.
	 * @param {string} name the entrypoint
	 * @param {string} dependency the entrypoint it depends on
	 * @param {Chunk} chunk the entrypoint's chunk
	 */
	constructor(name, dependency, chunk) {
		super(
			`Entrypoints '${name}' and '${dependency}' use 'dependOn' to depend on each other in a circular way.`
		);

		/** @type {string} */
		this.name = "CircularDependOnError";
		this.code = "ERR_WEBPACK_CIRCULAR_DEPEND_ON";
		/** @type {Chunk} */
		this.chunk = chunk;
	}
}

module.exports = CircularDependOnError;
