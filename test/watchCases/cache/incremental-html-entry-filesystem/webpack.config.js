"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "filesystem" },
	target: "web",
	node: {
		__dirname: false
	},
	module: {
		generator: {
			html: {
				extract: true
			}
		}
	},
	experiments: {
		html: true
	},
	optimization: {
		chunkIds: "named"
	}
};
