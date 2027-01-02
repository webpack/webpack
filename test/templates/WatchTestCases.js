"use strict";

/** @import { Compiler, MultiCompiler, Stats, MultiStats, Configuration, FileCacheOptions, Compilation } from "../../" */

require("../helpers/warmup-webpack");


/** @typedef {{ testPath: string, srcPath: string }} TestOptions */
/**
 * @typedef {object} SuiteConfig
 * @property {string} name suite name
 * @property {Configuration["experiments"]=} experiments experiments overrides
 * @property {Configuration["optimization"]=} optimization optimization overrides
 */
/**
 * @typedef {object} WatchTestConfig
 * @property {((i: number, options: Configuration) => string)=} findBundle
 * @property {boolean=} noTests
 * @property {boolean=} unminified keep the output unminified in a `WEBPACK_TEST_MINIMIZE` run, as the case's tests read the code webpack generates
 * @property {boolean=} restartCompiler close the compiler after each step and start a new one
 * @property {boolean=} strictWatchDependencies require identical dependency sets for history-independent fixtures
 * @property {((error: Error, compiler: Compiler | MultiCompiler) => void | Promise<void>)=} watchError check a watch or comparison error and request recovery on the same compiler
 * @property {string=} skipFreshAssetContent reason asset contents depend on build history
 * @property {string=} skipFreshWarnings reason warnings depend on build history
 * @property {string=} skipFreshCompilation reason an independent compilation cannot reproduce this case
 * @property {Record<string, true | string>=} moduleGraphReuse per step, true to require a reused module graph or the fallback reason a rebuild must log
 * @property {Record<string, boolean>=} chunkGraphReuse per step, whether the build must reuse the previous chunk graph
 */

const path = require("path");
const fs = require("graceful-fs");
/** @type {{ sync: (p: string) => void, (p: string, cb: (err: Error | null | undefined) => void): void }} */
const rimraf = require("rimraf");
const { parseResource } = require("../../lib/util/identifier");
const { TestRunner } = require("../harness/runner");
const assertModuleGraph = require("../helpers/assertModuleGraph");
const capMinimizeEcma = require("../helpers/capMinimizeEcma");
const checkArrayExpectation = require("../helpers/checkArrayExpectation");
const chunkGraphReuse = require("../helpers/chunkGraphReuse");
const compareWatchCompilation = require("../helpers/compareWatchCompilation");
const copyDiff = require("../helpers/copyDiff");
const createLazyTestEnv = require("../helpers/createLazyTestEnv");
const deprecationTracking = require("../helpers/deprecationTracking");
const loadWatchConfig = require("../helpers/loadWatchConfig");
const minimizeInline = require("../helpers/minimizeInline");
const minimizesCase = require("../helpers/minimizesCase");
const moduleGraphReuse = require("../helpers/moduleGraphReuse");
const { closePages } = require("../helpers/pageTimers");
const prepareOptions = require("../helpers/prepareOptions");
const recordWatchBuilds = require("../helpers/recordWatchBuilds");
const { remove } = require("../helpers/remove");

/** @typedef {ReturnType<typeof createLazyTestEnv>} LazyTestEnv */

/**
 * Copies each option the suite sets that the case leaves unset.
 * @template {object} T
 * @param {T} options the case's options
 * @param {T} overrides the suite's options
 * @returns {void}
 */
const fillUnset = (options, overrides) => {
	for (const key of /** @type {(keyof T)[]} */ (Object.keys(overrides))) {
		if (options[key] === undefined) {
			options[key] = overrides[key];
		}
	}
};

const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");
const { isInPart } = require("../helpers/testParts");
const testTimeout = require("../helpers/testTimeout");

const testRootDirectory = path.join(__dirname, "..");
// Waits that keep each step's writes after the build before it started:
// file times resolve to a millisecond, and a dropped event is re-sent.
const STEP_DELAY = 10;
const START_DELAY = 20;
const AGGREGATE_TIMEOUT = 20;
const RETOUCH_DELAY = 1000;
const RETOUCH_LIMIT = 5;
// how often a suspended watching checks whether its watcher received the step
const RECEIVE_INTERVAL = 10;
// for how long after a write watchpack reports each event of the file, even
// when its time is the same: the accuracy it assumes for a file's time
const REPORT_WINDOW = 10;

/**
 * @param {string} file file
 * @param {Iterable<string>} paths files or directories
 * @returns {boolean} true when the file is one of the paths or inside one
 */
function isWithin(file, paths) {
	for (const item of paths) {
		if (file === item || file.startsWith(item + path.sep)) return true;
	}
	return false;
}

/**
 * @param {SuiteConfig} config suite config
 */
