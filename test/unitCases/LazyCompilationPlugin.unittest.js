"use strict";

const { EventEmitter } = require("events");
const webpack = require("webpack");

const { LazyCompilationPlugin } = webpack.hmr;

// The types of the `webpack` package this test requires, read off what it exports.
/** @typedef {import("webpack").Compiler} Compiler */
/** @typedef {ReturnType<Compiler["newCompilationParams"]>} CompilationParams */
/** @typedef {Parameters<ReturnType<typeof LazyCompilationPlugin.getCompilerHooks>["transport"]["promise"]>[0]} Transport */
/** @typedef {Transport} BackendOptions */
/** @typedef {NonNullable<Transport["backend"]>} BackEnd */
/** @typedef {NonNullable<Parameters<NonNullable<Parameters<BackEnd>[1]>>[1]>} BackendApi */
/** @typedef {Extract<BackEnd, (...args: never[]) => Promise<BackendApi>>} PromiseBackendHandler */
/** @typedef {import("http").Server} Server */
/**
 * @param {(transport: BackendOptions) => Promise<Transport>} transport what the tap returns for the built-in backend's options
 * @returns {{ compiler: Compiler, started: Promise<void> }} the compiler, and a promise settling once the backend started or failed
 */
const startBackend = (transport) => {
	const compiler = webpack({
		mode: "development",
		context: __dirname,
		entry: "./entry-is-never-built",
		experiments: { lazyCompilation: true },
		infrastructureLogging: { level: "none" }
	});
	LazyCompilationPlugin.getCompilerHooks(compiler).transport.tapPromise(
		"test",
		(value) => transport(value)
	);
	/** @type {Promise<void>} */
	const started = new Promise((resolve, reject) => {
		compiler.hooks.beforeCompile.callAsync(
			// the backend's tap reads no compilation params
			/** @type {CompilationParams} */ ({}),
			(err) => (err ? reject(err) : resolve())
		);
	});
	return { compiler, started };
};

