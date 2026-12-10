/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const path = require("path");
const { fileURLToPath } = require("url");
const util = require("util");
const { AsyncSeriesHook, MultiHook, SyncHook } = require("tapable");

const WebpackError = require("./errors/WebpackError");
const MultiStats = require("./stats/MultiStats");
const Stats = require("./stats/Stats");
const ArrayQueue = require("./util/ArrayQueue");
const asyncLib = require("./util/async");
const memoize = require("./util/memoize");
const MultiWatching = require("./watch/MultiWatching");

const getConcurrentCompilationError = memoize(() =>
	require("./errors/ConcurrentCompilationError")
);

/**
 * @import {
 * 	StatsValue,
 * 	WebpackOptions,
 * 	WatchOptions
 * } from "../declarations/WebpackOptions.js"
 */
/** @import Compiler from "./Compiler.js" */
/** @import Watching from "./watch/Watching.js" */
/**
 * Defines the callback type used by this module.
 * @template T
 * @template [R=void]
 * @typedef {GenericCallback<T, R>} Callback
 */
/** @import { ErrorCallback, Callback as GenericCallback } from "./webpack.js" */
/** @import WorkerThreads, { MessagePort, Worker } from "worker_threads" */
/** @import Compilation, { CreateStatsOptionsContext, NormalizedStatsOptions } from "./Compilation.js" */
/** @import { StatsCompilation } from "./stats/DefaultStatsFactoryPlugin.js" */
/** @import { CloneableValue, EncodedError } from "./worker/protocol.js" */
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

/** First size of the buffer a stats answer is written to; it grows to fit */
const INITIAL_ANSWER_BYTES = 64 * 1024;
/** How often a blocked stats call checks whether the thread still runs */
const ALIVE_CHECK_MS = 100;

const MESSAGE_RUN = 0;
const MESSAGE_CALL = 1;
const MESSAGE_RESEND = 2;
const MESSAGE_CLOSE = 3;
const MESSAGE_WATCH = 4;

const REPLY_DONE = 0;
const REPLY_CLOSED = 1;

/**
 * What a thread needs to create its compiler.
 * @typedef {object} CompilerThreadData
 * @property {string} config absolute path of the configuration file
 * @property {CloneableValue[]} args arguments a configuration function is called with
 * @property {number} index index of the compiler's configuration
 * @property {number} count number of configurations the file has
 * @property {string | undefined} name name of the compiler
 * @property {SharedArrayBuffer} alive set to 0 when the thread exits, so a blocked call can tell
 */

/**
 * A run's outcome without its compilation, which stays in the thread.
 * @typedef {object} StatsSummary
 * @property {string | undefined} hash hash of the compilation
 * @property {number | undefined} startTime start time
 * @property {number | undefined} endTime end time
 * @property {boolean} hasErrors whether it has errors
 * @property {boolean} hasWarnings whether it has warnings
 * @property {number} run which run of the compiler it is
 */

/** @typedef {[type: typeof MESSAGE_RUN]} RunMessage */
/** @typedef {[type: typeof MESSAGE_CALL, buffer: SharedArrayBuffer, run: number, method: StatsMethod, options: CloneableValue, context: CloneableValue]} CallMessage */
/** @typedef {[type: typeof MESSAGE_RESEND, buffer: SharedArrayBuffer]} ResendMessage */
/** @typedef {[type: typeof MESSAGE_CLOSE]} CloseMessage */
/** @typedef {[type: typeof MESSAGE_WATCH, port: MessagePort]} WatchMessage */
/** @typedef {RunMessage | CallMessage | ResendMessage | CloseMessage | WatchMessage} ToThreadMessage */
/** @typedef {[type: typeof REPLY_DONE, summary: StatsSummary] | [type: typeof REPLY_DONE, summary: null, ...error: EncodedError]} DoneReply */
/** @typedef {[type: typeof REPLY_CLOSED] | [type: typeof REPLY_CLOSED, ...error: EncodedError]} ClosedReply */
/** @typedef {DoneReply | ClosedReply} FromThreadReply */
/** @typedef {"toJson" | "toString" | "createStatsOptions"} StatsMethod */
/** @typedef {[ok: true, value: CloneableValue] | [ok: false, ...error: EncodedError]} CallAnswer */

