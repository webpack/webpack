"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	output: {
		filename: "[name].js",
		environment: {
			nodePrefixForCoreModules: false
		}
	},
	optimization: {
		emitOnErrors: true
	}
};
