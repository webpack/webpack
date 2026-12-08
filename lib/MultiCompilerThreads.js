/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const v8 = require("v8");
const Stats = require("./stats/Stats");
const {
	SYNC_HEADER_BYTES,
	SYNC_LENGTH,
	SYNC_PENDING,
	SYNC_READY,
	SYNC_STATE,
	SYNC_TOO_LARGE,
	decodeError,
	encodeError
} = require("./worker/protocol");

/** @import WorkerThreads, { MessagePort, Worker } from "worker_threads" */
/** @import Compiler, { Callback } from "./Compiler.js" */
/** @import Compilation, { CreateStatsOptionsContext, NormalizedStatsOptions } from "./Compilation.js" */
/** @import { StatsCompilation } from "./stats/DefaultStatsFactoryPlugin.js" */
/** @import { StatsValue, WebpackOptions } from "../declarations/WebpackOptions.js" */
/** @import { CloneableValue, EncodedError } from "./worker/protocol.js" */
/** @import { MultiCompilerOptions, MultiCompilerThreadsOptions } from "./MultiCompiler.js" */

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

/**
 * Finds the file a configuration array was exported from.
 * @param {MultiCompilerOptions} configs the configuration array, with its multi-compiler options
 * @returns {string | undefined} the file's absolute path
 */
const findConfigFile = (configs) => {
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
};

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
 * `worker_threads` needs `--experimental-worker` on Node 10; the flag was removed in Node 11.7.
 * @type {WorkerThreads | undefined}
 */
let workerThreads;
try {
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	workerThreads = require("worker_threads");
} catch (_err) {
	workerThreads = undefined;
}

/** @typedef {WebpackOptions[] | ((...args: CloneableValue[]) => WebpackOptions[] | Promise<WebpackOptions[]>)} ExportedConfigs */

/** @typedef {ExportedConfigs | { default: ExportedConfigs | { default: ExportedConfigs } }} ConfigModule */

/**
 * Loads a configuration file, an ES module or CommonJS, with `import()`.
 * @param {string} file the configuration file
 * @returns {Promise<ConfigModule>} its exports
 */
const loadConfig = (file) => {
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
		() => importModule(pathToFileURL(file).href),
		requireConfig
	);
};

/**
 * Whether a compiler has the file systems `NodeEnvironmentPlugin` gives it,
 * which its thread has too.
 * @param {Compiler} compiler a compiler
 * @returns {boolean} whether its file systems are Node's own
 */
const hasNodeFileSystems = (compiler) => {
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
};

/**
 * Counts the taps and interceptors of a compiler's hooks.
 * @param {Compiler} compiler a compiler
 * @returns {number} how many there are
 */
const countTaps = (compiler) => {
	let count = 0;
	for (const hook of Object.values(compiler.hooks)) {
		count += hook.taps.length + hook.interceptors.length;
	}
	return count;
};

/**
 * The part of `FinalizationRegistry`, from Node.js 14.6, that is used here.
 * @typedef {object} ThreadRegistry
 * @property {(target: CompilerThread, worker: Worker) => void} register ends the worker once the target is collected
 */

/** @typedef {new (cleanup: (worker: Worker) => void) => ThreadRegistry} ThreadRegistryConstructor */

// eslint-disable-next-line n/no-unsupported-features/es-builtins, n/no-unsupported-features/es-syntax
const { FinalizationRegistry } =
	/** @type {typeof global & { FinalizationRegistry?: ThreadRegistryConstructor }} */ (
		global
	);

/**
 * Ends a thread whose `CompilerThread` is collected: its compiler is closed or
 * was never closed, and no stats read it any more.
 * @type {ThreadRegistry | undefined}
 */
const threadRegistry =
	FinalizationRegistry !== undefined
		? new FinalizationRegistry((worker) => {
				worker.terminate();
			})
		: undefined;

/** @type {Worker | undefined} */
let watchdog;

/**
 * Clears a thread's alive flag once the thread stops, from a thread of its
 * own: a thread out of memory stops without running its exit handlers, and a
 * blocked stats call can't receive the `exit` event.
 * @param {Worker} worker the thread
 * @param {SharedArrayBuffer} alive its alive flag
 */
const watchThread = (worker, alive) => {
	const { Worker, MessageChannel } = /** @type {WorkerThreads} */ (
		workerThreads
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
};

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
		const { Worker } = /** @type {WorkerThreads} */ (workerThreads);

		/** @type {Worker} */
		this.worker = new Worker(
			`require(${JSON.stringify(__filename)}).runThread();`,
			{ eval: true, workerData: data }
		);
		// Only a run or a close keeps the process alive, as in the main thread
		this.worker.unref();
		watchThread(this.worker, data.alive);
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
		if (threadRegistry !== undefined) threadRegistry.register(this, worker);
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
				return callback(decodeError(error));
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
			v8.deserialize(
				// A copy: the next call reuses the buffer
				Buffer.from(
					new Uint8Array(buffer, SYNC_HEADER_BYTES, header[SYNC_LENGTH])
				)
			)
		);
		if (answer[0]) return answer[1];
		const [, ...error] = answer;
		throw decodeError(error);
	}

	/**
	 * @param {SharedArrayBuffer} buffer where the answer is written
	 * @param {CallMessage | ResendMessage} message the message
	 * @returns {Int32Array} the header, once the thread has answered
	 */
	_wait(buffer, message) {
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
			callback(decodeError(error));
		};
		this.worker.ref();
		this.worker.postMessage([MESSAGE_CLOSE]);
	}
}

