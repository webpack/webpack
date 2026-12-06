/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

/** @import { PreparedTransfer } from "./transfer.js" */

/**
 * Prepares an internally owned result only at the actual thread send boundary.
 * @template T
 */
class DeferredTransferResult {
	/**
	 * @param {T} value the unmodified inline result
	 * @param {(value: T) => PreparedTransfer<T>} prepare the synchronous send preparation
	 */
	constructor(value, prepare) {
		this.value = value;
		this.prepare = prepare;
	}
}

module.exports = DeferredTransferResult;
