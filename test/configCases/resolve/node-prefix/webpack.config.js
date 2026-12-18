"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	resolve: {
		alias: {
			"node:fs": false,
			"node:os": path.resolve(__dirname, "os.js")
		},
		fallback: {
			"node:path": path.resolve(__dirname, "path.js")
		}
	}
};
