/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { EntryOptions } from "../graph/Entrypoint.js" */

/**
 * Error raised when an entry is added again with a different value for one of its options.
 */
class ConflictingEntryOptionError extends WebpackError {
	/**
	 * Builds the message from the option and both of its values.
	 * @param {keyof EntryOptions} key the option
	 * @param {EntryOptions[keyof EntryOptions]} existing the value the entry already has
	 * @param {EntryOptions[keyof EntryOptions]} value the value added
	 */
	constructor(key, existing, value) {
		super(`Conflicting entry option ${key} = ${existing} vs ${value}`);

		/** @type {string} */
		this.name = "ConflictingEntryOptionError";
		this.code = "ERR_WEBPACK_CONFLICTING_ENTRY_OPTION";
	}
}

module.exports = ConflictingEntryOptionError;
