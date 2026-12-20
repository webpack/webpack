/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

class UnsupportedFeatureWarning extends WebpackError {
	/**
	 * Creates an instance of UnsupportedFeatureWarning.
	 * @param {string} message description of warning
	 * @param {DependencyLocation} loc location start and end positions of the module
	 */
	constructor(message, loc) {
		super(message);

		/** @type {string} */
		this.name = "UnsupportedFeatureWarning";
		this.code = "WARN_WEBPACK_UNSUPPORTED_FEATURE";
		/** @type {DependencyLocation} */
		this.loc = loc;
		/** @type {boolean} */
		this.hideStack = true;
	}
}

makeSerializable(
	UnsupportedFeatureWarning,
	"webpack/lib/errors/UnsupportedFeatureWarning"
);

module.exports = UnsupportedFeatureWarning;
