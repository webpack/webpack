"use strict";

require("../helpers/warmup-webpack");

const path = require("path");

const testDirectory = path.resolve(__dirname, "..");

/** @typedef {import("../../lib/cache/PackFileCacheStrategy")} PackFileCacheStrategy */
/** @typedef {import("../../lib/serialization/ObjectMiddleware").ObjectDeserializerContext} ObjectDeserializerContext */
/** @typedef {import("../../lib/serialization/types").ComplexSerializableType} ComplexSerializableType */
/** @typedef {import("../../lib/serialization/types").PrimitiveSerializableType} PrimitiveSerializableType */
/** @typedef {import("../../lib/serialization/SerializerMiddleware").LazyTarget} LazyTarget */
/** @typedef {import("../../lib/logging/Logger").Logger} Logger */
/** @typedef {import("../../lib/errors/WebpackError")} WebpackError */
/** @typedef {import("../../lib/fs/fs").IntermediateFileSystem} IntermediateFileSystem */
// The classes the strategy keeps to itself, reached through what it exposes.
/** @typedef {Awaited<NonNullable<PackFileCacheStrategy["packPromise"]>>} Pack */
/** @typedef {NonNullable<Pack["content"][number]>} PackContent */
/** @typedef {NonNullable<PackContent["lazy"]>} PackContentLazy */
/** @typedef {Awaited<ReturnType<PackContentLazy>>} PackContentItems */
/** @typedef {Awaited<ReturnType<PackFileCacheStrategy["fileSerializer"]["deserialize"]>>} PackContainer */
/** @typedef {PackFileCacheStrategy["fileSystemInfo"]} FileSystemInfo */

/**
 * @param {string} name class name registered by makeSerializable
 * @returns {import("../../lib/serialization/ObjectMiddleware").ObjectSerializer} its serializer
 */
const getSerializer = (name) => {
	require("../../lib/cache/PackFileCacheStrategy");
	const ObjectMiddleware = require("../../lib/serialization/ObjectMiddleware");

	return ObjectMiddleware.getDeserializerFor(
		"webpack/lib/cache/PackFileCacheStrategy",
		name
	);
};

/**
 * @param {ComplexSerializableType[]} values values `read` returns, in order
 * @param {{ logger?: Logger, profile?: boolean }=} extra additional context properties
 * @returns {ObjectDeserializerContext} a context reading the values
 */
const createContext = (values, extra) => {
	let index = 0;
	/** @type {ObjectDeserializerContext} */
	const context = /** @type {ObjectDeserializerContext} */ ({
		read: () => values[index++],
		// like `ObjectMiddleware`, `rest` is the same context
		get rest() {
			return context;
		},
		...extra
	});
	return context;
};

/**
 * @param {string[]} messages collects every logged message
 * @returns {Logger} a logger
 */
const createLogger = (messages) => {
	const { Logger } = require("../../lib/logging/Logger");

	/** @type {Logger} */
	const logger = new Logger(
		(type, args) => {
			if (args) messages.push(`${type}: ${args[0]}`);
		},
		() => logger
	);
	return logger;
};

