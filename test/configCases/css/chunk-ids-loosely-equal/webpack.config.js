"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	experiments: {
		css: true
	},
	optimization: {
		chunkIds: "named",
		splitChunks: {
			cacheGroups: {
				// "0" holds only CSS, so the JS loader is told to skip it alone, and
				// `0 != chunkId` would skip "00" too
				styles: {
					type: "css/auto",
					name: "0",
					chunks: "async",
					enforce: true
				}
			}
		}
	}
};
