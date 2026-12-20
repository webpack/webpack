"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	devtool: false,
	target: "web",
	mode: "development",
	module: {
		rules: [
			{
				mimetype: "text/css",
				type: "css",
				parser: { exportType: "text" }
			},
			{
				mimetype: "text/plain",
				type: "asset/source"
			}
		]
	},
	experiments: { css: true }
};
