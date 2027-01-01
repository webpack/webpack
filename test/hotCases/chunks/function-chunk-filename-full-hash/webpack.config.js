"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	output: {
		chunkFilename: ({ chunk, hash }) =>
			`${/** @type {{ id: string }} */ (chunk).id}.${hash}.js`
	}
};
