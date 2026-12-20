/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ValueCacheVersion } from "../module/Module.js" */

/**
 * Warning raised when two `DefinePlugin` instances define one key with different values.
 */
class ConflictingDefineValuesWarning extends WebpackError {
	/**
	 * Builds the message from the key and both cache versions of its value.
	 * @param {string} key the defined key, with its prefix
	 * @param {ValueCacheVersion} oldVersion the version of the value seen first
	 * @param {ValueCacheVersion} version the version of the conflicting value
	 */
	constructor(key, oldVersion, version) {
		super(`DefinePlugin\nConflicting values for '${key}'`);

		/** @type {string} */
		this.name = "ConflictingDefineValuesWarning";
		this.code = "WARN_WEBPACK_CONFLICTING_DEFINE_VALUES";
		/** @type {string} */
		this.details = `'${oldVersion}' !== '${version}'`;
		/** @type {boolean} */
		this.hideStack = true;
	}
}

module.exports = ConflictingDefineValuesWarning;
