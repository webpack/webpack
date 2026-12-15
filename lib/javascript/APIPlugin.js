/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConstDependency = require("../dependencies/core/ConstDependency");
const ModuleInitFragmentDependency = require("../dependencies/core/ModuleInitFragmentDependency");
const RuntimeRequirementsDependency = require("../dependencies/core/RuntimeRequirementsDependency");
const WebpackError = require("../errors/WebpackError");
const BasicEvaluatedExpression = require("../javascript/BasicEvaluatedExpression");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	evaluateToString,
	toConstantDependency
} = require("../javascript/JavascriptParserHelpers");
const { Field, NodeType } = require("../javascript/syntax").parser;
const {
	JAVASCRIPT_MODULE_TYPE_AUTO,
	JAVASCRIPT_MODULE_TYPE_DYNAMIC,
	JAVASCRIPT_MODULE_TYPE_ESM
} = require("../module/ModuleTypeConstants");
const ChunkNameRuntimeModule = require("../runtime/ChunkNameRuntimeModule");
const GetFullHashRuntimeModule = require("../runtime/GetFullHashRuntimeModule");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const memoize = require("../util/memoize");
const { forEachRuntime } = require("../util/runtime");

const getConcatenatedModule = memoize(() =>
	require("../optimize/ConcatenatedModule")
);
const getExternalModule = memoize(() => require("../externals/ExternalModule"));

/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/**
 * @import {
 * 	JavascriptModuleBuildInfo
 * } from "../javascript/JavascriptModule.js"
 */
/** @import Compilation from "../Compilation.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import JavascriptParser, { JavascriptNodeReader } from "../javascript/JavascriptParser.js" */

// Modules reassigning `__webpack_public_path__` at runtime, per compilation, since
// a baked specifier cannot reflect that. Also kept in `buildInfo`: a module
// restored from the persistent cache is never re-parsed.
/** @type {WeakMap<Compilation, Set<Module>>} */
const runtimePublicPathOverride = new WeakMap();
/** @type {WeakSet<Compilation>} */
const runtimeDynamicPublicPath = new WeakSet();

/**
 * @param {Compilation} compilation compilation
 * @param {Module} module the module doing the reassigning
 * @returns {void}
 */
const addRuntimePublicPathOverride = (compilation, module) => {
	const modules = runtimePublicPathOverride.get(compilation);
	if (modules === undefined) {
		runtimePublicPathOverride.set(compilation, new Set([module]));
	} else {
		modules.add(module);
	}
};

/**
 * @param {Compilation} compilation compilation
 * @returns {boolean} true when any module reassigns `__webpack_public_path__` at runtime
 */
const usesRuntimePublicPathOverride = (compilation) =>
	runtimePublicPathOverride.has(compilation);

// `__webpack_require__.p` belongs to a runtime, so a reassignment only reaches the
// runtimes the reassigning module is instantiated in. Computed once the chunk graph
// can answer that, which is any time code is being generated.
/** @type {WeakMap<ChunkGraph, Set<string>>} */
const overriddenRuntimes = new WeakMap();

/**
 * Whether the public path is reassigned in any runtime the reference belongs to,
 * named either by the module emitting it or by `runtime` directly - a caller holding
 * a chunk rather than a module has only the latter. Falls back to the whole
 * compilation when neither can place it.
 * @param {Compilation} compilation compilation
 * @param {ChunkGraph=} chunkGraph the chunk graph
 * @param {Module=} module the module a reference is emitted into
 * @param {RuntimeSpec=} runtime the runtime it is emitted for, where no module names it
 * @returns {boolean} true when a reassignment can reach those runtimes
 */
