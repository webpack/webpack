/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Thrown on the thread when a loader uses its webpack objects in a way that
 * cannot cross threads; the module then builds on the main thread.
 */
class UnsupportedLoaderThreadApiError extends Error {
	/**
	 * @param {string} what what the loader did
	 */
	constructor(what) {
		super(
			`${what} is not supported in a loader thread; the module builds on the main thread instead`
		);
		this.name = "UnsupportedLoaderThreadApiError";
		this.code = "ERR_WEBPACK_UNSUPPORTED_LOADER_THREAD_API";
		/** Read by the main thread after the error crossed the port */
		this.loaderThreadUnsupported = true;
	}
}

module.exports = UnsupportedLoaderThreadApiError;
