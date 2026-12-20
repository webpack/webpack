"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	resolve: {
		alias: {
			"node:fs": path.resolve(__dirname, "fs.js")
		}
	},
	plugins: [
		new webpack.experiments.schemes.VirtualUrlPlugin(
			{
				fs: "module.exports = 'fs-virtual';",
				path: "module.exports = 'path-virtual';"
			},
			"node"
		)
	]
};
