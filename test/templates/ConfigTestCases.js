"use strict";

/** @import { FileCacheOptions, Configuration, Compilation, Compiler, Stats, StatsCompilation, StatsError, StatsModule } from "../../" */
/** @import { LoggerConsole } from "../../lib/logging/createConsoleLogger.js" */
/** @import { ModuleExports, ModuleScope, Target, TestConfig as RunnerTestConfig } from "../harness/runner/index.js" */
/** @import { Subject } from "../helpers/ecmaConformance.js" */
/** @import { Subject as AnalyzableConformanceSubject } from "../helpers/analyzableConformance.js" */

require("../helpers/warmup-webpack");


/** @typedef {{ testPath: string }} TestOptions */
/**
 * @typedef {object} SuiteConfig
 * @property {string} name suite name
 * @property {FileCacheOptions=} cache filesystem cache options
 */
/**
 * @typedef {object} TestConfig
 * @property {((i: number, options: Configuration) => string | undefined)=} findBundle
 * @property {number=} timeout
 * @property {number=} compileTimeout the least time each compile of the case gets, for a case a slow runtime takes past the defaults
 * @property {boolean=} noTests
 * @property {boolean=} unminified keep the output unminified in a `WEBPACK_TEST_MINIMIZE` run, as the case's tests read the code webpack generates
 * @property {boolean=} ecmaConformance hold every emitted asset to `output.environment`, not only webpack's runtime modules — the case's own sources must then stay within it too
 * @property {RegExp[]=} ecmaConformanceExpected findings the case declares deliberate, each with the reason next to it; an entry that stops matching fails the case
 * @property {RegExp[]=} analyzableConformanceExpected ESM output a foreign bundler cannot follow that the case declares deliberate, each with the reason next to it; an entry that stops matching fails the case
 * @property {boolean=} restrictEnvironment run the bundle in a realm that really lacks what `output.environment` says the target lacks
 * @property {(() => void)=} beforeExecute
 * @property {((options: Configuration) => void)=} afterExecute
 * @property {((scope: ModuleScope, options: Configuration, target: Target) => void)=} moduleScope
 * @property {RunnerTestConfig["setupDocument"]=} setupDocument prepare the page once per run, before any bundle executes
 */

const path = require("path");
const fs = require("graceful-fs");
/** @type {{ sync: (p: string) => void }} */
const rimraf = require("rimraf");
const { parseResource } = require("../../lib/util/identifier");
const { TestRunner } = require("../harness/runner");
const { registerPerCaseSnapshotHooks } = require("../harness/snapshot");
const {
	reportAnalyzableConformance
} = require("../helpers/analyzableConformance");
const capMinimizeEcma = require("../helpers/capMinimizeEcma");
const captureStdio = require("../helpers/captureStdio");
const checkArrayExpectation = require("../helpers/checkArrayExpectation");
const createLazyTestEnv = require("../helpers/createLazyTestEnv");
const deprecationTracking = require("../helpers/deprecationTracking");
const {
	collectGeneratedCode,
	reportEcmaConformance
} = require("../helpers/ecmaConformance");
const filterInfraStructureErrors = require("../helpers/infrastructureLogErrors");
const minimizeInline = require("../helpers/minimizeInline");
const minimizesCase = require("../helpers/minimizesCase");
const { closePages } = require("../helpers/pageTimers");
const prepareOptions = require("../helpers/prepareOptions");
const skipsWatCase = require("../helpers/skipsWatCase");
const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");
const { isInPart } = require("../helpers/testParts");
const testTimeout = require("../helpers/testTimeout");

const testRootDirectory = path.join(__dirname, "..");

const casesPath = path.join(testRootDirectory, "configCases");
const categories = fs.readdirSync(casesPath).map((cat) => ({
	name: cat,
	tests: fs
		.readdirSync(path.join(casesPath, cat))
		.filter((folder) => !folder.startsWith("_"))
		.sort()
}));

