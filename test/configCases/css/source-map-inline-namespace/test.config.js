"use strict";

const fs = require("fs");
const path = require("path");

/** @import { RawSourceMap } from "webpack-sources" */
/** @import { Configuration } from "../../../../" */

/**
 * Expected namespaces in the bundles of `alpha`, `beta` and the chunk they share.
 * @type {Record<string, [string, string, string]>}
 */
const EXPECTED = {
	named: ["library-alpha", "library-beta", "library-alpha+beta"],
	unique: ["app-alpha", "app-beta", "app-alpha+beta"],
	fixed: ["library-fixed", "library-fixed", "library-fixed"],
	// Hashes are known only after the code is generated
	chunkhash: ["app-[chunkhash]", "app-[chunkhash]", "app-[chunkhash]"],
	"additional-seal": ["app-[fullhash]", "app-[fullhash]", "app-[fullhash]"],
	concatenated: ["library-alpha", "library-beta", "library-alpha+beta"],
	"runtime-chunk": ["library-runtime", "library-runtime", "library-runtime"]
};

module.exports = {
	/**
	 * @param {number} index configuration index
	 * @param {Configuration} options configuration
	 * @returns {string[]} bundle filenames
	 */
	findBundle: (index, { name }) => [
		...(name === "runtime-chunk" ? [`${name}-runtime.js`] : []),
		`${name}-alpha.js`,
		`${name}-beta.js`
	],
	/**
	 * @param {Configuration[]} configurations configurations
	 * @returns {void}
	 */
	afterExecute(configurations) {
		for (const { name, output } of configurations) {
			const caseName = /** @type {string} */ (name);
			for (const [index, chunk] of ["alpha", "beta", "lazy"].entries()) {
				const bundle = fs.readFileSync(
					path.join(
						/** @type {{ path: string }} */ (output).path,
						`${caseName}-${chunk}.js`
					),
					"utf8"
				);
				const match =
					/** @type {RegExpExecArray} */
					(/application\/json;charset=utf-8;base64,([\w+/=]+)/.exec(bundle));
				const { sources } = /** @type {RawSourceMap} */ (
					JSON.parse(Buffer.from(match[1], "base64").toString("utf8"))
				);
				const file = chunk === "lazy" ? "async.css" : "shared.css";
				expect(sources).toEqual([
					`webpack://${EXPECTED[caseName][index]}/./${file}`
				]);
			}
		}
	}
};
