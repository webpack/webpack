"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	target: ["web", "es2020"],
	node: {
		__dirname: false,
		__filename: false
	},
	output: {
		module: true,
		filename: "[name].js"
	},
	entry: {
		a: "./a",
		main: "./index"
	},
	optimization: {
		concatenateModules: true,
		usedExports: true
	},
	plugins: [
		new webpack.DefinePlugin({
			__MINIFIED__: JSON.stringify(Boolean(process.env.WEBPACK_TEST_MINIMIZE))
		})
	],
	externalsType: "module-import",
	externals: [
		function externals({ request }, callback) {
			if (request === "external2") {
				return callback(null, "node-commonjs external2");
			}
			callback();
		},
		{
			external0: "external0",
			external1: "external1",
			external3: "external3",
			fs: "commonjs fs",
			path: "commonjs path"
		}
	]
};