describe("LazyCompilationPlugin.getCompilerHooks", () => {
	it("returns the same hooks for a compiler", () => {
		const compiler = webpack({ infrastructureLogging: { level: "none" } });
		expect(LazyCompilationPlugin.getCompilerHooks(compiler)).toBe(
			LazyCompilationPlugin.getCompilerHooks(compiler)
		);
	});

	it("starts the built-in backend with the options its taps return", async () => {
		// a stand-in with only the events and `address` the backend uses
		const server = /** @type {Server} */ (new EventEmitter());
		Object.assign(server, {
			address: () => ({ address: "127.0.0.1", family: "IPv4", port: 1234 })
		});
		/** @type {jest.Mock<boolean, [Server], void>} */
		const listen = jest.fn((s) => s.emit("listening"));
		/** @type {BackendOptions | undefined} */
		let received;
		await startBackend(async (options) => {
			received = options;
			return {
				...options,
				server: () => server,
				listen
			};
		}).started;
		expect(received).toEqual({
			client: expect.stringMatching(/lazy-compilation-web\.js$/)
		});
		expect(listen).toHaveBeenCalledWith(server);
	});

	it("fails the compile when a tap fails, and still closes", async () => {
		const { compiler, started } = startBackend(async () => {
			throw new Error("no server");
		});
		await expect(started).rejects.toThrow("no server");
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve(undefined)));
			})
		);
	});

	it("fails the compile when the backend throws after a tap", async () => {
		const { started } = startBackend(async (options) => ({
			...options,
			server: () => {
				throw new Error("no server");
			}
		}));
		await expect(started).rejects.toThrow("no server");
	});

	it("starts the backend a tap sets, with the options the taps settled on", async () => {
		/** @type {jest.Mock<void, [() => void], void>} */
		const dispose = jest.fn((callback) => callback());
		const api = {
			dispose,
			module: () => ({
				client: "./ws-client.js?ws://localhost:1",
				data: "",
				active: false
			})
		};
		/** @type {jest.Mock<Promise<BackendApi>, [], void>} */
		const ws = jest.fn(async () => api);
		const { compiler, started } = startBackend(async (transport) => ({
			...transport,
			backend: ws,
			listen: { port: 8081 }
		}));
		await started;
		expect(ws).toHaveBeenCalledWith(
			compiler,
			expect.any(Function),
			expect.objectContaining({ backend: ws, listen: { port: 8081 } })
		);
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.close((err) => (err ? reject(err) : resolve(undefined)));
			})
		);
		expect(dispose).toHaveBeenCalledTimes(1);
	});

	it("hands a custom backend to the taps and their options to it", async () => {
		/** @type {Parameters<PromiseBackendHandler>[]} */
		const calls = [];
		// A plain function: the schema checks for a `Function` of this realm.
		/** @type {PromiseBackendHandler} */
		const custom = async (...args) => {
			calls.push(args);
			return {
				dispose: (/** @type {() => void} */ callback) => callback(),
				module: () => ({ client: "", data: "", active: false })
			};
		};
		const compiler = webpack({
			mode: "development",
			context: __dirname,
			entry: "./entry-is-never-built",
			experiments: {
				lazyCompilation: { backend: custom }
			},
			infrastructureLogging: { level: "none" }
		});
		/** @type {Transport | undefined} */
		let received;
		LazyCompilationPlugin.getCompilerHooks(compiler).transport.tap(
			"test",
			(transport) => {
				received = transport;
				return { ...transport, urlBase: "https://localhost:8080" };
			}
		);
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.hooks.beforeCompile.callAsync(
					/** @type {CompilationParams} */ ({}),
					(err) => (err ? reject(err) : resolve(undefined))
				);
			})
		);
		expect(received).toEqual({
			client: expect.stringMatching(/lazy-compilation-web\.js$/),
			backend: custom
		});
		expect(calls).toEqual([
			[
				compiler,
				expect.any(Function),
				expect.objectContaining({ urlBase: "https://localhost:8080" })
			]
		]);
	});

	it("starts the backend through the hook again once watching closed", async () => {
		/** @type {jest.Mock<void, [() => void], void>} */
		const disposed = jest.fn((callback) => callback());
		/** @type {jest.Mock<Promise<Transport>, [BackendOptions], void>} */
		const transport = jest.fn(async (value) => ({
			...value,
			backend: async () => ({
				dispose: disposed,
				module: () => ({ client: "", data: "", active: false })
			})
		}));
		const { compiler, started } = startBackend(transport);
		await started;
		compiler.hooks.watchClose.call();
		expect(disposed).toHaveBeenCalledTimes(1);
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.hooks.beforeCompile.callAsync(
					/** @type {CompilationParams} */ ({}),
					(err) => (err ? reject(err) : resolve(undefined))
				);
			})
		);
		expect(transport).toHaveBeenCalledTimes(2);
	});

	it.each([undefined, new Error("backend close failed")])(
		"waits for a pending backend disposal and reports %s on shutdown",
		async (error) => {
			/** @type {((error?: Error) => void) | undefined} */
			let finishDispose;
			/** @type {jest.Mock<void, [(error?: Error) => void], void>} */
			const dispose = jest.fn((done) => {
				finishDispose = done;
			});
			const { compiler, started } = startBackend(async (transport) => ({
				...transport,
				backend: async () => ({
					dispose,
					module: () => ({ client: "", data: "", active: false })
				})
			}));
			await started;
			compiler.hooks.watchClose.call();
			let closed = false;
			/** @type {Promise<Error | null | undefined>} */
			const closing = new Promise((resolve) => {
				compiler.close((result) => {
					closed = true;
					resolve(result);
				});
			});
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => setImmediate(resolve))
			);
			try {
				expect(closed).toBe(false);
				expect(dispose).toHaveBeenCalledTimes(1);
			} finally {
				/** @type {(error?: Error) => void} */ (finishDispose)(error);
			}
			expect(await closing).toBe(error || null);
		}
	);

	it("reports an error thrown while disposing a watched backend", async () => {
		const error = new Error("backend disposal threw");
		const { compiler, started } = startBackend(async (transport) => ({
			...transport,
			backend: async () => ({
				dispose: () => {
					throw error;
				},
				module: () => ({ client: "", data: "", active: false })
			})
		}));
		await started;
		compiler.hooks.watchClose.call();
		/** @type {Promise<Error | null | undefined>} */
		const closing = new Promise((resolve) => compiler.close(resolve));
		expect(await closing).toBe(error);
	});

	it.each([undefined, new Error("backend close failed")])(
		"waits for a pending backend disposal and reports %s before restarting",
		async (error) => {
			/** @type {((error?: Error) => void) | undefined} */
			let finishDispose;
			/** @type {jest.Mock<Promise<Transport>, [BackendOptions], void>} */
			const transport = jest.fn(async (options) => ({
				...options,
				backend: async () => ({
					dispose: (/** @type {(error?: Error) => void} */ done) => {
						finishDispose = done;
					},
					module: () => ({ client: "", data: "", active: false })
				})
			}));
			const { compiler, started } = startBackend(transport);
			await started;
			compiler.hooks.watchClose.call();
			/** @type {Promise<Error | null | undefined>} */
			const restarting = new Promise((resolve) => {
				compiler.hooks.beforeCompile.callAsync(
					compiler.newCompilationParams(),
					resolve
				);
			});
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => setImmediate(resolve))
			);
			try {
				expect(transport).toHaveBeenCalledTimes(1);
			} finally {
				/** @type {(error?: Error) => void} */ (finishDispose)(error);
			}
			// tapable 2.3.5 calls back with `null` on success, 2.3.4 with nothing.
			expect((await restarting) ?? undefined).toBe(error);
			expect(transport).toHaveBeenCalledTimes(error ? 1 : 2);
		}
	);
});
