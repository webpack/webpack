/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const { compareModulesByIdentifier } = require("../util/comparators");
const createHash = require("../util/createHash");
const { toJsStringLiteral } = require("../util/identifier");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/** @import { ModuleId } from "../graph/ChunkGraph.js" */
/** @import { OutputNormalized } from "../../declarations/WebpackOptions.js" */
/** @import Chunk, { ChunkId } from "../graph/Chunk.js" */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

/** @type {WeakMap<Compilation, Map<Chunk, string>>} */
const versionsByCompilation = new WeakMap();

/**
 * The last version computed from an ordered module list, with the id and hash each
 * module had then: while they all stay the same, so does the version.
 * @typedef {object} VersionEntry
 * @property {OutputNormalized["hashFunction"]} hashFunction the hash function it was hashed with
 * @property {OutputNormalized["hashSalt"]} hashSalt the salt it was hashed with
 * @property {OutputNormalized["hashDigest"]} hashDigest the digest it was hashed to
 * @property {OutputNormalized["hashDigestLength"]} hashDigestLength the length it was cut to
 * @property {(ModuleId | null)[]} ids the module ids
 * @property {string[]} hashes the module hashes
 * @property {string} version the version
 */

/** @type {WeakMap<Module[], VersionEntry>} */
const lastVersions = new WeakMap();

/**
 * Each chunk's JavaScript modules ordered by identifier in a compilation.
 * @typedef {Map<ChunkId, Module[]>} ModuleOrders
 */

/** @type {WeakMap<Compilation, { previous: ModuleOrders | undefined, current: ModuleOrders }>} */
const moduleOrdersByCompilation = new WeakMap();

/**
 * The orders of each compiler's latest compilation, read by the next one.
 * @type {WeakMap<Compiler, ModuleOrders>}
 */
const lastModuleOrders = new WeakMap();

/**
 * Returns a chunk's JavaScript modules ordered by identifier, reusing the previous
 * build's order while the chunk holds the same module objects.
 * @param {Compilation} compilation the compilation
 * @param {Chunk} chunk the chunk
 * @returns {Module[]} the ordered modules
 */
const getOrderedModules = (compilation, chunk) => {
	const { chunkGraph, compiler } = compilation;
	const modules =
		/** @type {Set<Module> | undefined} */
		(chunkGraph.getChunkModulesIterableBySourceType(chunk, "javascript"));
	if (modules === undefined) return [];
	// Only versioned chunks, which have an id, are asked for.
	const chunkId = /** @type {ChunkId} */ (chunk.id);
	let orders = moduleOrdersByCompilation.get(compilation);
	if (orders === undefined) {
		// Only the latest build's orders are kept, so a gone chunk or module isn't.
		/** @type {{ previous: ModuleOrders | undefined, current: ModuleOrders }} */
		const created = {
			previous: lastModuleOrders.get(compiler),
			current: new Map()
		};
		orders = created;
		moduleOrdersByCompilation.set(compilation, created);
		lastModuleOrders.set(compiler, created.current);
		// The sealed compilation stays open until the next build: free the build before
		compilation.hooks.afterSeal.tap(
			"HotModuleReplacementChunkVersionsRuntimeModule",
			() => {
				created.previous = undefined;
			}
		);
	}
	const previous =
		orders.previous !== undefined ? orders.previous.get(chunkId) : undefined;
	// An identifier names one module per build, so the same module objects sort the same.
	if (previous !== undefined && previous.length === modules.size) {
		let same = true;
		for (const module of previous) {
			if (!modules.has(module)) {
				same = false;
				break;
			}
		}
		if (same) {
			orders.current.set(chunkId, previous);
			return previous;
		}
	}
	const ordered = [
		.../** @type {Iterable<Module>} */ (
			chunkGraph.getOrderedChunkModulesIterableBySourceType(
				chunk,
				"javascript",
				compareModulesByIdentifier
			)
		)
	];
	orders.current.set(chunkId, ordered);
	return ordered;
};

/**
 * Tells the HMR runtime which build each async chunk belongs to, so a chunk file a newer
 * build overwrote is held until the updates leading to it are applied.
 */
