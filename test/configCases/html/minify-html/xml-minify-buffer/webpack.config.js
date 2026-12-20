"use strict";

const webpack = require("../../../../../");
const { minifyEmittedAssets } = require("../../../../helpers/minimizerCases");

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	output: { pathinfo: false },
	optimization: {
		minimize: true,
		minimizer: [
			// A Buffer source reaches `xmlMinify` as a Buffer, read as UTF-8.
			minifyEmittedAssets(__dirname, [
				{
					name: "data.xml",
					input: "data.xml",
					source: "buffer",
					minimizer: { minify: webpack.html.xmlMinify }
				}
			])
		]
	}
};
