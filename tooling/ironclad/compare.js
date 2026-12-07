/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Differential testing for the compiler: runs each call on a program loaded as
 * JavaScript and on the same program compiled to WebAssembly, and reports every
 * call whose result or thrown error differs. JavaScript is the reference.
 */

const fs = require("fs");
const util = require("util");

/** @typedef {[name: string, args: unknown[]]} Call */
/** @typedef {(code: string, file: string) => Promise<Uint8Array<ArrayBuffer>>} Compile */

/**
 * @typedef {object} Outcome
 * @property {boolean} threw whether the call threw
 * @property {unknown} value what it returned or threw
 */

/**
 * @typedef {object} Mismatch
 * @property {Call} call the call
 * @property {Outcome} javascript its outcome on Node.js
 * @property {Outcome} compiled its outcome compiled
 */

/**
 * @param {Record<string, unknown>} exports a program's exports
 * @param {Call} call what to call
 * @returns {Outcome} what the call did
 */
const run = (exports, [name, args]) => {
	const fn = exports[name];
	try {
		if (typeof fn !== "function") {
			throw new TypeError(`${name} is not an exported function`);
		}
		return { threw: false, value: fn(...args) };
	} catch (err) {
		return {
			threw: true,
			value: err instanceof Error ? err.message : err
		};
	}
};

/**
 * @param {Outcome} outcome an outcome
 * @returns {string} it, as a report prints it
 */
const show = (outcome) =>
	`${outcome.threw ? "threw " : ""}${util.inspect(outcome.value)}`;

/**
 * @param {Mismatch} mismatch a call whose outcomes differ
 * @returns {string} one line showing both sides
 */
const formatMismatch = ({ call: [name, args], javascript, compiled }) =>
	`${name}(${args.map((arg) => util.inspect(arg)).join(", ")}): JavaScript ${show(
		javascript
	)}, compiled ${show(compiled)}`;

/**
 * @param {string} file a program's absolute path; it exports the functions to call
 * @param {Call[]} calls the calls to compare
 * @param {{ compile?: Compile }=} options `compile` defaults to ironclad's compiler
 * @returns {Promise<Mismatch[]>} each call whose outcomes differ
 */
const compare = async (file, calls, options = {}) => {
	const { compile = require("./compile").compile } = options;

	const javascript = require(file);

	const binary = await compile(fs.readFileSync(file, "utf8"), file);
	const compiled = /** @type {Record<string, unknown>} */ (
		new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
	);
	/** @type {Mismatch[]} */
	const mismatches = [];
	for (const call of calls) {
		const expected = run(javascript, call);
		const actual = run(compiled, call);
		if (
			expected.threw !== actual.threw ||
			!util.isDeepStrictEqual(expected.value, actual.value)
		) {
			mismatches.push({ call, javascript: expected, compiled: actual });
		}
	}
	return mismatches;
};

module.exports = { compare, formatMismatch };
