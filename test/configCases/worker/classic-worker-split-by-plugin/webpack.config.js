"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		module: true,
		filename: "[name].mjs"
	},
	optimization: {
		emitOnErrors: true
	},
	plugins: [
		// splits outside `splitChunks`, which leaves a classic worker whole
		new webpack.optimize.AggressiveSplittingPlugin({ minSize: 0, maxSize: 1 })
	]
};
