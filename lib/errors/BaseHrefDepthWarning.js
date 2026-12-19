/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised when `<base href>` descends more directories than webpack follows.
 */
class BaseHrefDepthWarning extends WebpackError {
	/**
	 * Builds the message from the depth and the limit.
	 * @param {number} depth the directories the base descends
	 * @param {number} limit the most directories webpack follows
	 */
	constructor(depth, limit) {
		super(
			`<base href> descends ${depth} directories, more than the ${limit} webpack follows: relative URLs under it are left as written, and emitted ones are not prefixed with "../" for it`
		);

		/** @type {string} */
		this.name = "BaseHrefDepthWarning";
		this.code = "WARN_WEBPACK_BASE_HREF_DEPTH";
	}
}

makeSerializable(
	BaseHrefDepthWarning,
	"webpack/lib/errors/BaseHrefDepthWarning"
);

module.exports = BaseHrefDepthWarning;
