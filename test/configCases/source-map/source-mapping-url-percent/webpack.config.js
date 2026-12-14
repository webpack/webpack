"use strict";

const webpack = require("../../../../");

module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	node: { __dirname: false },
	externalsPresets: { node: true },
	entry: {
		main: "./index.js",
		cdn: {
			import: "./cdn.js",
			filename: "sub%50/cdn%50.js?a*/b"
		}
	},
	output: {
		filename: "sub%50/[name]%50.js",
		cssFilename: "sub%50/[name]%50.css"
	},
	experiments: {
		css: true
	},
	plugins: [
		new webpack.SourceMapDevToolPlugin({
			include: /main%50\.(js|css)$/,
			filename: "maps%50/[file].map"
		}),
		new webpack.SourceMapDevToolPlugin({
			include: /cdn%50\.js/,
			filename: "[file].map[query]",
			publicPath: "https://cdn.example.com/my%20app/"
		})
	]
};
