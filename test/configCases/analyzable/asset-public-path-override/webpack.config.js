"use strict";

/** @import { Configuration } from "../../../../" */

// `__webpack_require__.p` is what an asset url is read against, so a reassignment the
// runtime settled on is what the literal spells - not the configured public path.

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	output: {
		module: true,
		publicPath: "auto",
		assetModuleFilename: "[name][ext]"
	},
	module: {
		rules: [{ test: /\.txt$/, type: "asset/resource" }]
	}
};
