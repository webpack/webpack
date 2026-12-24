"use strict";

// Bun-only jest preloader (loaded via `bun --preload` from the bun test script).
//
// jest cannot start under Bun because Bun's `node:` built-ins expose different
// property descriptors than Node. jest-runtime builds a mocked module class as,
// roughly:
//
//   class Mock extends require("node:module").Module {}
//   for (const [key, value] of Object.entries(Module)) Mock[key] = value;
//
// On Node `Module.prototype` is non-enumerable, so the copy loop skips it. On
// Bun it is enumerable, so the loop reaches `Mock.prototype = value`, which
// always throws ("Attempted to assign to readonly property" — a class's
// `prototype` is read-only). Bun also exposes a few statics (`_resolveFilename`,
// `runMain`, `wrapper`) as getter-only accessors, which throw the same way.
//
// Realign those descriptors with Node so the copy loop succeeds.

const fs = require("node:fs");
const nodeModule = require("node:module");
const nodeVm = require("node:vm");
const { isMainThread } = require("node:worker_threads");

// Bun's worker stdio calls a write's callback twice once the parent answers,
// an uncaught error that kills the thread. Write a worker's stdout and stderr
// to the process's own descriptors instead, as the parent would have.
if (!isMainThread) {
	const SLEEP = new Int32Array(new SharedArrayBuffer(4));
	for (const [stream, fd] of /** @type {[NodeJS.WriteStream, number][]} */ ([
		[process.stdout, 1],
		[process.stderr, 2]
	])) {
		stream.write = /** @type {NodeJS.WriteStream["write"]} */ (
			function write(chunk, encoding, callback) {
				const done = typeof encoding === "function" ? encoding : callback;
				const buffer =
					typeof chunk === "string"
						? Buffer.from(
								chunk,
								typeof encoding === "string" ? encoding : undefined
							)
						: Buffer.from(chunk);
				let offset = 0;
				while (offset < buffer.length) {
					try {
						offset += fs.writeSync(fd, buffer, offset);
					} catch (err) {
						// A non-blocking pipe can be full for a moment.
						if (/** @type {NodeJS.ErrnoException} */ (err).code !== "EAGAIN") {
							throw err;
						}
						Atomics.wait(SLEEP, 0, 0, 1);
					}
				}
				if (typeof done === "function") process.nextTick(done);
				return true;
			}
		);
	}
}

// Pure-JS `vm.SyntheticModule` stand-in: Bun segfaults when jest drives the
// native one through link/evaluate inside the jest environment context.
class BunSyntheticModule {
	/**
	 * @param {string[]} exportNames the names it exports
	 * @param {() => void} evaluationCallback sets them
	 * @param {import("node:vm").SyntheticModuleOptions=} options its options
	 */
	constructor(exportNames, evaluationCallback, options = {}) {
		this.identifier = options.identifier || "";
		this.context = options.context;
		this.status = "unlinked";
		/** @type {Error | undefined} */
		this.error = undefined;
		this._exportNames = new Set(exportNames);
		this._evaluationCallback = evaluationCallback;
		/** @type {{ [name: string]: RuntimeValue }} */
		this._namespace = Object.create(null);
		Object.defineProperty(this._namespace, Symbol.toStringTag, {
			value: "Module"
		});
	}

	/**
	 * @param {string} name an export
	 * @param {RuntimeValue} value its value
	 * @returns {void}
	 */
	setExport(name, value) {
		if (!this._exportNames.has(name)) {
			throw new ReferenceError(`Export '${name}' is not defined in module`);
		}
		this._namespace[name] = value;
	}

	get namespace() {
		return this._namespace;
	}

	async link() {
		if (this.status === "unlinked") this.status = "linked";
	}

