"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /value\.txt$/,
				threads: true,
				use: [{ loader: "./loader", options: { name: "value" } }]
			}
		]
	}
};
