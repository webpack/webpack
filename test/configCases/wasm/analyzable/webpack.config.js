"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	optimization: {
		chunkIds: "named"
	},
	module: {
		rules: [
			{
				test: /\.wat$/,
				loader: "wast-loader",
				type: "webassembly/async"
			}
		]
	},
	output: {
		module: true,
		publicPath: "auto"
	},
	plugins: [
		new webpack.DefinePlugin({
			__MINIFIED__: JSON.stringify(Boolean(process.env.WEBPACK_TEST_MINIMIZE))
		})
	],
	experiments: {
		asyncWebAssembly: true
	}
};
