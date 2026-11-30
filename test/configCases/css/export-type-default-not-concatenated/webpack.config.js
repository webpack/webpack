"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	devtool: false,
	optimization: {
		minimize: false,
		chunkIds: "named"
	},
	module: {
		rules: [
			{
				test: /sheet\.css$/,
				type: "css/auto",
				parser: { exportType: "css-style-sheet" }
			},
			{
				test: /sheet-default-object\.css$/,
				type: "css/auto",
				parser: { exportType: "css-style-sheet", namedExports: false }
			},
			{
				test: /text\.css$/,
				type: "css/auto",
				parser: { exportType: "text" }
			},
			{
				test: /text-default-object\.css$/,
				type: "css/auto",
				parser: { exportType: "text", namedExports: false }
			}
		]
	},
	experiments: {
		css: true
	}
};
