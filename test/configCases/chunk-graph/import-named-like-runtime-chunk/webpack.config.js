"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		filename: "[name].js"
	},
	optimization: {
		emitOnErrors: true,
		runtimeChunk: "single"
	}
};
