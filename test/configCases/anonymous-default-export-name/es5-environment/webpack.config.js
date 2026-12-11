"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.DefinePlugin({
			// the test run's default minimizer drops a name only an object key gives
			KEEPS_NAMES: JSON.stringify(!process.env.WEBPACK_TEST_MINIMIZE)
		})
	],
	mode: "development",
	devtool: false,
	output: {
		environment: {
			module: false,
			const: false,
			arrowFunction: false,
			bigIntLiteral: false,
			destructuring: false,
			dynamicImport: false,
			forOf: false
		}
	}
};
