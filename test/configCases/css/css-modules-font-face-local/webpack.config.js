"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	node: { __dirname: false, __filename: false },
	module: {
		rules: [
			{ test: /\.module\.css$/, type: "css/module" },
			{ test: /\.woff2$/, type: "asset/resource" }
		]
	},
	experiments: { css: true }
};
