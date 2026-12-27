"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	// an empty read-only cache that keeps nothing in memory restores no module
	cache: {
		type: "filesystem",
		readonly: true,
		maxMemoryGenerations: 0
	},
	output: { filename: "[name].js" }
};
