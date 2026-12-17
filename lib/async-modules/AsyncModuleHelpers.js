/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const isDependencyKind = require("../graph/isDependencyKind");
const memoize = require("../util/memoize");

const getDeferredCycleHelpers = memoize(() =>
	require("../runtime/MakeDeferredNamespaceObjectRuntime")
);

/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import Module from "../module/Module.js" */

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
 * Gets the other members of the import cycle an async module belongs to, when the importer is outside that cycle.
 * The spec makes such an importer wait for the whole cycle, and no member finishes after the module the cycle was entered from.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} importer the importing module
 * @param {Module} module the imported async module
 * @returns {Modules | null} the other cycle members, or null when there is nothing more to wait for
 */
const getAsyncCyclePeers = (moduleGraph, importer, module) => {
	const peers = getDeferredCycleHelpers().getDeferredCycleModules(
		moduleGraph,
		module
	);
	if (peers === null || peers.has(importer)) return null;
	if (hasDeferredCycleEdge(moduleGraph, module, peers)) return null;
	return peers;
};

module.exports.getAsyncCyclePeers = getAsyncCyclePeers;
module.exports.getOutgoingAsyncModules = getOutgoingAsyncModules;
