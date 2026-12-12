/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { Tracer } = require("chrome-trace-event");
const { dirname, mkdirpSync } = require("../fs/fs");
const {
	CSS_MODULES,
	JAVASCRIPT_MODULES,
	JSON_MODULE_TYPE,
	WEBASSEMBLY_MODULES
} = require("../module/ModuleTypeConstants");
const { fileUrlToPath } = require("../util/identifier");

/** @import { Session, Profiler as InspectorProfiler } from "inspector" */
/** @import { FullTap } from "tapable" */
/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Generator from "../module/Generator.js" */
/** @import NormalModuleFactory from "../module/NormalModuleFactory.js" */
/** @import Parser from "../module/Parser.js" */
/** @import ResolverFactory from "../resolve/ResolverFactory.js" */
/** @import { IntermediateFileSystem } from "../fs/fs.js" */

/**
 * @inline
 * @absolutePath true
 * @typedef {string} AbsolutePath
 */

/**
 * @schema plugins/debug/ProfilingPlugin
 * @typedef {object} ProfilingPluginOptions
 * @property {AbsolutePath=} outputPath Path to the output file e.g. `path.resolve(__dirname, 'profiling/events.json')`. Defaults to `events.json`.
 */

/** @import { FakeHookMarker } from "../util/deprecation.js" */

/** @typedef {{ Session: typeof Session }} Inspector */

/** @type {Inspector | undefined} */
let inspector;

try {
	// eslint-disable-next-line n/no-unsupported-features/node-builtins
	inspector = require("inspector");
} catch (_err) {
	// eslint-disable-next-line no-console
	console.log("Unable to CPU profile in < node 8.0");
}

class Profiler {
	/**
	 * Creates an instance of Profiler.
	 * @param {Inspector=} inspector inspector, `undefined` when it can't be loaded
	 */
	constructor(inspector) {
		/** @type {undefined | Session} */
		this.session = undefined;
		/** @type {Inspector | undefined} */
		this.inspector = inspector;
		/** @type {number} */
		this._startTime = 0;
	}

	hasSession() {
		return this.session !== undefined;
	}

	startProfiling() {
		if (this.inspector === undefined) {
			return Promise.resolve();
		}

		try {
			this.session = new this.inspector.Session();
			this.session.connect();
		} catch (_) {
			this.session = undefined;
			return Promise.resolve();
		}

		const hrtime = process.hrtime();
		this._startTime = hrtime[0] * 1000000 + Math.round(hrtime[1] / 1000);

		return Promise.all([
			this.sendCommand("Profiler.setSamplingInterval", {
				interval: 100
			}),
			this.sendCommand("Profiler.enable"),
			this.sendCommand("Profiler.start")
		]);
	}

	/**
	 * Returns promise for the result.
	 * @param {string} method method name
	 * @param {InspectorProfiler.SetSamplingIntervalParameterType=} params params
	 * @returns {Promise<Partial<InspectorProfiler.StopReturnType> | void>} Promise for the result, `{}` for commands without one
	 */
	sendCommand(method, params) {
		if (this.hasSession()) {
			return new Promise((res, rej) => {
				/** @type {Session} */
				(this.session).post(method, params, (err, params) => {
					if (err !== null) {
						rej(err);
					} else {
						res(params);
					}
				});
			});
		}
		return Promise.resolve();
	}

	destroy() {
		if (this.hasSession()) {
			/** @type {Session} */
			(this.session).disconnect();
			// a later run of the same compiler has no profile to stop
			this.session = undefined;
		}

		return Promise.resolve();
	}

	/**
	 * Stops profiling and returns the profile.
	 * @returns {Promise<{ profile: InspectorProfiler.Profile } | undefined>} profile result, `undefined` without a session
	 */
	stopProfiling() {
		return this.sendCommand("Profiler.stop").then((result) => {
			if (result === undefined || result.profile === undefined) return;
			const { profile } = result;
			const hrtime = process.hrtime();
			const endTime = hrtime[0] * 1000000 + Math.round(hrtime[1] / 1000);
			// Avoid coverage problems due indirect changes
			/* istanbul ignore next */
			if (profile.startTime < this._startTime || profile.endTime > endTime) {
				// `process.hrtime` and the inspector timestamps are each relative to an
				// unknown point in time, with no guarantee it is the same point, so the
				// two are rescaled onto one another here.
				const duration = profile.endTime - profile.startTime;
				const ownDuration = endTime - this._startTime;
				const untracked = Math.max(0, ownDuration - duration);
				profile.startTime = this._startTime + untracked / 2;
				profile.endTime = endTime - untracked / 2;
			}
			return { profile };
		});
	}
}

