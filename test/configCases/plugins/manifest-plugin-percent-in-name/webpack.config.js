"use strict";

const { ManifestPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		filename: "bundle%50.js",
		publicPath: "/cdn/"
	},
	plugins: [new ManifestPlugin({ filename: "manifest.json" })]
};
