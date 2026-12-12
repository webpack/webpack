"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

// A worker whose `workerChunkLoading` is `import` uses the same ESM chunk loader as
// the main graph, so a dynamic import inside it stays analyzable.

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	target: "node14",
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	output: {
		module: true,
		chunkFilename: "[name].mjs",
		publicPath: "auto"
	}
};
