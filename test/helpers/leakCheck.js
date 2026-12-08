"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compilation, Compiler, MultiCompiler } from "../../" */

/**
 * @param {[string, string[]][]} groups each reason, with the cases it explains
 * @returns {Map<string, string>} each case's reason, by `category/name`
 */
const byCase = (groups) => {
	/** @type {Map<string, string>} */
	const reasons = new Map();
	for (const [reason, names] of groups) {
		for (const name of names) reasons.set(name, reason);
	}
	return reasons;
};

/**
 * @param {WeakRef<Compiler | Compilation>[]} refs what should be collected
 * @returns {Promise<number>} how many are still alive after ten collections 50ms apart, once the job that read them ended
 */
const collect = async (refs) => {
	let alive = refs.length;
	for (let round = 0; round < 10 && alive > 0; round++) {
		// A `WeakRef` keeps its target alive until the job that made or read it ends,
		// what a finalizer frees needs another collection, and file system work a
		// build started but never waited for still holds it until it completes.
		await /** @type {Promise<void>} */ (
			new Promise((resolve) => {
				if (round === 0) setImmediate(resolve);
				else setTimeout(resolve, 50);
			})
		);
		/** @type {() => void} */ (global.gc)();
		alive = refs.filter((ref) => ref.deref() !== undefined).length;
	}
	// ends the job that read them, so a heap snapshot shows only real retainers
	await /** @type {Promise<void>} */ (
		new Promise((resolve) => {
			setImmediate(resolve);
		})
	);
	return alive;
};

/**
 * `LEAK_SNAPSHOTS=<dir>` keeps a heap snapshot of each case that leaks, in a directory per suite.
 * @param {string} suite the suite, whose cases may share names with another's
 * @param {string} name the snapshot's name
 * @returns {void}
 */
const snapshot = (suite, name) => {
	const root = process.env.LEAK_SNAPSHOTS;
	if (!root) return;
	const directory = path.join(root, suite);
	fs.mkdirSync(directory, { recursive: true });
	require("v8").writeHeapSnapshot(
		path.join(directory, `${name.replace("/", "-")}.heapsnapshot`)
	);
};

/**
 * @param {Compiler | MultiCompiler} compiler what to close
 * @returns {Promise<void>} resolves once it closed
 */
const close = (compiler) =>
	new Promise((resolve) => {
		compiler.close(() => resolve());
	});

module.exports = { byCase, close, collect, snapshot };
