"use strict";

const NAMES = [
	"point",
	"bytes",
	"nested",
	"registry",
	"bag",
	"coded",
	"hidden",
	"caused",
	"custom",
	"pattern",
	"empty",
	"list",
	"getter"
];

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
