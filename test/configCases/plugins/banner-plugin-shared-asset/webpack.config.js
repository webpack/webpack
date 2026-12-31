"use strict";

const { BannerPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	entry: {
		bundle0: { import: "./index.js", filename: "bundle0.js" },
		hello: "./cli.js",
		greet: "./cli.js"
	},
	output: { filename: "[contenthash].js" },
	plugins: [
		new BannerPlugin({
			exclude: "bundle0.js",
			banner: "#!/usr/bin/env node",
			raw: true
		}),
		new BannerPlugin({
			exclude: "bundle0.js",
			banner: 'console.log("[name]");',
			raw: true,
			footer: true
		})
	]
};
