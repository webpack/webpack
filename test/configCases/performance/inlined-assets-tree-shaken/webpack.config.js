"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		minimize: false
	},
	module: {
		rules: [
			{
				test: /\.svg$/,
				type: "asset/inline"
			}
		]
	},
	performance: {
		hints: "warning",
		inlinedAssets: true
	}
};
