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
const path = require("path");
const util = require("util");
const vm = require("vm");

/** @typedef {[name: string, args: unknown[]]} Call */
/** @import { CompiledModule } from "./instantiate.js" */
/** @typedef {(code: string, file: string) => Promise<CompiledModule>} Compile */

/**
 * @typedef {object} Outcome
 * @property {boolean} threw whether the call threw
 * @property {boolean=} trapped whether it stopped at a WebAssembly trap, which releases nothing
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
			trapped: err instanceof WebAssembly.RuntimeError,
			value: util.types.isNativeError(err) ? err.message : err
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
	`${name}(${args
		.map((arg) => util.inspect(arg))
		.join(", ")}): JavaScript ${show(javascript)}, compiled ${show(compiled)}`;

// What only Node.js itself loads: a module, and TypeScript, whose types it strips.
const RUN_BY_NODE = /\.(?:mjs|[cm]?ts)$/;

/**
 * Loads a program as Node.js does, but with a module cache of its own, so the
 * state of its modules (a heap, a counter) starts fresh for each comparison.
 * @param {string} file a program's absolute path
 * @param {Map<string, { exports: Record<string, unknown> }>=} cache the cache, given to read the program's other modules from
 * @returns {Record<string, unknown>} its exports
 */
const loadFresh = (file, cache = new Map()) => {
	/**
	 * @param {string} filename a module's absolute path
	 * @returns {Record<string, unknown>} its exports
	 */
	const load = (filename) => {
		const cached = cache.get(filename);
		if (cached !== undefined) return cached.exports;
		const isJson = filename.endsWith(".json");
		const module = {
			exports: isJson ? JSON.parse(fs.readFileSync(filename, "utf8")) : {},
			filename
		};
		cache.set(filename, module);
		if (isJson) return module.exports;

		/**
		 * @param {string} request what the module requires
		 * @returns {EXPECTED_ANY} its exports
		 */
		const requireFrom = (request) => {
			if (!request.startsWith(".")) return require(request);
			const base = path.resolve(path.dirname(filename), request);
			if (RUN_BY_NODE.test(base)) return require(base);
			return load(fs.existsSync(`${base}.js`) ? `${base}.js` : base);
		};
		const run = vm.compileFunction(
			fs.readFileSync(filename, "utf8"),
			["module", "exports", "require", "__filename", "__dirname"],
			{ filename }
		);
		try {
			run(
				module,
				module.exports,
				requireFrom,
				filename,
				path.dirname(filename)
			);
		} catch (err) {
			cache.delete(filename);
			throw err;
		}
		return module.exports;
	};
	return RUN_BY_NODE.test(file) ? require(file) : load(file);
};

/**
 * @param {string} file a program's absolute path; it exports the functions to call
 * @param {Call[]} calls the calls to compare
 * @param {{ compile?: Compile }=} options `compile` defaults to ironclad's compiler
 * @returns {Promise<Mismatch[]>} each call whose outcomes differ
 */
const compare = async (file, calls, options = {}) => {
	const { compile: compileProgram, instantiate } = require("./compile");

	const { compile = compileProgram } = options;

	const javascript = loadFresh(file);

	const compiled = instantiate(
		await compile(fs.readFileSync(file, "utf8"), file)
	);
	/** @type {Call} */
	const live = ["ironclad.liveBlocks", []];
	const counts = typeof compiled[live[0]] === "function";
	// What the program's tables hold from its start on, not a leak.
	const kept = counts ? run(compiled, live).value : 0;
	/** @type {Mismatch[]} */
	const mismatches = [];
	let trapped = false;
	for (const call of calls) {
		const expected = run(javascript, call);
		const actual = run(compiled, call);
		// An error thrown releases what was live, as a trap does not.
		trapped = trapped || actual.trapped === true;
		if (
			expected.threw !== actual.threw ||
			!util.isDeepStrictEqual(expected.value, actual.value)
		) {
			mismatches.push({ call, javascript: expected, compiled: actual });
		}
	}
	// What JavaScript's collector would reclaim, compiled code frees itself:
	// once the calls end, nothing more is live, unless a trap stopped one midway.
	if (counts && !trapped) {
		const outcome = run(compiled, live);
		if (outcome.value !== kept) {
			mismatches.push({
				call: live,
				javascript: { threw: false, value: kept },
				compiled: outcome
			});
		}
	}
	return mismatches;
};

module.exports = { compare, formatMismatch, loadFresh };
