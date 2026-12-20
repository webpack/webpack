/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised for an item added to or waited on in a stopped queue.
 */
class QueueStoppedError extends WebpackError {
	/**
	 * Creates the error.
	 */
	constructor() {
		super("Queue was stopped");

		/** @type {string} */
		this.name = "QueueStoppedError";
		this.code = "ERR_WEBPACK_QUEUE_STOPPED";
	}
}

makeSerializable(QueueStoppedError, "webpack/lib/errors/QueueStoppedError");

module.exports = QueueStoppedError;
