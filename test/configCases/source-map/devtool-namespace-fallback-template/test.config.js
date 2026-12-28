"use strict";

const fs = require("fs");
const path = require("path");

/** @import { RawSourceMap } from "webpack-sources" */
/** @import { Configuration } from "../../../../" */

const NAMES = ["alpha", "beta", "gamma"];
const HASH = "[0-9a-f]{4}";

/**
 * Expected names of `mod.js?1` and `mod.js?22`, the first keeping the plain name.
 * @type {Record<string, (name: string) => [string, string]>}
 */
const EXPECTED = {
	named: (name) => [
		`webpack://library-${name}/./mod.js`,
		`webpack://library-${name}/./mod.js\\?${HASH}`
	],
	fixed: () => [
		"webpack://library-fixed/./mod.js",
		`webpack://library-fixed/./mod.js\\?${HASH}`
	],
	unique: (name) => [
		`webpack://app-${name}/./mod.js`,
		`webpack://app-${name}/./mod.js\\?${HASH}`
	],
	empty: () => ["webpack:///./mod.js", `webpack:///./mod.js\\?${HASH}`],
	custom: (name) => [
		`webpack://library-${name}/./mod.js`,
		`fallback://library-${name}/./mod.js\\?22`
	],
	"without-namespace": () => ["./mod.js", "./mod.js\\?22"],
	stars: () => ["./mod.js", "./mod.js\\*"]
};

module.exports = {
	/**
	 * @param {number} index configuration index
	 * @param {Configuration} options configuration
	 * @returns {string[]} bundle filenames
	 */
	findBundle: (index, options) =>
		NAMES.map((name) => `${options.name}-${name}.js`),
	/**
	 * @param {Configuration[]} configurations configurations
	 * @returns {void}
	 */
	afterExecute(configurations) {
		for (const { name: caseName, output } of configurations) {
			for (const name of NAMES) {
				const file = path.join(
					/** @type {{ path: string }} */ (output).path,
					`${caseName}-${name}.js.map`
				);
				const { sources } = /** @type {RawSourceMap} */ (
					JSON.parse(fs.readFileSync(file, "utf8"))
				);
				const [plain, fallback] =
					EXPECTED[/** @type {string} */ (caseName)](name);
				// `gamma` has only `mod.js?22`: its name conflicts with `mod.js?1` of
				// the other entries unless its namespace is another one.
				const alone = [plain.includes(name) ? plain : fallback];
				const expected = name === "gamma" ? alone : [plain, fallback].sort();
				const actual = sources
					.filter((source) => source.includes("mod.js"))
					.sort();

				expect(actual).toHaveLength(expected.length);
				for (const [index, pattern] of expected.entries()) {
					expect(actual[index]).toMatch(new RegExp(`^${pattern}$`));
				}
				for (const source of sources) expect(source).not.toMatch(/\[\w+\]/);
			}
		}
	}
};
