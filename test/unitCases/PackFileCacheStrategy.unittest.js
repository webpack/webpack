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
	});
});
