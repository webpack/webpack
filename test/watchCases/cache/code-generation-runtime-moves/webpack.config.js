"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node",
	cache: {
		type: "memory"
	},
	entry: {
		first: "./first.js",
		second: "./second.js"
	},
	output: {
		filename: "[name].js"
	}
};
