"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "web",
	resolve: {
		alias: [
			{ name: "node:path", alias: path.resolve(__dirname, "path.js") },
			{
				name: "node:url",
				alias: path.resolve(__dirname, "url.js"),
				onlyModule: true
			},
			{ name: "tty", alias: path.resolve(__dirname, "tty-bare.js") },
			{ name: "node:tty", alias: path.resolve(__dirname, "tty-prefixed.js") },
			{ name: "node:events", alias: false },
			{ name: "node:util", alias: "util" },
			{
				name: "node:util/types",
				alias: path.resolve(__dirname, "util-types.js")
			},
			{ name: "node:not-a-built-in", alias: false }
		]
	}
};