/**
 * The data of a trace event: what Chrome DevTools reads to load the trace.
 * @typedef {object} TraceEventData
 * @property {string=} sessionId session of the traced page
 * @property {string=} page traced page
 * @property {number=} frameTreeNodeId frame tree node of the traced page
 * @property {boolean=} persistentIds whether ids stay the same across the trace
 * @property {{ frame: string, url: string, name: string }[]=} frames frames of the traced page
 * @property {string=} url script url
 * @property {number=} lineNumber script line
 * @property {number=} columnNumber script column
 * @property {string=} frame frame running the script
 * @property {InspectorProfiler.Profile=} cpuProfile the CPU profile
 */

/**
 * The arguments of a trace event.
 * @typedef {object} TraceEventArgs
 * @property {TraceEventData=} data event data
 * @property {string=} src_file source file of the task
 * @property {string=} src_func source function of the task
 */

/**
 * The fields of a trace event as this plugin writes them.
 * @typedef {object} TraceEventFields
 * @property {string} name event name
 * @property {number} id event id
 * @property {string[]} cat categories
 * @property {number=} ts timestamp
 * @property {number=} dur duration
 * @property {TraceEventArgs=} args event arguments
 */

/**
 * The events of a Tracer this plugin writes.
 * @typedef {object} TraceEvents
 * @property {(fields: TraceEventFields) => void} begin starts a duration event
 * @property {(fields: TraceEventFields) => void} end ends a duration event
 * @property {(fields: TraceEventFields) => void} completeEvent writes a complete event
 * @property {(fields: TraceEventFields) => void} instantEvent writes an instant event
 */

/**
 * Writes nothing: the event writer of a trace that has ended.
 * @returns {void}
 */
const ignoreEvent = () => {};

/** @type {TraceEvents} */
const ENDED_TRACE = {
	begin: ignoreEvent,
	end: ignoreEvent,
	completeEvent: ignoreEvent,
	instantEvent: ignoreEvent
};

/**
 * an object that wraps Tracer and Profiler with a counter
 * @typedef {object} Trace
 * @property {TraceEvents} trace the events of the Tracer
 * @property {number} counter Counter
 * @property {Profiler} profiler instance of Profiler
 * @property {(callback: (err?: null | Error) => void) => void} end the end function
 */

/**
 * Resolves once the stream has closed; kept out of `createTrace` so its
 * listener holds no caller's callback, and with it that caller's build.
 * @param {NodeJS.WritableStream} stream the trace file stream
 * @returns {Promise<void>} resolves once closed
 */
const whenClosed = (stream) =>
	new Promise((resolve) => {
		stream.once("close", () => resolve());
	});

/**
 * Creates a trace from the provided f.
 * @param {IntermediateFileSystem} fs filesystem used for output
 * @param {string} outputPath The location where to write the log.
 * @returns {Trace} The trace object
 */
const createTrace = (fs, outputPath) => {
	const trace = new Tracer();
	const profiler = new Profiler(inspector);
	if (/\/|\\/.test(outputPath)) {
		const dirPath = dirname(fs, outputPath);
		mkdirpSync(fs, dirPath);
	}
	const fsStream = fs.createWriteStream(outputPath);

	let counter = 0;

	trace.pipe(fsStream);
	/** @type {TraceEvents} */
	const events = trace;
	// These are critical events that need to be inserted so that tools like
	// chrome dev tools can load the profile.
	events.instantEvent({
		name: "TracingStartedInPage",
		id: ++counter,
		cat: ["disabled-by-default-devtools.timeline"],
		args: {
			data: {
				sessionId: "-1",
				page: "0xfff",
				frames: [
					{
						frame: "0xfff",
						url: "webpack",
						name: ""
					}
				]
			}
		}
	});

	// Chrome DevTools treats this as the primary trace-bootstrap event and
	// iterates `args.data.frames`; it must be present or the trace fails to load.
	events.instantEvent({
		name: "TracingStartedInBrowser",
		id: ++counter,
		cat: ["disabled-by-default-devtools.timeline"],
		args: {
			data: {
				sessionId: "-1",
				frameTreeNodeId: 1,
				persistentIds: true,
				frames: [
					{
						frame: "0xfff",
						url: "webpack",
						name: ""
					}
				]
			}
		}
	});

	/** @type {Promise<void> | undefined} */
	let ended;

	/** @type {Trace} */
	const result = {
		trace: events,
		counter,
		profiler,
		end: (callback) => {
			// a later run of the same compiler waits for the trace the first wrote
			if (ended === undefined) {
				// Wait until the write stream finishes.
				ended = whenClosed(fsStream);
				trace.push("]");
				// Tear down the readable trace stream.
				trace.push(null);
				// a later run's events are dropped: the ended stream takes no more
				result.trace = ENDED_TRACE;
			}
			ended.then(() => callback());
		}
	};
	return result;
};

