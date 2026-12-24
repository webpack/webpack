/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { ConcatSource } = require("webpack-sources");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const isDependencyKind = require("../graph/isDependencyKind");
const { JAVASCRIPT_TYPE } = require("../module/ModuleSourceTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const StringXor = require("../util/StringXor");
const JavascriptModulesPlugin = require("./JavascriptModulesPlugin");

/** @import { Source } from "webpack-sources" */
/** @import Compiler from "../Compiler.js" */
/** @import Compilation from "../Compilation.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

const PLUGIN_NAME = "AcyclicModuleAnnotationPlugin";

// Read by webpack's JavaScript minifier, which never prints it.
const ANNOTATION = "/*#__ACYCLIC_MODULE__*/\n";

/**
 * Finds the modules nothing can re-enter while they evaluate: in no import
 * cycle, and loaded only by static, non-deferred ESM imports, `import()` or startup.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Iterable<Module>} modules every module of the compilation
 * @returns {WeakSet<Module>} those modules
 */
const findAcyclicModules = (moduleGraph, modules) => {
	// Tarjan's strongly connected components, iterative: by module its
	// visit index, and its lowest reachable index while on the stack.
	/** @type {Map<Module, number>} */
	const indexes = new Map();
	/** @type {Map<Module, number>} */
	const lows = new Map();
	/** @type {Module[]} */
	const stack = [];
	/** @type {Set<Module>} */
	const onStack = new Set();
	/** @type {WeakSet<Module>} */
	const acyclic = new WeakSet();
	/**
	 * @param {Module} module a module
	 * @returns {Module[]} the modules it connects to, inactive connections included
	 */
	const targetsOf = (module) => {
		/** @type {Module[]} */
		const targets = [];
		for (const connection of moduleGraph.getOutgoingConnections(module)) {
			if (connection.module) targets.push(connection.module);
		}
		return targets;
	};
	/**
	 * @param {Module} module a module
	 * @returns {boolean} whether every connection to it loads it before its importer runs, or after it ran
	 */
	const loadedFirst = (module) => {
		for (const connection of moduleGraph.getIncomingConnections(module)) {
			if (connection.originModule === null) continue;
			const { dependency } = connection;
			if (dependency === null) return false;
			const block = moduleGraph.getParentBlock(dependency);
			if (block !== undefined && block.isAsyncBlock()) continue;
			if (
				!isDependencyKind(dependency, "esm-import") ||
				ImportPhaseUtils.isDefer(dependency.phase)
			) {
				return false;
			}
		}
		return true;
	};
	for (const root of modules) {
		if (indexes.has(root)) continue;
		/** @type {[Module, Module[], number][]} */
		const frames = [[root, targetsOf(root), 0]];
		indexes.set(root, indexes.size);
		lows.set(root, indexes.size - 1);
		stack.push(root);
		onStack.add(root);
		while (frames.length > 0) {
			const frame = frames[frames.length - 1];
			const [module, targets] = frame;
			if (frame[2] < targets.length) {
				const target = targets[frame[2]++];
				if (!indexes.has(target)) {
					indexes.set(target, indexes.size);
					lows.set(target, indexes.size - 1);
					stack.push(target);
					onStack.add(target);
					frames.push([target, targetsOf(target), 0]);
				} else if (onStack.has(target)) {
					lows.set(
						module,
						Math.min(
							/** @type {number} */ (lows.get(module)),
							/** @type {number} */ (indexes.get(target))
						)
					);
				}
				continue;
			}
			frames.pop();
			const low = /** @type {number} */ (lows.get(module));
			if (frames.length > 0) {
				const parent = frames[frames.length - 1][0];
				lows.set(
					parent,
					Math.min(/** @type {number} */ (lows.get(parent)), low)
				);
			}
			if (low !== indexes.get(module)) continue;
			// The root of a component: alone, without a self-import, it is in no cycle.
			let size = 0;
			/** @type {Module} */
			let popped;
			do {
				popped = /** @type {Module} */ (stack.pop());
				onStack.delete(popped);
				size++;
			} while (popped !== module);
			if (size === 1 && !targets.includes(module) && loadedFirst(module)) {
				acyclic.add(module);
			}
		}
	}
	return acyclic;
};

/**
 * @param {Compilation} compilation the compilation
 * @returns {boolean} whether a module reads the module cache or factories, which reach a module record by id
 */
const anyReadsModuleRecords = (compilation) => {
	const { chunkGraph } = compilation;
	for (const module of compilation.modules) {
		for (const runtime of chunkGraph.getModuleRuntimes(module)) {
			const requirements = chunkGraph.getModuleRuntimeRequirements(
				module,
				runtime
			);
			if (
				requirements.has(RuntimeGlobals.moduleCache) ||
				requirements.has(RuntimeGlobals.moduleFactories)
			) {
				return true;
			}
		}
	}
	return false;
};

class AcyclicModuleAnnotationPlugin {
	constructor() {
		/** @type {WeakMap<Source, Source>} by module content, the same content marked */
		this._marked = new WeakMap();
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const { moduleGraph } = compilation;
			/** @type {WeakSet<Module>} */
			let acyclic = new WeakSet();
			compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
				acyclic = findAcyclicModules(moduleGraph, modules);
			});
			/** @type {boolean | undefined} */
			let readsModuleRecords;
			/** @type {WeakMap<Module, boolean>} by concatenated module, whether each module it holds is acyclic */
			const concatenated = new WeakMap();
			/**
			 * Without `output.strictModuleErrorHandling`, a module that threw stays cached, and a later
			 * import gets its partial exports; their functions may then read constants as set, which ESM would rethrow for.
			 * @param {Module} module a module rendered as a function
			 * @param {RuntimeSpec} runtime the runtime it renders for
			 * @returns {boolean} whether nothing can read its exports before its function returns
			 */
			const isMarked = (module, runtime) => {
				const requirements =
					compilation.chunkGraph.getModuleRuntimeRequirements(module, runtime);
				// Each hands its own module record, and so its exports, to its code.
				if (
					requirements.has(RuntimeGlobals.module) ||
					requirements.has(RuntimeGlobals.moduleId) ||
					requirements.has(RuntimeGlobals.thisAsExports)
				) {
					return false;
				}
				/** @type {boolean | undefined} */
				let marked;
				if (module.is("concatenated")) {
					marked = concatenated.get(module);
					if (marked === undefined) {
						const inner = acyclic;
						marked = module.modules.every((each) => inner.has(each));
						concatenated.set(module, marked);
					}
				} else {
					marked = acyclic.has(module);
				}
				if (!marked) return false;
				if (readsModuleRecords === undefined) {
					readsModuleRecords = anyReadsModuleRecords(compilation);
				}
				return !readsModuleRecords;
			};
			const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);
			hooks.renderModuleContent.tap(
				{ name: PLUGIN_NAME, stage: 1000 },
				(source, module, { factory, chunk }) => {
					if (!factory || !isMarked(module, chunk.runtime)) return source;
					let marked = this._marked.get(source);
					if (marked === undefined) {
						marked = new ConcatSource(ANNOTATION, source);
						this._marked.set(source, marked);
					}
					return marked;
				}
			);
			hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash, { chunkGraph }) => {
				const modules = chunkGraph.getChunkModulesIterableBySourceType(
					chunk,
					JAVASCRIPT_TYPE
				);
				if (modules === undefined) return;
				const xor = new StringXor();
				for (const module of modules) {
					if (isMarked(module, chunk.runtime)) {
						xor.add(`${chunkGraph.getModuleId(module)}`);
					}
				}
				xor.updateHash(hash);
			});
		});
	}
}

module.exports = AcyclicModuleAnnotationPlugin;
