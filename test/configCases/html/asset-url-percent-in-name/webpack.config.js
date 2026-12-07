"use strict";

module.exports = {
	target: "web",
	node: { __dirname: false },
	externalsPresets: { node: true },
	entry: {
		main: "./index.js",
		page: "./page.html"
	},
	output: {
		filename: "[name].js",
		publicPath: "auto",
		assetModuleFilename: "[name]%50[ext]"
	},
	experiments: { html: true }
};
