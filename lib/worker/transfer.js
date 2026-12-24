/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { types } = require("util");

const TRANSFER_RESULT = "webpack.worker.transfer";

/** @import { CloneableValue, WorkerResult } from "./protocol.js" */

/**
 * @template T
 * @typedef {object} PreparedTransfer
 * @property {T} value the message value
 * @property {readonly ArrayBuffer[]} transferList the buffers surrendered by its sender
 */

/**
 * Takes a list snapshot before validating it, without copying its buffers.
 * @param {CloneableValue | readonly (ArrayBuffer | SharedArrayBuffer)[]} transferList the caller's list, checked here because a JavaScript caller can hand any value
 * @returns {readonly ArrayBuffer[]} the immutable snapshot
 */
const snapshotTransferList = (transferList) => {
	if (!Array.isArray(transferList)) {
		throw new TypeError("'transferList' must be an array of ArrayBuffers");
	}
	/** @type {(CloneableValue | SharedArrayBuffer)[]} */
	const entries = [...transferList];
	/** @type {ArrayBuffer[]} */
	const snapshot = [];
	/** @type {Set<ArrayBuffer>} */
	const seen = new Set();
	for (const buffer of entries) {
		if (!types.isArrayBuffer(buffer)) {
			throw new TypeError("'transferList' only accepts ordinary ArrayBuffers");
		}
		if (seen.has(buffer)) {
			throw new TypeError("'transferList' must not contain duplicate buffers");
		}
		seen.add(buffer);
		snapshot.push(buffer);
	}
	return Object.freeze(snapshot);
};

/**
 * A top-level worker result carrying an explicit ownership transfer request.
 * @template T
 */
class TransferResult {
	/**
	 * @param {T} value the result
	 * @param {readonly ArrayBuffer[]} transferList the caller's list
	 */
	constructor(value, transferList) {
		/** @readonly */
		this.value = value;
		/** @readonly */
		this.transferList = snapshotTransferList(transferList);
		/**
		 * @public
		 * @readonly
		 * @type {1}
		 */
		// The key is `TRANSFER_RESULT` spelled out: TypeScript 7 declares no property from a computed one
		this["webpack.worker.transfer"] = 1;
		// A nested wrapper loses its intent when structured cloning copies its payload.
		Object.defineProperty(this, TRANSFER_RESULT, { enumerable: false });
	}
}

/**
 * Surrenders the listed buffers when returning a worker result; inline execution does not detach them.
 * @template T
 * @param {T} value the result the caller receives
 * @param {readonly ArrayBuffer[]} transferList ordinary ArrayBuffers the sender must stop using, including their aliases
 * @returns {TransferResult<T>} the top-level result to return from the worker method
 * @since 5.114.0
 * @experimental webpack.worker.transfer; unstable API
 */
const transfer = (value, transferList) =>
	new TransferResult(value, transferList);

/**
 * Recognizes the public protocol across webpack copies without invoking accessors.
 * @param {WorkerResult} result the method's result
 * @returns {PreparedTransfer<CloneableValue> | undefined} its transfer request, if any
 */
const readTransferResult = (result) => {
	if (result === null || typeof result !== "object" || types.isProxy(result)) {
		return;
	}
	const version = Object.getOwnPropertyDescriptor(result, TRANSFER_RESULT);
	if (version === undefined) return;
	const value = Object.getOwnPropertyDescriptor(result, "value");
	const list = Object.getOwnPropertyDescriptor(result, "transferList");
	if (
		!("value" in version) ||
		version.value !== 1 ||
		value === undefined ||
		!("value" in value) ||
		list === undefined ||
		!("value" in list)
	) {
		throw new TypeError("Invalid webpack worker transfer result protocol");
	}
	return {
		value: value.value,
		transferList: snapshotTransferList(list.value)
	};
};

module.exports.TransferResult = TransferResult;
module.exports.readTransferResult = readTransferResult;
module.exports.snapshotTransferList = snapshotTransferList;
module.exports.transfer = transfer;
