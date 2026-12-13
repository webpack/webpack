"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	// the loader reads webpack internals on purpose
	infrastructureLogging: { level: "none" },
	module: {
		rules: [{ test: /asset\.txt$/, loader: "./buffer-loader", threads: true }]
	},
	plugins: [
		{
			apply(compiler) {
				/** @type {import("webpack").Compiler & { remoteBuffer?: Buffer }} */
				(compiler).remoteBuffer = Buffer.from("remote");
			}
		}
	]
};
