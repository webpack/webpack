/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/** @import { DependencyLocation } from "../graph/Dependency.js" */

/**
 * Warning used for comment-related compilation issues, such as malformed magic
 * comments that webpack can parse but wants to report.
 */
class CommentCompilationWarning extends WebpackError {
	/**
	 * Captures a warning message together with the dependency location that
	 * triggered it.
	 * @param {string} message warning message
	 * @param {DependencyLocation} loc affected lines of code
	 */
	constructor(message, loc) {
		super(message);

		/** @type {string} */
		this.name = "CommentCompilationWarning";
		this.code = "WARN_WEBPACK_COMMENT_COMPILATION";
		/** @type {DependencyLocation} */
		this.loc = loc;
	}
}

makeSerializable(
	CommentCompilationWarning,
	"webpack/lib/errors/CommentCompilationWarning"
);

module.exports = CommentCompilationWarning;
