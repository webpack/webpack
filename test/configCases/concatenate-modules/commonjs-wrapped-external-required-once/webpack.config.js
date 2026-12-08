"use strict";

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	{
		mode: "production",
		optimization: {
			concatenateModules: true,
			minimize: false
		}
	},
	{
		mode: "production",
		output: {
			// the accessor falls back to `var` and a plain function
			environment: { arrowFunction: false, const: false, let: false }
		},
		optimization: {
			concatenateModules: true,
			minimize: false
		}
	}
];