describe("PackFileCacheStrategy", () => {
	describe("Pack deserialize", () => {
		it("restores item infos and lazy content slots", async () => {
			const contentItems = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([true, new Map([["a", "value-a"]])])
				)
			);
			const lazy = () => Promise.resolve(contentItems);
			const pack = /** @type {Pack} */ (
				getSerializer("Pack").deserialize(
					createContext(
						// identifiers, etags, last accesses, then content slots
						[
							"a",
							"b",
							null,
							"etag-a",
							null,
							1,
							2,
							new Set(["a"]),
							lazy,
							undefined,
							null
						],
						{ logger: createLogger([]) }
					)
				)
			);
			expect([...pack.itemInfo.keys()]).toEqual(["a", "b"]);
			expect(pack.itemInfo.get("a")).toHaveProperty("location", 0);
			expect(pack.itemInfo.get("b")).toHaveProperty("location", -1);
			expect(pack.content).toHaveLength(2);
			expect(pack.content[1]).toBeUndefined();
			await expect(pack.get("a", "etag-a")).resolves.toBe("value-a");
		});
	});

	/**
	 * @param {PackContentLazy} lazy the content's lazy value
	 * @param {string[]} messages collects every logged message
	 * @returns {PackContent} the pack's content holding items a and b
	 */
	const createContent = (lazy, messages) => {
		const pack = /** @type {Pack} */ (
			getSerializer("Pack").deserialize(
				createContext(
					[
						"a",
						"b",
						null,
						"etag-a",
						"etag-b",
						1,
						2,
						new Set(["a", "b"]),
						lazy,
						null
					],
					{ logger: createLogger(messages) }
				)
			)
		);
		return /** @type {PackContent} */ (pack.content[0]);
	};

	describe("PackContent writeLazy", () => {
		it("drops items it cannot restore so the rest of the pack stores", async () => {
			/** @type {string[]} */
			const messages = [];
			const broken = new Error("No deserializer registered for x/null");
			const content = createContent(() => Promise.reject(broken), messages);
			// the build replaced a, so the content keeps only b, which it cannot read
			content.delete("a");

			/** @type {PackContentLazy | undefined} */
			let lazy;
			content.writeLazy((fn) => (lazy = fn));
			const items = await /** @type {PackContentLazy} */ (lazy)();

			expect([...items.map]).toEqual([]);
			expect([...content.items]).toEqual([]);
			expect(messages).toContain(
				`debug: dropped 1 cache items whose content could not be restored: ${broken}`
			);
		});

		it("drops items when restoring throws", () => {
			/** @type {string[]} */
			const messages = [];
			const content = createContent(() => {
				throw new Error("unexpected end");
			}, messages);
			content.delete("a");

			/** @type {PackContentLazy | undefined} */
			let lazy;
			content.writeLazy((fn) => (lazy = fn));

			// restoring throws synchronously, so the lazy answers at once
			expect([
				.../** @type {PackContentItems} */ (
					/** @type {PackContentLazy} */ (lazy)()
				).map
			]).toEqual([]);
			expect([...content.items]).toEqual([]);
		});

		it("keeps the items it can restore", async () => {
			const contentItems = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([
						true,
						new Map([
							["a", "value-a"],
							["b", "value-b"]
						])
					])
				)
			);
			const content = createContent(() => Promise.resolve(contentItems), []);
			content.delete("a");

			/** @type {PackContentLazy | undefined} */
			let lazy;
			content.writeLazy((fn) => (lazy = fn));
			const items = await /** @type {PackContentLazy} */ (lazy)();

			expect([...items.map]).toEqual([["b", "value-b"]]);
		});
	});

	describe("PackContent unpack", () => {
		/**
		 * @param {boolean} async whether the lazy value resolves later
		 * @returns {PackContent} the content, restored from a memoized lazy
		 */
		const createRestoredContent = (async) => {
			const SerializerMiddleware = require("../../lib/serialization/SerializerMiddleware");
			const contentItems = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([
						true,
						new Map([
							["a", "value-a"],
							["b", "value-b"]
						])
					])
				)
			);
			/** @type {import("../../lib/serialization/SerializerMiddleware").LazyFunction<PackContentItems, PrimitiveSerializableType[], LazyTarget, { size: number }>} */
			const lazy = SerializerMiddleware.createLazy(
				() => (async ? Promise.resolve(contentItems) : contentItems),
				/** @type {LazyTarget} */ (new SerializerMiddleware()),
				{ size: 42 }
			);
			return createContent(lazy, []);
		};

		it.each([false, true])(
			"releases the restored lazy value (async: %s)",
			async (async) => {
				const content = createRestoredContent(async);

				await content.unpack("a test needs it");

				expect([
					.../** @type {NonNullable<PackContent["content"]>} */ (
						content.content
					)
				]).toEqual([
					["a", "value-a"],
					["b", "value-b"]
				]);
				expect(() => /** @type {PackContentLazy} */ (content.lazy)()).toThrow(
					"A lazy value that has been unmemorized can't be called again"
				);
				expect(content.getSize()).toBe(42);
			}
		);
	});

	describe("PackContentItems deserialize", () => {
		it("reads the map at once", () => {
			const map = new Map([["a", 1]]);
			const items = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([true, map])
				)
			);
			expect(items.map).toBe(map);
		});

		it("reads item by item", () => {
			const items = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([false, "a", 1, "b", 2, null])
				)
			);
			expect([...items.map]).toEqual([
				["a", 1],
				["b", 2]
			]);
		});

		it("reads item by item while profiling", () => {
			const items = /** @type {PackContentItems} */ (
				getSerializer("PackContentItems").deserialize(
					createContext([false, "a", 1, "b", 2, null], {
						logger: createLogger([]),
						profile: true
					})
				)
			);
			expect([...items.map]).toEqual([
				["a", 1],
				["b", 2]
			]);
		});
	});

	describe("restoring the pack", () => {
		const tempPath = path.resolve(testDirectory, "js", "pack-restore");

		/**
		 * @typedef {object} SnapshotResults
		 * @property {[WebpackError | null, boolean?]} build result of checking the build snapshot
		 * @property {[WebpackError | null, boolean?]} resolve result of checking the resolve snapshot
		 * @property {[Error | null, boolean?]=} resolveResults result of re-resolving
		 */

		/**
		 * @param {SnapshotResults} results what the file system info answers
		 * @param {string[]} messages collects every logged message
		 * @returns {{ strategy: PackFileCacheStrategy, pack: Pack }} a strategy whose index restores `pack`
		 */
		const createStrategy = (results, messages) => {
			const PackFileCacheStrategy = require("../../lib/cache/PackFileCacheStrategy");

			const strategy = new PackFileCacheStrategy({
				// the strategy reads only the hash function off the compiler
				compiler: /** @type {import("../../lib/Compiler")} */ ({
					options: { output: { hashFunction: "md4" } }
				}),
				fs: require("graceful-fs"),
				context: tempPath,
				cacheLocation: tempPath,
				version: "test",
				logger: createLogger(messages),
				snapshot: { managedPaths: [], immutablePaths: [] },
				maxAge: 1000 * 60
			});
			// a stand-in, compared by identity only
			const pack = /** @type {Pack} */ ({});
			const container = /** @type {PackContainer} */ (
				getSerializer("PackContainer").deserialize(
					createContext([
						"test",
						"build-snapshot",
						new Set(["build-dependency"]),
						new Map([["build-dependency", "resolved"]]),
						"resolve-snapshot",
						() => pack
					])
				)
			);
			/** @type {Pick<PackFileCacheStrategy["fileSerializer"], "deserialize">} */
			const fileSerializer = {
				deserialize: () => Promise.resolve(container)
			};
			strategy.fileSerializer =
				/** @type {PackFileCacheStrategy["fileSerializer"]} */ (fileSerializer);
			/** @type {Pick<FileSystemInfo, "checkSnapshotValid" | "checkResolveResultsValid">} */
			const fileSystemInfo = {
				checkSnapshotValid: (snapshot, callback) =>
					callback(
						...(snapshot === container.buildSnapshot
							? results.build
							: results.resolve)
					),
				checkResolveResultsValid: (_resolveResults, callback) =>
					callback(
						.../** @type {[Error | null, boolean?]} */ (results.resolveResults)
					)
			};
			strategy.fileSystemInfo = /** @type {FileSystemInfo} */ (fileSystemInfo);
			return { strategy, pack };
		};

		it("uses the pack when both snapshots are valid", async () => {
			/** @type {string[]} */
			const messages = [];
			const { strategy, pack } = createStrategy(
				{ build: [null, true], resolve: [null, true] },
				messages
			);
			await expect(strategy._openPack()).resolves.toBe(pack);
			expect(strategy.buildSnapshot).toBe("build-snapshot");
			expect(strategy.resolveBuildDependenciesSnapshot).toBe(
				"resolve-snapshot"
			);
			expect([...strategy.buildDependencies]).toEqual(["build-dependency"]);
		});

		it("uses the pack when re-resolving finds the same results", async () => {
			/** @type {string[]} */
			const messages = [];
			const { strategy, pack } = createStrategy(
				{
					build: [null, true],
					resolve: [null, false],
					resolveResults: [null, true]
				},
				messages
			);
			await expect(strategy._openPack()).resolves.toBe(pack);
			expect([...strategy.newBuildDependencies]).toEqual(["build-dependency"]);
			expect(messages).toContain(
				"log: resolving of build dependencies is invalid, will re-resolve build dependencies"
			);
		});

		it("starts a new pack when checking the snapshots errors", async () => {
			/** @type {string[]} */
			const messages = [];
			const { strategy, pack } = createStrategy(
				// plain errors stand in for the WebpackErrors the snapshot check reports
				{
					build: [/** @type {WebpackError} */ (new Error("build"))],
					resolve: [/** @type {WebpackError} */ (new Error("resolve"))]
				},
				messages
			);
			const result = await strategy._openPack();
			expect(result).not.toBe(pack);
			expect(messages).toEqual(
				expect.arrayContaining([
					expect.stringMatching(
						/checking snapshot of build dependencies errored: Error: build/
					),
					expect.stringMatching(
						/checking snapshot of resolving of build dependencies errored: Error: resolve/
					)
				])
			);
		});

		it("starts a new pack when build dependencies changed and re-resolving errors", async () => {
			/** @type {string[]} */
			const messages = [];
			const { strategy, pack } = createStrategy(
				{
					build: [null, false],
					resolve: [null, false],
					resolveResults: [new Error("re-resolve")]
				},
				messages
			);
			const result = await strategy._openPack();
			expect(result).not.toBe(pack);
			expect(messages).toEqual(
				expect.arrayContaining([
					expect.stringMatching(/build dependencies have changed/),
					expect.stringMatching(
						/resolving of build dependencies errored: Error: re-resolve/
					)
				])
			);
		});

		it("starts a new pack when build dependencies resolve elsewhere", async () => {
			/** @type {string[]} */
			const messages = [];
			const { strategy, pack } = createStrategy(
				{
					build: [null, true],
					resolve: [null, false],
					resolveResults: [null, false]
				},
				messages
			);
			const result = await strategy._openPack();
			expect(result).not.toBe(pack);
			expect(messages).toEqual(
				expect.arrayContaining([
					expect.stringMatching(
						/build dependencies resolve to different locations/
					)
				])
			);
		});
	});

	describe("storing the pack", () => {
		const tempPath = path.resolve(testDirectory, "js", "pack-store-postponed");

		beforeEach((done) => {
			require("rimraf")(tempPath, done);
		});

		it("keeps a pack whose serializing was postponed and stores it later", async () => {
			const fs = require("graceful-fs");
			const PackFileCacheStrategy = require("../../lib/cache/PackFileCacheStrategy");

			/** @type {string[]} */
			const messages = [];
			const strategy = new PackFileCacheStrategy({
				compiler: /** @type {import("../../lib/Compiler")} */ ({
					options: { output: { hashFunction: "md4" } }
				}),
				fs,
				context: tempPath,
				cacheLocation: tempPath,
				version: "test",
				logger: createLogger(messages),
				snapshot: { managedPaths: [], immutablePaths: [] },
				maxAge: 1000 * 60
			});
			await strategy.store("item", null, "value");
			const pack = strategy.packPromise;

			await expect(strategy.afterAllStored(() => false)).resolves.toBe(false);
			expect(messages).toContain(
				"log: Storing pack postponed, as a build started"
			);
			expect(fs.existsSync(path.join(tempPath, "index.pack"))).toBe(false);
			// read from memory, not from a store that never happened
			expect(strategy.packPromise).toBe(pack);
			await expect(strategy.restore("item", null)).resolves.toBe("value");

			await expect(strategy.afterAllStored(() => true)).resolves.toBe(true);
			expect(fs.existsSync(path.join(tempPath, "index.pack"))).toBe(true);
		});

		it("keeps build dependencies reported while the store captured others", async () => {
			const fs = require("graceful-fs");
			const PackFileCacheStrategy = require("../../lib/cache/PackFileCacheStrategy");

			const strategy = new PackFileCacheStrategy({
				compiler: /** @type {import("../../lib/Compiler")} */ ({
					options: { output: { hashFunction: "md4" } }
				}),
				fs,
				context: tempPath,
				cacheLocation: tempPath,
				version: "test",
				logger: createLogger([]),
				snapshot: { managedPaths: [], immutablePaths: [] },
				maxAge: 1000 * 60
			});
			const captured = __filename;
			const reportedLater = require.resolve("../../lib/util/LazySet");
			await strategy.store("item", null, "value");
			strategy.storeBuildDependencies([captured], [captured]);

			await expect(
				strategy.afterAllStored(() => {
					strategy.storeBuildDependencies([reportedLater], [reportedLater]);
					return true;
				})
			).resolves.toBe(true);
			expect(strategy.buildDependencies.has(captured)).toBe(true);
			expect(strategy.newBuildDependencies.has(captured)).toBe(false);
			// left for the next store to capture
			expect(strategy.newBuildDependencies.has(reportedLater)).toBe(true);
			expect(strategy.newOptionalBuildDependencies.has(captured)).toBe(false);
			expect(strategy.newOptionalBuildDependencies.has(reportedLater)).toBe(
				true
			);
		});

		it("keeps the pack when two builds store into one location", async () => {
			const webpack = require("../../lib/webpack");
			const fs = require("graceful-fs");
			const cacheLocation = path.join(tempPath, "shared");
			const indexFile = `${cacheLocation}/index.pack`;
			let publishFirst = () => {};
			const published = /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					publishFirst = () => resolve(undefined);
				})
			);
			let startSecond = () => {};
			const storing = /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					startSecond = () => resolve(undefined);
				})
			);
			/**
			 * @param {string} name output directory name
			 * @param {IntermediateFileSystem["rename"]=} rename rename the store uses
			 * @returns {Promise<number>} how many modules the build built
			 */
			const build = async (name, rename) => {
				let built = 0;
				const compiler = webpack({
					mode: "none",
					target: "node",
					context: path.join(testDirectory, "helpers/compiler"),
					entry: "./c",
					cache: { type: "filesystem", cacheLocation },
					output: { path: path.join(tempPath, name) },
					plugins: [
						{
							apply(compiler) {
								compiler.hooks.thisCompilation.tap("Test", (compilation) =>
									compilation.hooks.buildModule.tap("Test", () => {
										built++;
									})
								);
								if (rename) {
									const gated = /** @type {IntermediateFileSystem} */ (
										Object.create(fs)
									);
									gated.rename = rename;
									compiler.intermediateFileSystem = gated;
								}
							}
						}
					]
				});
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) =>
						compiler.run((error) =>
							error ? reject(error) : resolve(undefined)
						)
					)
				);
				await /** @type {Promise<void>} */ (
					new Promise((resolve, reject) =>
						compiler.close((error) =>
							error ? reject(error) : resolve(undefined)
						)
					)
				);
				return built;
			};

			let firstPublished = false;
			const first = build("first", (from, to, callback) => {
				const rename = () =>
					fs.rename(from, to, (err) => {
						callback(err);
						if (!err && to === indexFile) {
							firstPublished = true;
							publishFirst();
						}
					});
				if (from === indexFile) {
					storing.then(rename);
				} else {
					rename();
				}
			});
			const second = build("second", (from, to, callback) => {
				const rename = () => fs.rename(from, to, callback);
				if (from !== indexFile) return rename();
				startSecond();
				published.then(rename);
			});
			const [firstBuilt, secondBuilt] = await Promise.all([
				first.finally(publishFirst),
				second.finally(startSecond)
			]);

			expect(firstPublished).toBe(true);
			expect(fs.existsSync(indexFile)).toBe(true);
			expect(firstBuilt).toBeGreaterThan(0);
			expect(secondBuilt).toBeGreaterThan(0);
			expect(await build("third")).toBe(0);
			expect(
				fs.readdirSync(cacheLocation).filter((file) => file.includes("_"))
			).toEqual([]);
		});
	});

	describe("restore while the compiler closes", () => {
		/** @typedef {Awaited<ReturnType<PackFileCacheStrategy["restore"]>>} RestoredValue */
		/** @typedef {{ started: Promise<void>, release: () => void }} ReadGate */
		/**
		 * @typedef {object} LifecycleFixture
		 * @property {import("../../lib/Compiler")} compiler the real cache owner
		 * @property {PackFileCacheStrategy} strategy its read-only filesystem cache
		 * @property {{ cached: string }} payload a decoded cached value
		 * @property {Pack[]} packs decoded packs to clean up on failed assertions
		 * @property {() => Promise<void>} close closes the real compiler
		 * @property {Promise<void>} closeStarted resolves at the first shutdown hook
		 * @property {() => void} releaseClose releases the first shutdown callback
		 * @property {() => number} reads the backend deserialization count
		 * @property {() => number} shutdowns the real shutdown hook count
		 * @property {() => ReadGate} holdNextRead defers the next backend response
		 * @property {() => Promise<void>} cleanup releases gates and closes resources
		 */
		/**
		 * @template T
		 * @typedef {{ promise: Promise<T>, resolve: (value: T) => void }} Deferred
		 */
		/**
		 * @template T
		 * @returns {Deferred<T>} an explicitly released operation
		 */
		const deferred = () => {
			/** @type {(value: T) => void} */
			let resolve = () => {};
			/** @type {Promise<T>} */
			const promise = new Promise((done) => {
				resolve = done;
			});
			return { promise, resolve };
		};

		/** @returns {Promise<LifecycleFixture>} a real compiler/cache with controlled I/O */
		const createLifecycle = async () => {
			const webpack = require("../../lib/webpack");
			const { Volume, createFsFromVolume } = require("memfs");
			const PackFileCacheStrategy = require("../../lib/cache/PackFileCacheStrategy");
			const IdleFileCachePlugin = require("../../lib/cache/IdleFileCachePlugin");
			const compiler = webpack({
				mode: "none",
				target: "node",
				context: path.join(testDirectory, "helpers/compiler"),
				entry: "./c",
				cache: false,
				output: { path: "/directory" }
			});
			compiler.outputFileSystem =
				/** @type {import("../../").OutputFileSystem & import("memfs").IFs} */ (
					createFsFromVolume(new Volume())
				);
			const fs = createFsFromVolume(new Volume());
			fs.mkdirSync("/project/.cache", { recursive: true });
			const strategy = new PackFileCacheStrategy({
				compiler,
				fs: /** @type {import("../../lib/fs/fs").IntermediateFileSystem & import("memfs").IFs} */ (
					fs
				),
				context: compiler.context,
				cacheLocation: "/project/.cache",
				version: "lifecycle",
				logger: createLogger([]),
				snapshot: { managedPaths: [], immutablePaths: [] },
				maxAge: 60000,
				readonly: true
			});
			// Let the constructor's initial lookup finish before controlling I/O.
			const initialPack = /** @type {Pack} */ (await strategy.packPromise);
			initialPack.stopCapturingRequests();
			strategy.clear();

			/** @type {Pack[]} */
			const packs = [];
			const payload = { cached: "value" };
			/** @returns {Pack} a decoded pack holding the fixture payload */
			const createPack = () => {
				const items = /** @type {PackContentItems} */ (
					getSerializer("PackContentItems").deserialize(
						createContext([true, new Map([["cached-key", payload]])])
					)
				);
				const pack = /** @type {Pack} */ (
					getSerializer("Pack").deserialize(
						createContext(
							[
								"cached-key",
								null,
								"etag",
								1,
								new Set(["cached-key"]),
								() => Promise.resolve(items),
								null
							],
							{ logger: createLogger([]) }
						)
					)
				);
				packs.push(pack);
				return pack;
			};
			/** @returns {PackContainer} a valid container decoding a fresh pack */
			const createContainer = () =>
				/** @type {PackContainer} */ (
					getSerializer("PackContainer").deserialize(
						createContext([
							"lifecycle",
							"build-snapshot",
							new Set(),
							new Map(),
							"resolve-snapshot",
							createPack
						])
					)
				);
			let reads = 0;
			/** @type {{ started: Deferred<void>, answer: Deferred<PackContainer> } | undefined} */
			let nextRead;
			/** @type {(() => void) | undefined} */
			let releaseRead;
			/** @type {Pick<PackFileCacheStrategy["fileSerializer"], "deserialize">} */
			const fileSerializer = {
				/** @returns {Promise<PackContainer>} a container after any held I/O response */
				deserialize: () => {
					reads++;
					if (nextRead !== undefined) {
						const held = nextRead;
						nextRead = undefined;
						held.started.resolve(undefined);
						return held.answer.promise;
					}
					return Promise.resolve(createContainer());
				}
			};
			strategy.fileSerializer =
				/** @type {PackFileCacheStrategy["fileSerializer"]} */ (fileSerializer);
			const fileSystemInfo = {
				checkSnapshotValid:
					/** @type {FileSystemInfo["checkSnapshotValid"]} */ (
						(_snapshot, callback) => callback(null, true)
					),
				checkResolveResultsValid:
					/** @type {FileSystemInfo["checkResolveResultsValid"]} */ (
						(_results, callback) => callback(null, true)
					),
				/** @returns {void} completes this stateless validation boundary's cleanup */
				clear: () => {}
			};
			strategy.fileSystemInfo = /** @type {FileSystemInfo} */ (fileSystemInfo);
			new IdleFileCachePlugin(strategy, 60000, 60000, 60000).apply(compiler);

			const closeStarted = /** @type {Deferred<void>} */ (deferred());
			let holdClose = true;
			let shutdowns = 0;
			/** @type {(() => void) | undefined} */
			let closeCallback;
			compiler.hooks.shutdown.tapAsync("HoldFirstClose", (callback) => {
				shutdowns++;
				if (!holdClose) return callback();
				holdClose = false;
				closeCallback = callback;
				closeStarted.resolve(undefined);
			});
			/** @returns {void} releases the held close and permits subsequent closes */
			const releaseClose = () => {
				holdClose = false;
				const callback = closeCallback;
				closeCallback = undefined;
				if (callback !== undefined) callback();
			};
			/** @returns {Promise<void>} resolves once the real compiler has closed */
			const close = () =>
				new Promise((resolve, reject) => {
					compiler.close((error) =>
						error ? reject(error) : resolve(undefined)
					);
				});
			return {
				compiler,
				strategy,
				payload,
				packs,
				close,
				closeStarted: closeStarted.promise,
				releaseClose,
				/** @returns {number} how often the backend was opened */
				reads: () => reads,
				/** @returns {number} how often the real shutdown hook ran */
				shutdowns: () => shutdowns,
				/** @returns {ReadGate} the next backend response's start/release controls */
				holdNextRead: () => {
					const started = /** @type {Deferred<void>} */ (deferred());
					const answer = /** @type {Deferred<PackContainer>} */ (deferred());
					nextRead = { started, answer };
					let released = false;
					/** @returns {void} resolves the backend response once */
					const release = () => {
						if (released) return;
						released = true;
						releaseRead = undefined;
						answer.resolve(createContainer());
					};
					releaseRead = release;
					return { started: started.promise, release };
				},
				/** @returns {Promise<void>} releases gates and closes/stops all resources */
				cleanup: async () => {
					if (releaseRead !== undefined) releaseRead();
					releaseClose();
					try {
						await close();
					} finally {
						for (const pack of packs) pack.stopCapturingRequests();
					}
				}
			};
		};

		it("does not reopen while closing or closed and restores after a new run", async () => {
			const fixture = await createLifecycle();
			try {
				await expect(
					fixture.strategy.restore("cached-key", "etag")
				).resolves.toEqual(fixture.payload);
				const closing = fixture.close();
				await fixture.closeStarted;
				await expect(
					fixture.strategy.restore("cached-key", "etag")
				).resolves.toBeUndefined();
				fixture.releaseClose();
				await closing;
				const readsAfterClose = fixture.reads();
				await expect(
					fixture.strategy.restore("cached-key", "etag")
				).resolves.toBeUndefined();
				expect(fixture.reads()).toBe(readsAfterClose);

				/** @type {RestoredValue} */
				let reopened;
				fixture.compiler.hooks.beforeRun.tapPromise(
					"ReadAfterReopen",
					async () => {
						reopened = await fixture.strategy.restore("cached-key", "etag");
					}
				);
				const stats =
					await /** @type {Promise<import("../../lib/stats/Stats") | undefined>} */ (
						new Promise((resolve, reject) => {
							fixture.compiler.run((error, result) =>
								error ? reject(error) : resolve(result)
							);
						})
					);
				expect(
					/** @type {import("../../lib/stats/Stats")} */ (stats).hasErrors()
				).toBe(false);
				expect(reopened).toEqual(fixture.payload);
				await fixture.close();
				expect(fixture.shutdowns()).toBe(2);
			} finally {
				await fixture.cleanup();
			}
		});

		it("ignores a restore that resolves after closing begins", async () => {
			const fixture = await createLifecycle();
			try {
				const read = fixture.holdNextRead();
				const restoring = fixture.strategy.restore("cached-key", "etag");
				await read.started;
				const closing = fixture.close();
				await fixture.closeStarted;
				read.release();
				await expect(restoring).resolves.toBeUndefined();
				expect(fixture.packs).toHaveLength(1);
				expect(fixture.packs[0].requestsTimeout).toBeUndefined();
				fixture.releaseClose();
				await closing;
			} finally {
				await fixture.cleanup();
			}
		});
	});
});