const PLUGIN_NAME = "ProfilingPlugin";

class ProfilingPlugin {
	/**
	 * Creates an instance of ProfilingPlugin.
	 * @param {ProfilingPluginOptions=} options options object
	 */
	constructor(options = {}) {
		if (typeof options.outputPath === "string") {
			options.outputPath = fileUrlToPath(options.outputPath);
		}
		/** @type {ProfilingPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/debug/ProfilingPlugin.json"),
				this.options,
				{
					name: "Profiling Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/debug/ProfilingPlugin.check")(options)
			);
		});

		const tracer = createTrace(
			/** @type {IntermediateFileSystem} */
			(compiler.intermediateFileSystem),
			this.options.outputPath || "events.json"
		);
		tracer.profiler.startProfiling();

		// Compiler Hooks
		for (const hookName of Object.keys(compiler.hooks)) {
			const hook =
				compiler.hooks[/** @type {keyof Compiler["hooks"]} */ (hookName)];
			if (hook) {
				interceptTaps(hook, makeInterceptorFor("Compiler", tracer)(hookName));
			}
		}

		for (const hookName of Object.keys(compiler.resolverFactory.hooks)) {
			const hook =
				compiler.resolverFactory.hooks[
					/** @type {keyof ResolverFactory["hooks"]} */
					(hookName)
				];
			if (hook) {
				interceptTaps(hook, makeInterceptorFor("Resolver", tracer)(hookName));
			}
		}

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory, contextModuleFactory }) => {
				interceptAllHooksFor(compilation, tracer, "Compilation");
				interceptAllHooksFor(
					normalModuleFactory,
					tracer,
					"Normal Module Factory"
				);
				interceptAllHooksFor(
					contextModuleFactory,
					tracer,
					"Context Module Factory"
				);
				interceptAllParserHooks(normalModuleFactory, tracer);
				interceptAllGeneratorHooks(normalModuleFactory, tracer);
				interceptAllJavascriptModulesPluginHooks(compilation, tracer);
				interceptAllCssModulesPluginHooks(compilation, tracer);
			}
		);

		let profileWritten = false;
		/**
		 * Writes out the CPU profile and closes the trace, once.
		 * @param {() => void} callback called once the trace file is closed
		 * @returns {void}
		 */
		const writeProfile = (callback) => {
			if (profileWritten) return callback();
			profileWritten = true;
			tracer.profiler.stopProfiling().then((parsedResults) => {
				if (parsedResults === undefined) {
					tracer.profiler.destroy();
					tracer.end(callback);
					return;
				}

				const cpuStartTime = parsedResults.profile.startTime;
				const cpuEndTime = parsedResults.profile.endTime;

				tracer.trace.completeEvent({
					name: "TaskQueueManager::ProcessTaskFromWorkQueue",
					id: ++tracer.counter,
					cat: ["toplevel"],
					ts: cpuStartTime,
					args: {
						// eslint-disable-next-line camelcase
						src_file: "../../ipc/ipc_moji_bootstrap.cc",
						// eslint-disable-next-line camelcase
						src_func: "Accept"
					}
				});

				tracer.trace.completeEvent({
					name: "EvaluateScript",
					id: ++tracer.counter,
					cat: ["devtools.timeline"],
					ts: cpuStartTime,
					dur: cpuEndTime - cpuStartTime,
					args: {
						data: {
							url: "webpack",
							lineNumber: 1,
							columnNumber: 1,
							frame: "0xFFF"
						}
					}
				});

				tracer.trace.instantEvent({
					name: "CpuProfile",
					id: ++tracer.counter,
					cat: ["disabled-by-default-devtools.timeline"],
					ts: cpuEndTime,
					args: {
						data: {
							cpuProfile: parsedResults.profile
						}
					}
				});

				tracer.profiler.destroy();
				tracer.end(callback);
			});
		};

		// We need to write out the CPU profile when we are all done.
		compiler.hooks.done.tapAsync(
			{
				name: PLUGIN_NAME,
				stage: Infinity
			},
			(stats, callback) => {
				if (compiler.watchMode) return callback();
				writeProfile(callback);
			}
		);
		// a watching builds on until closed, and has left watch mode by then:
		// without this the trace file stays open and never becomes valid JSON
		compiler.hooks.shutdown.tapAsync(PLUGIN_NAME, writeProfile);
	}
}