	async evaluate() {
		if (this.status !== "linked") return;
		try {
			this._evaluationCallback();
			this.status = "evaluated";
		} catch (err) {
			this.status = "errored";
			this.error = /** @type {Error} */ (err);
			throw err;
		}
	}
}
const OriginalSyntheticModule = nodeVm.SyntheticModule;
/** @import { Module as VmModule } from "node:vm" */
/** @typedef {ConstructorParameters<typeof OriginalSyntheticModule>} SyntheticModuleArguments */
// Only jest-runtime wrappers get the stand-in; other creators (the ESM test
// harness) link into native SourceTextModule graphs and need a real instance.
nodeVm.SyntheticModule =
	/** @type {typeof OriginalSyntheticModule & ((...args: SyntheticModuleArguments) => BunSyntheticModule | VmModule)} */ (
		/**
		 * @param {SyntheticModuleArguments} args the names, what sets them and the options
		 * @returns {BunSyntheticModule | VmModule} the module
		 */
		function SyntheticModule(...args) {
			return /** @type {string} */ (new Error("caller probe").stack).includes(
				"jest-runtime"
			)
				? new BunSyntheticModule(...args)
				: new OriginalSyntheticModule(...args);
		}
	);

// Bun resolves an `importModuleDynamically` result that is a module object to
// an empty namespace; coerce to `.namespace` wherever jest installs a callback.
/**
 * @template T
 * @param {T} mod what a callback returned
 * @returns {T | VmModule["namespace"]} the namespace, for a module
 */
const toNamespace = (mod) =>
	(nodeVm.Module && mod instanceof nodeVm.Module) ||
	mod instanceof BunSyntheticModule
		? mod.namespace
		: mod;
/** @typedef {VmModule | VmModule["namespace"]} Imported what an `importModuleDynamically` callback gives */

/**
 * @template {{ importModuleDynamically?: ((...args: never[]) => Imported | Promise<Imported>) | number }} T
 * @param {T=} options a compile call's options
 * @returns {T | undefined} them, the callback resolving to a namespace
 */
const wrapDynamicImport = (options) => {
	if (!options || typeof options.importModuleDynamically !== "function") {
		return options;
	}
	const original = options.importModuleDynamically;
	return {
		...options,
		/**
		 * @param {never[]} args what the engine passes
		 * @returns {Imported | Promise<Imported>} the namespace
		 */
		importModuleDynamically(...args) {
			const result = original.apply(this, args);
			const pending = /** @type {Promise<Imported>} */ (result);
			return pending && typeof pending.then === "function"
				? pending.then(toNamespace)
				: toNamespace(result);
		}
	};
};
const originalCompileFunction = nodeVm.compileFunction;
/**
 * @param {string} code the body
 * @param {readonly string[]=} params the parameters
 * @param {import("node:vm").CompileFunctionOptions=} options the options
 * @returns {ReturnType<typeof originalCompileFunction>} the function
 */
nodeVm.compileFunction = function compileFunction(code, params, options) {
	return originalCompileFunction.call(
		this,
		code,
		params,
		wrapDynamicImport(options)
	);
};
if (nodeVm.SourceTextModule) {
	const OriginalSourceTextModule = nodeVm.SourceTextModule;
	nodeVm.SourceTextModule = class SourceTextModule extends (
		OriginalSourceTextModule
	) {
		/**
		 * @param {string} code the source
		 * @param {import("node:vm").SourceTextModuleOptions=} options the options
		 */
		constructor(code, options) {
			super(code, wrapDynamicImport(options));
		}
	};
}