const describeCases = (config) => {
	describe(config.name, () => {
		beforeAll(() => {
			// other suites' workers create test/js at the same time
			fs.mkdirSync(path.join(testRootDirectory, "js", `${config.name}-src`), {
				recursive: true
			});
		});

		if (process.env.NO_WATCH_TESTS) {
			// eslint-disable-next-line jest/no-disabled-tests
			it.skip("long running tests excluded", () => {});

			return;
		}

		const casesPath = path.join(testRootDirectory, "watchCases");
		const categories = fs.readdirSync(casesPath).map((cat) => ({
			name: cat,
			tests: fs
				.readdirSync(path.join(casesPath, cat))
				.filter((folder) => !folder.includes("_"))
				.filter((testName) => {
					const testDirectory = path.join(casesPath, cat, testName);
					const filterPath = path.join(testDirectory, "test.filter.js");
					if (fs.existsSync(filterPath) && !require(filterPath)(config)) {
						// eslint-disable-next-line jest/no-disabled-tests, jest/valid-describe-callback
						describe.skip(testName, () => it("filtered", () => {}));

						return false;
					}
					return true;
				})
				.sort()
		}));

		for (const category of categories) {
			// eslint-disable-next-line jest/prefer-hooks-on-top, jest/no-duplicate-hooks
			beforeAll(() => {
				const dest = path.join(
					testRootDirectory,
					"js",
					`${config.name}-src`,
					category.name
				);
				// another part of this suite may create it at the same time
				fs.mkdirSync(dest, { recursive: true });
			});

			describe(category.name, () => {
				for (const testName of category.tests) {
					if (!isInPart(`${category.name}/${testName}`)) continue;

					describe(testName, () => {
						const tempDirectory = path.join(
							testRootDirectory,
							"js",
							`${config.name}-src`,
							category.name,
							testName
						);
						const testDirectory = path.join(casesPath, category.name, testName);
						/** @type {Compiler | MultiCompiler | undefined} */
						let watchedCompiler;
						/** @type {ReturnType<typeof recordWatchBuilds> | undefined} */
						let watchBuilds;
						/** @type {Promise<Error | null | undefined> | undefined} */
						let closing;
						/** @type {ReturnType<typeof setTimeout> | undefined} */
						let timer;
						/** @type {ReturnType<typeof setTimeout> | undefined} */
						let retouchTimer;
						/** @type {ReturnType<typeof deprecationTracking.start> | undefined} */
						let deprecationTracker;
						let failed = false;
						/** @type {Error | undefined} */
						let pendingError;
						/** @returns {Promise<Error | null | undefined>} compiler close result */
						const closeCompiler = () => {
							clearTimeout(timer);
							clearTimeout(retouchTimer);
							if (!closing) {
								closing = new Promise((resolve) => {
									if (watchedCompiler) watchedCompiler.close(resolve);
									else resolve(undefined);
								});
							}
							return closing;
						};
						/** @type {{ name: string, done?: boolean, comparing?: boolean, lateHash?: string, pendingStats?: Stats | MultiStats, stats?: Stats | MultiStats, it?: LazyTestEnv["it"], getNumberOfTests?: () => number }[]} */
						const runs = fs
							.readdirSync(testDirectory)
							.sort()
							.filter((name) =>
								fs.statSync(path.join(testDirectory, name)).isDirectory()
							)
							.map((name) => ({ name }));

						beforeAll((done) => {
							rimraf(tempDirectory, done);
						});

						afterEach(async () => {
							const currentTest = global.JEST_STATE_SYMBOL.currentlyRunningTest;
							if (currentTest && currentTest.errors.length > 0) failed = true;
							if (failed) await closeCompiler();
							if (pendingError) {
								const error = pendingError;
								pendingError = undefined;
								throw error;
							}
						});

						it(`${testName} should compile`, (done) => {
							const outputDirectory = path.join(
								testRootDirectory,
								"js",
								config.name,
								category.name,
								testName
							);

							const freshOutputDirectory = path.join(
								testRootDirectory,
								"js",
								`${config.name}-fresh`,
								category.name,
								testName
							);

							rimraf.sync(outputDirectory);
							rimraf.sync(freshOutputDirectory);

							let options = {};
							const configPath = path.join(testDirectory, "webpack.config.js");
							if (fs.existsSync(configPath)) {
								options = prepareOptions(require(configPath), {
									testPath: outputDirectory,
									srcPath: tempDirectory
								});
							}
							const applyConfig = (
								/** @type {Configuration} */ options,
								/** @type {number} */ idx
							) => {
								if (!options.mode) options.mode = "development";
								if (minimizesCase(testDirectory)) {
									if (!options.optimization) options.optimization = {};
									if (!options.optimization.minimize) {
										options.optimization.minimize = true;
									}
									capMinimizeEcma(options);
									minimizeInline(options);
								}
								if (!options.context) options.context = tempDirectory;
								if (!options.entry) options.entry = "./index.js";
								if (!options.target) options.target = "async-node";
								if (!options.output) options.output = {};
								if (!options.output.environment) {
									options.output.environment = {};
								}
								if (
									options.output.environment.optionalChaining === undefined &&
									!supportsOptionalChaining()
								) {
									// generated runtime runs in this Node.js process; avoid `?.` on Node < 14
									options.output.environment.optionalChaining = false;
								}
								if (
									options.output.environment.hasOwn === undefined &&
									!supportsObjectHasOwn()
								) {
									// generated runtime runs in this Node.js process; avoid `Object.hasOwn` on Node < 16.9
									options.output.environment.hasOwn = false;
								}
								if (options.output.clean === undefined) {
									options.output.clean = true;
								}
								if (!options.output.path) options.output.path = outputDirectory;
								if (typeof options.output.pathinfo === "undefined") {
									options.output.pathinfo = true;
								}
								if (!options.output.filename) {
									options.output.filename = `bundle${
										options.output.module ? ".mjs" : ".js"
									}`;
								}
								if (
									options.cache &&
									/** @type {FileCacheOptions} */ (
										options.cache
									).type === "filesystem"
								) {
									const cacheDirectory = path.join(tempDirectory, ".cache");
									/** @type {FileCacheOptions} */ (
										options.cache
									).cacheDirectory = cacheDirectory;
									/** @type {FileCacheOptions} */ (
										options.cache
									).name = `config-${idx}`;
									// Every compiler would read and hash all of webpack's own code.
									/** @type {FileCacheOptions} */ (
										options.cache
									).buildDependencies = {
										defaultWebpack: [],
										.../** @type {FileCacheOptions} */ (options.cache)
											.buildDependencies
									};
								}
								if (config.experiments) {
									if (!options.experiments) options.experiments = {};
									fillUnset(options.experiments, config.experiments);
								}
								if (config.optimization) {
									if (!options.optimization) options.optimization = {};
									fillUnset(options.optimization, config.optimization);
								}
							};
							if (Array.isArray(options)) {
								for (const [idx, item] of options.entries()) {
									applyConfig(item, idx);
								}
							} else {
								applyConfig(options, 0);
							}
							/** @returns {Promise<Configuration[]>} independent configurations */
							const createFreshOptions = async () => {
								const freshOptions = fs.existsSync(configPath)
									? await prepareOptions(loadWatchConfig(configPath), {
											testPath: outputDirectory,
											srcPath: tempDirectory
										})
									: {};
								const configurations = Array.isArray(freshOptions)
									? freshOptions
									: [freshOptions];
								for (const [index, options] of configurations.entries()) {
									applyConfig(options, index);
								}
								return configurations;
							};

							const testConfigPath = path.join(testDirectory, "test.config.js");
							// A fresh compiler per step reads the cache back from disk
							const restartCompiler = Boolean(
								fs.existsSync(testConfigPath) &&
									require(testConfigPath).restartCompiler
							);
							const state = {};
							let runIdx = 0;
							let waitMode = false;
							let run = runs[runIdx];
							/** @type {string | null | undefined} */
							let triggeringFilename;
							let lastHash = "";
							let lastChildrenCount = 0;
							/** @type {Set<string>} */
							const lastFileDependencies = new Set();
							/** @type {string[]} */
							let lastContextDependencies = [];
							/** @type {Set<string>} */
							let lastMissingDependencies = new Set();
							// watched files the current step changed which no build has reported yet
							/** @type {Set<string>} */
							let unseenChanges = new Set();
							// builds started so far, and how many had started when the step was written
							const buildCount = { started: 0, beforeStep: 0 };
							// the same per child compiler, whose stats stay its last build's until it rebuilds
							/** @type {Map<Compiler, number>} */
							const childBuilds = new Map();
							/** @type {Map<Compiler, number>} */
							let childBuildsBeforeStep = new Map();
							// files the current step wrote, and until when the next step waits for the
							// watcher to know them, as a case may hide one from it
							/** @type {Set<string>} */
							let writtenFiles = new Set();
							let settleDeadline = 0;
							// watched files the current step changed, kept after builds report them
							/** @type {Set<string>} */
							let stepChanges = new Set();
							// changes and removals the watchers delivered since the current step was written
							/** @type {Set<string>} */
							let receivedChanges = new Set();
							/** @type {Map<Compiler, Compilation>} */
							const lastChildCompilations = new Map();
							// each child's stats from the builds of the current step
							/** @type {Map<Compiler, Stats>} */
							let stepStats = new Map();
							// each child's changed and removed files over the builds of the current step
							/** @type {Map<Compiler, Set<string>>} */
							let stepReports = new Map();
							/**
							 * Changes of the step no build reported, as it stopped depending on them first.
							 * @type {Set<string>}
							 */
							let droppedChanges = new Set();
							// whether a step's build is being compared and tested, and what each
							// watcher reported since
							let checkingStep = false;
							/** @type {Map<Compiler, () => void>} */
							const heldReports = new Map();
							/** @type {Map<Compiler, number>} */
							const buildStartTimes = new Map();

							/**
							 * Adds what a child's last build reported to the current step's reports.
							 * @param {Compiler} child child compiler
							 * @returns {void}
							 */
							const recordStepReports = (child) => {
								// a child yet to rebuild still shows its last build's reports
								if (
									(childBuilds.get(child) || 0) <=
									(childBuildsBeforeStep.get(child) || 0)
								) {
									return;
								}
								let reported = stepReports.get(child);
								if (reported === undefined) {
									reported = new Set();
									stepReports.set(child, reported);
								}
								for (const file of child.modifiedFiles || []) reported.add(file);
								for (const file of child.removedFiles || []) reported.add(file);
							};

							const currentWatchStepModule = require("../helpers/currentWatchStep");

							/** @type {((err?: Error | null) => void) | undefined} */
							let compilationFinished = done;
							/**
							 * @param {Error | null=} error compilation failure
							 * @returns {void}
							 */
							const finish = (error) => {
								const callback = compilationFinished;
								compilationFinished = undefined;
								if (callback) callback(error);
							};
							/**
							 * @param {Error} error original failure
							 * @returns {Promise<void>} cleanup before reporting the failure
							 */
							const fail = async (error) => {
								if (failed) return;
								failed = true;
								if (watchBuilds) watchBuilds.annotate(error);
								pendingError = error;
								await closeCompiler();
								if (compilationFinished) {
									pendingError = undefined;
									finish(error);
								}
							};
							/**
							 * Makes a failing test of the step also print the step's builds.
							 * @param {LazyTestEnv["it"]} it the step's `it`
							 * @returns {LazyTestEnv["it"]} the same `it`, whose failures name the builds
							 */
							const withStepBuilds = (it) => (name, fn, timeout) => {
								if (!fn) return it(name, fn, timeout);
								/**
								 * @template T
								 * @param {T} error a failure of the test
								 * @returns {T} the failure, now naming the step's builds
								 */
								const annotate = (error) => {
									if (watchBuilds) watchBuilds.annotate(error);
									return error;
								};
								if (fn.length >= 1) {
									const test = /** @type {(done: jest.DoneCallback) => void} */ (
										fn
									);
									return it(
										name,
										(done) => {
											/** @type {jest.DoneCallback} */
											const annotatedDone = Object.assign(
												(/** @type {Parameters<jest.DoneCallback["fail"]>[0]} */ error) =>
													error ? done(annotate(error)) : done(),
												{ fail: done.fail }
											);

											try {
											test(annotatedDone);
										} catch (error) {
											throw annotate(error);
										}
										},
										timeout
									);
								}
								const test = /** @type {() => void | Promise<void>} */ (fn);
								return it(
									name,
									async () => {
										try {
											await test();
										} catch (error) {
											throw annotate(error);
										}
									},
									timeout
								);
							};
							/** @type {{ step: string | undefined }} */ (
								currentWatchStepModule
							).step = run.name;
							copyDiff(path.join(testDirectory, run.name), tempDirectory, true);

							/** @type {WatchTestConfig} */
							let testConfig = {
								findBundle(_, options) {
									const ext = path.extname(
										parseResource(
											/** @type {string} */ (
												/** @type {NonNullable<Configuration["output"]>} */ (
													options.output
												).filename
											)
										).path
									);
									return `./bundle${ext}`;
								}
							};
							try {
								// try to load a test file
								testConfig = Object.assign(
									testConfig,
									require(path.join(testDirectory, "test.config.js"))
								);
							} catch (_err) {
								// empty
							}

							/**
							 * Describes where the step's unreported changes went, for the failure message.
							 * @param {Compiler[]} compilers watched compilers
							 * @returns {string} each child's builds, reports and watcher state
							 */
							const describeUnseenChanges = (compilers) =>
								[
									...compilers.map((child, index) => {
										const { watching } = child;
										const watcher =
											watching && (watching.watcher || watching.pausedWatcher);
										const info = watcher && watcher.getInfo && watcher.getInfo();
										return `child ${index}: ${JSON.stringify({
											builds:
												(childBuilds.get(child) || 0) -
												(childBuildsBeforeStep.get(child) || 0),
											reported: [...(stepReports.get(child) || [])],
											watching: watching && {
												running: watching.running,
												invalid: watching.invalid,
												suspended: watching.suspended,
												blocked: watching.blocked,
												watcher: watching.watcher
													? "active"
													: watching.pausedWatcher
														? "paused"
														: "none"
											},
											pending: info && {
												changes: [...(info.changes || [])],
												removals: [...(info.removals || [])]
											}
										})}`;
									}),
									`delivered: ${JSON.stringify([...receivedChanges])}`
								].join("\n");

							/**
							 * Gives the watcher a new mtime for each change no build reported while idle.
							 * @param {Compiler[]} compilers watched compilers
							 * @param {number} retries re-touches left before the step fails
							 */
							const retouchUnseenChanges = (compilers, retries) => {
								retouchTimer = setTimeout(() => {
									if (failed || unseenChanges.size === 0) return;
									// a build still running reports the changes when it ends
									if (
										compilers.some(
											(child) => child.watching && child.watching.running
										)
									) {
										return retouchUnseenChanges(compilers, retries);
									}
									if (retries === 0) {
										return fail(
											new Error(
												`No build reported the change to ${[...unseenChanges].join(", ")} in step ${run.name}\n${describeUnseenChanges(compilers)}`
											)
										);
									}
									for (const child of compilers) {
										const { watching } = child;
										const compilation = lastChildCompilations.get(child);
										if (!watching || !watching.suspended || !compilation) continue;
										// a watch the OS dropped under load reports no re-touch either: a new
										// watcher from the last start time reports every change since then
										watching.watch(
											compilation.fileDependencies,
											compilation.contextDependencies,
											compilation.missingDependencies
										);
									}
									// macOS can drop a change event entirely
									const now = new Date();
									for (const file of unseenChanges) {
										if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
											// a created directory is re-sent by creating it again, which
											// a new mtime on it is not to the parent watching for it
											const away = `${file}.retouch`;
											fs.renameSync(file, away);
											fs.renameSync(away, file);
										} else if (fs.existsSync(file)) {
											// a new mtime alone went unreported on macOS once (#22801), so the
											// file is replaced by a copy, which arrives as a fresh file
											const copy = `${file}.retouch`;
											fs.copyFileSync(file, copy);
											fs.utimesSync(copy, now, now);
											fs.renameSync(copy, file);
										} else if (fs.existsSync(path.dirname(file))) {
											// a dropped deletion is re-sent by deleting again; no build
											// runs between the two calls, so none sees the file
											fs.writeFileSync(file, "");
											fs.unlinkSync(file);
										}
									}
									retouchUnseenChanges(compilers, retries - 1);
								}, RETOUCH_DELAY);
							};

							/**
							 * Whether a watcher still holds a change it has not reported, which the
							 * next step would take for its own and build before that one arrives.
							 * @param {NonNullable<Compiler["watching"]>} watching a watching
							 * @returns {boolean} true when a build of the last step's files is due
							 */
							const hasPendingChanges = ({ compiler, watcher }) => {
								// between a build and its new watcher only the paused one is left,
								// whose last changes would pass for the next step's
								if (!watcher) return !compiler.idle;
								if (!watcher.getInfo) return false;
								const { changes, removals, fileTimeInfoEntries } =
									watcher.getInfo();
								if ((changes && changes.size) || (removals && removals.size)) {
									return true;
								}
								// a created file is reported once the watcher has read its time
								return (
									Date.now() < settleDeadline &&
									[...writtenFiles].some(
										(file) =>
											lastFileDependencies.has(file) &&
											!fileTimeInfoEntries.get(file) &&
											fs.existsSync(file)
									)
								);
							};

							/**
							 * Resumes the watchings once their watchers received every pending change.
							 * @param {NonNullable<Compiler["watching"]>[]} watchings suspended watchings
							 * @param {Set<string>} pending changes of the step not received yet
							 * @param {number} deadline when to resume even with changes missing
							 * @param {number=} receivedAt when the last change was seen received
							 */
							const resumeWhenReceived = (
								watchings,
								pending,
								deadline,
								receivedAt = Date.now()
							) => {
								if (failed) return;
								const waiting = pending.size > 0;
								const received = [...receivedChanges];
								for (const watching of watchings) {
									// a paused watcher still collects what arrives after its last report
									const watcher = watching.watcher || watching.pausedWatcher;
									if (!watcher || !watcher.getInfo) continue;
									const { changes, removals } = watcher.getInfo();
									received.push(...(changes || []), ...(removals || []));
								}
								const compilations = [...lastChildCompilations.values()];
								for (const file of pending) {
									// a file watched itself is not seen through its directory, which
									// reports a sibling added next to it before the file's own change
									const exact = compilations.some(({ fileDependencies }) =>
										fileDependencies.has(file)
									);
									if (
										(exact ? received.includes(file) : isWithin(file, received)) ||
										received.some((item) => isWithin(item, [file]))
									) {
										pending.delete(file);
									}
								}
								// a case may hide a change from its watcher, so stop waiting
								// before the retouches give up on it
								const now = Date.now();
								if (waiting) receivedAt = now;
								// a change reported no earlier than its build starts is built again
								if (now < deadline && now <= receivedAt + REPORT_WINDOW) {
									timer = setTimeout(
										() => resumeWhenReceived(watchings, pending, deadline, receivedAt),
										RECEIVE_INTERVAL
									);
									return;
								}
								for (const watching of watchings) watching.resume();
							};

							/**
							 * Records each change and removal the compiler's watchers deliver.
							 * @param {Compiler} child watched compiler
							 */
							const recordReceivedChanges = (child) => {
								const { watchFileSystem } = child;
								if (!watchFileSystem) return;
								const watch = watchFileSystem.watch.bind(watchFileSystem);
								watchFileSystem.watch = (
									files,
									directories,
									missing,
									startTime,
									watchOptions,
									callback,
									callbackUndelayed
								) =>
									watch(
										files,
										directories,
										missing,
										startTime,
										watchOptions,
										(error, fileTimes, contextTimes, changes, removals) => {
											for (const file of changes || []) receivedChanges.add(file);
											for (const file of removals || []) receivedChanges.add(file);
											callback(error, fileTimes, contextTimes, changes, removals);
										},
										callbackUndelayed
									);
							};

							/**
							 * Whether a report names only what was written before the last build
							 * started, which that build has read; a removal is dated by its directory.
							 * @param {Compiler} child watched compiler
							 * @param {Iterable<string>} items changed and removed paths
							 * @returns {boolean} true when the report repeats an earlier one
							 */
							const isRepeatedReport = (child, items) => {
								// a file's time can read earlier than the clock, and a step's build
								// starts at least this long after the step's last change
								const startTime =
									(buildStartTimes.get(child) || 0) - REPORT_WINDOW;
								for (const item of items) {
									let written = item;
									while (!fs.existsSync(written)) written = path.dirname(written);
									if (fs.statSync(written).mtimeMs >= startTime) return false;
								}
								return true;
							};

							/**
							 * Keeps repeated reports of a watcher back while a step is checked.
							 * WHY: macOS can report one write again at any later time, so no wait
							 * rules the repeat out, and its build changed what the case's plugins
							 * recorded before the step's tests read it.
							 * @param {Compiler} child watched compiler
							 * @returns {void}
							 */
							const holdReportsWhileChecking = (child) => {
								const { watchFileSystem } = child;
								if (!watchFileSystem) return;
								const watch = watchFileSystem.watch.bind(watchFileSystem);
								watchFileSystem.watch = (
									files,
									directories,
									missing,
									startTime,
									watchOptions,
									callback,
									callbackUndelayed
								) => {
									// a build in between started later, so it read the held change
									heldReports.delete(child);
									return watch(
										files,
										directories,
										missing,
										startTime,
										watchOptions,
										(...report) => {
											const [error, , , changes, removals] = report;
											if (
												checkingStep &&
												!error &&
												isRepeatedReport(child, [
													...(changes || []),
													...(removals || [])
												])
											) {
												heldReports.set(child, () => callback(...report));
											} else {
												callback(...report);
											}
										},
										callbackUndelayed
									);
								};
							};

							/**
							 * Delivers the reports held while the step was checked.
							 * @returns {void}
							 */
							const releaseReports = () => {
								checkingStep = false;
								const reports = [...heldReports.values()];
								heldReports.clear();
								for (const report of reports) report();
							};

							const startCompiler = () => {
								try {
									if (!deprecationTracker) {
										deprecationTracker = deprecationTracking.start();
									}

									const webpack = require("../..");

									const compiler = webpack(options);
									watchedCompiler = compiler;
									const compare = compareWatchCompilation(
										compiler,
										createFreshOptions,
										freshOutputDirectory,
										testConfig
									);
									const compilers =
										compiler instanceof webpack.MultiCompiler
											? compiler.compilers
											: [compiler];
									watchBuilds = recordWatchBuilds(compilers);
									/** @type {Map<Compiler, Stats>} */
									const latestStats = new Map();
									for (const child of compilers) {
										child.hooks.watchRun.tap("WatchTestCasesTest", () => {
											buildCount.started++;
											buildStartTimes.set(child, Date.now());
											childBuilds.set(child, (childBuilds.get(child) || 0) + 1);
										});
										child.hooks.finishMake.tap(
											{ name: "WatchTestCasesTest", stage: Infinity },
											assertModuleGraph
										);
										recordReceivedChanges(child);
										if (testConfig.watchError) {
											// The failed build took the step's changes, and the recovery build
											// reads none when the watcher delivered them all to the failed one;
											// read here, before a MultiCompiler's close clears them.
											child.hooks.failed.tap("WatchTestCasesTest", () =>
												recordStepReports(child)
											);
										}
										holdReportsWhileChecking(child);
									}
									/**
									 * @param {Error} error watch or comparison failure
									 * @returns {Promise<void>} error handling and optional recovery
									 */
									const handleWatchError = async (error) => {
										try {
											if (!testConfig.watchError) throw error;
											await testConfig.watchError(error, compiler);
										} catch (error) {
											await fail(/** @type {Error} */ (error));
										}
									};
									compiler.hooks.invalid.tap(
										"WatchTestCasesTest",
										(filename, _mtime) => {
											triggeringFilename = filename;
										}
									);
									compiler.watch(
										{
											aggregateTimeout: AGGREGATE_TIMEOUT
										},
										async function handleWatchResult(
											err,
											/** @type {Stats | MultiStats | undefined} */ stats
										) {
											try {
												if (failed) return;
												if (err) return handleWatchError(err);
												if (!stats) {
													throw new Error("No stats reported from Compiler");
												}
												// Retain every child's hash and dependencies without changing
												// the partial results exposed by MultiCompiler to the tests.
												for (const result of "stats" in stats ? stats.stats : [stats]) {
													latestStats.set(result.compilation.compiler, result);
												}
												const hash = [...latestStats.values()]
													.map((result) => result.hash)
													.join("");
												if (waitMode) return;
												// a late event of the last step can start a build just before this
												// step is written; it read the old files, and the new ones start the next
												if (buildCount.started <= buildCount.beforeStep) return;
												// a multi-compiler reports only the children that built since its last
												// report, so a child built late arrives alone: assert on all of the step
												if ("stats" in stats) {
													const children = /** @type {Stats[]} */ (
														stats.stats
													);
													for (const childStats of children) {
														stepStats.set(childStats.compilation.compiler, childStats);
													}
													children.length = 0;
													for (const child of compilers) {
														const childStats = stepStats.get(child);
														if (childStats !== undefined) children.push(childStats);
													}
												}
												// macOS can report one step's changes over more than the aggregate
												// timeout; a build that missed some reuses the stale cached module,
												// and the late change starts the build this step's tests wait for
												/**
												 * @param {Compiler} child child compiler
												 * @returns {boolean} true, when it built since the step was written
												 */
												const builtThisStep = (child) =>
													(childBuilds.get(child) || 0) >
													(childBuildsBeforeStep.get(child) || 0);
												for (const child of compilers) recordStepReports(child);
												/**
												 * @param {Compiler} child child compiler
												 * @param {string} file a file the step changed
												 * @returns {boolean} true, when a build of the child this step reported it
												 */
												const reportedBy = (child, file) => {
													const reported = stepReports.get(child);
													if (reported === undefined) return false;
													const compilation = lastChildCompilations.get(child);
													// a watched directory reports itself, not the file inside it
													const items = [...reported];
													return (
														// a file watched itself is not seen through its directory, which
														// reports a sibling added next to it before the file's own change
														(compilation !== undefined && compilation.fileDependencies.has(file)
															? reported.has(file)
															: isWithin(file, items)) ||
														items.some((item) => isWithin(item, [file]))
													);
												};
												/**
												 * @param {Compiler} child child compiler
												 * @param {string} file a file the step changed
												 * @returns {boolean} true, when the child's last step watched it
												 */
												const watchedBy = (child, file) => {
													const compilation = lastChildCompilations.get(child);
													return (
														compilation !== undefined &&
														(compilation.fileDependencies.has(file) ||
															compilation.missingDependencies.has(file) ||
															isWithin(file, [...compilation.contextDependencies]))
													);
												};
												for (const file of unseenChanges) {
													// two children watching one file each see it: a child that saw only
													// some of a step's changes built stale, and a late event rebuilds it
													const watchers = compilers.filter((child) =>
														watchedBy(child, file)
													);
													if (
														watchers.length > 0
															? watchers.every((child) => reportedBy(child, file))
															: compilers.some((child) => reportedBy(child, file))
													) {
														unseenChanges.delete(file);
													}
												}
												// a change the build no longer depends on (a deleted import, a context
												// entry gone when it read the directory) cannot make it stale; a file
												// created in a context or once missing is seen only through its report
												const builds = /** @type {Stats[]} */ (
													"stats" in stats ? stats.stats : [stats]
												);
												for (const file of unseenChanges) {
													const exists = fs.existsSync(file);
													if (
														builds.every(
															({ compilation }) =>
																!(compilation.fileDependencies.has(file) ||
																(exists
																	? compilation.missingDependencies.has(file) ||
																		isWithin(file, compilation.contextDependencies)
																	: [
																			...compilation.fileDependencies,
																			...compilation.contextDependencies
																		].some((item) => isWithin(item, [file]))))
														)
													) {
														droppedChanges.add(file);
														unseenChanges.delete(file);
													}
												}
												// one child's change event can land past the aggregate timeout under
												// load: wait (re-sending if dropped) while a child that watched a
												// changed file still shows its last build
												const waitingFor = [...stepChanges].filter((file) =>
													compilers.some(
														(child) => !builtThisStep(child) && watchedBy(child, file)
													)
												);
												if (waitingFor.length > 0) {
													for (const file of waitingFor) unseenChanges.add(file);
													clearTimeout(retouchTimer);
													retouchUnseenChanges(compilers, RETOUCH_LIMIT);
													return;
												}
												if (unseenChanges.size > 0) return;
												clearTimeout(retouchTimer);
												// a file reported twice is not built again, so its loader starts no child
												// compilation, whose hash is part of the build's
												const childrenCount = builds.reduce(
													(count, { compilation }) =>
														count + compilation.children.length,
													0
												);
												const isRepeat =
													hash === lastHash ||
													(childrenCount < lastChildrenCount &&
														builds.every(({ compilation }) =>
															[...compilation.modules].every(
																(module) => !compilation.builtModules.has(module)
															)
														));
												// a late event can rebuild what the build being compared left stale:
												// that build's comparison, or the recovery it fails into, decides
												if (run.comparing) {
													// Recovery can finish before the failed comparison requests it.
													run.pendingStats = stats;
													// the first that differs stays, so a later one cannot hide it
													if (!isRepeat && run.lateHash === undefined) {
														run.lateHash = hash;
													}
													return;
												}
												if (run.done && isRepeat) return;
												if (run.done) {
													throw new Error(
														`Compilation changed but no change was issued ${lastHash} != ${hash} (run ${runIdx})\n` +
															`Triggering change: ${triggeringFilename}`
													);
												}
												lastHash = hash;
												lastChildrenCount = childrenCount;
												run.done = true;
												run.comparing = true;
												run.lateHash = undefined;
												checkingStep = true;
												try {
													await compare(stats);
												} catch (error) {
													run.done = false;
													// a late report may build what this build left stale
													releaseReports();
													await handleWatchError(/** @type {Error} */ (error));
													run.comparing = false;
													const pendingStats = run.pendingStats;
													run.pendingStats = undefined;
													if (!failed && pendingStats) {
														await handleWatchResult(null, pendingStats);
													}
													return;
												}
												run.comparing = false;
												run.pendingStats = undefined;
												if (run.lateHash !== undefined) {
													throw new Error(
														`Compilation changed but no change was issued ${hash} != ${run.lateHash} (run ${runIdx})\n` +
															`Triggering change: ${triggeringFilename}`
													);
												}
												if (failed) return;
												const stepBuilds = builds.filter(({ compilation }) =>
													builtThisStep(compilation.compiler)
												);
												/**
												 * @param {Stats} stepStats a build of this step
												 * @returns {boolean} true, when its compiler built once in this step
												 */
												const builtOnce = ({ compilation: { compiler: child } }) =>
													(childBuilds.get(child) || 0) -
														(childBuildsBeforeStep.get(child) || 0) ===
														1 &&
													// a watched change it never reported split the batch as well
													[...droppedChanges].every((file) => !watchedBy(child, file));
												moduleGraphReuse.assert(
													stepBuilds,
													testName,
													run.name,
													testConfig.moduleGraphReuse,
													builtOnce
												);
												chunkGraphReuse.assert(
													stepBuilds,
													run.name,
													testConfig.chunkGraphReuse,
													builtOnce
												);
												run.stats = stats;
												lastFileDependencies.clear();
												lastContextDependencies = [];
												lastMissingDependencies = new Set();
												for (const { compilation } of latestStats.values()) {
													lastChildCompilations.set(compilation.compiler, compilation);
													// a missing directory is watched for existence, not content
													for (const file of compilation.fileDependencies) {
														lastFileDependencies.add(file);
													}
													for (const file of compilation.missingDependencies) {
														lastFileDependencies.add(file);
														lastMissingDependencies.add(file);
													}
													lastContextDependencies.push(
														...compilation.contextDependencies
													);
												}
												const statOptions = {
													preset: "verbose",
													cached: true,
													cachedAssets: true,
													cachedModules: true,
													colors: false
												};
												fs.mkdirSync(outputDirectory, { recursive: true });
												// verbose stats cost as much as the build; WEBPACK_TEST_STATS=1 writes them
												if (process.env.WEBPACK_TEST_STATS) {
													fs.writeFileSync(
														path.join(
															outputDirectory,
															`stats.${runs[runIdx] && runs[runIdx].name}.txt`
														),
														stats.toString(statOptions),
														"utf8"
													);
												}
												const jsonStats = stats.toJson({
													errorDetails: true
												});
												if (
													checkArrayExpectation(
														path.join(testDirectory, run.name),
														jsonStats,
														"error",
														"Error",
														options,
														fail
													)
												) {
													return;
												}
												if (
													checkArrayExpectation(
														path.join(testDirectory, run.name),
														jsonStats,
														"warning",
														"Warning",
														options,
														fail
													)
												) {
													return;
												}

												if (testConfig.noTests) {
													return process.nextTick(finish);
												}
												const { results } = TestRunner.runBundles({
													optionsArr: Array.isArray(options)
														? options
														: [options],
													outputDirectory,
													testConfig: {
														...testConfig,
														evaluateScriptOnAttached: true
													},
													category,
													testName,
													setupRunner: ({ runner, index }) => {
														runner.mergeModuleScope({
															it: withStepBuilds(
																/** @type {LazyTestEnv["it"]} */ (run.it)
															),
															beforeEach: _beforeEach,
															afterEach: _afterEach,
															STATS_JSON: jsonStats,
															COMPILER: compiler,
															FRESH_OUTPUT_DIRECTORY: path.join(
																freshOutputDirectory,
																String(index)
															),
															STATE: state,
															WATCH_STEP: run.name
														});
													},
													getBundlePaths: (i, options) =>
														/** @type {NonNullable<WatchTestConfig["findBundle"]>} */ (
															testConfig.findBundle
														)(i, options)
												});
												await Promise.all(results);
												if (failed) return;

												if (
													/** @type {() => number} */ (run.getNumberOfTests)() <
													1
												) {
													throw new Error("No tests exported by test case");
												}

												/** @type {LazyTestEnv["it"]} */ (run.it)(
													"should compile the next step",
													(
														/** @type {(err?: Error | null) => void} */ done
													) => {
														if (failed) return done();
														compilationFinished = done;
														runIdx++;
														if (runIdx < runs.length) {
															run = runs[runIdx];
															waitMode = true;
															releaseReports();
															settleDeadline = Date.now() + RETOUCH_DELAY;
															/**
															 * Writes the next step once no build of the last one is running.
															 * @returns {Promise<void>} the step written, or its retry scheduled
															 */
															const writeStep = async () => {
																try {
																	if (restartCompiler) {
																		// closing stores the pack, so the next compiler
																		// restores every unchanged module from disk
																		const error = await closeCompiler();
																		if (error) throw error;
																		closing = undefined;
																	}
																	// WHY: a watcher may report a step's files in two builds, and a
																	// config's hooks see each; build a step once the watchers received
																	// all of it, also as a fatal error stops a build that missed some.
																	/** @type {NonNullable<Compiler["watching"]>[]} */
																	const suspended = [];
																	if (!restartCompiler && watchedCompiler) {
																		for (const child of "compilers" in watchedCompiler
																			? watchedCompiler.compilers
																			: [watchedCompiler]) {
																			if (child.watching) suspended.push(child.watching);
																		}
																	}
																	// a late event of the last step can start a build of its files, whose
																	// hooks would already see the new step: write it once that build ended
																	if (
																		suspended.some(
																			(watching) =>
																				watching.running ||
																				watching.invalid ||
																				hasPendingChanges(watching)
																		)
																	) {
																		timer = setTimeout(writeStep, RECEIVE_INTERVAL);
																		return;
																	}
																	waitMode = false;
																	for (const watching of suspended) watching.suspend();
																	receivedChanges = new Set();
																	/** @type {{ step: string | undefined }} */ (
																		currentWatchStepModule
																	).step = run.name;
																	/** @type {Set<string>} */
																	const changed = new Set();
																	if (watchBuilds) watchBuilds.reset();
																	copyDiff(
																		path.join(testDirectory, run.name),
																		tempDirectory,
																		false,
																		changed
																	);
																	writtenFiles = changed;
																	buildCount.beforeStep = buildCount.started;
																	childBuildsBeforeStep = new Map(childBuilds);
																	stepStats = new Map();
																	stepReports = new Map();
																	droppedChanges = new Set();
																	stepChanges = new Set();
																	unseenChanges = new Set();
																	if (!restartCompiler && watchedCompiler) {
																		// only a file the last build watched reports its change
																		for (const file of changed) {
																			if (
																				lastFileDependencies.has(file) ||
																				isWithin(file, lastContextDependencies)
																			) {
																				unseenChanges.add(file);
																				continue;
																			}
																			// a file created in a missing directory reports that directory
																			let directory = path.dirname(file);
																			while (
																				!lastMissingDependencies.has(directory) &&
																				path.dirname(directory) !== directory
																			) {
																				directory = path.dirname(directory);
																			}
																			if (lastMissingDependencies.has(directory)) {
																				unseenChanges.add(directory);
																			}
																		}
																		// WatchIgnorePlugin marks what no build will report, and a managed
																		// or immutable path reports its package, not the file changed in it
																		const children =
																			"compilers" in watchedCompiler
																				? watchedCompiler.compilers
																				: [watchedCompiler];
																		for (const child of children) {
																			for (const file of unseenChanges) {
																				// even a managed path reports a directory appearing, and a watched file
																				// itself: a build seeing `index.js` before `package.json` reads the old version
																				if (lastFileDependencies.has(file)) continue;
																				for (const item of [
																					...child.managedPaths,
																					...child.immutablePaths
																				]) {
																					if (
																						typeof item === "string"
																							? isWithin(file, [path.resolve(item)])
																							: item.test(file)
																					) {
																						unseenChanges.delete(file);
																					}
																				}
																			}
																			const watcher =
																				child.watching && child.watching.watcher;
																			if (!watcher || !watcher.getInfo) continue;
																			const info = watcher.getInfo();
																			/** @type {string[]} */
																			const ignored = [];
																			for (const [item, entry] of [
																				...info.fileTimeInfoEntries,
																				...info.contextTimeInfoEntries
																			]) {
																				if (entry === "ignore") ignored.push(item);
																			}
																			for (const file of unseenChanges) {
																				if (isWithin(file, ignored)) unseenChanges.delete(file);
																			}
																		}
																		stepChanges = new Set(unseenChanges);
																		if (unseenChanges.size > 0) {
																			retouchUnseenChanges(children, RETOUCH_LIMIT);
																		}
																	}
																	if (suspended.length > 0) {
																		resumeWhenReceived(
																			suspended,
																			new Set(unseenChanges),
																			Date.now() + RETOUCH_DELAY * (RETOUCH_LIMIT - 1)
																		);
																	}
																	if (restartCompiler) startCompiler();
																} catch (error) {
																	fail(/** @type {Error} */ (error));
																}
															};
															timer = setTimeout(writeStep, STEP_DELAY);
														} else {
															const deprecations =
																/** @type {NonNullable<typeof deprecationTracker>} */ (
																	deprecationTracker
																)();
															if (
																checkArrayExpectation(
																	testDirectory,
																	{ deprecations },
																	"deprecation",
																	"Deprecation",
																	options,
																	fail
																)
															) {
																return;
															}
															closeCompiler().then(finish);
														}
													},
													testTimeout(45000)
												);

												finish();
											} catch (error) {
												await fail(/** @type {Error} */ (error));
											}
										}
									);
								} catch (error) {
									fail(/** @type {Error} */ (error));
								}
							};
							timer = setTimeout(startCompiler, START_DELAY);
						}, testTimeout(45000));

						for (const run of runs) {
							const { it: _it, getNumberOfTests } = createLazyTestEnv(
								testTimeout(10000),
								run.name
							);
							run.it = _it;
							run.getNumberOfTests = getNumberOfTests;

							it(`${run.name} should allow to read stats`, (done) => {
								if (run.stats) {
									run.stats.toString({ all: true });
									run.stats = undefined;
								}
								done();
							});
						}

						// eslint-disable-next-line jest/prefer-hooks-on-top
						afterAll(async () => {
							closePages();
							const error = await closeCompiler();
							watchedCompiler = undefined;
							if (deprecationTracker) deprecationTracker();
							remove(tempDirectory);
							if (error && !failed) throw error;
						});

						const {
							it: _it,
							beforeEach: _beforeEach,
							afterEach: _afterEach
						} = createLazyTestEnv(testTimeout(10000));
					});
				}
			});
		}
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;
