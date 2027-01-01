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
				urlHints: [
					{ test: /\/off\.woff2$/, preload: false },
					{
						test: /prefetched\.woff2$/,
						preload: false,
						prefetch: true,
						fetchPriority: "low"
					}
				]
			},
			javascript: {
				urlHints: [
					{ test: /\.png$/, prefetch: true, fetchPriority: "high" },
					{ test: /cleared\.png$/, prefetch: false },
					{ test: /\/plain\.png$/, fetchPriority: false }
				]
			}
		},
		rules: [
			{
				test: /\.(woff2|png)$/,
				type: "asset/resource"
			}
		]
	}
};