/**
 * The stats options a child compilation answers to, as `MultiStats` reads
 * them, and the options they were made from, which a thread normalizes again.
 * @typedef {object} RemoteStatsOptions
 * @property {boolean} version include the version
 * @property {boolean} hash include the hash
 * @property {boolean} errorsCount include the errors count
 * @property {boolean} warningsCount include the warnings count
 * @property {boolean} errors include the errors
 * @property {boolean} warnings include the warnings
 * @property {boolean} hints include the hints
 * @property {boolean} hintsCount include the hints count
 * @property {StatsValue | undefined} raw the options they were made from
 */

/** @type {WeakSet<RemoteStatsOptions>} */
const remoteStatsOptions = new WeakSet();

/** @typedef {WebpackOptions[] | ((...args: CloneableValue[]) => WebpackOptions[] | Promise<WebpackOptions[]>)} ExportedConfigs */

/** @typedef {ExportedConfigs | { default: ExportedConfigs | { default: ExportedConfigs } }} ConfigModule */

/**
 * The part of `FinalizationRegistry`, from Node.js 14.6, that is used here.
 * @typedef {object} ThreadRegistry
 * @property {(target: CompilerThread, worker: Worker) => void} register ends the worker once the target is collected
 */

/** @typedef {new (cleanup: (worker: Worker) => void) => ThreadRegistry} ThreadRegistryConstructor */

/**
 * `worker_threads`, once loaded; `false` when it isn't available.
 * @type {WorkerThreads | false | undefined}
 */
let workerThreads;

/** @type {Worker | undefined} */
let watchdog;

const getProtocol = memoize(() => require("./worker/protocol"));

/**
 * Ends a thread whose `CompilerThread` is collected: its compiler is closed or
 * was never closed, and no stats read it any more.
 */
const getThreadRegistry = memoize(() => {
	// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
	const { FinalizationRegistry } =
		/** @type {typeof global & { FinalizationRegistry?: ThreadRegistryConstructor }} */ (
			global
		);
	return FinalizationRegistry !== undefined
		? new FinalizationRegistry((worker) => {
				worker.terminate();
			})
		: undefined;
});

/**
 * Stats of a compilation that ran in a thread. Calls block until the thread
 * answers, as the compilation they read stays there.
 */
class RemoteStats extends Stats {
	/**
	 * @param {CompilerThread} thread the thread
	 * @param {StatsSummary} summary what the run reported
	 */
	constructor(thread, summary) {
		const compiler = thread.compiler;
		// Only the part of a compilation `MultiStats` reads
		const known = {
			name: compiler.name,
			compiler,
			/**
			 * @param {StatsValue | undefined} options stats options
			 * @param {CreateStatsOptionsContext} context context
			 * @returns {NormalizedStatsOptions} what `MultiStats` reads, normalized by the thread
			 */
			createStatsOptions: (options, context) => {
				const flags = /** @type {RemoteStatsOptions} */ (
					thread.call(
						summary.run,
						"createStatsOptions",
						/** @type {CloneableValue} */ (options),
						/** @type {CloneableValue} */ (context)
					)
				);
				flags.raw = options;
				remoteStatsOptions.add(flags);
				return /** @type {NormalizedStatsOptions} */ (
					/** @type {Partial<NormalizedStatsOptions>} */ (flags)
				);
			}
		};
		// The compilation stays in the thread: say so rather than return undefined
		const compilation = new Proxy(known, {
			get(target, key) {
				if (typeof key === "symbol" || key in target) {
					return target[/** @type {keyof typeof known} */ (key)];
				}
				throw new Error(
					`stats.compilation.${key} isn't available: compiler ${compiler.name} was built in a thread (multi-compiler \`threads\` option)`
				);
			}
		});
		super(/** @type {Compilation} */ (compilation));
		this._thread = thread;
		this._summary = summary;
		this._run = summary.run;
	}

	get hash() {
		return this._summary.hash;
	}

