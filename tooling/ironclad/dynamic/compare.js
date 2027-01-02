/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Differential testing of the dynamic mode: every function a program exports
 * runs on Node.js and compiled, and must return or throw the same.
 */

const util = require("util");
const { loadFresh } = require("../compare");
const { instantiate } = require("./host");
const { programUnits } = require("./program");
const { compileDynamic } = require("./index");

/** @import { HostOptions } from "./host.js" */
/** @import { DynamicOptions } from "./index.js" */
/** @import { ProgramMode } from "./program.js" */

/**
 * @param {unknown} exports a program's exports
 * @param {string} name one of them
 * @returns {Promise<string>} what it is, or what it returned or threw when it is a function, a promise by what it settled with
 */
const run = async (exports, name) => {
	const own = /** @type {Record<string, string | (() => unknown)>} */ (exports)[
		name
	];
	const show = (/** @type {unknown} */ value) =>
		util.inspect(value, { depth: 20, maxArrayLength: null });
	try {
		// What is no function is compared as it is.
		const result = typeof own === "function" ? await own() : own;
		// What it left to do is done before the next one runs, on Node.js too.
		await new Promise((resolve) => {
			setImmediate(resolve);
		});
		return `returned ${show(result)}`;
	} catch (err) {
		return `threw ${
			util.types.isNativeError(err) ? `${err.name}: ${err.message}` : show(err)
		}`;
	}
};

/**
 * @param {string} file a CommonJS program's absolute path, whose exports are functions taking nothing, or values
 * @param {DynamicOptions=} options how it is compiled
 * @param {HostOptions=} hostOptions how it is run
 * @param {ProgramMode=} mode what its files are compiled as
 * @returns {Promise<string[]>} each export that differs, with both outcomes
 */
const compareDynamic = async (file, options, hostOptions, mode) => {
	const javascript = loadFresh(file);
	const { exports, liveBlocks, liveCells } = instantiate(
		await compileDynamic(
			await programUnits(file, mode, {}, options && options.stubs),
			options
		),
		hostOptions
	);
	/** @type {string[]} */
	const mismatches = [];
	const names = Object.keys(javascript);
	const runAll = async () => {
		for (const name of names) {
			const expected = await run(javascript, name);
			const actual = await run(exports, name);
			if (expected !== actual) {
				mismatches.push(`${name}: Node.js ${expected}, compiled ${actual}`);
			}
		}
	};
	await runAll();
	if (mismatches.length > 0) return mismatches;
	// A leak grows with every run; the first ones may fill caches and buffers.
	let kept = [liveCells(), liveBlocks()];
	let grown = [0, 0];
	for (let i = 0; i < 10; i++) {
		for (const name of names) await run(exports, name);
		const left = [liveCells(), liveBlocks()];
		grown = [left[0] - kept[0], left[1] - kept[1]];
		// What caches keep last may be one more or one less each time.
		if (grown[0] <= 0 && grown[1] <= 0) return mismatches;
		kept = left;
	}
	// What strict files own is no value: a block of the heap alone.
	mismatches.push(
		`each run leaves ${grown[0]} values and ${grown[1]} blocks behind`
	);
	return mismatches;
};

module.exports = { compareDynamic };
