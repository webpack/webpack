"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(realContentHash: boolean) => Configuration} */
const hashed = (realContentHash) => ({
	target: "node",
	entry: {
		page: "./page.html",
		plain: "./plain.html"
	},
	output: {
		filename: `${realContentHash}-[name].js`,
		htmlFilename: `${realContentHash}-[name].[contenthash].html`
	},
	optimization: { realContentHash },
	experiments: { html: true }
});

/** @type {Configuration[]} */
module.exports = [
	{
		target: "node",
		entry: {
			bundle0: "./index.js",
			page: "./page.html"
		},
		output: {
			filename: "[name].js"
		},
		experiments: { html: true }
	},
	hashed(true),
	hashed(false)
];
