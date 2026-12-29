"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Chunk, ChunkGraph, ChunkGroup, CodeGenerationResults, Compilation, Compiler, ModuleGraph, MultiCompiler } from "../../" */
/** @typedef {WeakRef<Compiler | Compilation | ModuleGraph | ChunkGraph | Chunk | ChunkGroup | CodeGenerationResults>} Tracked what a check holds weakly, to see whether it was freed */
/** @typedef {{ compiler: Compiler | MultiCompiler | undefined, previous: Tracked[], all: Tracked[] }} Built a case built twice, its compiler still open: what its first build made, and what both did */
/** @typedef {{ name: string, build: () => Promise<Built> }} LeakCase a case by its `category/name` */
/** @typedef {{ heldPrevious: number, alive: number }} Leak how many of the first build's objects the rebuild kept, and how many of both outlived closing */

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
 * Ends the job that read a `WeakRef`, which keeps its target alive until then, so a heap snapshot shows only real retainers.
 * @returns {Promise<void>} resolves in a later job
 */
const endJob = () =>
	new Promise((resolve) => {
		setImmediate(resolve);
	});

/**
 * @param {Tracked[]} refs what should be collected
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
	await endJob();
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

/**
 * Tracks what one build makes that no later build reuses: the compilation, its
 * module and chunk graphs, chunks, chunk groups and code generation results.
 * @param {Compilation} compilation the build's compilation
 * @param {(ref: Tracked) => void} add told of each one as the build makes it
 * @returns {void}
 */
const trackBuild = (compilation, add) => {
	add(new WeakRef(compilation));
	add(new WeakRef(compilation.moduleGraph));
	compilation.hooks.afterSeal.tap("LeakCheck", () => {
		add(new WeakRef(compilation.chunkGraph));
		for (const chunk of compilation.chunks) add(new WeakRef(chunk));
		for (const group of compilation.chunkGroups) add(new WeakRef(group));
		if (compilation.codeGenerationResults !== undefined) {
			add(new WeakRef(compilation.codeGenerationResults));
		}
	});
};

/**
 * Opens stdio, which Node.js creates on first read and keeps, as a pipe in a Jest worker.
 * Jest opens stdout and stderr itself; stdin waits for the first case to read it, such as one loading babel.
 * @returns {(NodeJS.ReadStream | NodeJS.WriteStream)[]} stdin, stdout and stderr
 */
const openStdio = () => [process.stdin, process.stdout, process.stderr];

/**
 * Counts what keeps the process alive, by kind (`Timeout`, `TCPSocketWrap`, `FSEventWrap`, …).
 * @returns {Map<string, number>} how many resources of each kind are active
 */
const activeResources = () => {
	/** @type {Map<string, number>} */
	const counts = new Map();
	// Node.js 17 added it; older runtimes check nothing
	if (typeof process.getActiveResourcesInfo !== "function") return counts;
	openStdio();
	for (const kind of process.getActiveResourcesInfo()) {
		counts.set(kind, (counts.get(kind) || 0) + 1);
	}
	return counts;
};

/**
 * @param {Map<string, number>} before what was active before the case started
 * @returns {string[]} what the case left active after closing, as `<kind> x<count>`
 */
const leftOpen = (before) => {
	/** @type {string[]} */
	const left = [];
	for (const [kind, count] of activeResources()) {
		const extra = count - (before.get(kind) || 0);
		if (extra > 0) left.push(`${kind} x${extra}`);
	}
	return left.sort();
};

// How many cases share their collections: each walks the whole heap, which cost
// more than the builds when every case ran its own two.
const BATCH_SIZE = 16;

/**
 * Splits cases into the batches `leaksOf` checks.
 * @template T
 * @param {T[]} cases the cases, in order
 * @returns {T[][]} up to `BATCH_SIZE` of them at a time
 */
const inBatches = (cases) => {
	/** @type {T[][]} */
	const batches = [];
	for (let i = 0; i < cases.length; i += BATCH_SIZE) {
		batches.push(cases.slice(i, i + BATCH_SIZE));
	}
	return batches;
};

/**
 * @param {Tracked[]} refs what should be collected
 * @returns {number} how many are still alive
 */
const alive = (refs) => refs.filter((ref) => ref.deref() !== undefined).length;

/**
 * Builds a batch of cases, collects once while their compilers are open and once after they closed.
 * A slot all compilers share holds only the last case that filled it, so an earlier case's leak goes unseen where closing a compiler also empties the slot.
 * @param {string} suite the suite, for its heap snapshots
 * @param {LeakCase[]} cases the batch
 * @returns {Promise<{ leaks: Record<string, Leak>, open: string[] }>} each case that leaked, and what the batch left running
 */
const leaksOf = async (suite, cases) => {
	const before = activeResources();
	/** @type {Map<string, Built>} */
	const built = new Map();
	/** @type {Map<string, number>} */
	const held = new Map();
	try {
		for (const { name, build } of cases) {
			try {
				built.set(name, await build());
			} catch (err) {
				throw new Error(`${name} did not build`, { cause: err });
			}
		}
		// a rebuild must free the build before it while the compiler is still open
		await collect([...built.values()].flatMap(({ previous }) => previous));
		const suspects = [...built].filter(
			([, { previous }]) => alive(previous) > 0
		);
		if (suspects.length > 0) {
			// Another case's open compiler may be what holds it: the errors of its last
			// build hold a socket, which Node.js reuses for any compiler's requests.
			for (const each of built.values()) {
				if (each.compiler === undefined || alive(each.previous) > 0) continue;
				await close(each.compiler);
				each.compiler = undefined;
			}
			await collect(suspects.flatMap(([, { previous }]) => previous));
			for (const [name, { previous }] of suspects) {
				const count = alive(previous);
				if (count === 0) continue;
				held.set(name, count);
			}
			await endJob();
			for (const name of held.keys()) snapshot(suite, `${name}-rebuild`);
		}
	} finally {
		for (const each of built.values()) {
			if (each.compiler !== undefined) await close(each.compiler);
			each.compiler = undefined;
		}
	}
	await collect([...built.values()].flatMap(({ all }) => all));
	/** @type {Record<string, Leak>} */
	const leaks = {};
	for (const [name, { all }] of built) {
		const heldPrevious = held.get(name) || 0;
		const outlived = alive(all);
		if (heldPrevious > 0 || outlived > 0) {
			leaks[name] = { heldPrevious, alive: outlived };
		}
	}
	await endJob();
	for (const [name, leak] of Object.entries(leaks)) {
		if (leak.alive > 0) snapshot(suite, name);
	}
	return { leaks, open: leftOpen(before) };
};

module.exports = {
	activeResources,
	byCase,
	close,
	collect,
	inBatches,
	leaksOf,
	leftOpen,
	snapshot,
	trackBuild
};
