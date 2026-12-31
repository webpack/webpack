"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// Chunks load with `import()`, but the output is no module, so nothing fills a stand-in
// and the loader has to spell its public path at runtime.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	output: {
		module: false,
		chunkFormat: "module",
		chunkLoading: "import",
		chunkFilename: "[name].mjs",
		publicPath: "assets/"
	},
	optimization: { chunkIds: "named" },
	plugins: [new webpack.HotModuleReplacementPlugin()]
};
