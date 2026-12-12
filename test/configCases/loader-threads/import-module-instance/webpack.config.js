"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// the fallback to the main thread is reported on purpose
	infrastructureLogging: { level: "none" },
	module: {
		rules: [
			{ test: /bytes\.txt$/, loader: "./bytes-loader", threads: true },
			{ test: /point\.txt$/, loader: "./point-loader", threads: true }
		]
	}
};
