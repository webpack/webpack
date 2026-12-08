/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const util = require("util");
const { AsyncSeriesHook, MultiHook, SyncHook } = require("tapable");

const WebpackError = require("./errors/WebpackError");
const MultiStats = require("./stats/MultiStats");
const ArrayQueue = require("./util/ArrayQueue");
const asyncLib = require("./util/async");
const memoize = require("./util/memoize");
const MultiWatching = require("./watch/MultiWatching");

const getMultiCompilerThreads = memoize(() =>
	require("./MultiCompilerThreads")
);
const getConcurrentCompilationError = memoize(() =>
	require("./errors/ConcurrentCompilationError")
);

/**
 * @import {
 * 	WebpackOptions,
 * 	WatchOptions
 * } from "../declarations/WebpackOptions.js"
 */
/** @import Compiler from "./Compiler.js" */
/** @import Watching from "./watch/Watching.js" */
/** @import MultiCompiler from "./MultiCompiler.js" */
/**
 * Defines the callback type used by this module.
 * @template T
 * @template [R=void]
 * @typedef {GenericCallback<T, R>} Callback
 */
/** @import { ErrorCallback, Callback as GenericCallback } from "./webpack.js" */
/** @import Stats from "./stats/Stats.js" */
/** @import MultiCompilerThreads from "./MultiCompilerThreads.js" */
/** @import { CloneableValue } from "./worker/protocol.js" */
/** @import { Args, Logger } from "./logging/Logger.js" */
/**
 * @import {
 * 	InputFileSystem,
 * 	IntermediateFileSystem,
 * 	OutputFileSystem,
 * 	WatchFileSystem
 * } from "./fs/fs.js"
 */
/** @import { SyncBailHook } from "tapable" */

/**
 * Defines the run with dependencies handler callback.
 * @callback RunWithDependenciesHandler
 * @param {Compiler} compiler
 * @param {Callback<MultiStats>} callback
 * @returns {void}
 */

/**
 * A plugin applied to the MultiCompiler itself rather than to each child.
 * @typedef {object} MultiCompilerPluginInstance
 * @property {(compiler: MultiCompiler) => void} apply called once with the MultiCompiler
 */

/** @typedef {(this: MultiCompiler, compiler: MultiCompiler) => void} MultiCompilerPluginFunction */

/**
 * Defines the multi compiler options type used by this module.
 * @typedef {object} MultiCompilerOptions
 * @property {number=} parallelism how many Compilers are allows to run at the same time in parallel
 * @property {(boolean | MultiCompilerThreadsOptions)=} threads run each compiler in a thread of its own, created from the configuration file; `parallelism` limits how many run at once
 * @property {(false | "" | 0 | null | undefined | MultiCompilerPluginInstance | MultiCompilerPluginFunction)[]=} plugins plugins applied once to the MultiCompiler when it is created
 */

/**
 * Where a compiler's thread finds its configuration.
 * @typedef {object} MultiCompilerThreadsOptions
 * @property {string=} config the configuration file, an absolute path or a file URL; by default the file that exported the configuration array
 * @property {CloneableValue[]=} args arguments the file's exported function is called with, as `webpack-cli` passes `env` and `argv`
 */

/** @typedef {ReadonlyArray<WebpackOptions> & MultiCompilerOptions} MultiWebpackOptions */

const CLASS_NAME = "MultiCompiler";

