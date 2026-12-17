/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const isDependencyKind = require("../graph/isDependencyKind");
const memoize = require("../util/memoize");
const { getRuntimeKey } = require("../util/runtime");

const getDeferredCycleHelpers = memoize(() =>
	require("../runtime/MakeDeferredNamespaceObjectRuntime")
);

/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import ModuleGraphConnection from "../graph/ModuleGraphConnection.js" */
/** @import Module from "../module/Module.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

/** @typedef {Set<Module>} Modules */

/**
 * Gets outgoing async modules.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} module module
 * @returns {Modules} set of modules
 */
const getOutgoingAsyncModules = (moduleGraph, module) => {
	/** @type {Modules} */
	const set = new Set();
	/** @type {Modules} */
	const seen = new Set();
	(function g(module) {
		if (!moduleGraph.isAsync(module) || seen.has(module)) return;
		seen.add(module);
		if (module.buildMeta && module.buildMeta.async) {
			set.add(module);
		} else {
			const outgoingConnectionMap =
				moduleGraph.getOutgoingConnectionsByModule(module);
			if (outgoingConnectionMap) {
				// Walk the imports in source order: the spec gathers these from
				// `[[RequestedModules]]`, and their evaluation order is observable.
				for (const dependency of module.dependencies) {
					if (
						!isDependencyKind(dependency, "esm-import") &&
						!isDependencyKind(dependency, "provided")
					) {
						continue;
					}
					const referenced = moduleGraph.getModule(dependency);
					if (!referenced || seen.has(referenced)) continue;
					const connections = outgoingConnectionMap.get(referenced);
					if (
						connections &&
						connections.some(
							(c) =>
								c.dependency !== null &&
								(isDependencyKind(c.dependency, "esm-import") ||
									isDependencyKind(c.dependency, "provided")) &&
								c.isTargetActive(undefined)
						)
					) {
						g(referenced);
					}
				}
			}
		}
	})(module);
	return set;
};

/** @type {WeakMap<Modules, boolean>} */
const deferredCycleCache = new WeakMap();

/**
 * Checks whether a cycle member imports another member with `import defer`.
 * Such an edge does not evaluate its target, so the cycle is not evaluated as one unit.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} module a cycle member
 * @param {Modules} peers the other cycle members
 * @returns {boolean} true when a member defers another member
 */
const hasDeferredCycleEdge = (moduleGraph, module, peers) => {
	const cached = deferredCycleCache.get(peers);
	if (cached !== undefined) return cached;
	let result = false;
	for (const member of [module, ...peers]) {
		for (const dependency of member.dependencies) {
			if (
				isDependencyKind(dependency, "esm-import") &&
				ImportPhaseUtils.isDefer(dependency.phase)
			) {
				const target = moduleGraph.getModule(dependency);
				if (target === module || (target !== null && peers.has(target))) {
					result = true;
					break;
				}
			}
		}
		if (result) break;
	}
	deferredCycleCache.set(peers, result);
	return result;
};

/**
 * Gets the import cycle an async module belongs to, when an importer has to wait for all of it.
 * An importer of itself is inside the cycle, and a deferred edge splits the cycle, so neither waits.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} importer the importing module
 * @param {Module} module the imported async module
 * @returns {Modules | null} the other cycle members in every runtime, or null when there is nothing more to wait for
 */
const getAsyncCycle = (moduleGraph, importer, module) => {
	if (importer === module) return null;
	const peers = getDeferredCycleHelpers().getDeferredCycleModules(
		moduleGraph,
		module
	);
	if (peers === null || hasDeferredCycleEdge(moduleGraph, module, peers)) {
		return null;
	}
	return peers;
};

/** @type {WeakMap<Modules, Map<string, Modules>>} */
const runtimePeersCache = new WeakMap();

/**
 * Gets the other members of the import cycle an async module belongs to in one runtime, when the importer is outside that cycle.
 * The spec makes such an importer wait for the whole cycle, and no member finishes after the module the cycle was entered from.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} importer the importing module
 * @param {Module} module the imported async module
 * @param {Modules} peers the cycle from `getAsyncCycle`
 * @param {RuntimeSpec} runtime one runtime the importer runs in
 * @returns {Modules | null} the other cycle members, or null when there is nothing more to wait for
 */
const getAsyncCyclePeers = (moduleGraph, importer, module, peers, runtime) => {
	let byRuntime = runtimePeersCache.get(peers);
	if (byRuntime === undefined) {
		byRuntime = new Map();
		runtimePeersCache.set(peers, byRuntime);
	}
	const key = getRuntimeKey(runtime);
	let reached = byRuntime.get(key);
	if (reached === undefined) {
		// The cycle spans every runtime, but only members reached through imports
		// active in this one are loaded with `module`, and they hold its cycle here.
		reached = new Set();
		/** @type {Module[]} */
		const queue = [module];
		for (let i = 0; i < queue.length; i++) {
			// every queued module is a cycle member, so it imports at least one module
			const connections =
				/** @type {ReadonlyMap<Module | undefined, ReadonlyArray<ModuleGraphConnection>>} */
				(moduleGraph.getOutgoingConnectionsByModule(queue[i]));
			for (const [target, targetConnections] of connections) {
				if (!target || target === module || reached.has(target)) continue;
				if (!peers.has(target)) continue;
				if (
					targetConnections.some(
						(connection) =>
							connection.dependency !== null &&
							isDependencyKind(connection.dependency, "esm-import") &&
							connection.isTargetActive(runtime)
					)
				) {
					reached.add(target);
					queue.push(target);
				}
			}
		}
		byRuntime.set(key, reached);
	}
	// An importer `module` reaches here imports it back, so it is in the cycle.
	if (reached.size === 0 || reached.has(importer)) return null;
	return reached;
};

/**
 * Keys the ids an async module's cycle waits depend on: the members of each cycle it imports and the ids of its runtimes.
 * Its imports reach these members only transitively, so a cached module checks this key to regenerate when one of them changes.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {ChunkGraph} chunkGraph chunk graph
 * @param {Module} module the importing module
 * @param {Iterable<RuntimeSpec>} runtimes the module's runtimes, in a stable order
 * @returns {string | undefined} the key, or undefined when the module waits for no cycle
 */
const getAsyncCycleKey = (moduleGraph, chunkGraph, module, runtimes) => {
	if (!moduleGraph.isAsync(module)) return;
	const outgoing = moduleGraph.getOutgoingConnectionsByModule(module);
	if (outgoing === undefined) return;
	/** @type {string | undefined} */
	let key;
	for (const target of outgoing.keys()) {
		if (!target || !moduleGraph.isAsync(target)) continue;
		const cycle = getAsyncCycle(moduleGraph, module, target);
		if (cycle === null) continue;
		key = `${key === undefined ? "" : key}${chunkGraph.getModuleId(target)}:`;
		for (const peer of cycle) key += `${chunkGraph.getModuleId(peer)},`;
	}
	if (key === undefined) return;
	let result = key;
	for (const runtime of runtimes) {
		if (runtime === undefined) continue;
		if (typeof runtime === "string") {
			result += `|${chunkGraph.getRuntimeId(runtime)}`;
			continue;
		}
		runtime.sort();
		for (const name of runtime) result += `|${chunkGraph.getRuntimeId(name)}`;
	}
	return result;
};

module.exports.getAsyncCycle = getAsyncCycle;
module.exports.getAsyncCycleKey = getAsyncCycleKey;
module.exports.getAsyncCyclePeers = getAsyncCyclePeers;
module.exports.getOutgoingAsyncModules = getOutgoingAsyncModules;
