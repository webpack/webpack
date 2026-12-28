"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	entry: {
		bundle0: {
			import: "./index.js",
			baseUri: "https://base.example.com/app/"
		}
	},
	optimization: { chunkIds: "named" },
	output: {
		publicPath: "/assets/",
		workerPublicPath: "workers/",
		resourceHints: { initial: "none" }
	}
};
