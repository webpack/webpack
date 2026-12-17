"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	experiments: {
		lazyCompilation: {
			entries: false,
			// Global and sticky: a match must not leave `lastIndex` behind.
			test: /.*module[AB]\.js$/gy
		}
	}
};