/**
 * The part of a tapable `HookInterceptor` this plugin sets: it rewraps each tap.
 * @typedef {{ register?(tap: FullTap): FullTap }} TapInterceptor
 */

/**
 * What intercepting a tapable `Hook` needs of it. Methods, so every hook fits
 * whatever its arguments, result and additional tap options.
 * @typedef {{ intercept(interceptor: TapInterceptor): void, _fakeHook?: undefined }} HookWithInterceptor
 */

/**
 * What intercepting a tapable `HookMap` needs of it, whatever hook it holds.
 * @typedef {{ for(key: string): HookWithInterceptor, intercept(interceptor: { factory?(key: string, hook: HookWithInterceptor): HookWithInterceptor }): void, _fakeHook?: undefined }} HookMapWithInterceptor
 */

/** @typedef {Record<string, HookWithInterceptor | HookMapWithInterceptor | FakeHookMarker>} Hooks */

/**
 * Intercepts the taps of a hook or every cached and future hook in a hook map.
 * @param {HookWithInterceptor | HookMapWithInterceptor} hook the hook or hook map
 * @param {TapInterceptor} interceptor what intercepts each tap
 * @returns {void}
 */
const interceptTaps = (hook, interceptor) => {
	if ("for" in hook) {
		const { _map } =
			/** @type {HookMapWithInterceptor & { _map: Map<string, HookWithInterceptor> }} */
			(hook);
		for (const cached of _map.values()) {
			cached.intercept(interceptor);
		}
		hook.intercept({
			/**
			 * @param {string} key the key the hook is created for
			 * @param {HookWithInterceptor} created the hook created
			 * @returns {HookWithInterceptor} the same hook, intercepted
			 */
			factory: (key, created) => {
				created.intercept(interceptor);
				return created;
			}
		});
	} else {
		hook.intercept(interceptor);
	}
};

/**
 * Intercept all hooks for.
 * @param {{ hooks?: Hooks } | Parser | Generator} instance instance, its hooks read where it has them
 * @param {Trace} tracer tracer
 * @param {string} logLabel log label
 */
const interceptAllHooksFor = (instance, tracer, logLabel) => {
	if ("hooks" in instance) {
		const hooks = /** @type {Hooks} */ (instance.hooks);
		for (const hookName of Object.keys(hooks)) {
			const hook = hooks[hookName];
			if (hook && !hook._fakeHook) {
				interceptTaps(hook, makeInterceptorFor(logLabel, tracer)(hookName));
			}
		}
	}
};

/**
 * Intercept all parser hooks.
 * @param {NormalModuleFactory} moduleFactory normal module factory
 * @param {Trace} tracer tracer
 */
const interceptAllParserHooks = (moduleFactory, tracer) => {
	const moduleTypes = [
		...JAVASCRIPT_MODULES,
		JSON_MODULE_TYPE,
		...WEBASSEMBLY_MODULES,
		...CSS_MODULES
	];

	for (const moduleType of moduleTypes) {
		moduleFactory.hooks.parser
			.for(moduleType)
			.tap(PLUGIN_NAME, (parser, _parserOpts) => {
				interceptAllHooksFor(parser, tracer, "Parser");
			});
	}
};

/**
 * Intercept all generator hooks.
 * @param {NormalModuleFactory} moduleFactory normal module factory
 * @param {Trace} tracer tracer
 */
const interceptAllGeneratorHooks = (moduleFactory, tracer) => {
	const moduleTypes = [
		...JAVASCRIPT_MODULES,
		JSON_MODULE_TYPE,
		...WEBASSEMBLY_MODULES,
		...CSS_MODULES
	];

	for (const moduleType of moduleTypes) {
		moduleFactory.hooks.generator
			.for(moduleType)
			.tap(PLUGIN_NAME, (parser, _parserOpts) => {
				interceptAllHooksFor(parser, tracer, "Generator");
			});
	}
};

/**
 * Intercept all javascript modules plugin hooks.
 * @param {Compilation} compilation compilation
 * @param {Trace} tracer tracer
 */
const interceptAllJavascriptModulesPluginHooks = (compilation, tracer) => {
	interceptAllHooksFor(
		{
			hooks:
				require("../javascript/JavascriptModulesPlugin").getCompilationHooks(
					compilation
				)
		},
		tracer,
		"JavascriptModulesPlugin"
	);
};

/**
 * Intercept all css modules plugin hooks.
 * @param {Compilation} compilation compilation
 * @param {Trace} tracer tracer
 */
