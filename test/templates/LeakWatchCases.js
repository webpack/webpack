"use strict";

const fs = require("fs");
const path = require("path");
const rimraf = require("rimraf");
const copyDiff = require("../helpers/copyDiff");
const currentWatchStep = require("../helpers/currentWatchStep");
const {
	activeResources,
	byCase,
	close,
	collect,
	leftOpen,
	snapshot,
	trackBuild
} = require("../helpers/leakCheck");
const loadWatchConfig = require("../helpers/loadWatchConfig");
const prepareOptions = require("../helpers/prepareOptions");
const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");

/** @import { Compiler, Configuration, FileCacheOptions, MultiCompiler, Watching } from "../.." */
/** @import { Tracked } from "../helpers/leakCheck.js" */
/** @import { LeakConfig } from "./LeakConfigCases.js" */

// Every watch case watched through all its steps, then closed: the watching must
// free each build but the last, and a closed compiler must free everything.
// `yarn test:leak` runs it; how to read a failure: TESTING_DOCS.md#leak-cases.

const casesPath = path.join(__dirname, "..", "watchCases");

// Cases matching `LEAK_CASES` (`category/name`), to check a few by hand.
const filter = process.env.LEAK_CASES
	? new RegExp(process.env.LEAK_CASES)
	: null;

// Cases that leak today, by what keeps them, skipped until the fix lands;
// remove the entry with the fix, or the case goes unchecked.
const KNOWN_LEAKS = byCase([]);

// Cases only the watch case runner builds as meant, or that hold their build
// on purpose; what keeps them is no leak of webpack's.
const SKIPPED = byCase([
	[
		"its plugin carries the first build's errors into a later build on purpose",
		["cache/mutation-recovery", "cache/mutation-recovery-filesystem"]
	],
	[
		"recovers from a failed build only through the watch case runner's `watchError`",
		["cache/plugin-error-recovery"]
	],
	[
		"its plugin keeps every build's stats to read them after later builds",
		["cache/incremental-retained-stats"]
	]
]);

// how long a step waits for the watcher before it invalidates the watching
const EVENT_TIMEOUT = 1000;
// how long a build may take
const BUILD_TIMEOUT = 30000;
// how long the watcher groups changes, webpack's default
const AGGREGATE_TIMEOUT = 20;
// a quiet spell, longer than the grouping, that shows no further build follows
// the step; it also gives the next step's files a later time than the build
const SETTLE_DELAY = 60;

/**
 * @param {number} ms how long to wait
 * @returns {Promise<void>} resolves after it
 */
const delay = (ms) =>
	new Promise((resolve) => {
		setTimeout(resolve, ms);
	});

/**
 * @param {Configuration} options a configuration of the case
 * @param {number} index its position
 * @param {string} sourceDirectory where its steps are copied
 * @param {string} outputDirectory where it emits
 * @param {LeakConfig} config the suite
 * @returns {void}
 */
const applyDefaults = (
	options,
	index,
	sourceDirectory,
	outputDirectory,
	config
) => {
	// the watch case runner's defaults, which a case's own configuration expects
	if (!options.mode) options.mode = "development";
	if (!options.context) options.context = sourceDirectory;
	if (!options.entry) options.entry = "./index.js";
	if (!options.target) options.target = "async-node";
	if (!options.output) options.output = {};
	if (!options.output.environment) options.output.environment = {};
	if (
		options.output.environment.optionalChaining === undefined &&
		!supportsOptionalChaining()
	) {
		options.output.environment.optionalChaining = false;
	}
	if (
		options.output.environment.hasOwn === undefined &&
		!supportsObjectHasOwn()
	) {
		options.output.environment.hasOwn = false;
	}
	if (options.output.clean === undefined) options.output.clean = true;
	if (!options.output.path) options.output.path = outputDirectory;
	if (options.output.pathinfo === undefined) options.output.pathinfo = true;
	if (!options.output.filename) {
		options.output.filename = `bundle${options.output.module ? ".mjs" : ".js"}`;
	}
	const ownCache =
		options.cache &&
		/** @type {FileCacheOptions} */ (options.cache).type === "filesystem"
			? /** @type {FileCacheOptions} */ (options.cache)
			: undefined;
	if (config.cache || ownCache) {
		// the suite's cache under the case's own options, one per compiler
		options.cache = {
			...config.cache,
			...ownCache,
			type: "filesystem",
			// recording webpack's own sources on close takes longer than most cases
			buildDependencies: {
				defaultWebpack: [],
				...(ownCache && ownCache.buildDependencies)
			},
			cacheDirectory: path.join(sourceDirectory, ".cache"),
			name: `config-${index}`
		};
	}
	options.infrastructureLogging = { level: "none" };
};