	get startTime() {
		return this._summary.startTime;
	}

	get endTime() {
		return this._summary.endTime;
	}

	hasErrors() {
		return this._summary.hasErrors;
	}

	hasWarnings() {
		return this._summary.hasWarnings;
	}

	/**
	 * @param {StatsValue | RemoteStatsOptions=} options stats options
	 * @returns {StatsValue | undefined} the options to send
	 */
	_options(options) {
		return options !== null &&
			typeof options === "object" &&
			remoteStatsOptions.has(/** @type {RemoteStatsOptions} */ (options))
			? /** @type {RemoteStatsOptions} */ (options).raw
			: /** @type {StatsValue | undefined} */ (options);
	}

	/**
	 * @param {StatsValue=} options stats options
	 * @returns {StatsCompilation} json output
	 */
	toJson(options) {
		return /** @type {StatsCompilation} */ (
			this._thread.call(
				this._run,
				"toJson",
				/** @type {CloneableValue} */ (this._options(options)),
				null
			)
		);
	}

	/**
	 * @param {StatsValue=} options stats options
	 * @returns {string} string output
	 */
	toString(options) {
		return /** @type {string} */ (
			this._thread.call(
				this._run,
				"toString",
				/** @type {CloneableValue} */ (this._options(options)),
				null
			)
		);
	}
}

/**
 * What a thread's listeners share with its `CompilerThread`; they hold no
 * reference to it, so the thread ends once nothing reads its stats.
 * @typedef {object} CompilerThreadState
 * @property {((reply: DoneReply) => void) | undefined} onDone handles the reply to a run
 * @property {((reply: ClosedReply) => void) | undefined} onClosed handles the reply to a close
 * @property {Error | undefined} exitError why the thread stopped
 */

/**
 * A compiler running in a thread of its own. It is created on the first run
 * and keeps its compiler, and so its in-memory cache, until closed, and the
 * stats of its last run as long as they are read.
 */
class CompilerThread {
	/**
	 * @param {Compiler} compiler the compiler in the main thread
	 * @param {CompilerThreadData} data what the thread creates its compiler from
	 */
	constructor(compiler, data) {
		this.compiler = compiler;
		/** @type {Int32Array} */
		this._alive = new Int32Array(data.alive);
		const { Worker } = /** @type {WorkerThreads} */ (
			MultiCompiler._workerThreads()
		);

		/** @type {Worker} */
		this.worker = new Worker(
			`require(${JSON.stringify(__filename)})._runThread();`,
			{ eval: true, workerData: data }
		);
		// Only a run or a close keeps the process alive, as in the main thread
		this.worker.unref();
		MultiCompiler._watchThread(this.worker, data.alive);
		/** @type {SharedArrayBuffer | undefined} */
		this._buffer = undefined;
		/** @type {CompilerThreadState} */
		const state = (this._state = {
			onDone: undefined,
			onClosed: undefined,
			exitError: undefined
		});
		const worker = this.worker;
		// A run and a close can be pending at once, so each has its own handler
		const { encodeError } = getProtocol();
		this.worker.on("message", (/** @type {FromThreadReply} */ reply) => {
			if (reply[0] === REPLY_DONE) {
				const onDone = state.onDone;
				state.onDone = undefined;
				if (state.onClosed === undefined) worker.unref();
				if (onDone !== undefined) onDone(reply);
			} else {
				const onClosed = state.onClosed;
				state.onClosed = undefined;
				if (state.onDone === undefined) worker.unref();
				if (onClosed !== undefined) onClosed(reply);
			}
		});
		/**
		 * @param {Error} err why the thread stopped
		 */
		const onExit = (err) => {
			if (state.exitError === undefined) state.exitError = err;
			const { onDone, onClosed } = state;
			state.onDone = undefined;
			state.onClosed = undefined;
			if (onDone !== undefined) onDone([REPLY_DONE, null, ...encodeError(err)]);
			if (onClosed !== undefined) onClosed([REPLY_CLOSED]);
		};
		this.worker.on("error", onExit);
		this.worker.on("exit", (code) => {
			onExit(new Error(`The thread of a compiler exited with code ${code}`));
		});
		const registry = getThreadRegistry();
		if (registry !== undefined) registry.register(this, worker);
	}

