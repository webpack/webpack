/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");
const {
	deriveStackFromNestedError,
	inheritNestedErrorCode
} = require("./deriveStackFromNestedError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import Module from "../module/Module.js" */
/** @import { ErrorWithHideStack } from "./ModuleBuildError.js" */

class ModuleDependencyWarning extends WebpackError {
	/**
	 * Creates an instance of ModuleDependencyWarning.
	 * @param {Module} module module tied to dependency
	 * @param {ErrorWithHideStack} err error thrown
	 * @param {DependencyLocation} loc location of dependency
	 */
	constructor(module, err, loc) {
		super(err ? err.message : "", { nestedError: err });

		/** @type {string} */
		this.name = "ModuleDependencyWarning";
		this.code = "WARN_WEBPACK_MODULE_DEPENDENCY";
		inheritNestedErrorCode(this, err);
		/** @type {Module} */
		this.module = module;
		/** @type {DependencyLocation} */
		this.loc = loc;
		/**
		 * error is not (de)serialized, so it might be undefined after deserialization
		 * @type {ErrorWithHideStack}
		 */
		this.error = err;

		deriveStackFromNestedError(this, err);
	}
}

makeSerializable(
	ModuleDependencyWarning,
	"webpack/lib/errors/ModuleDependencyWarning"
);

module.exports = ModuleDependencyWarning;
