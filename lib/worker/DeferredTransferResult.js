/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

/** @import { CloneableValue, WorkerResult } from "./protocol.js" */
/** @import { PreparedTransfer } from "./transfer.js" */

/**
 * A deferred result of any value type, by the members `WorkerChild` reads.
 * @typedef {object} DeferredTransfer
 * @property {CloneableValue} value the unmodified inline result
 * @property {(value: never) => PreparedTransfer<CloneableValue>} prepare the synchronous send preparation
 */

/**
 * Every object a worker method can return: what `is` tests for membership.
 * @typedef {Exclude<WorkerResult, null | undefined | boolean | number | bigint | string>} WorkerResultObject
 */

/** @type {WeakSet<DeferredTransfer | WorkerResultObject>} */
const instances = new WeakSet();

/**
 * Prepares an internally owned result only at the actual thread send boundary.
 * @template {CloneableValue} T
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
	 * @param {WorkerResult} value the method's result
	 * @returns {value is DeferredTransferResult<CloneableValue>} whether it was prepared for deferred transfer
	 */
	static is(value) {
		return value !== null && typeof value === "object" && instances.has(value);
	}
}

module.exports = DeferredTransferResult;
