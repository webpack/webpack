"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			// No `threads`: off by default
			{ test: /\.txt$/, use: ["./loader"] },
			// A later matching rule opts in
			{ test: /b\.txt$/, threads: true }
		]
	}
};
