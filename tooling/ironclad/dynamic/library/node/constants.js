/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `constants`: those of `os` and `fs` together.
 */

const { constants } = require("./os");

module.exports = {
	...constants.errno,
	...constants.priority,
	...constants.signals,
	...require("./fs-constants")
};