// WHY: in a vm context Bun's `captureStackTrace` ignores `Error.prepareStackTrace`,
// leaving `stack` a string where `depd` (which express loads) reads V8 call sites,
// and drops the `Name: message` line jest reads a failure's message from. Capture
// through the main realm's `Error`, which does both, with the context's hook and limit.
const ANONYMOUS_FRAME = /^(\s+at (?:async )?)<anonymous> \((.+:\d+:\d+)\)$/gm;
const originalCreateContext = nodeVm.createContext;
nodeVm.createContext = function createContext(...args) {
	const context = originalCreateContext.apply(this, args);
	const ContextError = nodeVm.runInContext("Error", context);
	/**
	 * @param {{ stack?: string }} object what takes the stack
	 * @param {(...args: RuntimeValue[]) => RuntimeValue=} fn the topmost frame left out
	 * @returns {void}
	 */
	ContextError.captureStackTrace = function captureStackTrace(object, fn) {
		const prepare = ContextError.prepareStackTrace;
		const outerPrepare = Error.prepareStackTrace;
		const outerLimit = Error.stackTraceLimit;
		Error.prepareStackTrace = prepare;
		Error.stackTraceLimit = ContextError.stackTraceLimit;
		try {
			Error.captureStackTrace(object, fn || captureStackTrace);
		} finally {
			Error.prepareStackTrace = outerPrepare;
			Error.stackTraceLimit = outerLimit;
		}
		// Bun names an anonymous function's frame `<anonymous>`, which jest drops
		// as location-less; V8 writes the location alone.
		if (typeof prepare !== "function" && typeof object.stack === "string") {
			object.stack = object.stack.replace(ANONYMOUS_FRAME, "$1$2");
		}
	};
	return context;
};

// Bun's native `fs.watch` does not deliver change events reliably under jest's
// worker threads, so watchpack misses edits and the WatchTestCases hang or read
// stale output. Force watchpack into polling mode (honored unless already set).
if (!process.env.WATCHPACK_POLLING) process.env.WATCHPACK_POLLING = "100";

// Bun's TLS layer reads the real environment at process start, so the CA the
// lazy-compilation https case needs is exported by `test:base:bun`, not here.

// Statics Node keeps non-enumerable; hide them so `Object.entries` skips them.
const HIDDEN = new Set(["prototype", "length", "name", "arguments", "caller"]);

/**
 * @param {{ [name: string]: RuntimeValue } | undefined} target what holds the statics
 * @returns {void}
 */
const align = (target) => {
	if (!target) return;
	for (const key of Object.getOwnPropertyNames(target)) {
		const d = Object.getOwnPropertyDescriptor(target, key);
		if (!d || !d.configurable) continue;
		if (HIDDEN.has(key)) {
			if (d.enumerable) {
				d.enumerable = false;
				Object.defineProperty(target, key, d);
			}
		} else if (d.get || d.set) {
			/** @type {RuntimeValue} */
			let value;
			try {
				value = d.get ? d.get.call(target) : undefined;
			} catch (_err) {
				value = undefined;
			}
			Object.defineProperty(target, key, {
				value,
				writable: true,
				enumerable: d.enumerable,
				configurable: true
			});
		} else if (d.writable === false) {
			d.writable = true;
			Object.defineProperty(target, key, d);
		}
	}
};

align(
	/** @type {typeof nodeModule.Module & { [name: string]: RuntimeValue }} */ (
		nodeModule.Module
	)
);

// Bun's stream `.closed` / `.ready` getters return a rejected promise, not a sync
// throw, when read off the prototype, and jest's globals cleanup reads every
// getter — so attach a no-op catch and they are never unhandled.
for (const [
	name,
	keys
] of /** @type {["ReadableStreamDefaultReader", string[]][]} */ ([
	["ReadableStreamDefaultReader", ["closed"]],
	["ReadableStreamBYOBReader", ["closed"]],
	["WritableStreamDefaultWriter", ["closed", "ready"]]
])) {
	const ctor = globalThis[name];
	if (!ctor || !ctor.prototype) continue;
	for (const key of keys) {
		const descriptor = Object.getOwnPropertyDescriptor(ctor.prototype, key);
		if (!descriptor || !descriptor.get) continue;
		const original = descriptor.get;
		Object.defineProperty(ctor.prototype, key, {
			configurable: true,
			enumerable: descriptor.enumerable,
			get() {
				/** @type {Promise<void> | undefined} */
				const value = original.call(this);
				if (value && typeof value.then === "function") {
					value.catch(() => {});
				}
				return value;
			}
		});
	}
}
