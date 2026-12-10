"use strict";

const minifiedFlag = require("../_helpers/minifiedFlag");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [minifiedFlag()],
	target: "node14",
	mode: "development",
	devtool: false,
	optimization: {
		chunkIds: "named"
	},
	output: {
		module: true,
		// A static workerPublicPath (here resolving locally) keeps the URL analyzable.
		workerPublicPath: "./"
	}
};
