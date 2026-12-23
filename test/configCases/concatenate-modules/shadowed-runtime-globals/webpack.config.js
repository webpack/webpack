"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	"./imported.js",
	"./declared.js",
	"./browser.js",
	["./first.js", "./second.js"]
].map((entry, index) => ({
	mode: "production",
	target: "web",
	entry,
	output: {
		chunkFilename: `${index}.[id].js`
	},
	optimization: {
		minimize: false
	}
}));
