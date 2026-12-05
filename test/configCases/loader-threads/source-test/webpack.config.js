"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			// a thread cannot run the main thread's sourceTest function
			{
				test: /tested\.js$/,
				use: [{ loader: "./loader", sourceTest: () => true }],
				threads: true
			}
		]
	}
};
