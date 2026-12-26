"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	// without a cache, a fresh graph runs the loader and its child again
	cache: false,
	output: { filename: "[name].js" }
};
