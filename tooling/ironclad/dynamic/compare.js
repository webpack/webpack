/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Differential testing of the dynamic mode: every function a program exports
 * runs on Node.js and compiled, and must return or throw the same.
 */

const fs = require("fs");
const util = require("util");
const { loadFresh } = require("../compare");
const { instantiate } = require("./host");
const { compileDynamic } = require("./index");

/** @import { DynamicOptions } from "./index.js" */

/**
 * @param {unknown} exports a program's exports
 * @param {string} name one of its functions
 * @returns {string} what it returned or threw
 */
const run = (exports, name) => {
	const fn = /** @type {Record<string, () => unknown>} */ (exports)[name];
	const show = (/** @type {unknown} */ value) =>
		util.inspect(value, { depth: 20, maxArrayLength: null });
	try {
		return `returned ${show(fn())}`;
	} catch (err) {
		return `threw ${
			util.types.isNativeError(err) ? `${err.name}: ${err.message}` : show(err)
		}`;
	}
};

/**
 * @param {string} file a CommonJS program's absolute path, whose exports are functions taking nothing
 * @param {DynamicOptions=} options how it is compiled
 * @returns {Promise<string[]>} each function that differs, with both outcomes
 */
const compareDynamic = async (file, options) => {
	const javascript = loadFresh(file);
	const { exports, liveCells } = instantiate(
		await compileDynamic(
			[{ code: fs.readFileSync(file, "utf8"), file, goal: "commonjs" }],
			options
		)
	);
	/** @type {string[]} */
	const mismatches = [];
	const names = Object.keys(javascript);
	const runAll = () => {
		for (const name of names) {
			const expected = run(javascript, name);
			const actual = run(exports, name);
			if (expected !== actual) {
				mismatches.push(`${name}: Node.js ${expected}, compiled ${actual}`);
			}
		}
	};
	runAll();
	if (mismatches.length > 0) return mismatches;
	// What a second run leaves behind is a leak: the first may fill caches.
	const kept = liveCells();
	for (const name of names) run(exports, name);
	const left = liveCells();
	if (left !== kept) {
		mismatches.push(`${left - kept} values stay after a second run`);
	}
	return mismatches;
};

module.exports = { compareDynamic };