/**
 * @param {string[]} appendTarget log collector
 * @param {string[]} appendErrors warn/error collector
 * @returns {LoggerConsole} logger object
 */
const createLogger = (appendTarget, appendErrors) => ({
	log: (/** @type {string} */ l) => {
		appendTarget.push(l)
	},
	debug: (/** @type {string} */ l) => {
		appendTarget.push(l)
	},
	/**
	 * @param {string=} l message, which the logger's `trace()` leaves out
	 */
	trace: (l) => {
		appendTarget.push(/** @type {string} */ (l))
	},
	info: (/** @type {string} */ l) => {
		appendTarget.push(l)
	},
	// Collect warn/error separately: every infrastructure warning/error must be
	// declared in the case's infrastructure-log.js or the test fails, so a cache
	// store/restore failure can't slip through unnoticed.
	warn: (/** @type {string} */ l) => {
		appendErrors.push(l);
	},
	error: (/** @type {string} */ l) => {
		appendErrors.push(l);
	},
	logTime: () => {},
	group: () => {},
	groupCollapsed: () => {},
	groupEnd: () => {},
	profile: () => {},
	profileEnd: () => {},
	clear: () => {},
	status: () => {}
});

/**
 * @param {SuiteConfig} config suite config
 */
const describeCases = (config) => {
	describe(config.name, () => {
		/** @type {ReturnType<typeof captureStdio>} */
		let stderr;

		beforeEach(() => {
			stderr = captureStdio(process.stderr, true);
		});

		afterEach(() => {
			stderr.restore();
		});

		jest.setTimeout(testTimeout(20000));

		for (const category of categories) {
			// eslint-disable-next-line no-loop-func
			describe(category.name, () => {
				// Numbered cases (`0-create-dll`, `1-use-dll`) load what an earlier one
				// built, so their whole category runs in order in one part.
				const isOrdered = category.tests.some((name) => /^\d+-/.test(name));

				for (const testName of category.tests) {
					const key = isOrdered
						? category.name
						: `${category.name}/${testName}`;
					if (!isInPart(key)) continue;

					// eslint-disable-next-line no-loop-func
					describe(testName, () => {
						const testDirectory = path.join(casesPath, category.name, testName);
						const filterPath = path.join(testDirectory, "test.filter.js");
						if (
							(fs.existsSync(filterPath) && !require(filterPath)(config)) ||
							skipsWatCase(testDirectory)
						) {
							// eslint-disable-next-line jest/no-disabled-tests
							describe.skip(testName, () => {
								it("filtered", () => {});
							});

							return;
						}
						// Read now, as the compile tests take their timeouts when defined.
						/** @type {number | undefined} */
						let compileTimeout;
						try {
							compileTimeout = /** @type {TestConfig} */ (
								require(path.join(testDirectory, "test.config.js"))
							).compileTimeout;
						} catch (_err) {
							// no test config
						}
						/**
						 * @param {number} ms the default time of a compile
						 * @returns {number} the time this case's compile gets
						 */
						const compileTime = (ms) =>
							testTimeout(Math.max(ms, compileTimeout || 0));
						/** @type {string[]} */
						const infraStructureLog = [];
						/** @type {string[]} */
						const infraStructureErrors = [];
						const outBaseDir = path.join(testRootDirectory, "js");
						const testSubPath = path.join(config.name, category.name, testName);
						const outputDirectory = path.join(outBaseDir, testSubPath);
						const cacheDirectory = path.join(outBaseDir, ".cache", testSubPath);
						/** @type {Configuration} */
						let options;
						/** @type {Configuration[]} */
						let optionsArr;
						/** @type {TestConfig} */
						let testConfig;
						/** @type {Map<string, Subject> | undefined} */
						let generatedCode;

						registerPerCaseSnapshotHooks(testDirectory, config.name);

						beforeAll(async () => {
							options = /** @type {Configuration} */ (
								await prepareOptions(
									require(path.join(testDirectory, "webpack.config.js")),
									{ testPath: outputDirectory }
								)
							);
							optionsArr = [...(Array.isArray(options) ? options : [options])];
							for (const [idx, options] of optionsArr.entries()) {
								if (!options.context) options.context = testDirectory;
								if (!options.mode) options.mode = "production";
								if (!options.optimization) options.optimization = {};
								if (minimizesCase(testDirectory)) {
									// webpack's default minimizer prints with its own JavaScript printer
									if (!options.optimization.minimize) {
										options.optimization.minimize = true;
									}
									capMinimizeEcma(options);
									minimizeInline(options);
								} else {
									if (options.optimization.minimize === undefined) {
										options.optimization.minimize = false;
									}
									if (options.optimization.minimizer === undefined) {
										options.optimization.minimizer = [
											new (require("minimizer-webpack-plugin"))({
												parallel: false
											})
										];
									}
								}
								if (!options.entry) options.entry = "./index.js";
								if (!options.target) options.target = "async-node";
								if (!options.output) options.output = {};
								// the cross-chunk imports corpus run links every ES module output
								if (
									process.env.TEST_CROSS_CHUNK_IMPORTS &&
									options.output.module &&
									// only where concatenation runs: development leaves it off
									(options.optimization.concatenateModules === undefined
										? options.mode === "production"
										: options.optimization.concatenateModules !== false)
								) {
									const concatenateModules =
										typeof options.optimization.concatenateModules === "object"
											? options.optimization.concatenateModules
											: {};
									// "always" links whatever is correct to link, so the run checks that, not
									// the size check; a case that sets the option keeps its own value
									options.optimization.concatenateModules = {
										crossChunkImports: "always",
										...concatenateModules
									};
								}
								// generated runtime runs in this Node.js process; avoid `?.` on
								// Node < 14 (skip `ecmaVersion` cases asserting derived environment)
								if (
									category.name !== "ecmaVersion" &&
									!supportsOptionalChaining()
								) {
									if (!options.output.environment) {
										options.output.environment = {};
									}
									if (
										options.output.environment.optionalChaining === undefined
									) {
										options.output.environment.optionalChaining = false;
									}
								}
								// generated runtime runs in this Node.js process; avoid
								// `Object.hasOwn` on Node < 16.9
								if (
									category.name !== "ecmaVersion" &&
									!supportsObjectHasOwn()
								) {
									if (!options.output.environment) {
										options.output.environment = {};
									}
									if (options.output.environment.hasOwn === undefined) {
										options.output.environment.hasOwn = false;
									}
								}
								if (!options.output.path) options.output.path = outputDirectory;
								if (typeof options.output.pathinfo === "undefined") {
									options.output.pathinfo = true;
								}
								if (
									typeof options.output.strictModuleResolution === "undefined"
								) {
									options.output.strictModuleResolution = true;
								}
								if (!options.output.filename) {
									options.output.filename = `bundle${idx}${
										TestRunner.isModuleOutput(options) ? ".mjs" : ".js"
									}`;
								}
								if (config.cache) {
									options.cache = {
										cacheDirectory,
										name:
											options.cache && options.cache !== true
												? /** @type {FileCacheOptions} */ (
														options.cache
													).name
												: `config-${idx}`,
										...config.cache
									};
								} else if (
									options.cache &&
									options.cache !== true &&
									options.cache.type === "filesystem" &&
									!options.cache.cacheDirectory
								) {
									// WHY: left to the default, parallel parts share the repository's
									// `node_modules/.cache` and read one another's half-written packs.
									options.cache = { ...options.cache, cacheDirectory };
								}
								if (config.cache) {
									options.infrastructureLogging = {
										debug: true,
										console: /** @type {Console} */ (
											createLogger(infraStructureLog, infraStructureErrors)
										)
									};
								}
								// Harness forces stderr.isTTY, which turns the futureDefaults
								// `"auto"` progress bar on; keep it out of captured output.
								if (!options.infrastructureLogging) {
									options.infrastructureLogging = {};
								}
								options.infrastructureLogging.progress = false;
								if (!options.snapshot) options.snapshot = {};
								if (!options.snapshot.managedPaths) {
									options.snapshot.managedPaths = [
										path.resolve(testRootDirectory, "../node_modules")
									];
								}
							}
							testConfig = {
								findBundle(i, options) {
									const output = /** @type {NonNullable<Configuration["output"]>} */ (
										options.output
									);
									const ext = path.extname(
										parseResource(/** @type {string} */ (output.filename)).path
									);
									if (
										fs.existsSync(
											path.join(
												/** @type {string} */ (output.path),
												`bundle${i}${ext}`
											)
										)
									) {
										return `./bundle${i}${ext}`;
									}
								},
								timeout: 30000
							};
							try {
								// try to load a test file
								testConfig = Object.assign(
									testConfig,
									require(path.join(testDirectory, "test.config.js"))
								);
							} catch (_err) {
								// ignored
							}
							if (testConfig.timeout) {
								setDefaultTimeout(testTimeout(testConfig.timeout));
							}
							generatedCode = collectGeneratedCode(optionsArr, {
								assets: testConfig.ecmaConformance === true
							});
						});

						// eslint-disable-next-line jest/no-duplicate-hooks
						beforeAll(() => {
							rimraf.sync(cacheDirectory);
						});

						afterAll(async () => {
							closePages();
							await require("../helpers/createFakeWorker").terminateAll();
							// cleanup
							// the suite is over: release what the case held
							options = /** @type {Configuration} */ (
								/** @type {Configuration | undefined} */ (undefined)
							);
							optionsArr = /** @type {Configuration[]} */ (
								/** @type {Configuration[] | undefined} */ (undefined)
							);
							testConfig = /** @type {TestConfig} */ (
								/** @type {TestConfig | undefined} */ (undefined)
							);
							generatedCode = undefined;
						});

						/**
						 * @param {Error} err error
						 * @param {(err?: Error) => void} done done callback
						 */
						const handleFatalError = (err, done) => {
							const fakeStats = {
								errors: [
									{
										message: err.message,
										stack: err.stack
									}
								]
							};
							if (
								checkArrayExpectation(
									testDirectory,
									fakeStats,
									"error",
									"Error",
									options,
									done
								)
							) {
								return;
							}
							// Wait for uncaught errors to occur
							setTimeout(done, 200);
						};

						/**
						 * Closes the compiler before reporting a failed build. Left open, its
						 * filesystem cache still stores the pack once idle, after the test is
						 * over and at the same time as the next compiler on the same cache
						 * directory, and one store then renames a file away from the other.
						 * @param {Compiler} compiler compiler that failed
						 * @param {Error} err the fatal error
						 * @param {(err?: Error) => void} done done callback
						 */
						const closeAfterFatalError = (compiler, err, done) => {
							compiler.close((closeErr) => {
								if (closeErr) return done(closeErr);
								handleFatalError(err, done);
							});
						};

						/**
						 * Runs the compiler, reporting a synchronous throw from a hook
						 * (e.g. a `compilation` tap) to the callback like a failed run.
						 * @param {Compiler} compiler compiler
						 * @param {(err: Error | null, stats?: Stats) => void} callback run callback
						 * @returns {void}
						 */
						const runCompiler = (compiler, callback) => {
							let called = false;
							try {
								compiler.run((err, stats) => {
									called = true;
									callback(err, stats);
								});
							} catch (err) {
								if (called) throw err;
								callback(/** @type {Error} */ (err));
							}
						};
						if (config.cache) {
							// A module that failed is never cached, so the 2nd run would only
							// say "not cached" and hide why.
							let firstRunErrors = "";

							it(`${testName} should pre-compile to fill disk cache (1st)`, (done) => {
								rimraf.sync(outputDirectory);
								fs.mkdirSync(outputDirectory, { recursive: true });
								infraStructureLog.length = 0;
								infraStructureErrors.length = 0;
								const deprecationTracker = deprecationTracking.start();

								const compiler = require("../..")(options);

								runCompiler(compiler, (err, stats) => {
									deprecationTracker();
									if (err) return closeAfterFatalError(compiler, err, done);
									const firstStats = /** @type {Stats} */ (stats);
									if (firstStats.hasErrors()) {
										const errorsOnly = {
											all: false,
											errors: true,
											errorDetails: true
										};
										// `children` are the configurations of a multi build, then
										// the child compilations of each.
										firstRunErrors = firstStats.toString({
											...errorsOnly,
											children: { ...errorsOnly, children: true }
										});
									}
									// Check after close: the disk cache is stored during close,
									// so store failures (warnings) only surface afterwards.
									compiler.close((closeErr) => {
										if (closeErr) return handleFatalError(closeErr, done);
										const infrastructureLogging = stderr.toString();
										if (infrastructureLogging) {
											return done(
												new Error(
													`Errors/Warnings during build:\n${infrastructureLogging}`
												)
											);
										}
										const infrastructureLogErrors = [
											...filterInfraStructureErrors(infraStructureLog, {
												run: 1,
												options
											}),
											...infraStructureErrors.map((message) => ({ message }))
										];
										if (
											infrastructureLogErrors.length &&
											checkArrayExpectation(
												testDirectory,
												{ infrastructureLogs: infrastructureLogErrors, run: 1 },
												"infrastructureLog",
												"infrastructure-log",
												"InfrastructureLog",
												options,
												done
											)
										) {
											return;
										}
										done();
									});
								});
							}, compileTime(60000));

							it(`${testName} should pre-compile to fill disk cache (2nd)`, (done) => {
								rimraf.sync(outputDirectory);
								fs.mkdirSync(outputDirectory, { recursive: true });
								infraStructureLog.length = 0;
								infraStructureErrors.length = 0;
								const deprecationTracker = deprecationTracking.start();

								const compiler = require("../..")(options);

								runCompiler(compiler, (err, stats) => {
									deprecationTracker();
									if (err) {
										return closeAfterFatalError(
											compiler,
											/** @type {Error} */ (err),
											done
										);
									}
									const { modules, children, errorsCount } =
										/** @type {Stats} */ (stats).toJson({
											all: false,
											modules: true,
											errorsCount: true
										});
									// A configuration with errors is exempt; its error-free siblings are not.
									const multi = Array.isArray(options);
									if (multi || errorsCount === 0) {
										const allModules = children
											? children.reduce(
													(all, child) =>
														multi && child.errorsCount
															? all
															: [
																	...all,
																	.../** @type {StatsModule[]} */ (
																		child.modules || []
																	)
																],
													/** @type {StatsModule[]} */ (
														modules || []
													)
												)
											: modules;
										if (
											/** @type {StatsModule[]} */ (
												allModules
											).some((m) => m.type !== "cached modules" && !m.cached)
										) {
											const uncached = new Error(
												`Some modules were not cached:\n${
													/** @type {Stats} */ (stats).toString({
														all: false,
														modules: true,
														modulesSpace: 100,
														// Names the path that invalidated each snapshot.
														logging: false,
														loggingDebug: [/FileSystemInfo/]
													})
												}${
													firstRunErrors &&
													`\n\nErrors of the 1st run:\n${firstRunErrors}`
												}`
											);
											// Closed first, as `closeAfterFatalError` explains.
											return compiler.close(() => done(uncached));
										}
									}
									// Check after close: the disk cache is stored during close,
									// so store failures (warnings) only surface afterwards.
									compiler.close((closeErr) => {
										if (closeErr) return handleFatalError(closeErr, done);
										if (errorsCount === 0) {
											const infrastructureLogging = stderr.toString();
											if (infrastructureLogging) {
												return done(
													new Error(
														`Errors/Warnings during build:\n${infrastructureLogging}`
													)
												);
											}
										}
										const infrastructureLogErrors = [
											...filterInfraStructureErrors(infraStructureLog, {
												run: 2,
												options
											}),
											...infraStructureErrors.map((message) => ({ message }))
										];
										if (
											infrastructureLogErrors.length &&
											checkArrayExpectation(
												testDirectory,
												{ infrastructureLogs: infrastructureLogErrors, run: 2 },
												"infrastructureLog",
												"infrastructure-log",
												"InfrastructureLog",
												options,
												done
											)
										) {
											return;
										}
										done();
									});
								});
							}, compileTime(40000));
						}

						it(`${testName} should compile`, (done) => {
							rimraf.sync(outputDirectory);
							fs.mkdirSync(outputDirectory, { recursive: true });
							infraStructureLog.length = 0;
							const deprecationTracker = deprecationTracking.start();
							const onCompiled = (
								/** @type {Error | null} */ err,
								/** @type {Stats} */ stats
							) => {
								const deprecations = deprecationTracker();
								// a build that ends after its test timed out finds the suite cleaned up
								if (generatedCode === undefined) return;
								if (err) return handleFatalError(err, done);
								const statOptions = {
									preset: "verbose",
									colors: false
								};
								fs.mkdirSync(outputDirectory, { recursive: true });
								// verbose stats cost as much as the build; WEBPACK_TEST_STATS=1 writes them
								if (process.env.WEBPACK_TEST_STATS) {
									fs.writeFileSync(
										path.join(outputDirectory, "stats.txt"),
										stats.toString(statOptions),
										"utf8"
									);
								}
								const jsonStats = stats.toJson({
									errorDetails: true
								});
								fs.writeFileSync(
									path.join(outputDirectory, "stats.json"),
									JSON.stringify(jsonStats, null, 2),
									"utf8"
								);
								if (
									checkArrayExpectation(
										testDirectory,
										jsonStats,
										"error",
										"Error",
										options,
										done
									)
								) {
									return;
								}
								if (
									checkArrayExpectation(
										testDirectory,
										jsonStats,
										"warning",
										"Warning",
										options,
										done
									)
								) {
									return;
								}
								const infrastructureLogging = stderr.toString();
								if (infrastructureLogging) {
									return done(
										new Error(
											`Errors/Warnings during build:\n${infrastructureLogging}`
										)
									);
								}
								if (
									checkArrayExpectation(
										testDirectory,
										{ deprecations },
										"deprecation",
										"Deprecation",
										options,
										done
									)
								) {
									return;
								}
								const infrastructureLogErrors = [
									...filterInfraStructureErrors(infraStructureLog, {
										run: 3,
										options
									}),
									...infraStructureErrors.map((message) => ({ message }))
								];
								if (
									infrastructureLogErrors.length &&
									checkArrayExpectation(
										testDirectory,
										{ infrastructureLogs: infrastructureLogErrors, run: 3 },
										"infrastructureLog",
										"infrastructure-log",
										"InfrastructureLog",
										options,
										done
									)
								) {
									return;
								}

								const outranEnvironment = reportEcmaConformance(
									generatedCode.values(),
									testConfig.ecmaConformanceExpected
								);
								if (outranEnvironment) {
									return done(new Error(outranEnvironment));
								}

								const children =
									/** @type {{ stats?: Stats[] }} */ (stats)
										.stats || [stats];
								/** @type {AnalyzableConformanceSubject[]} */
								const subjects = [];
								/**
								 * A child compiler emits its own assets, so the walk has to
								 * reach every compilation below the one the stats name.
								 * @param {Compilation} compilation a sealed compilation
								 * @param {string=} name what to call it in a report
								 * @returns {void}
								 */
								const addCompilation = (compilation, name) => {
									// Loaded here: `Compilation` wraps hooks with `util.deprecate` on load,
									// which must happen after `deprecationTracking` patches it.
									const InternalCompilation = require("../../lib/Compilation");

									// `types.d.ts` leaves out what the check reads of webpack's own class
									if (!(compilation instanceof InternalCompilation)) {
										throw new Error("the stats hold a compilation webpack did not make");
									}
									subjects.push({ compilation, name });
									for (const [i, child] of compilation.children.entries()) {
										addCompilation(
											child,
											`${name ? `${name} ` : ""}child ${i}`
										);
									}
								};
								for (const [i, childStats] of children.entries()) {
									addCompilation(
										childStats.compilation,
										optionsArr.length > 1 ? `config ${i}` : undefined
									);
								}
								const analyzableReport = reportAnalyzableConformance(
									subjects,
									testConfig.analyzableConformanceExpected
								);
								if (analyzableReport) {
									return done(new Error(analyzableReport));
								}

								if (testConfig.noTests) return process.nextTick(done);
								if (testConfig.beforeExecute) testConfig.beforeExecute();
								/** @type {Set<number>} */
								const bundled = new Set();
								const { filesCount, results } = TestRunner.runBundles({
									optionsArr,
									outputDirectory,
									testConfig,
									category,
									testName,
									setupRunner: ({ runner, index, target }) => {
										runner.mergeModuleScope({
											it: _it,
											beforeEach: _beforeEach,
											afterEach: _afterEach,
											__STATS__: jsonStats,
											__STATS_I__: index
										});
										if (testConfig.moduleScope) {
											testConfig.moduleScope(
												runner._moduleScope,
												optionsArr[index],
												target
											);
										}
									},
									getBundlePaths: (i, options) => {
										const paths = /** @type {NonNullable<TestConfig["findBundle"]>} */ (
											testConfig.findBundle
										)(i, options);
										if (paths) bundled.add(i);
										return paths;
									}
								});
								// A configuration that reported an error may emit no bundle.
								const compilers = Array.isArray(options)
									? /** @type {StatsCompilation[]} */ (jsonStats.children)
									: [jsonStats];
								if (
									optionsArr.some(
										(_, i) =>
											!bundled.has(i) &&
											!(/** @type {StatsError[]} */ (compilers[i].errors).length)
									)
								) {
									return done(
										new Error(
											"Should have found at least one bundle file per webpack config"
										)
									);
								}
								/** @type {Promise<ModuleExports[]>} */
								const executed = Promise.all(results);
								executed
									.then(() => {
										if (testConfig.afterExecute) {
											testConfig.afterExecute(options);
										}
										for (const key of Object.keys(global)) {
											if (key.includes("webpack")) {
												delete (/** @type {ModuleScope} */ (global))[key];
											}
										}
										if (getNumberOfTests() < filesCount) {
											done(new Error("No tests exported by test case"));
											return;
										}
										done();
									})
									.catch(done);
							};
							if (config.cache) {
								try {
									const compiler = require("../..")(options);

									compiler.run((err) => {
										if (err) {
											return closeAfterFatalError(
												compiler,
												/** @type {Error} */ (err),
												done
											);
										}
										compiler.run((error, stats) => {
											compiler.close((err) => {
												if (err) {
													return handleFatalError(
														/** @type {Error} */ (err),
														done
													);
												}
												onCompiled(
													/** @type {Error | null} */ (error),
													/** @type {Stats} */ (stats)
												);
											});
										});
									});
								} catch (err) {
									handleFatalError(/** @type {Error} */ (err), done);
								}
							} else {
								require("../..")(options, (err, stats) =>
									onCompiled(err, /** @type {Stats} */ (stats))
								);
							}
						}, compileTime(30000));

						const {
							it: _it,
							beforeEach: _beforeEach,
							afterEach: _afterEach,
							setDefaultTimeout,
							getNumberOfTests
						} = createLazyTestEnv(testTimeout(10000));
					});
				}
			});
		}
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;
