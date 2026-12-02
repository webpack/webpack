"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		'a"b': "./index.js"
	},
	output: {
		filename: "bundle0.js",
		library: {
			name: ["Library", "[name]"],
			type: "umd"
		}
	},
	externals: {
		external: "external-[name]",
		partial: { commonjs: "partial-[name]", commonjs2: "partial-[name]" }
	},
	node: {
		__filename: false
	}
};
