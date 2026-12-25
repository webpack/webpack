"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: {
		mangleExports: "deterministic",
		usedExports: true,
		providedExports: true,
		concatenateModules: false
	}
};
