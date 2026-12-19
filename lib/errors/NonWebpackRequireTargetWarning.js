/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */

/**
 * Warning raised when ESM output reads `__non_webpack_require__` for a target other than node.
 */
class NonWebpackRequireTargetWarning extends WebpackError {
	/**
	 * Builds the message for the module reading `__non_webpack_require__`.
	 * @param {Module} module the module reading it
	 * @param {DependencyLocation} loc location of the read
	 */
	constructor(module, loc) {
		super("APIPlugin\n__non_webpack_require__ is only allowed in target node");

		/** @type {string} */
		this.name = "NonWebpackRequireTargetWarning";
		this.code = "WARN_WEBPACK_NON_WEBPACK_REQUIRE_TARGET";
		/** @type {DependencyLocation} */
		this.loc = loc;
		/** @type {Module} */
		this.module = module;
	}
}

module.exports = NonWebpackRequireTargetWarning;
