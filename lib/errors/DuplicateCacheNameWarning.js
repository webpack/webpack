/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when compilers of a multi compiler share one `cache.name`.
 */
class DuplicateCacheNameWarning extends WebpackError {
	/**
	 * Builds the message from the compiler and the cache name.
	 * @param {string | undefined} compilerName the name of the compiler reusing the cache name
	 * @param {string} name the cache name already used
	 */
	constructor(compilerName, name) {
		super(
			`${
				compilerName
					? `Compiler with name "${compilerName}" doesn't use unique cache name. `
					: ""
			}Please set unique "cache.name" option. Name "${name}" already used.`
		);

		/** @type {string} */
		this.name = "DuplicateCacheNameWarning";
		this.code = "WARN_WEBPACK_DUPLICATE_CACHE_NAME";
	}
}

module.exports = DuplicateCacheNameWarning;
