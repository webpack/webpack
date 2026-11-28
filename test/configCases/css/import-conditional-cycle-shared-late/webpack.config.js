"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	devtool: false,
	entry: {
		main: "./index.js",
		a: "./a.css",
		c: "./c.css"
	},
	output: { filename: "[name].js" },
	node: { __dirname: false },
	module: {
		rules: [{ test: /c\.css$/, use: [require.resolve("./delay-loader")] }]
	},
	experiments: { css: true }
};
