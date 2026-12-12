"use strict";

/** @import { Configuration, Compiler, FileCacheOptions, Stats } from "../../" */
/** @import { Args } from "../../lib/logging/Logger.js" */
/** @import { LoggerConsole } from "../../lib/logging/createConsoleLogger.js" */
/** @import { ModuleScope } from "../harness/runner/index.js" */

require("../helpers/warmup-webpack");

/** @typedef {{ name: string, tests: string[] }} Category */
/**
 * @typedef {object} SuiteConfig
 * @property {string} name suite name
 * @property {string=} target target
 * @property {string=} mode mode
 * @property {boolean=} module module
 * @property {boolean=} minimize minimize
 * @property {string | false=} devtool devtool
 * @property {FileCacheOptions=} cache cache
 * @property {Configuration["snapshot"]=} snapshot snapshot
 * @property {Configuration["optimization"]=} optimization optimization
 * @property {string[]=} deprecations expected deprecations
 * @property {Configuration["plugins"]=} plugins plugins
 */
/**
 * @typedef {object} TestConfig
 * @property {((i: number, options: Configuration) => string)=} findBundle
 * @property {number=} timeout
 * @property {number=} cachedTimeout
 * @property {boolean=} noTests
 * @property {((scope: ModuleScope, options: Configuration) => void)=} moduleScope
 */

const path = require("path");
const fs = require("graceful-fs");
/** @type {{ sync: (p: string) => void, (p: string, cb: (err: Error | null | undefined) => void): void }} */
const rimraf = require("rimraf");
const { parseResource } = require("../../lib/util/identifier");
const { TestRunner } = require("../harness/runner");
const capMinimizeEcma = require("../helpers/capMinimizeEcma");
const captureStdio = require("../helpers/captureStdio");
const checkArrayExpectation = require("../helpers/checkArrayExpectation");
const createLazyTestEnv = require("../helpers/createLazyTestEnv");
const deprecationTracking = require("../helpers/deprecationTracking");
const filterInfraStructureErrors = require("../helpers/infrastructureLogErrors");
const supportsObjectHasOwn = require("../helpers/supportsObjectHasOwn");
const supportsOptionalChaining = require("../helpers/supportsOptionalChaining");
const testTimeout = require("../helpers/testTimeout");

const testRootDirectory = path.join(__dirname, "..");

