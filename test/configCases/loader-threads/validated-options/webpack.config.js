"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /a\.txt$/,
				threads: true,
				use: [{ loader: "./loader", options: { name: "a" } }]
			},
			{
				test: /b\.txt$/,
				threads: true,
				use: [{ loader: "./loader", options: { name: 1 } }]
			}
		]
	}
};
