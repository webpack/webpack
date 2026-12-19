/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a page asks for a name another page already holds.
 */
class PageNameConflictError extends WebpackError {
	/**
	 * Builds the message from the name and both claimants.
	 * @param {string} name the contested name
	 * @param {string} request what asked for it
	 * @param {string} taken what holds it
	 */
	constructor(name, request, taken) {
		super(
			`The name "${name}" is asked for by ${request} and is already taken by ${taken}. A page is emitted as its name, so give one of them another.`
		);

		/** @type {string} */
		this.name = "PageNameConflictError";
		this.code = "ERR_WEBPACK_PAGE_NAME_CONFLICT";
	}
}

module.exports = PageNameConflictError;
