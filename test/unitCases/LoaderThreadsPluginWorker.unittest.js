"use strict";

const path = require("path");
const LoaderThreadsPlugin = require("../../lib/loaders/LoaderThreadsPlugin");
const DeferredTransferResult = require("../../lib/worker/DeferredTransferResult");
const v8 = require("v8");
const { createRemoteServer } = require("../../lib/loaders/remoteObjects");
const WorkerJobCloneError = require("../../lib/errors/WorkerJobCloneError");
const { decodeError, encodeError } = require("../../lib/worker/protocol");

const FIXTURE = path.resolve(__dirname, "./LoaderThreadsPluginWorker");
const RESOURCE = path.join(FIXTURE, "value.js");
const MAP_RESOURCE = path.join(FIXTURE, "with-map.js");

/**
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @returns {Promise<import("../../lib/module/NormalModule").LoaderResult>} the unwrapped result
 */
const runLoaders = async (context, data) => {
	const result = await LoaderThreadsPlugin.runLoaders(context, data);
	return result instanceof DeferredTransferResult
		? result.prepare(result.value).value
		: result;
};

/** @typedef {import("../../lib/loaders/LoaderThreadsPlugin").LoaderWorkerData} LoaderWorkerData */
/** @typedef {import("../../lib/worker/protocol").RpcContext} LoaderContext */
/** @typedef {import("../../lib/worker/protocol").EncodedError} EncodedError */
/** @typedef {import("../../lib/worker/protocol").CloneableValue} CloneableValue */
/** @typedef {import("../../lib/loaders/LoaderThreadsPlugin").LoaderDiagnostic} LoaderDiagnostic */

/**
 * @param {LoaderDiagnostic[]} diagnostics what a job's loaders emitted
 * @returns {[string, string, number | undefined][]} each one's kind, message and loader index
 */
const readDiagnostics = (diagnostics) =>
	diagnostics.map(([kind, error, index]) => [
		kind,
		decodeError(error).message,
		index
	]);

/**
 * @param {Partial<LoaderWorkerData>=} overrides data overrides
 * @returns {LoaderWorkerData} one job's data
 */
const createData = (overrides = {}) => ({
	resource: RESOURCE,
	resourcePath: RESOURCE,
	resourceQuery: "",
	resourceFragment: "",
	context: FIXTURE,
	loaders: [],
	sourceMap: false,
	extractSourceMap: false,
	useSourceMap: false,
	useSimpleSourceMap: false,
	validate: true,
	mode: "development",
	target: "web",
	minimize: false,
	rootContext: FIXTURE,
	hot: false,
	contextKeys: { values: {}, names: [], symbols: [] },
	compilation: {
		outputOptions: {
			hashFunction: "md4",
			hashDigest: "hex",
			hashDigestLength: 8
		},
		options: { devtool: false },
		hash: "hash",
		fullHash: "hash"
	},
	...overrides
});

/**
 * @param {Record<string, (args: CloneableValue[]) => CloneableValue>=} handlers main-thread handlers
 * @param {boolean=} validatedOptions whether another thread already validated the options
 * @returns {{ context: LoaderContext, calls: [string, CloneableValue[]][], emitted: [string, string][] }} the RPC context, what it received and the files emitted
 */
const createContext = (handlers = {}, validatedOptions = false) => {
	/** @type {[string, CloneableValue[]][]} */
	const calls = [];
	// Plain stand-ins for webpack's objects: the server only reads and writes keys
	/** @type {[string, string][]} */
	const emitted = [];
	const roots = {
		module: { buildMeta: {} },
		compilation: {
			getPath: (
				/** @type {string} */ filename,
				/** @type {{ chunk?: { name: string } }} */ data = {}
			) => (data.chunk ? filename.replace("[name]", data.chunk.name) : filename)
		},
		compiler: { hooks: { done: { tap: () => {} } } },
		// What a plugin put on the main-thread loader context
		loaderContext: {
			emitFile: (/** @type {string} */ name, /** @type {string} */ content) => {
				emitted.push([name, content]);
			},
			pluginFn: () => "from-main",
			[Symbol("plugin-api")]: () => "symbol-from-main"
		}
	};
	const remote = createRemoteServer(roots);
	return {
		context: {
			workerId: 7,
			callMain: async (method, args) => {
				calls.push([method, args]);
				const handler = handlers[method];
				if (handler === undefined) {
					throw new Error(`unexpected main call: ${method}`);
				}
				return handler(args);
			},
			callMainNoWait: (method, args) => {
				calls.push([method, args]);
			},
			// The real proxy round trip, minus the thread: a structured clone each way
			callMainSync: (method, args) => {
				if (method === "isValidatedOptions") return validatedOptions;
				if (method !== "remote") {
					throw new Error(`unexpected synchronous main call: ${method}`);
				}
				const op =
					/** @type {import("../../lib/loaders/remoteObjects").RemoteOp} */ (
						v8.deserialize(v8.serialize(args[0]))
					);
				return /** @type {CloneableValue} */ (
					v8.deserialize(v8.serialize(remote(op)))
				);
			}
		},
		calls,
		emitted
	};
};

