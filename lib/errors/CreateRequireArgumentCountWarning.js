/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Warning raised when `module.createRequire` gets other than one argument.
 */
class CreateRequireArgumentCountWarning extends WebpackError {
	/**
	 * Creates the warning at the call.
	 * @param {DependencyLocation=} loc location of the code
	 */
	constructor(loc) {
		super("module.createRequire supports only one argument.");

		/** @type {string} */
		this.name = "CreateRequireArgumentCountWarning";
		this.code = "WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_COUNT";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	CreateRequireArgumentCountWarning,
	"webpack/lib/errors/CreateRequireArgumentCountWarning"
);

module.exports = CreateRequireArgumentCountWarning;
