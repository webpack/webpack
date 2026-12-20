/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Error raised when `waitFor` is called for a queue item that never started.
 */
class QueueItemNotStartedError extends WebpackError {
	/**
	 * Creates the error.
	 */
	constructor() {
		super("waitFor can only be called for an already started item");

		/** @type {string} */
		this.name = "QueueItemNotStartedError";
		this.code = "ERR_WEBPACK_QUEUE_ITEM_NOT_STARTED";
	}
}

makeSerializable(
	QueueItemNotStartedError,
	"webpack/lib/errors/QueueItemNotStartedError"
);

module.exports = QueueItemNotStartedError;
