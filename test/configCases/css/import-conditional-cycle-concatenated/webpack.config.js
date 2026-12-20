"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	devtool: false,
	module: {
		rules: [{ test: /\.css$/, type: "css", parser: { exportType: "style" } }]
	},
	optimization: { concatenateModules: true, minimize: false },
	experiments: { css: true }
};
