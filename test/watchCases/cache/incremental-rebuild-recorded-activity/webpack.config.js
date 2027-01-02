"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]y\.js$/, sideEffects: false }]
	},
	optimization: { usedExports: true, innerGraph: true, sideEffects: true }
};