/**
 * @param {string} testDirectory the case
 * @param {string} sourceDirectory where its steps are copied
 * @param {string} outputDirectory where it emits
 * @param {string} name `category/name`, for its heap snapshot
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, all: Tracked[] }>} how many earlier builds' compilations the watching kept after the last step, and everything the steps made
 */
const watchSteps = async (
	testDirectory,
	sourceDirectory,
	outputDirectory,
	name,
	config
) => {
	const webpack = require("../..");

	const steps = fs
		.readdirSync(testDirectory)
		.filter((step) => fs.statSync(path.join(testDirectory, step)).isDirectory())
		.sort();
	/** @type {{ step: string | undefined }} */ (currentWatchStep).step =
		steps[0];
	copyDiff(path.join(testDirectory, steps[0]), sourceDirectory, true);

	const configPath = path.join(testDirectory, "webpack.config.js");
	// fresh modules per case that still share the helpers, `currentWatchStep` too
	const options = fs.existsSync(configPath)
		? await prepareOptions(loadWatchConfig(configPath), {
				testPath: outputDirectory,
				srcPath: sourceDirectory
			})
		: {};
	const list = /** @type {Configuration[]} */ (
		Array.isArray(options) ? options : [options]
	);
	for (const [index, each] of list.entries()) {
		applyDefaults(each, index, sourceDirectory, outputDirectory, config);
	}

	/** @type {Tracked[]} */
	const all = [];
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
	// each compiler's builds, in order, each with what it made
	/** @type {Tracked[][][]} */
	const perChild = [];
	const builds = { started: 0, finished: 0, changed: Date.now() };
	for (const each of "compilers" in compiler
		? compiler.compilers
		: [compiler]) {
		all.push(new WeakRef(each));
		/** @type {Tracked[][]} */
		const compilerBuilds = [];
		perChild.push(compilerBuilds);
		each.hooks.thisCompilation.tap(config.name, (compilation) => {
			/** @type {Tracked[]} */
			const build = [];
			compilerBuilds.push(build);
			trackBuild(compilation, (ref) => {
				all.push(ref);
				build.push(ref);
			});
		});
		let running = false;
		const start = () => {
			// a build invalidated while it runs restarts without `done`, so its
			// restart is the same build and only one end follows both starts
			if (!running) builds.started++;
			running = true;
			builds.changed = Date.now();
		};
		const end = () => {
			running = false;
			builds.finished++;
			builds.changed = Date.now();
		};
		each.hooks.watchRun.tap(config.name, start);
		each.hooks.done.tap(config.name, end);
		each.hooks.failed.tap(config.name, end);
	}

	/**
	 * @param {number} before builds started before the step
	 * @param {number} timeout how long to wait for a build to start
	 * @returns {Promise<boolean>} whether a build started, every build since ended and none followed; false when none started in time
	 */
	const settled = async (before, timeout) => {
		const startLimit = Date.now() + timeout;
		// a build that started gets `BUILD_TIMEOUT` more to end before the case fails
		const buildLimit = startLimit + BUILD_TIMEOUT;
		for (;;) {
			const now = Date.now();
			if (builds.started === before) {
				if (now >= startLimit) return false;
			} else if (
				builds.started === builds.finished &&
				now - builds.changed >= SETTLE_DELAY
			) {
				return true;
			} else if (now >= buildLimit) {
				throw new Error(`A build did not end within ${BUILD_TIMEOUT}ms`);
			}
			await delay(10);
		}
	};

	let heldPrevious = 0;
	let closed = false;
	try {
		// a hook that throws ends the build, the case's subject in some steps
		const watching = /** @type {Watching} */ (
			compiler.watch({ aggregateTimeout: AGGREGATE_TIMEOUT }, () => {})
		);
		if (!(await settled(0, BUILD_TIMEOUT))) {
			throw new Error(
				`The first build did not start within ${BUILD_TIMEOUT}ms`
			);
		}
		for (const step of steps.slice(1)) {
			/** @type {{ step: string | undefined }} */ (currentWatchStep).step =
				step;
			const before = builds.started;
			copyDiff(path.join(testDirectory, step), sourceDirectory, false);
			// a step the watcher misses, or one changing nothing watched, still rebuilds
			if (!(await settled(before, EVENT_TIMEOUT))) {
				watching.invalidate();
				if (!(await settled(before, BUILD_TIMEOUT))) {
					throw new Error(`Step ${step} started no build`);
				}
			}
		}
		// the watching may keep each child's last build, and nothing before it;
		// what the last build shares with them, like a reused module graph
		// (`experiments.incremental`), belongs to the last build
		const previous = perChild.flatMap((builds) => {
			const last = new Set(
				(builds.length > 0 ? builds[builds.length - 1] : []).map((ref) =>
					ref.deref()
				)
			);
			return builds
				.slice(0, -1)
				.flat()
				.filter((ref) => !last.has(ref.deref()));
		});
		heldPrevious = await collect(previous);
		if (heldPrevious > 0) snapshot(config.name, `${name}-rebuild`);
	} finally {
		// closing waits for a running build, so one that never ends fails the case
		// with its own error rather than Jest's timeout
		/** @type {ReturnType<typeof setTimeout> | undefined} */
		let deadline;
		closed = await Promise.race([
			close(compiler).then(() => true),
			/** @type {Promise<boolean>} */ (
				new Promise((resolve) => {
					deadline = setTimeout(resolve, BUILD_TIMEOUT, false);
				})
			)
		]);
		clearTimeout(deadline);
	}
	// reached only without a build error, which would explain the close instead
	if (!closed) {
		throw new Error(`The compiler did not close within ${BUILD_TIMEOUT}ms`);
	}
	return { heldPrevious, all };
};

