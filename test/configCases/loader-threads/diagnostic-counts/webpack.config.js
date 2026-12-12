"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// the loader reads webpack internals on purpose
	infrastructureLogging: { level: "none" },
	module: {
		rules: [{ test: /target\.txt$/, loader: "./loader", threads: true }]
	}
};
