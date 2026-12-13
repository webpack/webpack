"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{ test: /thread\.txt$/, loader: "./loader", threads: true },
			{ test: /main\.txt$/, loader: "./loader" }
		]
	}
};
