/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Warning raised when the argument of `module.createRequire` does not evaluate to a string.
 */
class CreateRequireArgumentParseWarning extends WebpackError {
	/**
	 * Creates the warning at the argument.
	 * @param {DependencyLocation=} loc location of the code
	 */
	constructor(loc) {
		super("module.createRequire failed parsing argument.");

		/** @type {string} */
		this.name = "CreateRequireArgumentParseWarning";
		this.code = "WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_PARSE";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	CreateRequireArgumentParseWarning,
	"webpack/lib/errors/CreateRequireArgumentParseWarning"
);

module.exports = CreateRequireArgumentParseWarning;
