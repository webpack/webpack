"use strict";

const NAMES = require("./names");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// the fallback to the main thread is reported on purpose
	infrastructureLogging: { level: "none" },
	module: {
		rules: [
			{ test: /kept\.txt$/, loader: "./kept-loader", threads: true },
			...NAMES.map((name) => ({
				test: /changed\.txt$/,
				resourceQuery: `?${name}`,
				loader: `./loaders/${name}`,
				threads: true
			}))
		]
	}
};
