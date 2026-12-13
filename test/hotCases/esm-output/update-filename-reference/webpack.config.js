"use strict";

/** @import { Configuration } from "../../../../types.d.ts" */

// A URL reads `%41` as `A` and a file path keeps `?` and `#`, so each loader must
// reach the emitted update files its own way.
/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		hotUpdateChunkFilename: "hot%41 d/[id].[fullhash].hot-update.mjs?v=1",
		hotUpdateMainFilename: "hot%41 d/[runtime].[fullhash].hot-update.json.mjs#m"
	}
};
