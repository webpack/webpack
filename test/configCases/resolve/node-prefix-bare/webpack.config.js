"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	resolve: {
		alias: {
			"node:fs": path.resolve(__dirname, "fs-shim"),
			"node:path": path.resolve(__dirname, "path.js"),
			"node:url$": path.resolve(__dirname, "url.js"),
			"node:zlib": false,
			"node:stream": false,
			"node:stream/promises": path.resolve(__dirname, "stream-promises.js"),
			tty: path.resolve(__dirname, "tty-bare.js"),
			"node:tty": path.resolve(__dirname, "tty-prefixed.js")
		},
		fallback: {
			"node:events": path.resolve(__dirname, "events.js"),
			"node:querystring": path.resolve(__dirname, "querystring.js")
		},
		byDependency: {
			esm: {
				alias: {
					"node:os": path.resolve(__dirname, "os.js")
				}
			}
		}
	}
};
