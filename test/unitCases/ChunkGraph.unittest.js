"use strict";

const Chunk = require("../../lib/graph/Chunk");
const ChunkGraph = require("../../lib/graph/ChunkGraph");
const Entrypoint = require("../../lib/graph/Entrypoint");
const Dependency = require("../../lib/graph/Dependency");
const { UsageState } = require("../../lib/graph/ExportsInfo");
const ModuleGraph = require("../../lib/graph/ModuleGraph");
const ModuleGraphConnection = require("../../lib/graph/ModuleGraphConnection");
const RawModule = require("../../lib/module/RawModule");

/** @import Module from "../../lib/module/Module.js" */
/** @import { RuntimeSpecMap } from "../../lib/util/runtime.js" */

// The build-level behaviour lives in `configCases/runtime/depend-on-diamond-chain`.
// Only the visit counts are here: a real build can show the cost as elapsed time
// but cannot count how often the traversal reaches an entrypoint.

/**
 * @param {string} name entrypoint name
 * @param {boolean=} hasRuntime whether the entrypoint chunk carries a runtime
 * @returns {Entrypoint} entrypoint with its own entrypoint chunk
 */
const createEntrypoint = (name, hasRuntime) => {
	const entrypoint = new Entrypoint(name);
	const chunk = new Chunk(name, false);
	if (hasRuntime) chunk.runtime = name;
	entrypoint.setEntrypointChunk(chunk);
	entrypoint.pushChunk(chunk);
	chunk.addGroup(entrypoint);
	return entrypoint;
};

/**
 * @param {Entrypoint} parent depended-on entrypoint
 * @param {Entrypoint} child dependent entrypoint
 * @returns {void}
 */
const dependOn = (parent, child) => {
	parent.addChild(child);
	child.addDependOn(parent);
};

/**
 * Counts how often the traversal reads an entrypoint's children.
 * @param {Entrypoint} entrypoint entrypoint to observe
 * @returns {{ get count(): number }} visit counter
 */
const countVisits = (entrypoint) => {
	let count = 0;
	const children = [...entrypoint.childrenIterable];
	Object.defineProperty(entrypoint, "childrenIterable", {
		get() {
			count++;
			return children;
		}
	});
	return {
		get count() {
			return count;
		}
	};
};

class TransitiveOnlyDependency extends Dependency {
	/**
	 * @returns {() => typeof ModuleGraphConnection.TRANSITIVE_ONLY} condition of the connection
	 */
	getCondition() {
		return () => ModuleGraphConnection.TRANSITIVE_ONLY;
	}
}

