/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when `experiments.threads` is enabled but Node.js has no `worker_threads`.
 */
class WorkerThreadsUnavailableWarning extends WebpackError {
	/**
	 * Builds the message from the running Node.js version.
	 * @param {string} version the Node.js version, as `process.version`
	 */
	constructor(version) {
		super(
			`experiments.threads is enabled, but worker_threads is unavailable in Node.js ${version}; compiler.worker() calls run on the main thread`
		);

		/** @type {string} */
		this.name = "WorkerThreadsUnavailableWarning";
		this.code = "WARN_WEBPACK_WORKER_THREADS_UNAVAILABLE";
	}
}

module.exports = WorkerThreadsUnavailableWarning;