module.exports = class MultiCompiler {
	/**
	 * Creates an instance of MultiCompiler.
	 * @param {Compiler[] | Record<string, Compiler>} compilers child compilers
	 * @param {MultiCompilerOptions} options options
	 */
	constructor(compilers, options) {
		if (!Array.isArray(compilers)) {
			/** @type {Compiler[]} */
			compilers = Object.keys(compilers).map((name) => {
				/** @type {Record<string, Compiler>} */
				(compilers)[name].name = name;
				return /** @type {Record<string, Compiler>} */ (compilers)[name];
			});
		}

		/** @type {AsyncSeriesHook<[MultiStats, Compiler[]]>} */
		const done = new AsyncSeriesHook(["stats", "changedCompilers"]);
		// TODO in the next major release: remove the sync `call` shim below
		const deprecatedDoneCall = util.deprecate(
			/**
			 * Runs the `done` hook synchronously, as when it was a `SyncHook`.
			 * @param {MultiStats} stats stats
			 * @param {Compiler[]} changedCompilers changed compilers
			 * @returns {void}
			 */
			(stats, changedCompilers) => {
				// Only sync taps finish before `call` returns, as a `SyncHook` allowed.
				if (done.taps.some((tap) => tap.type !== "sync")) {
					throw new Error(
						"MultiCompiler.hooks.done has async taps; call it with callAsync() or promise()"
					);
				}
				done.callAsync(stats, changedCompilers, (err) => {
					if (err) throw err;
				});
			},
			"MultiCompiler.hooks.done is an AsyncSeriesHook now; use callAsync() or promise() instead of call()",
			"DEP_WEBPACK_MULTI_COMPILER_DONE_CALL"
		);
		// tapable restores `call` from `_call` whenever a tap is added.
		Object.assign(done, { _call: deprecatedDoneCall });

		this.hooks = Object.freeze({
			/** @type {AsyncSeriesHook<[MultiStats, Compiler[]]> & { call: (stats: MultiStats, changedCompilers: Compiler[]) => void }} */
			done: Object.assign(done, { call: deprecatedDoneCall }),
			/** @type {MultiHook<SyncHook<[string | null, number]>>} */
			invalid: new MultiHook(compilers.map((c) => c.hooks.invalid)),
			/** @type {MultiHook<AsyncSeriesHook<[Compiler]>>} */
			run: new MultiHook(compilers.map((c) => c.hooks.run)),
			/** @type {SyncHook<[]>} */
			watchClose: new SyncHook([]),
			/** @type {MultiHook<AsyncSeriesHook<[]>>} */
			shutdown: new MultiHook(compilers.map((c) => c.hooks.shutdown)),
			/** @type {MultiHook<AsyncSeriesHook<[Compiler]>>} */
			watchRun: new MultiHook(compilers.map((c) => c.hooks.watchRun)),
			/** @type {MultiHook<SyncBailHook<[string, string, Args | undefined], true | void>>} */
			infrastructureLog: new MultiHook(
				compilers.map((c) => c.hooks.infrastructureLog)
			)
		});
		/** @type {Compiler[]} */
		this.compilers = compilers;
		/** @type {MultiCompilerOptions} */
		this._options = {
			parallelism: options.parallelism || Infinity,
			threads: options.threads,
			plugins: options.plugins
		};
		/** @type {MultiCompilerThreads | undefined} */
		this._threads = undefined;
		/** @type {ErrorCallback[] | undefined} */
		this._closeCallbacks = undefined;
		/** @type {number} compilers of the current run that haven't started */
		this._notStarted = 0;
		/** @type {(() => void)[] | undefined} */
		this._allStartedCallbacks = undefined;
		/** @type {WeakMap<Compiler, string[]>} */
		this.dependencies = new WeakMap();
		/** @type {boolean} */
		this.running = false;
		/** @type {MultiWatching | undefined} */
		this.watching = undefined;

		/**
		 * What each child calls with its stats; a child running in a thread has no
		 * `done` hook here, its plugins tap the compiler in the thread.
		 * @type {Map<Compiler, (stats: Stats, callback: (err?: Error | null) => void) => void>}
		 */
		this._childDone = new Map();
		/** @type {(Stats | null)[]} */
		const compilerStats = this.compilers.map(() => null);
		/** @type {Set<Compiler>} */
		const changedCompilers = new Set();
		let doneCompilers = 0;
		for (let index = 0; index < this.compilers.length; index++) {
			const compiler = this.compilers[index];
			const compilerIndex = index;
			let compilerDone = false;
			/**
			 * Records a child's stats, and calls `done` once every child is done.
			 * @param {Stats} stats the child's stats
			 * @param {(err?: Error | null) => void} callback called once handled
			 * @returns {void}
			 */
			// eslint-disable-next-line no-loop-func
			const childDone = (stats, callback) => {
				changedCompilers.add(compiler);
				if (!compilerDone) {
					compilerDone = true;
					doneCompilers++;
				}
				compilerStats[compilerIndex] = stats;
				if (doneCompilers !== this.compilers.length) return callback();
				const changed = this.compilers.filter((c) => changedCompilers.has(c));
				changedCompilers.clear();
				this.hooks.done.callAsync(
					// Copy: the live array is cleared per child on shutdown.
					new MultiStats(/** @type {Stats[]} */ ([...compilerStats])),
					changed,
					callback
				);
			};
			this._childDone.set(compiler, childDone);
			// The last child's own `done` waits for the aggregated one, so its
			// errors reach that child's `run()`/`watch()` callback.
			compiler.hooks.done.tapAsync(CLASS_NAME, childDone);
			// Each entry holds a Stats -> Compilation; don't outlive the child's close().
			compiler.hooks.shutdown.tap(CLASS_NAME, () => {
				compilerStats[compilerIndex] = null;
			});
			/** @returns {void} */
			// eslint-disable-next-line no-loop-func
			const resetDoneState = () => {
				if (compilerDone) {
					compilerDone = false;
					doneCompilers--;
				}
			};
			compiler.hooks.invalid.tap(CLASS_NAME, resetDoneState);
			// A queued restart can follow done without another invalid hook.
			// Reset before asynchronous watchRun taps can delay the next build.
			compiler.hooks.watchRun.tap(
				{ name: CLASS_NAME, stage: -Infinity },
				resetDoneState
			);
			// Release this child's Compilation fields once it is done. The
			// `stage: Infinity` tap runs last, so a plugin watching in afterDone still
			// sees it intact, and only fields Stats never reads are dropped.

			compiler.hooks.afterDone.tap(
				{ name: CLASS_NAME, stage: Infinity },
				(stats) => {
					if (stats !== undefined) {
						compiler._releaseUnusedCompilationData(stats.compilation);
					}
				}
			);
		}
		// After this constructor's own taps: any later one can't run in a thread
		if (options.threads && compilers.length > 1) {
			this._threads = new (getMultiCompilerThreads())(
				compilers,
				options,
				options.threads
			);
		}
		this._validateCompilersOptions();
		if (Array.isArray(this._options.plugins)) {
			for (const plugin of this._options.plugins) {
				if (typeof plugin === "function") {
					/** @type {MultiCompilerPluginFunction} */
					(plugin).call(this, this);
				} else if (plugin) {
					plugin.apply(this);
				}
			}
		}
	}

	_validateCompilersOptions() {
		if (this.compilers.length < 2) return;
		/**
		 * Adds the provided compiler to the multi compiler.
		 * @param {Compiler} compiler compiler
		 * @param {WebpackError} warning warning
		 */
		const addWarning = (compiler, warning) => {
			compiler.hooks.thisCompilation.tap(CLASS_NAME, (compilation) => {
				compilation.warnings.push(warning);
			});
		};
		/** @type {Set<string>} */
		const cacheNames = new Set();
		for (const compiler of this.compilers) {
			if (compiler.options.cache && "name" in compiler.options.cache) {
				const name = /** @type {string} */ (compiler.options.cache.name);
				if (cacheNames.has(name)) {
					addWarning(
						compiler,
						new WebpackError(
							`${
								compiler.name
									? `Compiler with name "${compiler.name}" doesn't use unique cache name. `
									: ""
							}Please set unique "cache.name" option. Name "${name}" already used.`
						)
					);
				} else {
					cacheNames.add(name);
				}
			}
		}
	}

	get options() {
		return Object.assign(
			this.compilers.map((c) => c.options),
			this._options
		);
	}

	get outputPath() {
		// Match whole path segments: "/dist-app" must not count as inside "/dist"
		/**
		 * @param {string} parent candidate ancestor path
		 * @param {string} path path to test
		 * @returns {boolean} true when path is parent or inside it
		 */
		const isSubPath = (parent, path) => {
			if (path === parent) return true;
			if (!path.startsWith(parent)) return false;
			const next = path.charCodeAt(parent.length);
			return next === 47 || next === 92 || /[/\\]$/.test(parent);
		};
		let commonPath = this.compilers[0].outputPath;
		for (const compiler of this.compilers) {
			while (
				!isSubPath(commonPath, compiler.outputPath) &&
				/[/\\]/.test(commonPath)
			) {
				commonPath = commonPath.replace(/[/\\][^/\\]*$/, "");
			}
		}

		if (!commonPath && this.compilers[0].outputPath[0] === "/") return "/";
		return commonPath;
	}

	get inputFileSystem() {
		throw new Error("Cannot read inputFileSystem of a MultiCompiler");
	}

	/**
	 * Sets input file system.
	 * @param {InputFileSystem} value the new input file system
	 */
	set inputFileSystem(value) {
		for (const compiler of this.compilers) {
			compiler.inputFileSystem = value;
		}
	}

	get outputFileSystem() {
		throw new Error("Cannot read outputFileSystem of a MultiCompiler");
	}

	/**
	 * Sets output file system.
	 * @param {OutputFileSystem} value the new output file system
	 */
	set outputFileSystem(value) {
		for (const compiler of this.compilers) {
			compiler.outputFileSystem = value;
		}
	}

	get watchFileSystem() {
		throw new Error("Cannot read watchFileSystem of a MultiCompiler");
	}

	/**
	 * Sets watch file system.
	 * @param {WatchFileSystem} value the new watch file system
	 */
	set watchFileSystem(value) {
		for (const compiler of this.compilers) {
			compiler.watchFileSystem = value;
		}
	}

	/**
	 * Sets intermediate file system.
	 * @param {IntermediateFileSystem} value the new intermediate file system
	 */
	set intermediateFileSystem(value) {
		for (const compiler of this.compilers) {
			compiler.intermediateFileSystem = value;
		}
	}

	get intermediateFileSystem() {
		throw new Error("Cannot read outputFileSystem of a MultiCompiler");
	}

	/**
	 * Gets infrastructure logger.
	 * @param {string | (() => string)} name name of the logger, or function called once to get the logger name
	 * @returns {Logger} a logger with that name
	 */
	getInfrastructureLogger(name) {
		return this.compilers[0].getInfrastructureLogger(name);
	}

	/**
	 * Updates dependencies using the provided compiler.
	 * @param {Compiler} compiler the child compiler
	 * @param {string[]} dependencies its dependencies
	 * @returns {void}
	 */
	setDependencies(compiler, dependencies) {
		this.dependencies.set(compiler, dependencies);
	}

	/**
	 * Validate dependencies.
	 * @param {Callback<MultiStats>} callback signals when the validation is complete
	 * @returns {boolean} true if the dependencies are valid
	 */
	validateDependencies(callback) {
		/** @type {Set<{ source: Compiler, target: Compiler }>} */
		const edges = new Set();
		/** @type {string[]} */
		const missing = [];
		/**
		 * Returns target was found.
		 * @param {Compiler} compiler compiler
		 * @returns {boolean} target was found
		 */
		const targetFound = (compiler) => {
			for (const edge of edges) {
				if (edge.target === compiler) {
					return true;
				}
			}
			return false;
		};
		/**
		 * Returns result.
		 * @param {{ source: Compiler, target: Compiler }} e1 edge 1
		 * @param {{ source: Compiler, target: Compiler }} e2 edge 2
		 * @returns {number} result
		 */
		const sortEdges = (e1, e2) =>
			/** @type {string} */
			(e1.source.name).localeCompare(/** @type {string} */ (e2.source.name)) ||
			/** @type {string} */
			(e1.target.name).localeCompare(/** @type {string} */ (e2.target.name));
		for (const source of this.compilers) {
			const dependencies = this.dependencies.get(source);
			for (const dep of dependencies || []) {
				const target = this.compilers.find((c) => c.name === dep);
				if (!target) {
					missing.push(dep);
				} else {
					edges.add({
						source,
						target
					});
				}
			}
		}
		/** @type {string[]} */
		const errors = missing.map(
			(m) => `Compiler dependency \`${m}\` not found.`
		);
		const stack = this.compilers.filter((c) => !targetFound(c));
		while (stack.length > 0) {
			const current = stack.pop();
			for (const edge of edges) {
				if (edge.source === current) {
					edges.delete(edge);
					const target = edge.target;
					if (!targetFound(target)) {
						stack.push(target);
					}
				}
			}
		}
		if (edges.size > 0) {
			/** @type {string[]} */
			const lines = [...edges]
				.sort(sortEdges)
				.map((edge) => `${edge.source.name} -> ${edge.target.name}`);
			lines.unshift("Circular dependency found in compiler dependencies.");
			errors.unshift(lines.join("\n"));
		}
		if (errors.length > 0) {
			const message = errors.join("\n");
			callback(new Error(message));
			return false;
		}
		return true;
	}

	// TODO in the next major release: remove
	/**
	 * Run with dependencies.
	 * @deprecated This method should have been private
	 * @param {Compiler[]} compilers the child compilers
	 * @param {RunWithDependenciesHandler} fn a handler to run for each compiler
	 * @param {Callback<Stats[]>} callback the compiler's handler
	 * @returns {void}
	 */
	runWithDependencies(compilers, fn, callback) {
		/** @type {Set<string>} */
		const fulfilledNames = new Set();
		let remainingCompilers = compilers;
		/**
		 * Checks whether this multi compiler is dependency fulfilled.
		 * @param {string} d dependency
		 * @returns {boolean} when dependency was fulfilled
		 */
		const isDependencyFulfilled = (d) => fulfilledNames.has(d);
		/**
		 * Gets ready compilers.
		 * @returns {Compiler[]} compilers
		 */
		const getReadyCompilers = () => {
			/** @type {Compiler[]} */
			const readyCompilers = [];
			const list = remainingCompilers;
			remainingCompilers = [];
			for (const c of list) {
				const dependencies = this.dependencies.get(c);
				const ready =
					!dependencies || dependencies.every(isDependencyFulfilled);
				if (ready) {
					readyCompilers.push(c);
				} else {
					remainingCompilers.push(c);
				}
			}
			return readyCompilers;
		};
		/**
		 * Runs every compiler whose dependencies are fulfilled, then the ones
		 * they unblock, until none remain.
		 * @param {(err?: Error | null) => void} callback called when all are done, or with the first error
		 * @returns {void}
		 */
		const runCompilers = (callback) => {
			if (remainingCompilers.length === 0) return callback(null);
			asyncLib.each(
				getReadyCompilers(),
				(compiler, callback) => {
					fn(compiler, (err) => {
						if (err) return callback(err);
						fulfilledNames.add(/** @type {string} */ (compiler.name));
						runCompilers(callback);
					});
				},
				callback
			);
		};
		runCompilers((err = null) => callback(err));
	}

	/**
	 * Returns result of setup.
	 * @template SetupResult
	 * @param {(compiler: Compiler, index: number, doneCallback: Callback<Stats>, isBlocked: () => boolean, setChanged: () => void, setInvalid: () => void) => SetupResult} setup setup a single compiler
	 * @param {(compiler: Compiler, setupResult: SetupResult, callback: Callback<Stats>) => void} run run/continue a single compiler
	 * @param {Callback<MultiStats>} callback callback when all compilers are done, result includes Stats of all changed compilers
	 * @returns {SetupResult[]} result of setup
	 */
	_runGraph(setup, run, callback) {
		/** @typedef {{ compiler: Compiler, setupResult: undefined | SetupResult, result: undefined | Stats, state: "pending" | "blocked" | "queued" | "starting" | "running" | "running-outdated" | "done", children: Node[], parents: Node[] }} Node */

		// A node starts blocked and reaches `starting` once its parents are done or
		// the queue reaches it, then `running`, then `done`. Invalidation sends it
		// back to `blocked`, or to `running-outdated` if it is mid-compilation.

		/** @type {Node[]} */
		const nodes = this.compilers.map((compiler) => ({
			compiler,
			setupResult: undefined,
			result: undefined,
			state: "blocked",
			children: [],
			parents: []
		}));
		/** @type {Map<string, Node>} */
		const compilerToNode = new Map();
		for (const node of nodes) {
			compilerToNode.set(/** @type {string} */ (node.compiler.name), node);
		}
		for (const node of nodes) {
			const dependencies = this.dependencies.get(node.compiler);
			if (!dependencies) continue;
			for (const dep of dependencies) {
				const parent = /** @type {Node} */ (compilerToNode.get(dep));
				node.parents.push(parent);
				parent.children.push(node);
			}
		}
		/** @type {ArrayQueue<Node>} */
		const queue = new ArrayQueue();
		for (const node of nodes) {
			if (node.parents.length === 0) {
				node.state = "queued";
				queue.enqueue(node);
			}
		}
		let errored = false;
		let running = 0;
		let duringSetup = true;
		/** @type {Error | null} */
		let setupError = null;
		const parallelism = /** @type {number} */ (this._options.parallelism);
		/**
		 * Closes all node watchings.
		 * @param {(err?: Error | null) => void} onClosed called when every watching is closed, with the first close error
		 * @returns {void}
		 */
		const closeWatchings = (onClosed) => {
			asyncLib.each(
				nodes,
				(node, callback) => {
					if (node.compiler.watching) {
						node.compiler.watching.close(callback);
					} else {
						callback();
					}
				},
				onClosed
			);
		};
		/**
		 * Processes the provided node.
		 * @param {Node} node node
		 * @param {(Error | null)=} err error
		 * @param {Stats=} stats result
		 * @returns {void}
		 */
		const nodeDone = (node, err, stats) => {
			if (errored) return;
			if (err) {
				errored = true;
				// During setup later watchings do not exist yet - defer the close
				// sweep until the setup loop created them all, or they would leak
				if (duringSetup) {
					setupError = err;
					return;
				}
				return closeWatchings(() => callback(err));
			}
			node.result = stats;
			running--;
			if (node.state === "running") {
				node.state = "done";
				for (const child of node.children) {
					if (child.state === "blocked") queue.enqueue(child);
				}
			} else if (node.state === "running-outdated") {
				node.state = "blocked";
				queue.enqueue(node);
			}
			processQueue();
		};
		/**
		 * Node invalid from parent.
		 * @param {Node} node node
		 * @returns {void}
		 */
		const nodeInvalidFromParent = (node) => {
			if (node.state === "done") {
				node.state = "blocked";
			} else if (node.state === "running") {
				node.state = "running-outdated";
			}
			for (const child of node.children) {
				nodeInvalidFromParent(child);
			}
		};
		/**
		 * Processes the provided node.
		 * @param {Node} node node
		 * @returns {void}
		 */
		const nodeInvalid = (node) => {
			if (node.state === "done") {
				node.state = "pending";
			} else if (node.state === "running") {
				node.state = "running-outdated";
			}
			for (const child of node.children) {
				nodeInvalidFromParent(child);
			}
		};
		/**
		 * Processes the provided node.
		 * @param {Node} node node
		 * @returns {void}
		 */
		const nodeChange = (node) => {
			nodeInvalid(node);
			if (node.state === "pending") {
				node.state = "blocked";
			}
			if (node.state === "blocked") {
				queue.enqueue(node);
				processQueue();
			}
		};

		/** @type {SetupResult[]} */
		const setupResults = Array.from(
			nodes,
			(node, i) =>
				(node.setupResult = setup(
					node.compiler,
					i,
					nodeDone.bind(null, node),
					() => node.state !== "starting" && node.state !== "running",
					() => nodeChange(node),
					() => nodeInvalid(node)
				))
		);
		let processing = true;
		const processQueue = () => {
			if (processing) return;
			processing = true;
			process.nextTick(processQueueWorker);
		};
		const processQueueWorker = () => {
			while (running < parallelism && queue.length > 0) {
				if (errored) break;
				const node = /** @type {Node} */ (queue.dequeue());
				if (
					node.state === "queued" ||
					(node.state === "blocked" &&
						node.parents.every((p) => p.state === "done"))
				) {
					running++;
					node.state = "starting";
					run(
						node.compiler,
						/** @type {SetupResult} */ (node.setupResult),
						nodeDone.bind(null, node)
					);
					node.state = "running";
				}
			}
			processing = false;
			if (
				!errored &&
				running === 0 &&
				nodes.every((node) => node.state === "done")
			) {
				/** @type {Stats[]} */
				const stats = [];
				for (const node of nodes) {
					const result = node.result;
					if (result) {
						node.result = undefined;
						stats.push(result);
					}
				}
				if (stats.length > 0) {
					callback(null, new MultiStats(stats));
				}
			}
		};
		duringSetup = false;
		if (setupError) {
			// The setup loop finished, every watching exists now - safe to sweep
			const err = setupError;
			closeWatchings(() => callback(err));
		} else {
			processQueueWorker();
		}
		return setupResults;
	}

	/**
	 * Returns a compiler watcher.
	 * @param {WatchOptions | WatchOptions[]} watchOptions the watcher's options
	 * @param {Callback<MultiStats>} handler signals when the call finishes
	 * @returns {MultiWatching | undefined} a compiler watcher
	 */
	watch(watchOptions, handler) {
		if (this.running) {
			handler(new (getConcurrentCompilationError())());
			return;
		}
		// Only mark as running after validation, so a retry reports the real error
		if (!this.validateDependencies(handler)) {
			this.watching = new MultiWatching([], this);
			return this.watching;
		}
		this.running = true;

		/** @type {(Watching | undefined)[]} */
		const watchings = this._runGraph(
			(compiler, idx, callback, isBlocked, setChanged, setInvalid) => {
				const watching = compiler.watch(
					Array.isArray(watchOptions) ? watchOptions[idx] : watchOptions,
					callback
				);
				if (watching) {
					watching._onInvalid = setInvalid;
					watching._onChange = setChanged;
					watching._isBlocked = isBlocked;
				}
				return watching;
			},
			(compiler, watching, _callback) => {
				if (watching === undefined || compiler.watching !== watching) return;
				if (!watching.running) watching.invalidate();
			},
			(err, stats) => {
				// A fatal error tears the whole graph down - allow watching again
				if (err) this.running = false;
				handler(err, stats);
			}
		);
		// A child already running has no watching and reported the error to `handler`
		this.watching = new MultiWatching(
			watchings.filter((watching) => watching !== undefined),
			this
		);
		return this.watching;
	}

	/**
	 * Processes the provided multi stat.
	 * @param {Callback<MultiStats>} callback signals when the call finishes
	 * @returns {void}
	 */
	run(callback) {
		if (this.running) {
			callback(new (getConcurrentCompilationError())());
			return;
		}
		// Only mark as running after validation, so a retry reports the real error
		if (!this.validateDependencies(callback)) return;
		this.running = true;
		this._notStarted = this.compilers.length;

		this._runGraph(
			() => {},
			(compiler, setupResult, callback) => {
				const threads = this._threads;
				if (threads !== undefined && threads.canRun(compiler)) {
					this._runInThread(threads, compiler, callback);
				} else {
					compiler.run(callback);
				}
				// Its thread exists now, so a waiting close can close it
				if (--this._notStarted === 0) this._allStarted();
			},
			(err, stats) => {
				this.running = false;
				this._notStarted = 0;
				this._allStarted();
				if (callback !== undefined) callback(err, stats);
			}
		);
	}

	/**
	 * Runs a compiler in its thread, then records its stats as its `done` hook
	 * would.
	 * @param {MultiCompilerThreads} threads the threads
	 * @param {Compiler} compiler the compiler
	 * @param {Callback<Stats>} callback called with its stats
	 */
	_runInThread(threads, compiler, callback) {
		threads.run(compiler, (err, remoteStats) => {
			if (err) return callback(err);
			const stats = /** @type {Stats} */ (remoteStats);
			/** @type {NonNullable<ReturnType<MultiCompiler["_childDone"]["get"]>>} */
			(this._childDone.get(compiler))(stats, (err) => {
				if (err) return callback(err);
				callback(null, stats);
			});
		});
	}

	purgeInputFileSystem() {
		for (const compiler of this.compilers) {
			if (compiler.inputFileSystem && compiler.inputFileSystem.purge) {
				compiler.inputFileSystem.purge();
			}
		}
	}

	/**
	 * Calls the closes that waited for the compilers of the run to start.
	 */
	_allStarted() {
		const callbacks = this._allStartedCallbacks;
		this._allStartedCallbacks = undefined;
		if (callbacks !== undefined) {
			for (const callback of callbacks) callback();
		}
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the compiler closes
	 * @returns {void}
	 */
	close(callback) {
		if (this.watching) {
			// When there is still an active watching, close this first
			this.watching.close((_err) => {
				this.close(callback);
			});
			return;
		}
		// A run creates threads as its compilers start; a thread closes once its run ends
		if (this._notStarted > 0 && this._threads !== undefined) {
			if (this._allStartedCallbacks === undefined) {
				this._allStartedCallbacks = [];
			}
			this._allStartedCallbacks.push(() => this.close(callback));
			return;
		}
		if (this._closeCallbacks !== undefined) {
			this._closeCallbacks.push(callback);
			return;
		}
		const callbacks = (this._closeCallbacks = [callback]);
		/**
		 * @param {Error | null} err the first error closing failed with
		 */
		const done = (err) => {
			this._closeCallbacks = undefined;
			for (const callback of callbacks) callback(err);
		};
		/**
		 * @param {Error | null=} threadsError why closing the threads failed
		 */
		const closeCompilers = (threadsError) => {
			asyncLib.each(
				this.compilers,
				(compiler, callback) => {
					compiler.close(callback);
				},
				(/** @type {Error | null | undefined} */ error) => {
					done(threadsError || error || null);
				}
			);
		};
		const threads = this._threads;
		if (threads === undefined) return closeCompilers();
		// Close the threads first: their compilers persist the caches
		threads.close(closeCompilers);
	}
};
