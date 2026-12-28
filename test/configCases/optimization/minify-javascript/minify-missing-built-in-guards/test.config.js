"use strict";

const fs = require("fs");
const path = require("path");

const ALL = ["Array", "BigInt", "BigInt64Array", "Proxy", "Uint8Array"];
/** @type {Record<string, string[]>} the guards each build keeps, by its name */
const KEPT = {
	"ie-9": ["BigInt", "BigInt64Array", "Proxy", "Uint8Array"],
	"safari-9": ["BigInt", "BigInt64Array", "Proxy", "Uint8Array"],
	"safari-10": ["BigInt", "BigInt64Array"],
	"safari-13": ["BigInt", "BigInt64Array"],
	"safari-14": ["BigInt64Array"],
	"chrome-67": ["BigInt", "BigInt64Array"],
	ecma: ["BigInt64Array"],
	"ecma-5": ["BigInt", "BigInt64Array", "Proxy", "Uint8Array"],
	"builtins-ecma": ["BigInt64Array"],
	"builtins-ecma-camel-case": ["BigInt64Array"],
	"own-plugin-ie-9": ["BigInt", "BigInt64Array", "Proxy", "Uint8Array"],
	"own-plugin-safari-9": ["BigInt", "BigInt64Array", "Proxy", "Uint8Array"],
	"own-plugin-safari-13": ["BigInt", "BigInt64Array"],
	"own-plugin-builtins-ecma": ["BigInt64Array"],
	"compress-true": ["BigInt", "BigInt64Array"],
	"no-compress": ALL
};

module.exports = {
	findBundle(index, options) {
		return [options.output.filename];
	},
	afterExecute(options) {
		/** @type {Record<string, string[]>} */
		const kept = {};
		for (const { name, output } of options) {
			const code = fs.readFileSync(
				path.join(output.path, output.filename),
				"utf8"
			);
			kept[name] = ALL.filter((builtIn) =>
				new RegExp(`typeof ${builtIn}\\b`).test(code)
			);
		}
		expect(kept).toEqual(KEPT);
	}
};
