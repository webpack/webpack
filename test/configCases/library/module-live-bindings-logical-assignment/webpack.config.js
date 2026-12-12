"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } }
	},
	output: { module: true, filename: "[name].mjs" },
	externalsType: "module",
	externals: { "./library.mjs": "./library.mjs" },
	plugins: [
		new webpack.DefinePlugin({
			// the test run's default minimizer drops a name only an object key gives
			KEEPS_NAMES: JSON.stringify(!process.env.WEBPACK_TEST_MINIMIZE)
		})
	],
	optimization: { concatenateModules: false }
};
