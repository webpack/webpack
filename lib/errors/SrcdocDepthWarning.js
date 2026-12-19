/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const makeSerializable = require("../util/makeSerializable");
const WebpackError = require("./WebpackError");

/**
 * Warning raised when `<iframe srcdoc>` frames nest deeper than webpack follows.
 */
class SrcdocDepthWarning extends WebpackError {
	/**
	 * Builds the message from the limit.
	 * @param {number} limit the most nested frames webpack follows
	 */
	constructor(limit) {
		super(
			`<iframe srcdoc> nested more than ${limit} deep: its markup is left as written, with no URL in it bundled`
		);

		/** @type {string} */
		this.name = "SrcdocDepthWarning";
		this.code = "WARN_WEBPACK_SRCDOC_DEPTH";
	}
}

makeSerializable(SrcdocDepthWarning, "webpack/lib/errors/SrcdocDepthWarning");

module.exports = SrcdocDepthWarning;
