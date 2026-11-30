"use strict";

const path = require("path");
const { ManifestPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{
				resource: path.resolve(__dirname, "main.js"),
				type: "asset/resource",
				generator: { filename: "asset.js" }
			}
		]
	},
	plugins: [new ManifestPlugin({})]
};
