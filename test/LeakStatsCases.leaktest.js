"use strict";

require("./helpers/warmup-webpack");

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const {
	activeResources,
	byCase,
	close,
	collect,
	leftOpen,
	snapshot,
	trackBuild
} = require("./helpers/leakCheck");
const loadWatchConfig = require("./helpers/loadWatchConfig");

/** @import { Compilation, Compiler, Configuration, FileCacheOptions, MultiCompiler, MultiStats, Stats, StatsOptions } from ".." */
/** @import { Tracked } from "./helpers/leakCheck.js" */

// Every stats case built and printed twice, then closed: a rebuild must free
// the build and stats before it, and a closed compiler everything. How to read
// a failure: TESTING_DOCS.md#leak-cases.

const SUITE = "LeakStatsCases";
const casesPath = path.join(__dirname, "statsCases");

// Cases matching `LEAK_CASES`, to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([]);

/**
 * @param {Compiler | MultiCompiler} compiler what to run
 * @returns {Promise<Stats | MultiStats | undefined>} its stats, or undefined when the build failed before making any
 */
const run = (compiler) =>
	new Promise((resolve) => {
		try {
			compiler.run((_err, stats) => resolve(stats));
		} catch (_err) {
			// a tap that throws on purpose abandons the build: nothing calls back
			resolve(undefined);
		}
	});

/**
 * @param {Stats | MultiStats | undefined} stats a build's stats
 * @param {Configuration[]} list the case's configurations
 * @param {string} testDirectory the case
 * @returns {void}
 */
const print = (stats, list, testDirectory) => {
	if (!stats) return;
	// as the stats case runner does: the verbose preset, then the case's own
	stats.toString({ preset: "verbose", context: testDirectory, colors: false });
	/** @type {StatsOptions} */
	let options = { context: testDirectory, colors: false };
	if (list.length === 1 && list[0].stats !== undefined) {
		const own = list[0].stats;
		options =
			own === null || typeof own !== "object"
				? { preset: /** @type {string} */ (own) }
				: { context: testDirectory, ...own };
	} else if (list.length > 1) {
		options.children = list.map(
			(each) => /** @type {StatsOptions} */ (each.stats)
		);
	}
	stats.toString(options);
	stats.toJson(options);
};

/**
 * @param {string} testDirectory the case
 * @param {string} outputDirectory where it emits
 * @param {string} name the case, for its heap snapshot
 * @returns {Promise<{ heldPrevious: number, all: Tracked[] }>} how many of the first build's compilations the open compiler kept after the second, and everything both builds made
 */
const buildTwice = async (testDirectory, outputDirectory, name) => {
	const webpack = require("..");

	const configPath = path.join(testDirectory, "webpack.config.js");
	// fresh case modules that share webpack itself
	/** @type {Configuration | Configuration[]} */
	const options = fs.existsSync(configPath)
		? /** @type {Configuration | Configuration[]} */ (
				loadWatchConfig(configPath, `${casesPath}${path.sep}`)
			)
		: {
				mode: "development",
				entry: "./index",
				output: { filename: "bundle.js" }
			};
	const list = Array.isArray(options) ? options : [options];
	// the stats case runner's defaults, which a case's own configuration expects
	for (const each of list) {
		if (!each.context) each.context = testDirectory;
		if (!each.output) each.output = {};
		if (!each.output.path) each.output.path = outputDirectory;
		if (!each.optimization) each.optimization = {};
		if (each.optimization.minimize === undefined) {
			each.optimization.minimize = false;
		}
		if (
			each.cache &&
			/** @type {FileCacheOptions} */ (each.cache).type === "filesystem"
		) {
			/** @type {FileCacheOptions} */ (each.cache).cacheDirectory = path.join(
				outputDirectory,
				".cache"
			);
		}
		each.infrastructureLogging = { level: "none" };
	}

	/** @type {Tracked[]} */
	const all = [];
	/** @type {Tracked[]} */
	const previous = [];
	/** @type {Tracked[]} */
	const current = [];
	/** @type {Compiler | MultiCompiler} */
	let compiler;
	try {
		// an array, even of one, is a `MultiCompiler`
		if (Array.isArray(options)) compiler = webpack(list);
		else compiler = webpack(list[0]);
	} catch (_err) {
		// an invalid configuration is the case's subject: nothing was built
		return { heldPrevious: 0, all };
	}
	/**
	 * @param {Compilation} compilation a build's compilation
	 * @returns {void}
	 */
	const track = (compilation) => {
		trackBuild(compilation, (ref) => {
			all.push(ref);
			current.push(ref);
		});
	};
	for (const each of "compilers" in compiler
		? compiler.compilers
		: [compiler]) {
		all.push(new WeakRef(each));
		each.hooks.thisCompilation.tap(SUITE, track);
	}
	try {
		print(await run(compiler), list, testDirectory);
		previous.push(...current.splice(0));
		print(await run(compiler), list, testDirectory);
		// a rebuild must free the build before it while the compiler is still open
		const heldPrevious = await collect(previous);
		if (heldPrevious > 0) snapshot(SUITE, `${name}-rebuild`);
		return { heldPrevious, all };
	} finally {
		await close(compiler);
	}
};

/**
 * @param {string} testDirectory the case
 * @param {string} name the case
 * @returns {Promise<{ heldPrevious: number, alive: number, open: string[] }>} how many of the first build's compilations the rebuild kept, how many compilers and compilations outlived closing, and what it left running
 */
const leaked = async (testDirectory, name) => {
	const before = activeResources();
	const outputDirectory = path.join(__dirname, "js", SUITE, name);
	rimraf.sync(outputDirectory);
	fs.mkdirSync(outputDirectory, { recursive: true });
	const { heldPrevious, all } = await buildTwice(
		testDirectory,
		outputDirectory,
		name
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(SUITE, name);
	return { heldPrevious, alive, open: leftOpen(before) };
};

describe(SUITE, () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	for (const name of fs.readdirSync(casesPath).sort()) {
		const testDirectory = path.join(casesPath, name);
		if (
			!fs.existsSync(path.join(testDirectory, "index.js")) &&
			!fs.existsSync(path.join(testDirectory, "webpack.config.js"))
		) {
			continue;
		}
		if (filter && !filter.test(name)) continue;
		const filterPath = path.join(testDirectory, "test.filter.js");
		if (fs.existsSync(filterPath) && !require(filterPath)()) continue;
		const known = KNOWN_LEAKS.get(name);

		(known === undefined ? it : it.skip)(
			known === undefined
				? `${name} frees every compiler, compilation and stats`
				: `${name} leaks: ${known}`,
			async () => {
				expect(await leaked(testDirectory, name)).toEqual({
					heldPrevious: 0,
					alive: 0,
					open: []
				});
			},
			120000
		);
	}
});
