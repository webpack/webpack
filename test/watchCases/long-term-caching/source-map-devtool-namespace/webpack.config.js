"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	devtool: "source-map",
	entry: { alpha: "./alpha.js", beta: "./beta.js" },
	output: { filename: "[name].js", devtoolNamespace: "library-[name]" }
};
