"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// The fallback warns once; the cache runs collect it for infrastructure-log.js
	infrastructureLogging: { level: "none" },
	module: {
		rules: [{ test: /\.txt$/, use: ["./loader"], threads: true }]
	}
};
