"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {[string, string | string[]][]} */
const entries = [
	["web", "./imported.js"],
	["web", "./declared.js"],
	["web", "./browser.js"],
	["web", ["./first.js", "./second.js"]],
	["node", "./node.js"],
	["async-node", "./node.js"]
];

/** @type {Configuration[]} */
module.exports = entries.map(([target, entry], index) => ({
	mode: "production",
	target,
	entry,
	output: {
		chunkFilename: `${index}.[id].js`
	},
	optimization: {
		minimize: false
	}
}));
