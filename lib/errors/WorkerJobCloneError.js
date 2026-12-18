/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

/**
 * A call whose arguments could not be structured-cloned before reaching a thread.
 */
class WorkerJobCloneError extends Error {
	/**
	 * @param {string} message error message
	 * @param {ErrorOptions=} options error options
	 */
	constructor(message, options) {
		super(message, options);
		this.name = "WorkerJobCloneError";
		this.code = "ERR_WEBPACK_WORKER_JOB_CLONE";
	}
}

module.exports = WorkerJobCloneError;