const interceptAllCssModulesPluginHooks = (compilation, tracer) => {
	interceptAllHooksFor(
		{
			hooks: require("../css/CssModulesPlugin").getCompilationHooks(compilation)
		},
		tracer,
		"CssModulesPlugin"
	);
};

/**
 * A `sync` tap's function, or a `promise` tap's when `R` is a promise.
 * @template {unknown[]} A the hook's arguments
 * @template R what the tap returns
 * @typedef {(...args: A) => R} PluginFunction
 */

/**
 * The callback an `async` tap reports its error or result through.
 * @template R the hook's result
 * @typedef {(error?: Error | null, result?: R) => void} TapCallback
 */

/**
 * An `async` tap's function, the hook's callback after its arguments.
 * @template {unknown[]} A the hook's arguments
 * @template R the hook's result
 * @typedef {(...args: [...A, TapCallback<R>]) => void} AsyncPluginFunction
 */

/**
 * Creates interceptor for.
 * @param {string} instance instance
 * @param {Trace} tracer tracer
 * @returns {(hookName: string) => TapInterceptor} interceptor
 */
const makeInterceptorFor = (instance, tracer) => (hookName) => ({
	/**
	 * Returns modified full tap.
	 * @param {FullTap} tapInfo tap info
	 * @returns {FullTap} modified full tap
	 */
	register: (tapInfo) => {
		const { name, type, fn: internalFn } = tapInfo;
		const newFn =
			// Don't tap our own hooks to ensure stream can close cleanly
			name === PLUGIN_NAME
				? internalFn
				: makeNewProfiledTapFn(hookName, tracer, {
						name,
						type,
						fn: internalFn
					});
		return { ...tapInfo, fn: newFn };
	}
});

/**
 * Creates new profiled tap fn.
 * @template {unknown[]} A the hook's arguments
 * @template R the hook's result
 * @param {string} hookName Name of the hook to profile.
 * @param {Trace} tracer The trace object.
 * @param {object} options Options for the profiled fn.
 * @param {string} options.name Plugin name
 * @param {"sync" | "async" | "promise"} options.type Plugin type (sync | async | promise)
 * @param {FullTap["fn"]} options.fn Plugin function, its shape set by `options.type`
 * @returns {FullTap["fn"]} Chainable hooked function.
 */
const makeNewProfiledTapFn = (hookName, tracer, { name, type, fn }) => {
	const defaultCategory = ["blink.user_timing"];

	switch (type) {
		case "promise":
			return /** @type {PluginFunction<A, Promise<R>>} */ (...args) => {
				const id = ++tracer.counter;
				tracer.trace.begin({
					name,
					id,
					cat: defaultCategory
				});
				const promise =
					/** @type {PluginFunction<A, Promise<R>>} */
					(fn)(...args);
				return promise.then((r) => {
					tracer.trace.end({
						name,
						id,
						cat: defaultCategory
					});
					return r;
				});
			};
		case "async":
			return /** @type {AsyncPluginFunction<A, R>} */ (...args) => {
				const id = ++tracer.counter;
				tracer.trace.begin({
					name,
					id,
					cat: defaultCategory
				});
				const last = args.length - 1;
				// the hook passes its callback after the arguments
				const callback = /** @type {TapCallback<R>} */ (args[last]);
				/**
				 * Handles the cat callback for this hook.
				 * @param {Parameters<TapCallback<R>>} r result
				 */
				args[last] = (...r) => {
					tracer.trace.end({
						name,
						id,
						cat: defaultCategory
					});
					callback(...r);
				};
				/** @type {AsyncPluginFunction<A, R>} */ (fn)(...args);
			};
		case "sync":
			return /** @type {PluginFunction<A, R>} */ (...args) => {
				const id = ++tracer.counter;
				// Do not instrument ourself due to the CPU
				// profile needing to be the last event in the trace.
				if (name === PLUGIN_NAME) {
					return /** @type {PluginFunction<A, R>} */ (fn)(...args);
				}

				tracer.trace.begin({
					name,
					id,
					cat: defaultCategory
				});
				/** @type {R} */
				let r;
				try {
					r = /** @type {PluginFunction<A, R>} */ (fn)(...args);
				} catch (err) {
					tracer.trace.end({
						name,
						id,
						cat: defaultCategory
					});
					throw err;
				}
				tracer.trace.end({
					name,
					id,
					cat: defaultCategory
				});
				return r;
			};
		default:
			return fn;
	}
};

ProfilingPlugin.Profiler = Profiler;

module.exports = ProfilingPlugin;
