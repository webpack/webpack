"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			m$: path.resolve(__dirname, "x!y/m.js")
		}
	},
	node: {
		__filename: true,
		__dirname: true
	}
};
