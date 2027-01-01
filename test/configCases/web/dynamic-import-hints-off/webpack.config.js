"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		chunkFilename: "[name].js",
		cssChunkFilename: "[name].css"
	},
	experiments: {
		css: true
	},
	module: {
		parser: {
			javascript: {
				dynamicImportPrefetch: true,
				dynamicImportPreload: true,
				dynamicImportCssPreload: true,
				dynamicImportFetchPriority: "high"
			}
		}
	},
	optimization: {
		minimize: false
	}
};
