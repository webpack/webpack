"use strict";

/** @import { Configuration } from "../../../../" */

// The runtime cannot call this function, so only a baked name reaches the chunk.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		chunkFormat: "module",
		chunkFilename: ({ chunk, hash }) =>
			`${/** @type {{ id: string }} */ (chunk).id}.${hash}.mjs`
	}
};