/**
 * @param {import("../../lib/module/NormalModule").LoaderResult} result the loader result
 * @returns {string} its first value as a string
 */
const firstValue = (result) => {
	if (result.result === undefined) throw new Error("no loader result");
	return String(result.result[0]);
};

/**
 * @param {[string, CloneableValue[]][]} calls recorded calls
 * @param {string} method method name
 * @returns {CloneableValue[] | undefined} the first call's arguments
 */
const firstCall = (calls, method) => {
	const call = calls.find(([name]) => name === method);
	return call === undefined ? undefined : call[1];
};

describe("LoaderThreadsPlugin.runLoaders", () => {
	it.each([
		"fileDependencies",
		"contextDependencies",
		"missingDependencies",
		"buildDependencies",
		"notCacheableReasons"
	])("keeps objects in %s on the original clone path", async (field) => {
		const { context } = createContext();
		const result = await LoaderThreadsPlugin.runLoaders(context, createData());
		if (!(result instanceof DeferredTransferResult)) {
			throw new Error("expected deferred Buffer result");
		}
		const dependencies = /** @type {string[]} */ (
			Reflect.get(result.value, field)
		);
		Object.defineProperty(dependencies, 0, {
			value: {
				get alias() {
					throw new Error("dependency getter inspected");
				}
			}
		});
		const prepared = result.prepare(result.value);
		expect(prepared.value).toBe(result.value);
		expect(prepared.transferList).toEqual([]);
	});

	it("runs a loader chain and applies compiler.options.loader", async () => {
		const { context } = createContext();
		const result = await runLoaders(
			context,
			createData({
				loader: { customValue: 42 },
				loaders: [
					{ loader: path.join(FIXTURE, "options.js"), options: { value: 7 } }
				]
			})
		);

		const output = firstValue(result);
		expect(output).toContain('module.exports = "value";');
		expect(output).toContain(":7");
		expect(result.cacheable).toBe(true);
	});

	it("lets compiler.options.loader set fs", async () => {
		const { context } = createContext();
		const result = await runLoaders(
			context,
			createData({
				loader: { fs: "custom" },
				loaders: [{ loader: path.join(FIXTURE, "fs.js"), options: undefined }]
			})
		);

		expect(firstValue(result)).toBe('module.exports = "custom";');
	});

	it("gives loaders an uncached CachedInputFileSystem by default", async () => {
		const { context } = createContext();
		const result = await runLoaders(
			context,
			createData({
				loaders: [
					{ loader: path.join(FIXTURE, "fs-methods.js"), options: undefined }
				]
			})
		);

		expect(firstValue(result)).toBe("function:function");
	});

	it("parses JSON and query-string loader options", async () => {
		const { context } = createContext();
		const json = await runLoaders(
			context,
			createData({
				loader: { customValue: 42 },
				loaders: [
					{
						loader: path.join(FIXTURE, "options.js"),
						options: JSON.stringify({ value: 9 })
					}
				]
			})
		);
		expect(firstValue(json)).toContain(":9");

		const query = await runLoaders(
			context,
			createData({
				loader: { customValue: 42 },
				validate: false,
				loaders: [
					{ loader: path.join(FIXTURE, "options.js"), options: "value=8" }
				]
			})
		);
		expect(firstValue(query)).toContain(":8");
	});

	it("runs a custom option check when another thread validated the options", async () => {
		const { context } = createContext({}, true);
		const result = await runLoaders(
			context,
			createData({
				loaders: [
					{
						loader: path.join(FIXTURE, "options-check.js"),
						options: { name: "value" }
					}
				]
			})
		);

		expect(firstValue(result)).toMatch(/:true:custom check ran$/);
	});

	it("returns log entries with child names", async () => {
		const { context, calls } = createContext();
		const result =
			/** @type {import("../../lib/loaders/LoaderThreadsPlugin").WorkerLoaderResult} */ (
				await runLoaders(
					context,
					createData({
						loaders: [
							{ loader: path.join(FIXTURE, "logger.js"), options: undefined }
						]
					})
				)
			);

		expect(result.logs).toEqual([
			["loader-thread-test", "info", ["worker info"], 0],
			["loader-thread-test/child", "warn", ["worker child"], 0],
			["loader-thread-test", "log", ["cached"], 0],
			[
				"loader-thread-test",
				"time",
				["timer", expect.any(Number), expect.any(Number)],
				0
			],
			["loader-thread-test", "debug", [{ logged: true }], 0],
			["webpack", "info", ["default logger"], 0],
			["webpack/function-child", "warn", ["worker fn child"], 0]
		]);
		// logs travel with the outcome, not as calls to the main thread
		expect(calls.filter(([method]) => /logger/i.test(method))).toEqual([]);
	});

	it("returns warnings and errors with the loader index", async () => {
		const { context, calls } = createContext();
		const result =
			/** @type {import("../../lib/loaders/LoaderThreadsPlugin").WorkerLoaderResult} */ (
				await runLoaders(
					context,
					createData({
						loaders: [
							{ loader: path.join(FIXTURE, "warn.js"), options: undefined }
						]
					})
				)
			);

		expect(readDiagnostics(result.diagnostics)).toEqual([
			["warning", "worker warning", 0],
			["error", "worker error", 0]
		]);
		// sent with the outcome, so an attempt that falls back leaves none
		expect(calls).toHaveLength(0);
	});

	it("bridges resolve, getResolve, loadModule, importModule and exec", async () => {
		const { context } = createContext({
			resolve: () => [null, RESOURCE, ["/resolved/file.js"], [], []],
			getResolve: () => [null, RESOURCE, [], ["/resolved"], ["/resolved/x"]],
			loadModule: () => [new Uint8Array(Buffer.from("loaded")), undefined],
			importModule: () => "imported"
		});
		const result = await runLoaders(
			context,
			createData({
				loaders: [{ loader: path.join(FIXTURE, "rpc.js"), options: undefined }]
			})
		);

		expect(firstValue(result)).toBe("true:true:loaded:imported:42");
		expect(result.fileDependencies).toContain("/resolved/file.js");
		expect(result.contextDependencies).toContain("/resolved");
		expect(result.missingDependencies).toContain("/resolved/x");
	});

	it("rejects resolve, loadModule and importModule bridges", async () => {
		const { context } = createContext({
			resolve: () => {
				throw new Error("resolve failed");
			},
			importModule: (args) => {
				if (String(args[0]).includes("missing")) {
					throw new Error("import failed");
				}
				return "imported";
			},
			loadModule: () => {
				throw new Error("load failed");
			},
			getResolve: () => {
				throw new Error("resolve failed");
			}
		});
		const result = await runLoaders(
			context,
			createData({
				loaders: [
					{ loader: path.join(FIXTURE, "rpc-errors.js"), options: undefined }
				]
			})
		);

		expect(firstValue(result)).toBe("imported:resolve failed");
	});

	it("rejects when the initial resource cannot be read", async () => {
		const { context } = createContext();
		await expect(
			runLoaders(
				context,
				createData({
					resource: path.join(FIXTURE, "nope.js"),
					resourcePath: path.join(FIXTURE, "nope.js")
				})
			)
		).rejects.toThrow(/ENOENT/);
	});

	it("reads a path with a scheme through the main thread", async () => {
		const { context, calls } = createContext({
			// what a structured clone of a Buffer arrives as
			readResource: () => new Uint8Array(Buffer.from("module.exports = 1;"))
		});
		const result = await runLoaders(
			context,
			createData({ resource: "virtual:value", resourcePath: "virtual:value" })
		);

		expect(firstCall(calls, "readResource")).toEqual(["virtual:value"]);
		expect(result.result && Buffer.isBuffer(result.result[0])).toBe(true);
		expect(firstValue(result)).toBe("module.exports = 1;");
	});

	it("emits files on the main-thread module", async () => {
		const { context, emitted } = createContext();
		await runLoaders(
			context,
			createData({
				loaders: [{ loader: path.join(FIXTURE, "emit.js"), options: undefined }]
			})
		);

		expect(emitted).toEqual([["asset.txt", "content"]]);
	});

	it("rejects with the loader's own message when a loader throws", async () => {
		const { context } = createContext();
		await expect(
			runLoaders(
				context,
				createData({
					loaders: [
						{ loader: path.join(FIXTURE, "fail.js"), options: undefined }
					]
				})
			)
		).rejects.toThrow(/^loader boom$/);
	});

	it("strips the source map comment when source maps are off", async () => {
		const { context } = createContext();
		const result = await runLoaders(
			context,
			createData({
				resource: MAP_RESOURCE,
				resourcePath: MAP_RESOURCE,
				loader: { customValue: 42 },
				extractSourceMap: true,
				loaders: [
					{ loader: path.join(FIXTURE, "options.js"), options: { value: 1 } }
				]
			})
		);

		expect(firstValue(result)).not.toContain("sourceMappingURL");
	});

	it("provides the context utilities, hash and path helpers", async () => {
		const { context } = createContext({
			getResolve: () => [null, RESOURCE, [], [], []],
			importModule: () => "value"
		});
		const result = await runLoaders(
			context,
			createData({
				loaders: [
					{ loader: path.join(FIXTURE, "context.js"), options: undefined }
				]
			})
		);

		expect(firstValue(result)).toBe(
			"32:string:true:chunk:true:true:value:6:32:0"
		);
		expect(result.buildDependencies).toContain(
			path.join(FIXTURE, "context.js")
		);
	});

	it("rejects a job whose loader passes a function to webpack's objects", async () => {
		const { context } = createContext();
		const error =
			/** @type {Error & { loaderThreadUnsupported?: boolean, loader?: string }} */ (
				await runLoaders(
					context,
					createData({
						loaders: [
							{ loader: path.join(FIXTURE, "tap-hook.js"), options: undefined }
						]
					})
				).catch((err) => err)
			);
		expect(error.loaderThreadUnsupported).toBe(true);
		expect(error.loader).toBe(path.join(FIXTURE, "tap-hook.js"));
		expect(error.message).toMatch(/Passing a function to webpack's objects/);
	});

	it("rejects a job whose imported module's exports cannot be copied", async () => {
		const { context } = createContext({
			importModule: () => {
				// what the main thread's clone failure arrives as
				throw decodeError(
					encodeError(new WorkerJobCloneError("could not be cloned"))
				);
			}
		});
		const error = /** @type {Error & { loaderThreadUnsupported?: boolean }} */ (
			await runLoaders(
				context,
				createData({
					loaders: [
						{
							loader: path.join(FIXTURE, "import-module.js"),
							options: undefined
						}
					]
				})
			).catch((err) => err)
		);
		expect(error.loaderThreadUnsupported).toBe(true);
		expect(error.message).toMatch(
			/Importing a module whose exports cannot be copied/
		);
	});

	it.each(["getNumberOfWarnings", "clearWarningsAndErrors"])(
		"rejects a job whose loader calls this._module.%s after emitting",
		async (method) => {
			const { context } = createContext();
			const error =
				/** @type {Error & { loaderThreadUnsupported?: boolean }} */ (
					await runLoaders(
						context,
						createData({
							loaders: [
								{
									loader: path.join(FIXTURE, "module-diagnostics.js"),
									options: { method }
								}
							]
						})
					).catch((err) => err)
				);
			expect(error.loaderThreadUnsupported).toBe(true);
			expect(error.message).toContain(
				`Reading \`this._module.${method}\` after emitting a warning or an error is not supported`
			);
		}
	);

	it("copies plain data plugins added and keeps the thread's own keys", async () => {
		const { context } = createContext();
		/**
		 * @param {string} read the key to read
		 * @returns {Promise<string>} the loader's output
		 */
		const run = async (read) =>
			String(
				firstValue(
					await runLoaders(
						context,
						createData({
							contextKeys: {
								values: { pluginData: { value: 42 }, mode: "other" },
								names: [],
								symbols: []
							},
							loaders: [
								{
									loader: path.join(FIXTURE, "plugin-context.js"),
									options: { read }
								}
							]
						})
					)
				)
			);

		expect(await run("pluginData")).toMatch(/:\{"value":42\}$/);
		// The thread's own value wins over a plugin's copy
		expect(await run("mode")).toMatch(/:"development"$/);
	});

	it("reads what the main-thread context has and the thread's lacks through the main thread", async () => {
		const { context } = createContext();
		/**
		 * @param {string} read the key to read
		 * @returns {Promise<string>} the loader's output
		 */
		const run = async (read) =>
			String(
				firstValue(
					await runLoaders(
						context,
						createData({
							contextKeys: {
								values: {},
								names: ["pluginFn"],
								symbols: ["plugin-api"]
							},
							loaders: [
								{
									loader: path.join(FIXTURE, "plugin-context.js"),
									options: { read }
								}
							]
						})
					)
				)
			);

		// A function call runs on the main thread, without a fallback
		expect(await run("pluginFn")).toMatch(/:from-main$/);
		// A symbol key, found on the main thread by its description
		expect(await run("symbol")).toMatch(/:symbol-from-main$/);
		// A key neither context has stays local and missing
		expect(await run("missing")).toMatch(/:undefined$/);
	});

	it("rejects options that are neither JSON nor a query string", async () => {
		const { context } = createContext();
		await expect(
			runLoaders(
				context,
				createData({
					loader: { customValue: 42 },
					loaders: [
						{ loader: path.join(FIXTURE, "options.js"), options: "{oops}" }
					]
				})
			)
		).rejects.toThrow(/Cannot parse string options/);
	});

	it("extracts a source map read through the RPC bridge", async () => {
		const sourceMap = JSON.stringify({
			version: 3,
			sources: ["value.js"],
			names: [],
			mappings: "AAAA",
			sourcesContent: ['module.exports = "value";']
		});
		const { context } = createContext({
			readResource: () => new Uint8Array(Buffer.from(sourceMap))
		});
		const result = await runLoaders(
			context,
			createData({
				resource: MAP_RESOURCE,
				resourcePath: MAP_RESOURCE,
				extractSourceMap: true,
				useSourceMap: true
			})
		);

		if (result.result === undefined) throw new Error("no loader result");
		const map = /** @type {{ version?: number }} */ (result.result[1]);
		expect(map.version).toBe(3);

		const { context: stringBridge } = createContext({
			readResource: () => sourceMap
		});
		const stringResult = await runLoaders(
			stringBridge,
			createData({
				resource: MAP_RESOURCE,
				resourcePath: MAP_RESOURCE,
				extractSourceMap: true,
				useSourceMap: true
			})
		);
		if (stringResult.result === undefined) throw new Error("no loader result");
		const stringMap = /** @type {{ version?: number }} */ (
			stringResult.result[1]
		);
		expect(stringMap.version).toBe(3);
	});

	it("warns with the main-thread prefix when a source map cannot be read", async () => {
		const { context } = createContext({
			readResource: () => {
				throw new Error("missing.map not found");
			}
		});
		const result = await runLoaders(
			context,
			createData({
				resource: MAP_RESOURCE,
				resourcePath: MAP_RESOURCE,
				loader: { customValue: 42 },
				extractSourceMap: true,
				useSourceMap: true,
				loaders: [
					{ loader: path.join(FIXTURE, "options.js"), options: { value: 1 } }
				]
			})
		);

		const [warning] = readDiagnostics(
			/** @type {import("../../lib/loaders/LoaderThreadsPlugin").WorkerLoaderResult} */ (
				result
			).diagnostics
		);
		expect(warning[1]).toMatch(/^Failed to parse source map\./);
		// no loader owns this warning; the main thread adds it module-level
		expect(warning).toEqual(["warning", warning[1], undefined]);
		expect(firstValue(result)).toContain("sourceMappingURL");
	});
});