const runtimeUsesPublicPathOverride = (
	compilation,
	chunkGraph,
	module,
	runtime
) => {
	const modules = runtimePublicPathOverride.get(compilation);
	if (modules === undefined) return false;
	if (
		chunkGraph === undefined ||
		(module === undefined && runtime === undefined)
	) {
		return true;
	}
	// Keyed by the chunk graph, not the compilation: `executeModule` asks with a
	// throw-away one whose answer must not outlive it.
	let runtimes = overriddenRuntimes.get(chunkGraph);
	if (runtimes === undefined) {
		/** @type {Set<string>} */
		const collected = new Set();
		const ConcatenatedModule = getConcatenatedModule();
		for (const overriding of modules) {
			// Concatenation may have absorbed the reassigning module, and the chunk graph
			// places only the `ConcatenatedModule` that replaced it.
			for (const runtime of chunkGraph.getModuleRuntimes(
				ConcatenatedModule.getChunkGraphModule(compilation, overriding)
			)) {
				forEachRuntime(runtime, (key) => {
					collected.add(/** @type {string} */ (key));
				});
			}
		}
		runtimes = collected;
		overriddenRuntimes.set(chunkGraph, collected);
	}
	const overridden = runtimes;
	if (overridden.size === 0) return false;
	/** @type {Set<string>} */
	const own = new Set();
	const reached =
		module === undefined ? [runtime] : chunkGraph.getModuleRuntimes(module);
	for (const each of reached) {
		forEachRuntime(each, (key) => {
			own.add(/** @type {string} */ (key));
		});
	}
	for (const key of own) {
		if (overridden.has(key)) return true;
	}
	return false;
};

/**
 * Returns the replacement definitions used for webpack API identifiers.
 * @returns {Record<string, { expr: string, req: string[] | null, type?: string, assign: boolean }>} replacements
 */
function getReplacements() {
	return {
		__webpack_require__: {
			expr: RuntimeGlobals.require,
			req: [RuntimeGlobals.require],
			type: "function",
			assign: false
		},
		__webpack_global__: {
			expr: RuntimeGlobals.require,
			req: [RuntimeGlobals.require],
			type: "function",
			assign: false
		},
		__webpack_public_path__: {
			expr: RuntimeGlobals.publicPath,
			req: [RuntimeGlobals.publicPath],
			type: "string",
			assign: true
		},
		__webpack_dynamic_public_path__: {
			expr: RuntimeGlobals.dynamicPublicPath,
			req: [RuntimeGlobals.dynamicPublicPath],
			type: "function",
			assign: true
		},
		__webpack_base_uri__: {
			expr: RuntimeGlobals.baseURI,
			req: [RuntimeGlobals.baseURI],
			type: "string",
			assign: true
		},
		__webpack_modules__: {
			expr: RuntimeGlobals.moduleFactories,
			req: [RuntimeGlobals.moduleFactories],
			type: "object",
			assign: false
		},
		__webpack_chunk_load__: {
			expr: RuntimeGlobals.ensureChunk,
			req: [RuntimeGlobals.ensureChunk],
			type: "function",
			assign: true
		},
		__non_webpack_require__: {
			expr: "require",
			req: null,
			type: undefined, // type is not known, depends on environment
			assign: true
		},
		__webpack_nonce__: {
			expr: RuntimeGlobals.scriptNonce,
			req: [RuntimeGlobals.scriptNonce],
			type: "string",
			assign: true
		},
		__webpack_hash__: {
			expr: `${RuntimeGlobals.getFullHash}()`,
			req: [RuntimeGlobals.getFullHash],
			type: "string",
			assign: false
		},
		__webpack_css_server_styles__: {
			expr: `${RuntimeGlobals.getCssServerStyles}()`,
			req: [RuntimeGlobals.getCssServerStyles],
			type: "string",
			assign: false
		},
		__webpack_chunkname__: {
			expr: RuntimeGlobals.chunkName,
			req: [RuntimeGlobals.chunkName],
			type: "string",
			assign: false
		},
		__webpack_get_script_filename__: {
			expr: RuntimeGlobals.getChunkScriptFilename,
			req: [RuntimeGlobals.getChunkScriptFilename],
			type: "function",
			assign: true
		},
		__webpack_runtime_id__: {
			expr: RuntimeGlobals.runtimeId,
			req: [RuntimeGlobals.runtimeId],
			assign: false
		},
		"require.onError": {
			expr: RuntimeGlobals.uncaughtErrorHandler,
			req: [RuntimeGlobals.uncaughtErrorHandler],
			type: undefined, // type is not known, could be function or undefined
			assign: true // is never a pattern
		},
		__system_context__: {
			expr: RuntimeGlobals.systemContext,
			req: [RuntimeGlobals.systemContext],
			type: "object",
			assign: false
		},
		__webpack_share_scopes__: {
			expr: RuntimeGlobals.shareScopeMap,
			req: [RuntimeGlobals.shareScopeMap],
			type: "object",
			assign: false
		},
		__webpack_init_sharing__: {
			expr: RuntimeGlobals.initializeSharing,
			req: [RuntimeGlobals.initializeSharing],
			type: "function",
			assign: true
		}
	};
}

