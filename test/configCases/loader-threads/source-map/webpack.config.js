"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	devtool: "source-map",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{ test: /value\.js$/, extractSourceMap: true, threads: true },
			// a module without loaders builds on the main thread
			{
				test: /invalid\.js$/,
				loader: "./loader",
				extractSourceMap: true,
				threads: true
			}
		]
	}
};
