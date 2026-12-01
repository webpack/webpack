"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		module: false,
		filename: "bundle0.js",
		chunkFilename: "[name].js"
	},
	experiments: {
		futureDefaults: true
	},
	optimization: {
		chunkIds: "named"
	}
};
