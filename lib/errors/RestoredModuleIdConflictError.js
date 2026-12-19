/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ModuleId } from "../graph/ChunkGraph.js" */
/** @import Module from "../module/Module.js" */

/**
 * Error raised when `SyncModuleIdsPlugin` restores an id another module already uses.
 */
class RestoredModuleIdConflictError extends WebpackError {
	/**
	 * Builds the message from the restored id and the file it was read from.
	 * @param {ModuleId} id the restored module id
	 * @param {string} path the file the ids are read from
	 * @param {Module} module the module the id was restored for
	 */
	constructor(id, path, module) {
		super(
			`SyncModuleIdsPlugin: Unable to restore id '${id}' from '${path}' as it's already used.`
		);

		/** @type {string} */
		this.name = "RestoredModuleIdConflictError";
		this.code = "ERR_WEBPACK_RESTORED_MODULE_ID_CONFLICT";
		/** @type {Module} */
		this.module = module;
	}
}

module.exports = RestoredModuleIdConflictError;
