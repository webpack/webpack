"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	devtool: false,
	output: {
		module: true
	},
	optimization: {
		chunkIds: "named"
	},
	module: {
		rules: [
			{
				test: /preserved\.js$/,
				parser: { importMeta: "preserve-unknown" }
			},
			{
				test: /kept\.js$/,
				parser: { importMeta: { url: false } }
			}
		]
	}
};
