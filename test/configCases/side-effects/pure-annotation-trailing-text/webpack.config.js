"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		concatenateModules: false,
		minimize: false,
		moduleIds: "named"
	}
};
