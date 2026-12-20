"use strict";

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	infrastructureLogging: { level: "none" },
	module: {
		rules: [
			{
				test: /descriptor\.txt$/,
				loader: "./descriptor-loader",
				threads: true
			},
			{ test: /cycle\.txt$/, loader: "./cycle-loader", threads: true },
			{ test: /symbol\.txt$/, loader: "./symbol-loader", threads: true }
		]
	},
	plugins: [
		{
			apply(compiler) {
				Object.defineProperty(compiler, "remoteSymbol", {
					value: Symbol("remote")
				});
			}
		}
	]
};
