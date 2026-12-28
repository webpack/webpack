"use strict";

/** @import { Configuration } from "../../../../../" */

/** @type {[string, string, NonNullable<Configuration["optimization"]>["minimize"]][]} */
const builds = [
	["ie-9", "browserslist:ie 9", true],
	["safari-9", "browserslist:safari 9", true],
	["safari-10", "browserslist:safari 10", true],
	["safari-13", "browserslist:safari 13", true],
	["safari-14", "browserslist:safari 14", true],
	// What the caller states about the built-ins wins over the target.
	[
		"ecma",
		"browserslist:safari 13",
		{ javascript: { compress: { ecma: 2020 } } }
	],
	[
		"builtins-ecma",
		"browserslist:safari 13",
		{ javascript: { compress: { builtins_ecma: 2020 } } }
	],
	[
		"builtins-ecma-camel-case",
		"browserslist:safari 13",
		{ javascript: { compress: { builtinsEcma: 2020 } } }
	],
	[
		"compress-true",
		"browserslist:safari 13",
		{ javascript: { compress: true } }
	],
	["no-compress", "browserslist:safari 13", { javascript: { compress: false } }]
];

/** @type {Configuration[]} */
module.exports = builds.map(([name, target, minimize]) => ({
	name,
	mode: "production",
	target,
	output: { filename: `${name}.js` },
	optimization: { minimizer: ["..."], minimize }
}));
