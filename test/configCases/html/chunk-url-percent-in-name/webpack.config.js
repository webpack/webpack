"use strict";

module.exports = {
	target: "web",
	node: { __dirname: false },
	externalsPresets: { node: true },
	entry: {
		main: "./index.js",
		page: "./page.html",
		"inlined-page": "./inlined.html",
		client: "./client.js"
	},
	output: {
		filename: "[name]%50.js",
		chunkFilename: "[name]%50.js",
		cssChunkFilename: "[name]%50.css",
		htmlFilename: "[name]%50.html",
		resourceHints: true
	},
	module: {
		parser: {
			html: {
				sources: ["...", { tag: "a", attribute: "href", type: "html" }]
			}
		}
	},
	optimization: {
		chunkIds: "named",
		runtimeChunk: "single",
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /shared\.(js|css)$/,
					name: "shared",
					chunks: "all",
					enforce: true
				}
			}
		}
	},
	experiments: {
		html: true
	}
};
