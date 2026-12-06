/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

/** @import { PreparedTransfer } from "./transfer.js" */

/** @type {WeakSet<EXPECTED_OBJECT>} */
const instances = new WeakSet();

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
		instances.add(this);
	}

	/**
	 * Recognizes internal results without inspecting user objects or their prototypes.
	 * @param {unknown} value the method's result
	 * @returns {value is DeferredTransferResult<unknown>} whether it was prepared for deferred transfer
	 */
	static is(value) {
		return value !== null && typeof value === "object" && instances.has(value);
	}
}

module.exports = DeferredTransferResult;
