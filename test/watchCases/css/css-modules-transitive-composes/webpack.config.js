"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	cache: {
		type: "memory"
	},
	output: {
		uniqueName: "app"
	},
	module: {
		generator: {
			"css/module": { localIdentName: "[local]" }
		},
		rules: [{ test: /\.module\.css$/, type: "css/module" }]
	},
	experiments: {
		css: true
	}
};
