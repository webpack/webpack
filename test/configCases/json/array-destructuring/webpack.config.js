"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	optimization: {
		minimize: false
	},
	node: {
		__dirname: false,
		__filename: false
	}
};
