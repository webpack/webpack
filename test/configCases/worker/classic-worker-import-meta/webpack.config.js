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
		parser: { javascript: { classicWorker: "preserve" } },
		rules: [
			{
				test: /preserved\.js$/,
				parser: { importMeta: "preserve-unknown" }
			},
			{
				test: /kept\.js$/,
				parser: { importMeta: { url: false } }
			},
			{
				test: /env\.js$/,
				parser: { importMeta: { env: false } }
			}
		]
	}
};
