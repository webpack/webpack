"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	experiments: {
		css: true
	},
	output: {
		assetModuleFilename: "[name][ext]",
		publicPath: "https://example.com/public/"
	},
	module: {
		parser: {
			css: {
				fontPreload: true,
				// A matching rule with `preload: false` must switch the seeded
				// font preload off again.
				urlHints: [{ test: /off\.woff2$/, preload: false }]
			}
		},
		rules: [
			{
				test: /\.woff2$/,
				type: "asset/resource"
			}
		]
	}
};
