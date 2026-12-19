/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Warning raised for code a loose script allows but strict-mode output rejects.
 */
class StrictModeViolationWarning extends WebpackError {
	/**
	 * Builds the message from what is not allowed and why the output rejects it.
	 * The `strictModeViolations` parser option can report it as an error instead.
	 * @param {string=} reason what is not allowed
	 * @param {string=} outputReason why the output rejects it
	 * @param {DependencyLocation=} loc location of the violation
	 */
	constructor(reason, outputReason, loc) {
		super(reason === undefined ? undefined : `${reason}. ${outputReason}`);

		/** @type {string} */
		this.name = "StrictModeViolationWarning";
		this.code = "WARN_WEBPACK_STRICT_MODE_VIOLATION";
		/** @type {DependencyLocation=} */
		this.loc = loc;
	}
}

makeSerializable(
	StrictModeViolationWarning,
	"webpack/lib/errors/StrictModeViolationWarning"
);

module.exports = StrictModeViolationWarning;