	/**
	 * @param {Callback<RemoteStats>} callback called with the stats
	 * @returns {void}
	 */
	run(callback) {
		const { exitError } = this._state;
		if (exitError !== undefined) return callback(exitError);
		this._state.onDone = (reply) => {
			if (reply[1] === null) {
				const [, , ...error] = reply;
				return callback(getProtocol().decodeError(error));
			}
			callback(null, new RemoteStats(this, reply[1]));
		};
		this.worker.ref();
		this.worker.postMessage([MESSAGE_RUN]);
	}

	/**
	 * Calls the stats of a run, blocking until the thread answers.
	 * @param {number} run the run whose stats are called
	 * @param {StatsMethod} method the method
	 * @param {CloneableValue} options stats options
	 * @param {CloneableValue} context options context
	 * @returns {CloneableValue} what it returned
	 */
	call(run, method, options, context) {
		const { exitError } = this._state;
		if (exitError !== undefined) throw exitError;
		const { SYNC_HEADER_BYTES, SYNC_LENGTH, SYNC_STATE, SYNC_TOO_LARGE } =
			getProtocol();
		let buffer =
			this._buffer ||
			(this._buffer = new SharedArrayBuffer(
				SYNC_HEADER_BYTES + INITIAL_ANSWER_BYTES
			));
		let header = this._wait(buffer, [
			MESSAGE_CALL,
			buffer,
			run,
			method,
			options,
			context
		]);
		if (Atomics.load(header, SYNC_STATE) === SYNC_TOO_LARGE) {
			buffer = this._buffer = new SharedArrayBuffer(
				SYNC_HEADER_BYTES + header[SYNC_LENGTH]
			);
			header = this._wait(buffer, [MESSAGE_RESEND, buffer]);
		}

		const answer = /** @type {CallAnswer} */ (
			require("v8").deserialize(
				// A copy: the next call reuses the buffer
				Buffer.from(
					new Uint8Array(buffer, SYNC_HEADER_BYTES, header[SYNC_LENGTH])
				)
			)
		);

		if (answer[0]) return answer[1];
		const [, ...error] = answer;
		throw getProtocol().decodeError(error);
	}

	/**
	 * @param {SharedArrayBuffer} buffer where the answer is written
	 * @param {CallMessage | ResendMessage} message the message
	 * @returns {Int32Array} the header, once the thread has answered
	 */
	_wait(buffer, message) {
		const { SYNC_PENDING, SYNC_STATE } = getProtocol();
		const header = new Int32Array(buffer, 0, 2);
		Atomics.store(header, SYNC_STATE, SYNC_PENDING);
		try {
			this.worker.postMessage(message);
		} catch (err) {
			throw new Error(
				`Stats options of compiler ${this.compiler.name}, built in a thread, must be cloneable: ${/** @type {Error} */ (err).message}`,
				{ cause: err }
			);
		}
		// The thread's exit event can't run while this thread waits
		while (
			Atomics.wait(header, SYNC_STATE, SYNC_PENDING, ALIVE_CHECK_MS) ===
			"timed-out"
		) {
			if (Atomics.load(this._alive, 0) === 0) {
				throw new Error(
					`The thread of compiler ${this.compiler.name} exited before answering`
				);
			}
		}
		return header;
	}

	/**
	 * Closes the compiler, which persists its cache. The thread keeps the stats
	 * of the last run for as long as they are read.
	 * @param {(err?: Error) => void} callback called once closed
	 * @returns {void}
	 */
	close(callback) {
		if (this._state.exitError !== undefined) return callback();
		this._state.onClosed = (reply) => {
			if (reply.length === 1) return callback();
			const [, ...error] = reply;
			callback(getProtocol().decodeError(error));
		};
		this.worker.ref();
		this.worker.postMessage([MESSAGE_CLOSE]);
	}
}