/**
 * Runs the compilers of a `MultiCompiler` in threads, one each. A thread
 * creates its compiler from the configuration file, as plugins can't be
 * sent to it.
 */
class MultiCompilerThreads {
	/**
	 * @param {Compiler[]} compilers the compilers
	 * @param {MultiCompilerOptions} configs the configuration array they were created from, with its multi-compiler options
	 * @param {true | MultiCompilerThreadsOptions} options options
	 */
	constructor(compilers, configs, options) {
		this.compilers = compilers;
		const config = options === true ? undefined : options.config;
		/** @type {string | undefined} */
		this.config =
			config === undefined
				? findConfigFile(configs)
				: config.startsWith("file:")
					? fileURLToPath(config)
					: path.resolve(config);
		/** @type {CloneableValue[]} */
		this.args = (options !== true && options.args) || [];
		// Taps once the compilers are created: a thread creates its compiler
		// from the configuration file, so a later tap wouldn't run there.
		this._taps = compilers.map(countTaps);
		/** @type {Map<Compiler, CompilerThread>} */
		this._threads = new Map();
		this._warned = false;
	}

	/**
	 * Why no compiler can run in a thread, known once the compilers are created.
	 * @returns {string | undefined} the reason, or undefined when they can
	 */
	unavailableReason() {
		return workerThreads === undefined
			? "worker_threads are not available"
			: this.config === undefined
				? "the file the configurations were exported from is unknown; set threads.config"
				: undefined;
	}

	/**
	 * @param {Compiler} compiler a compiler
	 * @returns {boolean} whether it can run in a thread
	 */
	canRun(compiler) {
		const index = this.compilers.indexOf(compiler);
		const reason =
			this.unavailableReason() ||
			(!hasNodeFileSystems(compiler)
				? "a compiler has a custom file system"
				: countTaps(compiler) !== this._taps[index]
					? "a compiler was tapped after it was created"
					: undefined);
		if (reason === undefined) return true;
		if (!this._warned) {
			this._warned = true;
			compiler
				.getInfrastructureLogger("webpack.MultiCompiler")
				.warn(`Compilers run in the main thread: ${reason}.`);
		}
		return false;
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @param {Callback<RemoteStats>} callback called with the stats
	 */
	run(compiler, callback) {
		let thread = this._threads.get(compiler);
		if (thread === undefined) {
			const alive = new SharedArrayBuffer(4);
			new Int32Array(alive)[0] = 1;
			thread = new CompilerThread(compiler, {
				config: /** @type {string} */ (this.config),
				args: this.args,
				index: this.compilers.indexOf(compiler),
				count: this.compilers.length,
				name: compiler.name,
				alive
			});
			this._threads.set(compiler, thread);
		}
		thread.run(callback);
	}

	/**
	 * @param {(err?: Error) => void} callback called once every thread is closed
	 * @returns {void}
	 */
	close(callback) {
		const threads = [...this._threads];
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
			} else if (this._threads.get(compiler) === thread) {
				this._threads.delete(compiler);
			}
			if (--pending === 0) callback(firstError);
		};
		for (const [compiler, thread] of threads) {
			thread.close((err) => onClosed(compiler, thread, err));
		}
	}

	/**
	 * Entry point of a compiler's thread; a test passes its own port and data.
	 * @param {MessagePort=} port where the messages of the main thread arrive
	 * @param {CompilerThreadData=} data what the compiler is created from
	 */
	static runThread(
		port = /** @type {MessagePort} */ (
			/** @type {WorkerThreads} */ (workerThreads).parentPort
		),
		data = /** @type {CompilerThreadData} */ (
			/** @type {WorkerThreads} */ (workerThreads).workerData
		)
	) {
		process.on("exit", () => {
			Atomics.store(new Int32Array(data.alive), 0, 0);
		});
		/** @type {MessagePort | undefined} */
		let watchPort;
		/** @type {Promise<Compiler>} */
		const compilerPromise = MultiCompilerThreads._createCompiler(data);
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
	static async _createCompiler(data) {
		let exported = await loadConfig(data.config);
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

		const { createCompiler } = require("./createCompiler");

		// The index names a filesystem cache apart, as in the main thread
		return createCompiler(config, data.index);
	}
}

module.exports = MultiCompilerThreads;
module.exports.RemoteStats = RemoteStats;
