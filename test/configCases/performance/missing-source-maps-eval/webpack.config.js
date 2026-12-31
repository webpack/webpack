"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

const use = path.resolve(__dirname, "losing-loader.js");

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	externalsPresets: {
		node: true
	},
	devtool: "eval-source-map",
	node: {
		__dirname: false
	},
	output: {
		assetModuleFilename: "[name][ext]"
	},
	experiments: {
		css: true
	},
	module: {
		rules: [
			{ test: /lost\.js$/, use },
			{ test: /text-imported\.css$/, use },
			{
				test: /text(?:-imported)?\.css$/,
				type: "css",
				parser: { exportType: "text" }
			},
			{ test: /linked\.css$/, type: "css", use },
			{
				test: /emitted\.css$/,
				type: "asset/resource",
				generator: { binary: false },
				use
			}
		]
	},
	performance: {
		hints: "warning",
		sourceMaps: true
	}
};
