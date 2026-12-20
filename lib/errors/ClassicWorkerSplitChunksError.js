/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ChunkName } from "../graph/Chunk.js" */
/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */

/**
 * Error raised when a plugin splits a classic worker that `output.module` emits as modules.
 */
class ClassicWorkerSplitChunksError extends WebpackError {
	/**
	 * Builds the message from the worker name.
	 * @param {ChunkName | undefined} workerName the worker's name, or its request
	 * @param {Module} module the module creating the worker
	 * @param {DependencyLocation} loc location of the worker creation
	 */
	constructor(workerName, module, loc) {
		super(
			`A worker with \`type: "classic"\` can't load the chunks its code was split into, because \`output.module\` emits them as modules. A plugin split the worker "${workerName}"; keep it whole.`
		);

		/** @type {string} */
		this.name = "ClassicWorkerSplitChunksError";
		this.code = "ERR_WEBPACK_CLASSIC_WORKER_SPLIT_CHUNKS";
		/** @type {Module} */
		this.module = module;
		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

module.exports = ClassicWorkerSplitChunksError;
