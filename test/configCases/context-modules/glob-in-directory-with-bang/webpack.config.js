"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	resolve: {
		alias: {
			"glob-importer$": path.resolve(__dirname, "x!y/importer.js")
		}
	}
};