describe("ChunkGraph", () => {
	describe("getChunkRootModules", () => {
		it("walks a module reached by converging transitive-only paths once", () => {
			const moduleGraph = new ModuleGraph();
			const root = new RawModule("", "root");
			const leaf = new RawModule("", "leaf");
			// root -> 2 modules per level -> both modules of the next level -> leaf,
			// every connection but the last transitive-only: 2^18 paths reach leaf
			const levels = 18;
			/** @type {RawModule[]} */
			let previous = [root];
			const modules = [root, leaf];
			for (let level = 0; level < levels; level++) {
				const current = [
					new RawModule("", `${level}-a`),
					new RawModule("", `${level}-b`)
				];
				for (const from of previous) {
					for (const to of current) {
						moduleGraph.setResolvedModule(
							from,
							new TransitiveOnlyDependency(),
							to
						);
					}
				}
				modules.push(...current);
				previous = current;
			}
			for (const from of previous) {
				moduleGraph.setResolvedModule(from, new Dependency(), leaf);
			}
			let reads = 0;
			const getOutgoingConnections =
				moduleGraph.getOutgoingConnections.bind(moduleGraph);
			moduleGraph.getOutgoingConnections = (module) => {
				reads++;
				return getOutgoingConnections(module);
			};
			const chunkGraph = new ChunkGraph(moduleGraph, "xxhash64");
			const chunk = new Chunk("main", false);
			chunkGraph.connectChunkAndModule(chunk, root);
			chunkGraph.connectChunkAndModule(chunk, leaf);

			expect(chunkGraph.getChunkRootModules(chunk)).toEqual([root]);
			expect(reads).toBeLessThanOrEqual(modules.length);
		});
	});

	describe("getIntegratedChunksSize", () => {
		let sizeReads = 0;

		class SizedModule extends RawModule {
			/**
			 * @param {string} name module name
			 * @param {number} moduleSize size of the module
			 */
			constructor(name, moduleSize) {
				super("", name);
				this.moduleSize = moduleSize;
			}

			/**
			 * @returns {number} size of the module
			 */
			size() {
				sizeReads++;
				return this.moduleSize;
			}
		}

		/**
		 * @param {ChunkGraph} chunkGraph chunk graph
		 * @param {SizedModule[]} modules modules of the chunk
		 * @returns {Chunk} chunk with the modules
		 */
		const createChunk = (chunkGraph, modules) => {
			const chunk = new Chunk(undefined, false);
			for (const module of modules) {
				chunkGraph.connectChunkAndModule(chunk, module);
			}
			return chunk;
		};

		const options = { chunkOverhead: 5 };

		it("counts a module both chunks contain once", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "md4");
			const shared = new SizedModule("shared", 100);
			const a = createChunk(chunkGraph, [shared, new SizedModule("a", 10)]);
			const b = createChunk(chunkGraph, [
				new SizedModule("b1", 1),
				shared,
				new SizedModule("b2", 2)
			]);
			const empty = createChunk(chunkGraph, []);

			expect(chunkGraph.getIntegratedChunksSize(a, b, options)).toBe(118);
			expect(chunkGraph.getIntegratedChunksSize(b, a, options)).toBe(118);
			expect(chunkGraph.getIntegratedChunksSize(a, empty, options)).toBe(115);

			chunkGraph.connectChunkAndModule(a, new SizedModule("later", 1000));
			expect(chunkGraph.getIntegratedChunksSize(a, b, options)).toBe(1118);
		});

		it("reads the sizes of a large chunk's modules once for all small chunks", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "md4");
			/** @type {SizedModule[]} */
			const modules = [];
			for (let i = 0; i < 100; i++) modules.push(new SizedModule(`${i}`, i));
			const large = createChunk(chunkGraph, modules);

			sizeReads = 0;
			for (let i = 0; i < 100; i++) {
				const small = createChunk(chunkGraph, [
					new SizedModule(`small ${i}`, 1)
				]);
				expect(chunkGraph.getIntegratedChunksSize(large, small, options)).toBe(
					4956
				);
			}
			expect(sizeReads).toBe(200);
		});
	});

	describe("getRuntimeChunkDependentChunksIterable", () => {
		it("visits a shared dependent entrypoint only once", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const root = createEntrypoint("root", true);
			const left = createEntrypoint("left");
			const right = createEntrypoint("right");
			const shared = createEntrypoint("shared");

			dependOn(root, left);
			dependOn(root, right);
			dependOn(left, shared);
			dependOn(right, shared);

			const visits = countVisits(shared);

			const result = [
				...chunkGraph.getRuntimeChunkDependentChunksIterable(
					root.getEntrypointChunk()
				)
			];

			expect(visits.count).toBe(1);
			// deduplicating must not drop a chunk from the result
			expect(new Set(result)).toEqual(
				new Set([left.getEntrypointChunk(), right.getEntrypointChunk()])
			);
		});

		it("visits each entrypoint of a diamond chain once", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const root = createEntrypoint("root", true);
			// without deduplication every diamond doubles the work, so a chain of
			// `depth` diamonds costs 2 ** depth visits of the final entrypoint
			const depth = 8;
			let current = root;
			/** @type {Entrypoint[]} */
			const joins = [];
			for (let i = 0; i < depth; i++) {
				const left = createEntrypoint(`left${i}`);
				const right = createEntrypoint(`right${i}`);
				const join = createEntrypoint(`join${i}`);
				dependOn(current, left);
				dependOn(current, right);
				dependOn(left, join);
				dependOn(right, join);
				joins.push(join);
				current = join;
			}

			const visits = joins.map((join) => countVisits(join));

			chunkGraph.getRuntimeChunkDependentChunksIterable(
				root.getEntrypointChunk()
			);

			expect(visits.map((visit) => visit.count)).toEqual(
				Array.from({ length: depth }, () => 1)
			);
		});
	});

	describe("a module in no chunk", () => {
		// Most modules are in none once concatenation has absorbed them, so the
		// chunk set is built only where a chunk is added. Every reader has to
		// answer without one.
		it("answers every accessor without a chunk set", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "no-chunk");
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(0);
			expect([...chunkGraph.getModuleChunksIterable(module)]).toEqual([]);
			expect(chunkGraph.getModuleChunks(module)).toEqual([]);
			expect([
				...chunkGraph.getOrderedModuleChunksIterable(module, () => 0)
			]).toEqual([]);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual([]);
			expect(chunkGraph.isModuleInChunk(module, new Chunk("a", false))).toBe(
				false
			);
		});

		it("refuses to have the shared answer modified", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "frozen");
			// the iterable of a module in no chunk is an array
			const chunks = /** @type {Chunk[]} */ (
				chunkGraph.getModuleChunksIterable(module)
			);
			// Every module in no chunk is answered with this one array, so a caller
			// ignoring "do not modify" must not be able to reach the others.
			expect(() => chunks.push(new Chunk("a", false))).toThrow();
		});

		it("takes its chunks back when disconnected", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "connected");
			const chunk = new Chunk("a", false);
			chunkGraph.connectChunkAndModule(chunk, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(1);
			expect(chunkGraph.getModuleChunks(module)).toEqual([chunk]);
			chunkGraph.disconnectChunkAndModule(chunk, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(0);
			expect(chunkGraph.getModuleChunks(module)).toEqual([]);
		});

		it("can be disconnected although it holds no chunk set", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "never-connected");
			const chunk = new Chunk("a", false);
			// Nothing to delete from, which must not throw.
			chunkGraph.disconnectChunkAndModule(chunk, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(0);
		});

		it("grows into a set once a second chunk contains it", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "two-chunks");
			const first = new Chunk("a", false);
			first.runtime = "a";
			const second = new Chunk("b", false);
			second.runtime = "b";
			chunkGraph.connectChunkAndModule(first, module);
			// Connecting the same chunk twice must not grow anything.
			chunkGraph.connectChunkAndModule(first, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(1);
			chunkGraph.connectChunkAndModule(second, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(2);
			expect(chunkGraph.getModuleChunks(module)).toEqual([first, second]);
			expect([...chunkGraph.getModuleRuntimes(module)].sort()).toEqual([
				"a",
				"b"
			]);
			// Losing one leaves the set, which is not shrunk back to an array.
			chunkGraph.disconnectChunkAndModule(second, module);
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(1);
			expect(chunkGraph.getModuleChunks(module)).toEqual([first]);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual(["a"]);
		});

		it("reads the runtime of the one chunk it is in", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "one-runtime");
			const chunk = new Chunk("a", false);
			chunk.runtime = "a";
			chunkGraph.connectChunkAndModule(chunk, module);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual(["a"]);
			expect([...chunkGraph.getModuleChunksIterable(module)]).toEqual([chunk]);
			// This array is the membership itself, so modifying it would change the
			// graph without the chunk side hearing of it.
			expect(() =>
				chunkGraph.getModuleChunks(module).push(new Chunk("b", false))
			).toThrow();
		});

		it("forgets the runtime it cached when its chunk changes", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "moved");
			const first = new Chunk("a", false);
			first.runtime = "a";
			const second = new Chunk("b", false);
			second.runtime = "b";
			chunkGraph.connectChunkAndModule(first, module);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual(["a"]);
			// The record keeps this answer, so both transitions have to drop it.
			chunkGraph.disconnectChunkAndModule(first, module);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual([]);
			chunkGraph.connectChunkAndModule(second, module);
			expect([...chunkGraph.getModuleRuntimes(module)]).toEqual(["b"]);
			chunkGraph.connectChunkAndModule(first, module);
			expect([...chunkGraph.getModuleRuntimes(module)].sort()).toEqual([
				"a",
				"b"
			]);
		});

		it("takes a third chunk into the set it already has", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "three-chunks");
			const chunks = ["a", "b", "c"].map((name) => {
				const chunk = new Chunk(name, false);
				chunk.runtime = name;
				return chunk;
			});
			for (const chunk of chunks) {
				chunkGraph.connectChunkAndModule(chunk, module);
			}
			expect(chunkGraph.getNumberOfModuleChunks(module)).toBe(3);
			expect([...chunkGraph.getModuleRuntimes(module)].sort()).toEqual([
				"a",
				"b",
				"c"
			]);
		});

		it("lets go of a chunk that disconnects every module at once", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const first = new RawModule("", "first");
			const second = new RawModule("", "second");
			const chunk = new Chunk("a", false);
			chunkGraph.connectChunkAndModule(chunk, first);
			chunkGraph.connectChunkAndModule(chunk, second);
			chunkGraph.disconnectChunk(chunk);
			expect(chunkGraph.getNumberOfModuleChunks(first)).toBe(0);
			expect(chunkGraph.getNumberOfModuleChunks(second)).toBe(0);
			expect(chunkGraph.getNumberOfChunkModules(chunk)).toBe(0);
		});

		it("keeps the one chunk it has when another disconnects", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "other-chunk");
			const held = new Chunk("a", false);
			const other = new Chunk("b", false);
			chunkGraph.connectChunkAndModule(held, module);
			// Nothing of this module's is in the other chunk, so nothing changes.
			chunkGraph.disconnectChunkAndModule(other, module);
			expect(chunkGraph.getModuleChunks(module)).toEqual([held]);
		});

		it("orders one chunk without asking the comparer", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "ordered-one");
			const chunk = new Chunk("a", false);
			chunkGraph.connectChunkAndModule(chunk, module);
			let asked = 0;
			const ordered = [
				...chunkGraph.getOrderedModuleChunksIterable(module, () => {
					asked++;
					return 0;
				})
			];
			expect(ordered).toEqual([chunk]);
			expect(asked).toBe(0);
		});

		it("orders the chunks of a module in several", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const module = new RawModule("", "ordered-many");
			const first = new Chunk("a", false);
			const second = new Chunk("b", false);
			chunkGraph.connectChunkAndModule(second, module);
			chunkGraph.connectChunkAndModule(first, module);
			const byName = [
				...chunkGraph.getOrderedModuleChunksIterable(module, (a, b) =>
					/** @type {string} */ (a.name) < /** @type {string} */ (b.name)
						? -1
						: /** @type {string} */ (a.name) > /** @type {string} */ (b.name)
							? 1
							: 0
				)
			];
			expect(byName).toEqual([first, second]);
		});

		it("moves a replaced module's chunks onto one holding no set", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const oldModule = new RawModule("", "old");
			const newModule = new RawModule("", "new");
			const chunk = new Chunk("a", false);
			chunkGraph.connectChunkAndModule(chunk, oldModule);
			chunkGraph.replaceModule(oldModule, newModule);
			expect(chunkGraph.getModuleChunks(newModule)).toEqual([chunk]);
			expect(chunkGraph.getNumberOfModuleChunks(oldModule)).toBe(0);
			expect(chunkGraph.isModuleInChunk(newModule, chunk)).toBe(true);
		});

		it("forgets the runtimes of a module it replaced", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const oldModule = new RawModule("", "old-runtimes");
			const newModule = new RawModule("", "new-runtimes");
			const chunk = new Chunk("a", false);
			chunk.runtime = "a";
			chunkGraph.connectChunkAndModule(chunk, oldModule);
			// Reading it first is what leaves the answer on the record.
			expect([...chunkGraph.getModuleRuntimes(oldModule)]).toEqual(["a"]);
			chunkGraph.replaceModule(oldModule, newModule);
			expect([...chunkGraph.getModuleRuntimes(oldModule)]).toEqual([]);
			expect([...chunkGraph.getModuleRuntimes(newModule)]).toEqual(["a"]);
		});

		it("replaces a module that is in no chunk", () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			const oldModule = new RawModule("", "old-loose");
			const newModule = new RawModule("", "new-loose");
			chunkGraph.replaceModule(oldModule, newModule);
			expect(chunkGraph.getNumberOfModuleChunks(newModule)).toBe(0);
		});
	});

	describe("copying module hashes from the build before", () => {
		/**
		 * @returns {{ previous: ChunkGraph, current: ChunkGraph, module: RawModule }} two chunk graphs holding one module in a chunk of runtime "main"
		 */
		const createGraphs = () => {
			const moduleGraph = new ModuleGraph();
			const module = new RawModule("", "hashed");
			const chunk = new Chunk("main", false);
			chunk.runtime = "main";
			const previous = new ChunkGraph(moduleGraph, "xxhash64");
			const current = new ChunkGraph(moduleGraph, "xxhash64");
			previous.connectChunkAndModule(chunk, module);
			current.connectChunkAndModule(chunk, module);
			return { previous, current, module };
		};

		it("copies the hash of each runtime of the module", () => {
			const { previous, current, module } = createGraphs();
			previous.setModuleHashes(module, "main", "abcdef", "abc");
			expect(current._copyModuleHashes(previous, module, "XXXXXX")).toBe(true);
			expect(current.getModuleHash(module, "main")).toBe("abcdef");
			expect(current.getRenderedModuleHash(module, "main")).toBe("abc");
		});

		it("copies nothing where the build before hashed no runtime of the module", () => {
			const { previous, current, module } = createGraphs();
			expect(current._copyModuleHashes(previous, module, "XXXXXX")).toBe(false);
			previous.setModuleHashes(module, "other", "abcdef", "abc");
			expect(current._copyModuleHashes(previous, module, "XXXXXX")).toBe(false);
			expect(current.hasModuleHashes(module, "main")).toBeFalsy();
		});

		it("copies no hash whose hashing failed, so hashing again reports the error", () => {
			const { previous, current, module } = createGraphs();
			previous.setModuleHashes(module, "main", "XXXXXX", "XXXX");
			expect(current._copyModuleHashes(previous, module, "XXXXXX")).toBe(false);
			expect(current.hasModuleHashes(module, "main")).toBeFalsy();
		});

		it("shares the hashes where no hashing failed in the build before", () => {
			const { previous, current, module } = createGraphs();
			previous.setModuleHashes(module, "main", "abcdef", "abc");
			expect(current._copyModuleHashes(previous, module, undefined)).toBe(true);
			expect(current.getModuleHash(module, "main")).toBe("abcdef");
			expect(current.getRenderedModuleHash(module, "main")).toBe("abc");
		});

		it("shares nothing where the build before hashed another runtime", () => {
			const { previous, current, module } = createGraphs();
			previous.setModuleHashes(module, "other", "abcdef", "abc");
			expect(current._copyModuleHashes(previous, module, undefined)).toBe(
				false
			);
			expect(current.hasModuleHashes(module, "main")).toBeFalsy();
		});

		it("copies shared hashes before writing to them, leaving the build before as it was", () => {
			const { previous, current, module } = createGraphs();
			previous.setModuleHashes(module, "main", "abcdef", "abc");
			current._copyModuleHashes(previous, module, undefined);
			current.setModuleHashes(module, "other", "123456", "123");
			current.setModuleHashes(module, "main", "fedcba", "fed");
			expect(current.getModuleHash(module, "other")).toBe("123456");
			expect(current.getModuleHash(module, "main")).toBe("fedcba");
			expect(previous.hasModuleHashes(module, "other")).toBeFalsy();
			expect(previous.getModuleHash(module, "main")).toBe("abcdef");
			previous.setModuleHashes(module, "main", "aaaaaa", "aaa");
			expect(current.getModuleHash(module, "main")).toBe("fedcba");
		});
	});

	describe("keeping a module's graph hashes from the build before", () => {
		/**
		 * @typedef {object} GraphsOptions
		 * @property {ModuleGraph=} sharedModuleGraph a module graph both builds use
		 * @property {string[]=} previousSourceTypes source types the build before overwrote
		 * @property {string[]=} currentSourceTypes source types this build overwrites
		 * @property {string=} previousHashFunction the hash function of the build before
		 * @property {boolean=} differentLaterUsage whether one fresh runtime has different usage
		 * @property {boolean=} multipleRuntimes whether the previous map starts with two runtimes
		 */

		/**
		 * @param {GraphsOptions=} options options
		 * @returns {{ previous: ChunkGraph, current: ChunkGraph, module: RawModule, moduleGraph: ModuleGraph }} two builds of one module that hashed its graph in the first
		 */
		const createGraphs = (options = {}) => {
			const { sharedModuleGraph } = options;
			const module = new RawModule("", "kept");
			const chunk = new Chunk("main", false);
			chunk.runtime = "main";
			const moduleGraph = sharedModuleGraph || new ModuleGraph();
			const previous = new ChunkGraph(
				sharedModuleGraph || new ModuleGraph(),
				options.previousHashFunction || "xxhash64"
			);
			const current = new ChunkGraph(moduleGraph, "xxhash64");
			for (const [
				chunkGraph,
				sourceTypes
			] of /** @type {[ChunkGraph, string[] | undefined][]} */ ([
				[previous, options.previousSourceTypes],
				[current, options.currentSourceTypes]
			])) {
				chunkGraph.connectChunkAndModule(chunk, module);
				chunkGraph.setModuleId(module, 1);
				chunkGraph._recordModuleExportsTypes(module);
				if (options.differentLaterUsage) {
					const exportsInfo = chunkGraph.moduleGraph.getExportsInfo(module);
					exportsInfo.setHasUseInfo();
					const info = exportsInfo.getExportInfo("a");
					info.provided = true;
					info.setUsed(UsageState.Used, "main");
					if (chunkGraph === current) {
						info.setUsed(UsageState.Used, "later");
					}
				}
				if (sourceTypes !== undefined) {
					chunkGraph.setChunkModuleSourceTypes(
						chunk,
						module,
						new Set(sourceTypes)
					);
				}
			}
			previous.getModuleGraphHash(module, "main");
			if (options.multipleRuntimes) {
				previous.getModuleGraphHash(module, "another");
			}
			return { previous, current, module, moduleGraph };
		};

		/**
		 * @param {GraphsOptions=} options options
		 * @returns {boolean} whether the build keeps the module's graph hashes, checked against a fresh hash when it does
		 */
		const keeps = (options) => {
			const { previous, current, module } = createGraphs(options);
			const fresh = current.getModuleGraphHash(module, "main", false);
			const kept = current._copySameModuleGraphHashes(
				previous,
				module,
				new Map()
			);
			if (kept) {
				expect(previous.getModuleGraphHash(module, "main", false)).toBe(fresh);
			}
			return kept;
		};

		it("keeps them when what they read is the same", () => {
			expect(keeps()).toBe(true);
		});

		it("restores the graph hashes with connections a copy replaced", () => {
			const { previous, current, module } = createGraphs();
			current.getModuleGraphHash(module, "main");
			/** @type {Map<Module, RuntimeSpecMap<string, string>>} */
			const replaced = new Map();
			expect(
				current._copySameModuleGraphHashes(previous, module, replaced)
			).toBe(true);
			const own = /** @type {RuntimeSpecMap<string, string>} */ (
				replaced.get(module)
			);
			own.set("main", "own");
			expect(current.getModuleGraphHash(module, "main")).toBe(
				previous.getModuleGraphHash(module, "main")
			);
			current._restoreModuleGraphHashesWithConnections(module, replaced);
			expect(current.getModuleGraphHash(module, "main")).toBe("own");
		});

		it.each([
			[false, false],
			[false, true],
			[true, false],
			[true, true]
		])(
			"isolates newly queried runtimes (multiple cached: %s, current first: %s)",
			(multipleRuntimes, currentFirst) => {
				const options = { differentLaterUsage: true, multipleRuntimes };
				const fresh = createGraphs(options);
				const { previous, current, module } = createGraphs(options);
				const previousExpected = fresh.previous.getModuleGraphHash(
					fresh.module,
					"later",
					false
				);
				const currentExpected = fresh.current.getModuleGraphHash(
					fresh.module,
					"later",
					false
				);
				expect(previousExpected).not.toBe(currentExpected);
				expect(
					current._copySameModuleGraphHashes(previous, module, new Map())
				).toBe(true);
				const updateHash = jest.spyOn(
					current.moduleGraph.getExportsInfo(module),
					"updateHash"
				);
				expect(current.getModuleGraphHash(module, "main", false)).toBe(
					previous.getModuleGraphHash(module, "main", false)
				);
				if (multipleRuntimes) {
					expect(current.getModuleGraphHash(module, "another", false)).toBe(
						previous.getModuleGraphHash(module, "another", false)
					);
				}
				expect(updateHash).not.toHaveBeenCalled();
				const first = currentFirst ? current : previous;
				const second = currentFirst ? previous : current;
				expect(first.getModuleGraphHash(module, "later", false)).toBe(
					currentFirst ? currentExpected : previousExpected
				);
				expect(second.getModuleGraphHash(module, "later", false)).toBe(
					currentFirst ? previousExpected : currentExpected
				);
				expect(current.getModuleGraphHash(module, "later", false)).toBe(
					currentExpected
				);
				expect(updateHash).toHaveBeenCalledTimes(1);
			}
		);

		it("keeps none when an export changed", () => {
			const { previous, current, module, moduleGraph } = createGraphs();
			moduleGraph.getExportsInfo(module).getExportInfo("a").provided = true;
			expect(
				current._copySameModuleGraphHashes(previous, module, new Map())
			).toBe(false);
		});

		it("keeps none for an exports info both builds share, which may have changed since", () => {
			expect(keeps({ sharedModuleGraph: new ModuleGraph() })).toBe(false);
		});

		it("keeps none made with another hash function", () => {
			expect(keeps({ previousHashFunction: "md4" })).toBe(false);
		});

		it("keeps none when the id changed", () => {
			const { previous, current, module } = createGraphs();
			current.setModuleId(module, 2);
			expect(
				current._copySameModuleGraphHashes(previous, module, new Map())
			).toBe(false);
		});

		it("keeps none when the module became async", () => {
			const { previous, current, module, moduleGraph } = createGraphs();
			moduleGraph.setAsync(module);
			expect(
				current._copySameModuleGraphHashes(previous, module, new Map())
			).toBe(false);
		});

		it("compares overwritten source types in order", () => {
			expect(keeps({ currentSourceTypes: ["javascript"] })).toBe(false);
			expect(keeps({ previousSourceTypes: ["javascript"] })).toBe(false);
			expect(
				keeps({
					previousSourceTypes: ["javascript"],
					currentSourceTypes: ["javascript"]
				})
			).toBe(true);
			expect(
				keeps({
					previousSourceTypes: ["javascript", "css"],
					currentSourceTypes: ["javascript"]
				})
			).toBe(false);
			expect(
				keeps({
					previousSourceTypes: ["javascript", "css"],
					currentSourceTypes: ["css", "javascript"]
				})
			).toBe(false);
		});
	});
});
