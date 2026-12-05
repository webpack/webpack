"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const base = {
	target: "web",
	mode: "development",
	devtool: false,
	node: { __dirname: false },
	module: {
		rules: [
			{
				test: /\.link\.css$/,
				type: "css/auto",
				parser: { exportType: "link" }
			},
			{
				test: /\.text\.css$/,
				type: "css/auto",
				parser: { exportType: "text" }
			},
			{
				test: /\.css-style-sheet\.css$/,
				type: "css/auto",
				parser: { exportType: "css-style-sheet" }
			},
			{
				test: /\.style\.css$/,
				type: "css/auto",
				parser: { exportType: "style" }
			}
		]
	},
	experiments: {
		css: true
	}
};

/** @type {Configuration[]} */
module.exports = [
	{ ...base, entry: "./index.js" },
	{ ...base, entry: "./remote.js" },
	{ ...base, entry: "./order.js" },
	{ ...base, entry: "./layered.js" },
	{ ...base, entry: "./barrier.js" }
];
