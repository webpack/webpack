"use strict";

/** @type {import("../../../../").Configuration} */
const base = {
	mode: "production",
	target: "node",
	optimization: {
		concatenateModules: true,
		minimize: false
	}
};

/** @type {import("../../../../").Configuration[]} */
module.exports = [
	base,
	{ ...base, optimization: { ...base.optimization, usedExports: false } },
	{
		...base,
		output: {
			environment: {
				arrowFunction: false,
				const: false
			}
		}
	},
	{
		...base,
		output: { module: true },
		externalsType: "module",
		externals: { fs: "module fs" }
	}
];
