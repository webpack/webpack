"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	plugins: [
		new webpack.DllReferencePlugin({
			scope: "dll",
			manifest: path.join(srcPath, "manifest.json")
		})
	]
});