class HotModuleReplacementChunkVersionsRuntimeModule extends RuntimeModule {
	constructor() {
		super("hot module replacement chunk versions");
	}

	/**
	 * Whether a chunk's file states its version: a chunk some runtime loads through `import()`,
	 * even one that is initial for another entry.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true when the chunk is versioned
	 */
	static isVersioned(compilation, chunk) {
		if (
			chunk.hasRuntime() ||
			chunk.id === null ||
			compilation.chunkGraph.getChunkModulesIterableBySourceType(
				chunk,
				"javascript"
			) === undefined
		) {
			return false;
		}
		for (const chunkGroup of chunk.groupsIterable) {
			if (!chunkGroup.isInitial()) return true;
		}
		return false;
	}

	/**
	 * The version of a chunk: what its JavaScript modules are in this build.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @returns {string} the version
	 */
	static getVersion(compilation, chunk) {
		// Every runtime that can load the chunk and the chunk itself ask for it.
		let versions = versionsByCompilation.get(compilation);
		if (versions === undefined) {
			versions = new Map();
			versionsByCompilation.set(compilation, versions);
		}
		const cached = versions.get(chunk);
		if (cached !== undefined) return cached;
		const { chunkGraph } = compilation;
		const outputOptions = compilation.options.output;
		const modules = getOrderedModules(compilation, chunk);
		let last = lastVersions.get(modules);
		// a plugin may change the output options in place between rebuilds
		if (
			last !== undefined &&
			(last.hashFunction !== outputOptions.hashFunction ||
				last.hashSalt !== outputOptions.hashSalt ||
				last.hashDigest !== outputOptions.hashDigest ||
				last.hashDigestLength !== outputOptions.hashDigestLength)
		) {
			last = undefined;
		}
		/** @type {(ModuleId | null)[]} */
		const ids = [];
		/** @type {string[]} */
		const hashes = [];
		for (let i = 0; i < modules.length; i++) {
			const id = chunkGraph.getModuleId(modules[i]);
			const moduleHash = chunkGraph.getModuleHash(modules[i], chunk.runtime);
			if (
				last !== undefined &&
				(id !== last.ids[i] || moduleHash !== last.hashes[i])
			) {
				last = undefined;
			}
			ids.push(id);
			hashes.push(moduleHash);
		}
		if (last !== undefined) {
			versions.set(chunk, last.version);
			return last.version;
		}
		const hash = createHash(outputOptions.hashFunction);
		if (outputOptions.hashSalt) hash.update(outputOptions.hashSalt);
		for (let i = 0; i < ids.length; i++) {
			hash.update(`${ids[i]}|${hashes[i]}|`);
		}
		const version = /** @type {string} */ (
			hash.digest(outputOptions.hashDigest)
		).slice(0, outputOptions.hashDigestLength);
		lastVersions.set(modules, {
			hashFunction: outputOptions.hashFunction,
			hashSalt: outputOptions.hashSalt,
			hashDigest: outputOptions.hashDigest,
			hashDigestLength: outputOptions.hashDigestLength,
			ids,
			hashes,
			version
		});
		versions.set(chunk, version);
		return version;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<HotModuleReplacementChunkVersionsRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		/** @type {Record<ChunkId, string>} */
		const versions = Object.create(null);
		for (const chunk of this.chunk.getAllAsyncChunks()) {
			if (
				!HotModuleReplacementChunkVersionsRuntimeModule.isVersioned(
					compilation,
					chunk
				)
			) {
				continue;
			}
			versions[/** @type {ChunkId} */ (chunk.id)] =
				HotModuleReplacementChunkVersionsRuntimeModule.getVersion(
					compilation,
					chunk
				);
		}
		// A hot update re-runs this module, so the runtime then expects the new versions.
		// No prototype, so a chunk id like `toString` reads no inherited member; a
		// literal can't also hold a `__proto__` key, which then sets the prototype.
		const entries = toJsStringLiteral(versions).slice(1, -1);
		return `${RuntimeGlobals.hmrChunkVersions} = { ${
			"__proto__" in versions
				? entries
				: `__proto__: null${entries && `, ${entries}`}`
		} };`;
	}
}

module.exports = HotModuleReplacementChunkVersionsRuntimeModule;
