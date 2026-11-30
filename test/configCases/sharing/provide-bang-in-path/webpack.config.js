"use strict";

const path = require("path");
const { ProvideSharedPlugin } = require("../../../../").sharing;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			lib: path.resolve(__dirname, "x!y/lib")
		}
	},
	plugins: [
		new ProvideSharedPlugin({
			provides: ["lib"]
		})
	]
};
