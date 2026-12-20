/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */

/**
 * Error raised when a worker or `import()` asks for a chunk name that another
 * chunk, such as another worker, an `import()` or a runtime chunk, already has.
 */
class ChunkNameConflictError extends WebpackError {
	/**
	 * Captures the chunk name, originating module, and source location.
	 * @param {string} chunkName name of the chunk
	 * @param {Module} module module of the dependency
	 * @param {DependencyLocation} loc location of the dependency
	 */
	constructor(chunkName, module, loc) {
		super(
			`The chunk name "${chunkName}" is already used by another chunk. Choose a different name to keep both apart.`
		);

		/** @type {string} */
		this.name = "ChunkNameConflictError";
		this.code = "ERR_WEBPACK_CHUNK_NAME_CONFLICT";
		/** @type {Module} */
		this.module = module;
		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

module.exports = ChunkNameConflictError;