/**
 * @param {string} testDirectory the case
 * @param {string} name `category/name`
 * @param {LeakConfig} config the suite
 * @returns {Promise<{ heldPrevious: number, alive: number, open: string[] }>} how many earlier builds' compilations the watching kept, how many compilers and compilations outlived closing, and what it left running
 */
const leaked = async (testDirectory, name, config) => {
	const before = activeResources();
	const sourceDirectory = path.join(
		__dirname,
		"..",
		"js",
		`${config.name}-src`,
		name
	);
	const outputDirectory = path.join(__dirname, "..", "js", config.name, name);
	rimraf.sync(sourceDirectory);
	rimraf.sync(outputDirectory);
	fs.mkdirSync(sourceDirectory, { recursive: true });
	fs.mkdirSync(outputDirectory, { recursive: true });
	const { heldPrevious, all } = await watchSteps(
		testDirectory,
		sourceDirectory,
		outputDirectory,
		name,
		config
	);
	const alive = await collect(all);
	if (alive > 0) snapshot(config.name, name);
	return { heldPrevious, alive, open: leftOpen(before) };
};

/**
 * Describes the leak check of every watch case for one suite.
 * @param {LeakConfig} config the suite
 * @returns {void}
 */
const describeCases = (config) =>
	describe(config.name, () => {
	if (typeof global.gc !== "function") {
		it("needs --expose-gc", () => {
			throw new Error("run with node --expose-gc, as `yarn test:leak` does");
		});

		return;
	}
	const knownLeaks = new Map([
		...KNOWN_LEAKS,
		...byCase(config.knownLeaks || [])
	]);
	const skipped = new Map([...SKIPPED, ...byCase(config.skipped || [])]);
	for (const category of fs.readdirSync(casesPath).sort()) {
		const categoryDirectory = path.join(casesPath, category);
		if (!fs.statSync(categoryDirectory).isDirectory()) continue;

		describe(category, () => {
			for (const testName of fs.readdirSync(categoryDirectory).sort()) {
				// the watch case runner skips these too
				if (testName.includes("_")) continue;
				const name = `${category}/${testName}`;
				const testDirectory = path.join(categoryDirectory, testName);
				if (filter && !filter.test(name)) continue;
				if (skipped.has(name)) continue;
				const filterPath = path.join(testDirectory, "test.filter.js");
				if (
					fs.existsSync(filterPath) &&
					!require(filterPath)(config)
				) {
					continue;
				}
				const known = knownLeaks.get(name);

				(known === undefined ? it : it.skip)(
					known === undefined
						? `${testName} frees every build but the last, then everything`
						: `${testName} leaks: ${known}`,
					async () => {
						expect(await leaked(testDirectory, name, config)).toEqual({
							heldPrevious: 0,
							alive: 0,
							open: []
						});
					},
					120000
				);
			}
		});
	}
});

// eslint-disable-next-line jest/no-export
module.exports = { describeCases };