class MultiCompiler {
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
		/** @type {Map<Compiler, CompilerThread> | undefined} the threads, when the `threads` option is on */
		this._threads = undefined;
		/** @type {string | undefined} the file a thread loads the configurations from */
		this._threadsConfig = undefined;
		/** @type {CloneableValue[]} */
		this._threadsArgs = [];
		/** @type {number[]} taps of each compiler once created, which its thread has too */
		this._threadsTaps = [];
		this._threadsWarned = false;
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
		const threads = options.threads;
		if (threads && compilers.length > 1) {
			const config = threads === true ? undefined : threads.config;
			this._threadsConfig =
				config === undefined
					? MultiCompiler._findConfigFile(options)
					: config.startsWith("file:")
						? fileURLToPath(config)
						: path.resolve(config);
			this._threadsArgs = (threads !== true && threads.args) || [];
			// A thread creates its compiler from the file, so a later tap won't run there
			this._threadsTaps = compilers.map(MultiCompiler._countTaps);
			this._threads = new Map();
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
		// `output.path` is set once defaults are applied, before any compiler runs
		const firstPath = /** @type {string} */ (
			this.compilers[0].options.output.path
		);
		let commonPath = firstPath;
		for (const compiler of this.compilers) {
			while (
				!isSubPath(
					commonPath,
					/** @type {string} */ (compiler.options.output.path)
				) &&
				/[/\\]/.test(commonPath)
			) {
				commonPath = commonPath.replace(/[/\\][^/\\]*$/, "");
			}
		}

		if (!commonPath && firstPath[0] === "/") return "/";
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
				if (this._threads !== undefined && this._canRunInThread(compiler)) {
					this._runInThread(compiler, callback);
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
	 * Why no compiler can run in a thread, known once the compilers are created.
	 * @returns {string | undefined} the reason, or undefined when they can
	 */
	_threadsUnavailableReason() {
		return MultiCompiler._workerThreads() === undefined
			? "worker_threads are not available"
			: this._threadsConfig === undefined
				? "the file the configurations were exported from is unknown; set threads.config"
				: undefined;
	}

	/**
	 * @param {Compiler} compiler a compiler
	 * @returns {boolean} whether it can run in a thread
	 */
	_canRunInThread(compiler) {
		const index = this.compilers.indexOf(compiler);
		const reason =
			this._threadsUnavailableReason() ||
			(!MultiCompiler._hasNodeFileSystems(compiler)
				? "a compiler has a custom file system"
				: MultiCompiler._countTaps(compiler) !== this._threadsTaps[index]
					? "a compiler was tapped after it was created"
					: undefined);
		if (reason === undefined) return true;
		if (!this._threadsWarned) {
			this._threadsWarned = true;
			compiler
				.getInfrastructureLogger("webpack.MultiCompiler")
				.warn(`Compilers run in the main thread: ${reason}.`);
		}
		return false;
	}

	/**
	 * Runs a compiler in its thread, created on its first run, then records its
	 * stats as its `done` hook would.
	 * @param {Compiler} compiler the compiler
	 * @param {Callback<Stats>} callback called with its stats
	 */
	_runInThread(compiler, callback) {
		const threads = /** @type {Map<Compiler, CompilerThread>} */ (
			this._threads
		);
		let thread = threads.get(compiler);
		if (thread === undefined) {
			const alive = new SharedArrayBuffer(4);
			new Int32Array(alive)[0] = 1;
			thread = new CompilerThread(compiler, {
				config: /** @type {string} */ (this._threadsConfig),
				args: this._threadsArgs,
				index: this.compilers.indexOf(compiler),
				count: this.compilers.length,
				name: compiler.name,
				alive
			});
			threads.set(compiler, thread);
		}
		thread.run((err, remoteStats) => {
			if (err) return callback(err);
			const stats = /** @type {Stats} */ (remoteStats);
			/** @type {NonNullable<ReturnType<MultiCompiler["_childDone"]["get"]>>} */
			(this._childDone.get(compiler))(stats, (err) => {
				if (err) return callback(err);
				callback(null, stats);
			});
		});
	}

	/**
	 * @param {(err?: Error) => void} callback called once every thread is closed
	 * @returns {void}
	 */
	_closeThreads(callback) {
		const threadsByCompiler = /** @type {Map<Compiler, CompilerThread>} */ (
			this._threads
		);
		const threads = [...threadsByCompiler];
		let pending = threads.length;
		/** @type {Error | undefined} */
		let firstError;
		if (pending === 0) return callback();
		/**
		 * @param {Compiler} compiler the compiler
		 * @param {CompilerThread} thread its thread
		 * @param {Error=} err why the thread failed to close
		 */
		const onClosed = (compiler, thread, err) => {
			// A thread that failed to close is kept, so the next close retries it
			if (err) {
				if (firstError === undefined) firstError = err;
			} else if (threadsByCompiler.get(compiler) === thread) {
				threadsByCompiler.delete(compiler);
			}
			if (--pending === 0) callback(firstError);
		};
		for (const [compiler, thread] of threads) {
			thread.close((err) => onClosed(compiler, thread, err));
		}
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
		if (this._threads === undefined) return closeCompilers();
		// Close the threads first: their compilers persist the caches
		this._closeThreads(closeCompilers);
	}

	/**
	 * Finds the file a configuration array was exported from.
	 * @param {MultiCompilerOptions} configs the configuration array, with its multi-compiler options
	 * @returns {string | undefined} the file's absolute path
	 */
	static _findConfigFile(configs) {
		for (const id of Object.keys(require.cache)) {
			const cached = require.cache[id];
			if (cached === undefined) continue;
			const exported = cached.exports;
			if (
				exported === configs ||
				(exported !== null &&
					typeof exported === "object" &&
					exported.default === configs)
			) {
				return cached.filename;
			}
		}
	}

	/**
	 * Loads a configuration file, an ES module or CommonJS, with `import()`.
	 * @param {string} file the configuration file
	 * @returns {Promise<ConfigModule>} its exports
	 */
	static _loadConfig(file) {
		/** @type {() => ConfigModule} */
		const requireConfig = () => require(file);
		/** @type {(url: string) => Promise<ConfigModule>} */
		let importModule;
		try {
			// TODO in the next major release: call `import()` directly and remove the `require()` fallback
			// eslint-disable-next-line no-eval
			importModule = eval("(url) => import(url)");
		} catch (_err) {
			// Node.js 10 can't parse `import()`, so only CommonJS loads there
			return Promise.resolve(requireConfig());
		}
		// Node.js 12 before 12.17 parses `import()` but rejects every call
		return importModule("url").then(
			() => importModule(require("url").pathToFileURL(file).href),
			requireConfig
		);
	}

	/**
	 * Whether a compiler has the file systems `NodeEnvironmentPlugin` gives it,
	 * which its thread has too.
	 * @param {Compiler} compiler a compiler
	 * @returns {boolean} whether its file systems are Node's own
	 */
	static _hasNodeFileSystems(compiler) {
		const fs = require("graceful-fs");
		const { CachedInputFileSystem } = require("enhanced-resolve");
		const NodeWatchFileSystem = require("./node/NodeWatchFileSystem");

		const input = compiler.inputFileSystem;
		return (
			input instanceof CachedInputFileSystem &&
			input.fileSystem === fs &&
			compiler.outputFileSystem === fs &&
			compiler.intermediateFileSystem === fs &&
			compiler.watchFileSystem instanceof NodeWatchFileSystem
		);
	}

	/**
	 * Counts the taps and interceptors of a compiler's hooks.
	 * @param {Compiler} compiler a compiler
	 * @returns {number} how many there are
	 */
	static _countTaps(compiler) {
		let count = 0;
		for (const hook of Object.values(compiler.hooks)) {
			count += hook.taps.length + hook.interceptors.length;
		}
		return count;
	}

	/**
	 * `worker_threads` needs `--experimental-worker` on Node 10; the flag was removed in Node 11.7.
	 * @returns {WorkerThreads | undefined} the module, when available
	 */
	static _workerThreads() {
		if (workerThreads === undefined) {
			try {
				// eslint-disable-next-line n/no-unsupported-features/node-builtins
				workerThreads = require("worker_threads");
			} catch (_err) {
				workerThreads = false;
			}
		}
		return workerThreads || undefined;
	}

	/**
	 * Clears a thread's alive flag once the thread stops, from a thread of its
	 * own: a thread out of memory stops without running its exit handlers, and a
	 * blocked stats call can't receive the `exit` event.
	 * @param {Worker} worker the thread
	 * @param {SharedArrayBuffer} alive its alive flag
	 * @returns {void}
	 */
	static _watchThread(worker, alive) {
		const { Worker, MessageChannel } = /** @type {WorkerThreads} */ (
			MultiCompiler._workerThreads()
		);
		if (watchdog === undefined) {
			watchdog = new Worker(
				`require("worker_threads").parentPort.on("message", ([port, alive]) => {
					port.on("close", () => {
						const flag = new Int32Array(alive);
						Atomics.store(flag, 0, 0);
						Atomics.notify(flag, 0);
					});
					port.start();
				});`,
				{ eval: true }
			);
			watchdog.unref();
		}
		const { port1, port2 } = new MessageChannel();
		// The port closes when the thread stops, however it stops
		worker.postMessage([MESSAGE_WATCH, port1], [port1]);
		watchdog.postMessage([port2, alive], [port2]);
	}

	/**
	 * Entry point of a compiler's thread; a test passes its own port and data.
	 * @param {MessagePort=} port where the messages of the main thread arrive
	 * @param {CompilerThreadData=} data what the compiler is created from
	 */
	static _runThread(
		port = /** @type {MessagePort} */ (
			/** @type {WorkerThreads} */ (MultiCompiler._workerThreads()).parentPort
		),
		data = /** @type {CompilerThreadData} */ (
			/** @type {WorkerThreads} */ (MultiCompiler._workerThreads()).workerData
		)
	) {
		const {
			SYNC_HEADER_BYTES,
			SYNC_LENGTH,
			SYNC_READY,
			SYNC_STATE,
			SYNC_TOO_LARGE,
			encodeError
		} = getProtocol();

		const v8 = require("v8");

		process.on("exit", () => {
			Atomics.store(new Int32Array(data.alive), 0, 0);
		});
		/** @type {MessagePort | undefined} */
		let watchPort;
		/** @type {Promise<Compiler>} */
		const compilerPromise = MultiCompiler._createThreadCompiler(data);
		// A run replies with the error; until one, it isn't an unhandled rejection
		compilerPromise.catch(() => {});
		/** @type {Stats | undefined} */
		let stats;
		let run = 0;
		/** @type {Promise<void>} */
		let running = Promise.resolve();
		/** @type {Buffer | undefined} */
		let pendingAnswer;
		/**
		 * @param {SharedArrayBuffer} buffer where the answer is written
		 * @param {Buffer} bytes the answer
		 */
		const answer = (buffer, bytes) => {
			const header = new Int32Array(buffer, 0, 2);
			if (bytes.length > buffer.byteLength - SYNC_HEADER_BYTES) {
				pendingAnswer = bytes;
				header[SYNC_LENGTH] = bytes.length;
				Atomics.store(header, SYNC_STATE, SYNC_TOO_LARGE);
			} else {
				pendingAnswer = undefined;
				new Uint8Array(buffer, SYNC_HEADER_BYTES, bytes.length).set(bytes);
				header[SYNC_LENGTH] = bytes.length;
				Atomics.store(header, SYNC_STATE, SYNC_READY);
			}
			Atomics.notify(header, SYNC_STATE);
		};
		/**
		 * @param {number} statsRun the run whose stats are called
		 * @param {StatsMethod} method the method
		 * @param {StatsValue | undefined} options stats options
		 * @param {CreateStatsOptionsContext} context options context
		 * @returns {CloneableValue} what it returned
		 */
		const callStats = (statsRun, method, options, context) => {
			if (stats === undefined) throw new Error("The compiler has not run");
			if (statsRun !== run) {
				throw new Error(
					`Stats of compiler ${data.name} are from an earlier run; a compiler built in a thread keeps only its last run's stats`
				);
			}
			if (method === "toJson") {
				return /** @type {CloneableValue} */ (stats.toJson(options));
			}
			if (method === "toString") return stats.toString(options);
			const normalized = stats.compilation.createStatsOptions(options, context);
			return {
				version: Boolean(normalized.version),
				hash: Boolean(normalized.hash),
				errorsCount: Boolean(normalized.errorsCount),
				warningsCount: Boolean(normalized.warningsCount),
				errors: Boolean(normalized.errors),
				warnings: Boolean(normalized.warnings),
				hints: Boolean(normalized.hints),
				hintsCount: Boolean(normalized.hintsCount)
			};
		};
		port.on("message", (/** @type {ToThreadMessage} */ message) => {
			switch (message[0]) {
				case MESSAGE_RUN:
					// A close waits for this run, so it doesn't close a running compiler
					running = compilerPromise.then(
						(compiler) =>
							new Promise((resolve) => {
								compiler.run((err, result) => {
									if (err) {
										port.postMessage([REPLY_DONE, null, ...encodeError(err)]);
										return resolve();
									}
									stats = /** @type {Stats} */ (result);
									/** @type {StatsSummary} */
									const summary = {
										hash: stats.hash,
										startTime: stats.startTime,
										endTime: stats.endTime,
										hasErrors: stats.hasErrors(),
										hasWarnings: stats.hasWarnings(),
										run: ++run
									};
									port.postMessage([REPLY_DONE, summary]);
									resolve();
								});
							}),
						(err) => {
							port.postMessage([REPLY_DONE, null, ...encodeError(err)]);
						}
					);
					break;
				case MESSAGE_CALL: {
					const [, buffer, statsRun, method, options, context] = message;
					/** @type {CallAnswer} */
					let result;
					try {
						result = [
							true,
							callStats(
								statsRun,
								method,
								/** @type {StatsValue | undefined} */ (options),
								/** @type {CreateStatsOptionsContext} */ (context || {})
							)
						];
					} catch (err) {
						result = [false, ...encodeError(err)];
					}
					/** @type {Buffer} */
					let bytes;
					try {
						bytes = v8.serialize(result);
					} catch (err) {
						bytes = v8.serialize([false, ...encodeError(err)]);
					}
					answer(buffer, bytes);
					break;
				}
				case MESSAGE_RESEND:
					answer(message[1], /** @type {Buffer} */ (pendingAnswer));
					break;
				case MESSAGE_WATCH:
					// Kept open until the thread stops, without keeping it alive
					watchPort = message[1];
					watchPort.unref();
					break;
				case MESSAGE_CLOSE:
					running
						.then(() => compilerPromise)
						.then(
							(compiler) => {
								compiler.close((err) => {
									port.postMessage(
										err ? [REPLY_CLOSED, ...encodeError(err)] : [REPLY_CLOSED]
									);
								});
							},
							() => {
								port.postMessage([REPLY_CLOSED]);
							}
						);
					break;
			}
		});
	}

	/**
	 * Creates a thread's compiler from its configuration file.
	 * @param {CompilerThreadData} data what the compiler is created from
	 * @returns {Promise<Compiler>} the compiler
	 */
	static async _createThreadCompiler(data) {
		let exported = await MultiCompiler._loadConfig(data.config);
		// `import()` of a transpiled CommonJS file nests `default` twice
		while (
			typeof exported === "object" &&
			!Array.isArray(exported) &&
			"default" in exported
		) {
			exported = exported.default;
		}
		const exportedConfigs = exported;
		const configs = await (typeof exportedConfigs === "function"
			? exportedConfigs(...data.args)
			: exportedConfigs);
		if (!Array.isArray(configs) || configs.length !== data.count) {
			throw new Error(
				`${data.config} must export the same ${data.count} configurations in every thread`
			);
		}
		const config = configs[data.index];
		if (config.name !== data.name) {
			throw new Error(
				`${data.config} exported configuration ${data.index} named "${config.name}" in a thread, not "${data.name}"`
			);
		}

		const Compiler = require("./Compiler");

		// The index names a filesystem cache apart, as in the main thread
		return Compiler._create(config, data.index);
	}
}

module.exports = MultiCompiler;
