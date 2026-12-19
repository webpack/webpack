/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */

const LISTED_REQUESTS = 3;

/**
 * Error raised when a chunk includes a module whose import declarations lazy
 * barrel optimization still defers, so the imports would be missing at runtime.
 */
class LazyMakeMissingModuleError extends WebpackError {
	/**
	 * Captures the module and the requests of its deferred import declarations.
	 * @param {Module} module the module a chunk includes
	 * @param {string[]} requests requests of the still-deferred import declarations
	 * @param {DependencyLocation} loc location of the first one
	 */
	constructor(module, requests, loc) {
		const listed = requests
			.slice(0, LISTED_REQUESTS)
			.map((request) => `'${request}'`)
			.join(", ");
		const more = requests.length - LISTED_REQUESTS;
		super(
			`Lazy barrel optimization deferred the imports of ${listed}${
				more > 0 ? ` and ${more} more` : ""
			} in this module, but a chunk includes the module, so they are missing at runtime. This is a bug in webpack, please report it. As a workaround, set \`sideEffects: true\` for this module in \`module.rules\`.`
		);

		/** @type {string} */
		this.name = "LazyMakeMissingModuleError";
		this.code = "ERR_WEBPACK_LAZY_MAKE_MISSING_MODULE";
		/** @type {Module} */
		this.module = module;
		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

module.exports = LazyMakeMissingModuleError;
