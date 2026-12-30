/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `tty`, for a program that asks whether it writes to a terminal.
 */

const { IS_TERMINAL, askList } = require("./system");

module.exports = {
	isatty: (/** @type {unknown} */ descriptor) =>
		(descriptor === 1 || descriptor === 2) &&
		askList(IS_TERMINAL, `${descriptor}`)[0] === "1"
};
