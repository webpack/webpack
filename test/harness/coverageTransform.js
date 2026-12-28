/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { SyncTransformer } from "@jest/transform" */
/** @typedef {{ s: Record<string, number>, f: Record<string, number>, b: Record<string, number[]> }} FileCoverage */
/** @typedef {{ coverage: FileCoverage, hits: Uint8Array, counters: string }} FileHits */

const crypto = require("crypto");
const fs = require("fs");
const { createRequire } = require("module");
const path = require("path");
const v8 = require("v8");

// V8 never optimizes a function past 60 KB of bytecode, which the counters take
// the HTML tokenizer's scan over; Node.js 10 has no such flag.
if (Number.parseInt(process.versions.node, 10) >= 12) {
	v8.setFlagsFromString("--max-optimized-bytecode-size=1000000");
}

// The Babel and istanbul plugin Jest itself instruments with, so what is
// counted stays what Jest counts.
const jestRequire = createRequire(require.resolve("@jest/transform"));

// Holds each instrumented file's hits on the test environment's global.
const HITS = "__COVERAGE_HITS__";

/**
 * Turns each counter istanbul writes, a call and an increment of a property
 * two objects deep, into a store of 1 in one array of bytes per file.
 * @param {string} code code istanbul instrumented
 * @returns {string} the same code with cheap counters
 */
const flattenCounters = (code) => {
	const declared = /function (cov_\w+)\(\)/.exec(code);
	// A file with `istanbul ignore file` has no counters.
	if (declared === null) return code;
	const name = declared[1];
	/** @type {string[]} */
	const counters = [];
	// By this file's own name, a hash of its path, so no text of the file that
	// only looks like a counter changes.
	const counter = new RegExp(
		`\\b${name}\\(\\)\\.([sfb])\\[(\\d+)\\](?:\\[(\\d+)\\])?\\+\\+`,
		"g"
	);
	const flat = code.replace(counter, (_, kind, index, branch) => {
		counters.push(
			`${kind}.${index}${branch === undefined ? "" : `.${branch}`}`
		);
		return `$hits[${counters.length - 1}]=1`;
	});
	const start = new RegExp(`\\}\\s*${name}\\(\\);`).exec(flat);
	if (start === null || flat.includes(`${name}().`)) {
		throw new Error(`istanbul's output for ${name} has changed`);
	}
	const at = start.index + start[0].length;
	const files = `(globalThis.${HITS}||(globalThis.${HITS}={}))`;
	return `${flat.slice(0, at)}const $hits=(${files}.${name}||(${files}.${name}={coverage:${name}(),hits:new Uint8Array(${counters.length}),counters:"${counters.join(",")}"})).hits;${flat.slice(at)}`;
};

/**
 * Adds the hits of every instrumented file to the coverage Jest reads.
 * @param {{ Object: ObjectConstructor, [HITS]?: Record<string, FileHits> }} global the test environment's global
 * @returns {void}
 */
const collectHits = (global) => {
	for (const { coverage, hits, counters } of Object.values(
		global[HITS] || {}
	)) {
		const names = counters.split(",");
		for (let i = 0; i < hits.length; i++) {
			if (hits[i] === 0) continue;
			const [kind, index, branch] = names[i].split(".", 3);
			if (kind === "b") coverage.b[index][Number(branch)]++;
			else coverage[/** @type {"s" | "f"} */ (kind)][index]++;
		}
		hits.fill(0);
	}
};

/** @type {string | undefined} */
let version;

/** @type {SyncTransformer & { collectHits: typeof collectHits }} */
module.exports = {
	canInstrument: true,
	collectHits,
	getCacheKey(source, filename, options) {
		if (version === undefined) {
			version = [
				fs.readFileSync(__filename, "utf8"),
				jestRequire("babel-plugin-istanbul/package.json").version,
				jestRequire("@babel/core/package.json").version
			].join("\0");
		}
		return crypto
			.createHash("sha1")
			.update(
				[
					version,
					path.relative(options.config.rootDir, filename),
					options.config.rootDir,
					options.instrument,
					source
				].join("\0")
			)
			.digest("hex");
	},
	process(source, filename, options) {
		if (!options.instrument) return { code: source };
		const { code } = jestRequire("@babel/core").transformSync(source, {
			babelrc: false,
			configFile: false,
			filename,
			// Keeps the lines of stack traces without a source map.
			retainLines: true,
			compact: true,
			comments: false,
			plugins: [
				[
					jestRequire("babel-plugin-istanbul").default,
					{
						compact: true,
						cwd: options.config.rootDir,
						exclude: [],
						extension: false,
						useInlineSourceMaps: false
					}
				]
			]
		});
		return { code: flattenCounters(code) };
	}
};