const PLUGIN_NAME = "APIPlugin";

class APIPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				const moduleOutput = compilation.options.output.module;
				const nodeTarget = compiler.platform.node;
				const nodeEsm = moduleOutput && nodeTarget;

				const REPLACEMENTS = getReplacements();
				if (nodeEsm) {
					REPLACEMENTS.__non_webpack_require__.expr =
						"__WEBPACK_EXTERNAL_createRequire_require";
				}

				// A cached module skips parsing, so replay its recorded override flag.
				compilation.hooks.stillValidModule.tap(PLUGIN_NAME, (module) => {
					/** @type {JavascriptModuleBuildInfo | undefined} */
					const buildInfo = module.buildInfo;
					if (buildInfo && buildInfo.usingPublicPathOverride) {
						addRuntimePublicPathOverride(compilation, module);
					}
				});

				compilation.dependencyTemplates.set(
					ConstDependency,
					new ConstDependency.Template()
				);
				compilation.dependencyTemplates.set(
					ModuleInitFragmentDependency,
					new ModuleInitFragmentDependency.Template()
				);

				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.chunkName)
					.tap(PLUGIN_NAME, (chunk) => {
						compilation.addRuntimeModule(
							chunk,
							new ChunkNameRuntimeModule(/** @type {string} */ (chunk.name))
						);
						return true;
					});

				compilation.hooks.runtimeRequirementInTree
					.for(RuntimeGlobals.getFullHash)
					.tap(PLUGIN_NAME, (chunk, _set) => {
						compilation.addRuntimeModule(chunk, new GetFullHashRuntimeModule());
						return true;
					});

				const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);

				hooks.renderModuleContent.tap(
					PLUGIN_NAME,
					(source, module, renderContext) => {
						if (
							/** @type {JavascriptModuleBuildInfo} */ (module.buildInfo)
								.needCreateRequire
						) {
							const chunkInitFragments = [
								getExternalModule().getExternalModuleNodeCommonjsInitFragment(
									renderContext.runtimeTemplate
								)
							];

							renderContext.chunkInitFragments.push(...chunkInitFragments);
						}

						return source;
					}
				);

				/**
				 * Handles the hook callback for this code path.
				 * @param {JavascriptParser} parser the parser
				 */
				const handler = (parser) => {
					// every declarator reaches this tap, so it reads ids
					parser.hooks.preDeclarator.tap(
						{ name: PLUGIN_NAME, path: true },
						(path, declarator) => {
							if (parser.scope.topLevelScope !== true) return;
							const id = path.field(0, Field.id, declarator);
							if (
								path.type(id) === NodeType.Identifier &&
								path.name(id) === "module"
							) {
								parser.state.module.buildInfo.moduleArgument =
									"__webpack_module__";
							}
						}
					);

					/**
					 * A top-level declaration named `module` moves the module's own argument aside.
					 * @param {JavascriptNodeReader} path the path
					 * @param {number} statement statement
					 */
					const moduleDeclarationHandler = (path, statement) => {
						if (parser.scope.topLevelScope !== true) return;
						const type = path.type(statement);
						if (
							type !== NodeType.FunctionDeclaration &&
							type !== NodeType.ClassDeclaration
						) {
							return;
						}
						const id = path.field(0, Field.id, statement);
						if (id !== 0 && path.name(id) === "module") {
							parser.state.module.buildInfo.moduleArgument =
								"__webpack_module__";
						}
					};
					// every declaration reaches these taps, so they read ids
					parser.hooks.preStatementByType
						.for("FunctionDeclaration")
						.tap({ name: PLUGIN_NAME, path: true }, moduleDeclarationHandler);
					parser.hooks.preStatementByType
						.for("ClassDeclaration")
						.tap({ name: PLUGIN_NAME, path: true }, moduleDeclarationHandler);

					for (const key of Object.keys(REPLACEMENTS)) {
						const info = REPLACEMENTS[key];
						parser.hooks.expression
							.for(key)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
								const dep = toConstantDependency(parser, info.expr, info.req);

								if (key === "__non_webpack_require__" && moduleOutput) {
									if (nodeTarget) {
										parser.state.module.buildInfo.needCreateRequire = true;
									} else {
										const warning = new WebpackError(
											`${PLUGIN_NAME}\n__non_webpack_require__ is only allowed in target node`
										);
										warning.loc = parser.getLocation(
											parser.nodeOfPath(path, node)
										);
										warning.module = parser.state.module;
										compilation.warnings.push(warning);
									}
								}

								return dep(path, node);
							});
						if (!info.assign) {
							parser.hooks.assign
								.for(key)
								.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
									const err = new WebpackError(`${key} must not be assigned`);
									err.loc = parser.getLocation(parser.nodeOfPath(path, node));
									throw err;
								});
						} else if (key === "__webpack_dynamic_public_path__") {
							const writeDynamicPublicPath = toConstantDependency(
								parser,
								info.expr,
								[RuntimeGlobals.requireScope, RuntimeGlobals.dynamicPublicPath]
							);
							parser.hooks.assign
								.for(key)
								.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
									runtimeDynamicPublicPath.add(compilation);
									parser.state.module.buildInfo.usingPublicPathOverride = true;
									parser.state.module.buildInfo.usingDynamicPublicPath = true;
									addRuntimePublicPathOverride(
										compilation,
										parser.state.module
									);
									const left = path.field(0, Field.left, node);
									if (path.type(left) !== NodeType.Identifier) return;
									return writeDynamicPublicPath(path, left);
								});
						} else if (key === "__webpack_public_path__") {
							// Writing the slot needs the scope it lives on, not the runtime
							// module computing the value it replaces; a read asks for that.
							const writePublicPath = toConstantDependency(parser, info.expr, [
								RuntimeGlobals.requireScope
							]);
							parser.hooks.assign
								.for(key)
								.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
									parser.state.module.buildInfo.usingPublicPathOverride = true;
									addRuntimePublicPathOverride(
										compilation,
										parser.state.module
									);
									// A destructuring target is no expression to replace; the read
									// handler still spells the global, with a read's requirement.
									const left = path.field(0, Field.left, node);
									if (path.type(left) !== NodeType.Identifier) return;
									return writePublicPath(path, left);
								});
						}
						if (info.type) {
							parser.hooks.evaluateTypeof
								.for(key)
								.tap(
									{ name: PLUGIN_NAME, path: true },
									evaluateToString(info.type)
								);
						}
					}

					parser.hooks.expression
						.for("__webpack_layer__")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
							toConstantDependency(
								parser,
								JSON.stringify(parser.state.module.layer)
							)(path, node)
						);
					parser.hooks.evaluateIdentifier
						.for("__webpack_layer__")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
							(parser.state.module.layer === null
								? new BasicEvaluatedExpression().setNull()
								: new BasicEvaluatedExpression().setString(
										parser.state.module.layer
									)
							).setRange(path.range(node))
						);
					parser.hooks.evaluateTypeof
						.for("__webpack_layer__")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
							new BasicEvaluatedExpression()
								.setString(
									parser.state.module.layer === null ? "object" : "string"
								)
								.setRange(path.range(node))
						);

					parser.hooks.expression
						.for("__webpack_module__.id")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const expr = parser.nodeOfPath(path, node);
							parser.state.module.buildInfo.moduleConcatenationBailout =
								"__webpack_module__.id";
							const moduleArgument = parser.state.module.moduleArgument;
							if (moduleArgument === "__webpack_module__") {
								const dep = new RuntimeRequirementsDependency([
									RuntimeGlobals.moduleId
								]);
								dep.loc = parser.getLocation(expr);
								parser.state.module.addPresentationalDependency(dep);
							} else {
								const initDep = new ModuleInitFragmentDependency(
									`var __webpack_internal_module_id__ = ${moduleArgument}.id;\n`,
									[RuntimeGlobals.moduleId],
									"__webpack_internal_module_id__"
								);
								parser.state.module.addPresentationalDependency(initDep);
								const dep = new ConstDependency(
									"__webpack_internal_module_id__",
									path.range(node),
									[]
								);
								dep.loc = parser.getLocation(expr);
								parser.state.module.addPresentationalDependency(dep);
							}
							return true;
						});

					parser.hooks.expression
						.for("__webpack_module__")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							const expr = parser.nodeOfPath(path, node);
							parser.state.module.buildInfo.moduleConcatenationBailout =
								"__webpack_module__";
							const moduleArgument = parser.state.module.moduleArgument;
							if (moduleArgument === "__webpack_module__") {
								const dep = new RuntimeRequirementsDependency([
									RuntimeGlobals.module
								]);
								dep.loc = parser.getLocation(expr);
								parser.state.module.addPresentationalDependency(dep);
							} else {
								const initDep = new ModuleInitFragmentDependency(
									`var __webpack_internal_module__ = ${moduleArgument};\n`,
									[RuntimeGlobals.module],
									"__webpack_internal_module__"
								);
								parser.state.module.addPresentationalDependency(initDep);
								const dep = new ConstDependency(
									"__webpack_internal_module__",
									path.range(node),
									[]
								);
								dep.loc = parser.getLocation(expr);
								parser.state.module.addPresentationalDependency(dep);
							}
							return true;
						});
					parser.hooks.evaluateTypeof
						.for("__webpack_module__")
						.tap({ name: PLUGIN_NAME, path: true }, evaluateToString("object"));
				};

				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_AUTO)
					.tap(PLUGIN_NAME, handler);
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_DYNAMIC)
					.tap(PLUGIN_NAME, handler);
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_ESM)
					.tap(PLUGIN_NAME, handler);
			}
		);
	}
}

APIPlugin.runtimeUsesPublicPathOverride = runtimeUsesPublicPathOverride;
APIPlugin.usesRuntimePublicPathOverride = usesRuntimePublicPathOverride;

/**
 * @param {Compilation} compilation compilation
 * @returns {WeakSet<Compilation>} the set of compilations that use __webpack_dynamic_public_path__
 */
APIPlugin.addRuntimeDynamicPublicPath = (compilation) =>
	runtimeDynamicPublicPath.add(compilation);

/**
 * @param {Compilation} compilation compilation
 * @returns {boolean} true when __webpack_dynamic_public_path__ is used
 */
APIPlugin.usesRuntimeDynamicPublicPath = (compilation) =>
	runtimeDynamicPublicPath.has(compilation);

module.exports = APIPlugin;
