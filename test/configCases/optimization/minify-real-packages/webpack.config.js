"use strict";

const { IgnorePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

const entries = [
	"lodash",
	"lodash-es",
	"dates",
	"react",
	"three",
	"json5",
	"events",
	"tapable",
	"promises",
	"core-js",
	"es5-ext",
	"eta",
	"acorn",
	"css-tree",
	"axios",
	"immutable",
	"rxjs",
	"state",
	"zod",
	"calendar",
	"uuid"
];

/** @type {NonNullable<Configuration["optimization"]>["minimize"][]} */
const presets = [
	false,
	{ javascript: { compress: false, mangle: false } },
	{ javascript: { compress: { passes: 1 }, mangle: false } },
	true
];

/** @type {Configuration[]} */
module.exports = presets.map((minimize, index) => ({
	mode: "production",
	target: "node",
	entry: Object.fromEntries(entries.map((name) => [name, `./${name}.js`])),
	experiments: { futureDefaults: true },
	output: { module: false, filename: `bundle${index}-[name].js` },
	// Moment includes English; the scenarios never load another locale.
	plugins: [
		new IgnorePlugin({
			resourceRegExp: /^\.\/locale$/,
			contextRegExp: /moment$/
		})
	],
	optimization: { minimize, minimizer: ["..."] }
}));
