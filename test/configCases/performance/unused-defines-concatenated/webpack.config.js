"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	performance: {
		hints: "warning",
		unusedConfig: true
	},
	optimization: {
		concatenateModules: true,
		usedExports: true,
		providedExports: true
	},
	plugins: [
		new DefinePlugin({
			ROOT_FLAG: JSON.stringify("root"),
			INNER_FLAG: JSON.stringify("inner"),
			UNUSED_FLAG: JSON.stringify(false)
		})
	]
};