const casesPath = path.join(testRootDirectory, "cases");
/** @type {Category[]} */
const categories = fs.readdirSync(casesPath).map((cat) => ({
	name: cat,
	tests: fs
		.readdirSync(path.join(casesPath, cat))
		.filter((folder) => !folder.includes("_"))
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
	warn: (/** @type {string} */ l, /** @type {Args} */ ...args) => {
		appendErrors.push(l);
		console.warn(l, ...args);
	},
	error: (/** @type {string} */ l, /** @type {Args} */ ...args) => {
		appendErrors.push(l);
		console.error(l, ...args);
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

		for (const category of categories) {
			// eslint-disable-next-line no-loop-func
			describe(category.name, () => {
				jest.setTimeout(testTimeout(30000));

				const tests = category.tests.filter((test) => {
					const testDirectory = path.join(casesPath, category.name, test);
					const filterPath = path.join(testDirectory, "test.filter.js");
					if (
						fs.existsSync(filterPath) &&
						!require(filterPath)(
							process.env.WEBPACK_TEST_MINIMIZE
								? { ...config, minimize: true }
								: config
						)
					) {
						// eslint-disable-next-line jest/no-disabled-tests
						describe.skip(test, () => {
							it("filtered", () => {});
						});

						return false;
					}
					return true;
				});

				for (const testName of tests) {
					/** @type {string[]} */
					const infraStructureLog = [];
					/** @type {string[]} */
					const infraStructureErrors = [];

					// eslint-disable-next-line no-loop-func
					describe(testName, () => {
						const testDirectory = path.join(casesPath, category.name, testName);
						const outputDirectory = path.join(
							testRootDirectory,
							"js",
							config.name,
							category.name,
							testName
						);
						const cacheDirectory = path.join(
							testRootDirectory,
							"js/.cache",
							config.name,
							category.name,
							testName
						);
						/** @type {TestConfig} */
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
						const testConfigPath = path.join(testDirectory, "test.config.js");
						if (fs.existsSync(testConfigPath)) {
							// a case's own config sets what it needs on top of the defaults
							testConfig = { ...testConfig, ...require(testConfigPath) };
						}

						const MinimizerPlugin = require("minimizer-webpack-plugin");

						// cases read `Function#name`, which only a production build may change
						// cspell:ignore fnames, classnames
						/** @type {{ compress: { keep_fnames: boolean, keep_classnames: boolean }, mangle: { keep_fnames: boolean, keep_classnames: boolean }, ecma?: number } | undefined} */
						const minimizerOptions = process.env.WEBPACK_TEST_MINIMIZE
							? {
									compress: { keep_fnames: true, keep_classnames: true },
									mangle: { keep_fnames: true, keep_classnames: true }
								}
							: undefined;
						const minimizerForTesting = new MinimizerPlugin({
							minify: require("../../lib/javascript/jsMinify"),
							...(minimizerOptions && { minimizerOptions }),
							parallel: false
						});
						/** @type {Configuration} */
						let options = /** @type {Configuration} */ ({
							context: casesPath,
							entry: `./${category.name}/${testName}/`,
							target: config.target || "async-node",
							devtool: config.devtool,
							mode: config.mode || "none",
							optimization: config.mode
								? {
										emitOnErrors: true,
										minimizer: [minimizerForTesting],
										...config.optimization,
										...(process.env.WEBPACK_TEST_MINIMIZE && { minimize: true })
									}
								: {
										removeAvailableModules: true,
										removeEmptyChunks: true,
										mergeDuplicateChunks: true,
										flagIncludedChunks: true,
										sideEffects: true,
										providedExports: true,
										usedExports: true,
										mangleExports: true,
										emitOnErrors: true,
										concatenateModules: false,
										moduleIds: "size",
										chunkIds: "size",
										minimizer: [minimizerForTesting],
										...config.optimization,
										...(process.env.WEBPACK_TEST_MINIMIZE && { minimize: true })
									},
							performance: {
								hints: false
							},
							node: {
								__dirname: "mock",
								__filename: "mock"
							},
							cache: config.cache && {
								cacheDirectory,
								...config.cache
							},
							output: {
								pathinfo: "verbose",
								path: outputDirectory,
								module: Boolean(config.module),
								filename: config.module ? "bundle.mjs" : "bundle.js",
								// generated runtime runs in this Node.js process; avoid `?.` on
								// Node < 14 and `Object.hasOwn` on Node < 16.9
								...(!(supportsOptionalChaining() && supportsObjectHasOwn()) && {
											environment: {
												...(!supportsOptionalChaining() && { optionalChaining: false }),
												...(!supportsObjectHasOwn() && { hasOwn: false })
											}
										})
							},
							resolve: {
								modules: ["web_modules", "node_modules"],
								mainFields: [
									"webpack",
									"browser",
									"web",
									"browserify",
									["jam", "main"],
									"main"
								],
								aliasFields: ["browser"],
								extensions: [".webpack.js", ".web.js", ".js", ".json"]
							},
							resolveLoader: {
								modules: [
									"web_loaders",
									"web_modules",
									"node_loaders",
									"node_modules"
								],
								mainFields: ["webpackLoader", "webLoader", "loader", "main"],
								extensions: [
									".webpack-loader.js",
									".web-loader.js",
									".loader.js",
									".js"
								]
							},
							module: {
								rules: [
									{
										test: /\.coffee$/,
										loader: "coffee-loader"
									},
									{
										test: /\.pug/,
										loader: "@webdiscus/pug-loader"
									},
									{
										test: /\.wat$/i,
										loader: "wast-loader",
										type: "webassembly/async"
									}
								]
							},
							plugins: [
								...(config.plugins || []),
								/** @this {Compiler} */
								function testCasesTest() {
									this.hooks.compilation.tap(
										"TestCasesTest", (compilation) => {
											for (const hook of /** @type {const} */ ([
												"optimize",
												"optimizeModules",
												"optimizeChunks",
												"afterOptimizeTree",
												"afterOptimizeAssets"
											])) {
												compilation.hooks[hook].tap("TestCasesTest", () =>
													compilation.checkConstraints()
												);
											}
										}
									);
								}
							],
							experiments: {
								asyncWebAssembly: true,
								topLevelAwait: true,
								backCompat: false,
								// These cases use inline `!css-loader!`/loaders, not the built-in
								// css/html types; pin them off so the "auto" defaults don't apply.
								css: false,
								html: false,
								// Keep the default resolver behavior these cases assert (no `.ts`
								// extensionAlias) by pinning the "auto" typescript default off too.
								typescript: false
							},
							infrastructureLogging: config.cache && {
								debug: true,
								console: /** @type {Console} */ (
									createLogger(infraStructureLog, infraStructureErrors)
								)
							}
						});
						if (minimizerOptions) capMinimizeEcma(options, minimizerOptions);

						beforeAll((done) => {
							rimraf(cacheDirectory, done);
						});

						/** @type {(() => void)[]} */
						const cleanups = [];

						afterAll(() => {
							// the suite is over: release what the case held
							options = /** @type {Configuration} */ (
								/** @type {Configuration | undefined} */ (undefined)
							);
							testConfig = /** @type {TestConfig} */ (
								/** @type {TestConfig | undefined} */ (undefined)
							);
							for (const fn of cleanups) fn();
						});

						if (config.cache) {
							it(
								`${testName} should pre-compile to fill disk cache (1st)`,
								(done) => {
									const output = /** @type {NonNullable<Configuration["output"]>} */ (
										options.output
									);
									const oldPath = output.path;
									output.path = path.join(
										/** @type {string} */ (output.path),
										"cache1"
									);
									infraStructureLog.length = 0;
									infraStructureErrors.length = 0;
									const deprecationTracker = deprecationTracking.start();

									const webpack = require("../..");

									webpack(options, (err) => {
										deprecationTracker();
										output.path = oldPath;
										if (err) return done(err);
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
												{ infrastructureLogs: infrastructureLogErrors },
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
								},
								testTimeout(testConfig.timeout || 60000)
							);

							it(
								`${testName} should pre-compile to fill disk cache (2nd)`,
								(done) => {
									const output2 = /** @type {NonNullable<Configuration["output"]>} */ (
										options.output
									);
									const oldPath = output2.path;
									output2.path = path.join(
										/** @type {string} */ (output2.path),
										"cache2"
									);
									infraStructureLog.length = 0;
									infraStructureErrors.length = 0;
									const deprecationTracker = deprecationTracking.start();

									const webpack = require("../..");

									webpack(options, (err) => {
										deprecationTracker();
										output2.path = oldPath;
										if (err) return done(err);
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
												{ infrastructureLogs: infrastructureLogErrors },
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
								},
								testTimeout(
									testConfig.cachedTimeout || testConfig.timeout || 10000
								)
							);
						}

						it(
							`${testName} should compile`,
							(done) => {
								infraStructureLog.length = 0;
								// WHY: a worker that dies out of memory names no case, so CI
								// sets this to learn which compile was running in which process.
								if (process.env.WEBPACK_TEST_CASE_LOG) {
									fs.appendFileSync(
										process.env.WEBPACK_TEST_CASE_LOG,
										`${process.pid} ${config.name} ${category.name}/${testName}\n`
									);
								}

								const webpack = require("../..");

								const compiler = webpack(options);
								const run = () => {
									const deprecationTracker = deprecationTracking.start();
									compiler.run((err, _stats) => {
										const stats = /** @type {Stats} */ (_stats);
										const deprecations = deprecationTracker();
										// closed so its cache does not store after the test, see ConfigTestCases
										if (err) {
											return compiler.close((closeErr) => done(closeErr || err));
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
												{ infrastructureLogs: infrastructureLogErrors },
												"infrastructureLog",
												"infrastructure-log",
												"InfrastructureLog",
												options,
												done
											)
										) {
											return;
										}
										compiler.close((err) => {
											if (err) return done(err);
											const statOptions = {
												preset: "verbose",
												colors: false,
												modules: true,
												reasonsSpace: 1000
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
												errorDetails: true,
												modules: false,
												assets: false,
												chunks: false
											});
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
												done(
													new Error(
														`Errors/Warnings during build:\n${infrastructureLogging}`
													)
												);
											}

											expect(deprecations).toEqual(config.deprecations || []);

											Promise.resolve().then(done);
										});
									});
								};
								if (config.cache) {
									// pre-compile to fill memory cache
									const deprecationTracker = deprecationTracking.start();
									compiler.run((err) => {
										deprecationTracker();
										if (err) {
											return compiler.close((closeErr) => done(closeErr || err));
										}
										run();
									});
								} else {
									run();
								}
							},
							testConfig.cachedTimeout ||
								testTimeout(
									testConfig.timeout || (config.cache ? 20000 : 60000)
								)
						);

						it(`${testName} should load the compiled tests`, (done) => {
							const { results } = TestRunner.runBundles({
								optionsArr: [options],
								outputDirectory,
								testConfig,
								category,
								testName,
								setupRunner: ({ runner }) => {
									runner.mergeModuleScope({
										it: _it
									});
									if (testConfig.moduleScope) {
										testConfig.moduleScope(runner._moduleScope, options);
									}
									const runnerRequire =
										/** @type {TestRunner["require"] & { webpackTestSuiteRequire?: boolean }} */ (
											runner.require
										);
									runnerRequire.webpackTestSuiteRequire = true;
								},
								getBundlePaths: (i, options) =>
									/** @type {NonNullable<TestConfig["findBundle"]>} */ (
										testConfig.findBundle
									)(i, options)
							});
							Promise.all(results).then(() => {
								if (getNumberOfTests() === 0) {
									return done(new Error("No tests exported by test case"));
								}
								done();
							}, done);
						}, testTimeout(10000));

						const { it: _it, getNumberOfTests } = createLazyTestEnv(
							testTimeout(testConfig.timeout || 10000)
						);
					});
				}
			});
		}
	});
};

// eslint-disable-next-line jest/no-export
module.exports.describeCases = describeCases;
// eslint-disable-next-line jest/no-export
module.exports.variants = require("./variants").testCases;
