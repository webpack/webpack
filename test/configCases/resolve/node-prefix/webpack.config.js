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
			"node:os": path.resolve(__dirname, "os.js"),
			"node:test": false,
			"node:events$": path.resolve(__dirname, "events.js"),
			"node:v*": path.resolve(__dirname, "v8.js"),
			"node:crypto": path.resolve(__dirname, "missing.js")
		},
		fallback: {
			"node:path": path.resolve(__dirname, "path.js")
		}
	}
};
