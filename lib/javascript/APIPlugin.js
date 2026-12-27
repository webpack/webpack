/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ConstDependency = require("../dependencies/core/ConstDependency");
const ModuleInitFragmentDependency = require("../dependencies/core/ModuleInitFragmentDependency");
const RuntimeRequirementsDependency = require("../dependencies/core/RuntimeRequirementsDependency");
const BasicEvaluatedExpression = require("../javascript/BasicEvaluatedExpression");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	evaluateToString,
	toConstantDependency
} = require("../javascript/JavascriptParserHelpers");
const { Field, NodeType, Part } = require("../javascript/syntax").parser;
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

const getRequestKeepingTaps = memoize(() =>
	require("../watch/requestKeepingTaps")
);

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

// Modules reassigning `__webpack_public_path__` at runtime, per compilation, each
// against the one value it assigns - `true` where that is nothing a specifier can
// spell. Also in `buildInfo`: a cached module is never re-parsed.
/** @type {WeakMap<Compilation, Map<Module, string | true>>} */
const runtimePublicPathOverride = new WeakMap();

/**
 * @param {Compilation} compilation compilation
 * @param {Module} module the module doing the reassigning
 * @param {string | true} value the value it assigns, or `true` when unknown
 * @returns {void}
 */
const addRuntimePublicPathOverride = (compilation, module, value) => {
	const modules = runtimePublicPathOverride.get(compilation);
	if (modules === undefined) {
		runtimePublicPathOverride.set(compilation, new Map([[module, value]]));
		return;
	}
	// Assigning twice leaves the value of neither: which one a reference reads
	// depends on where between them it ran.
	const known = modules.get(module);
	modules.set(module, known === undefined || known === value ? value : true);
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
/** @type {WeakMap<ChunkGraph, Map<Module, Set<string>>>} */
const overriddenRuntimes = new WeakMap();

/**
 * What every reassignment reaching those runtimes assigns, one entry each. Empty
 * when none reaches, `null` when nothing places the reference and the whole
 * compilation has to answer for it.
 * @param {Compilation} compilation compilation
 * @param {ChunkGraph=} chunkGraph the chunk graph
 * @param {Module=} module the module a reference is emitted into
 * @param {RuntimeSpec=} runtime the runtime it is emitted for, where no module names it
 * @returns {(string | true)[] | null} the values, or `null` when nothing places it
 */
const reachingPublicPathOverrides = (
	compilation,
	chunkGraph,
	module,
	runtime
) => {
	const modules = runtimePublicPathOverride.get(compilation);
	if (modules === undefined) return [];
	if (
		chunkGraph === undefined ||
		(module === undefined && runtime === undefined)
	) {
		return null;
	}
	const placed = placedOverridingModules(compilation, chunkGraph, modules);
	/** @type {(string | true)[]} */
	const values = [];
	for (const [overriding, keys] of placed) {
		for (const key of runtimeKeysOf(
			module === undefined ? [runtime] : chunkGraph.getModuleRuntimes(module)
		)) {
			if (!keys.has(key)) continue;
			values.push(/** @type {string | true} */ (modules.get(overriding)));
			break;
		}
	}
	return values;
};

/**
 * Where the chunk graph places each module that reassigns the public path, as the
 * runtime keys it is built for.
 * @param {Compilation} compilation compilation
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {Map<Module, string | true>} modules what each reassigning module assigns
 * @returns {Map<Module, Set<string>>} the runtimes each of them reaches
 */
const placedOverridingModules = (compilation, chunkGraph, modules) => {
	// Keyed by the chunk graph, not the compilation: `executeModule` asks with a
	// throw-away one whose answer must not outlive it.
	const known = overriddenRuntimes.get(chunkGraph);
	if (known !== undefined) return known;
	/** @type {Map<Module, Set<string>>} */
	const collected = new Map();
	const ConcatenatedModule = getConcatenatedModule();
	for (const overriding of modules.keys()) {
		// Concatenation may have absorbed the reassigning module, and the chunk graph
		// places only the `ConcatenatedModule` that replaced it.
		collected.set(
			overriding,
			runtimeKeysOf(
				chunkGraph.getModuleRuntimes(
					ConcatenatedModule.getChunkGraphModule(compilation, overriding)
				)
			)
		);
	}
	overriddenRuntimes.set(chunkGraph, collected);
	return collected;
};

/**
 * The runtime keys a set of runtime specs names.
 * @param {Iterable<RuntimeSpec>} specs the runtimes
 * @returns {Set<string>} every key they name
 */
const runtimeKeysOf = (specs) => {
	/** @type {Set<string>} */
	const keys = new Set();
	for (const each of specs) {
		forEachRuntime(each, (key) => {
			keys.add(/** @type {string} */ (key));
		});
	}
	return keys;
};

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
	const values = reachingPublicPathOverrides(
		compilation,
		chunkGraph,
		module,
		runtime
	);
	return values === null || values.length > 0;
};

/**
 * The one value every runtime this is generated for reassigns the public path to,
 * which a baked specifier can spell in place of `output.publicPath`. `undefined`
 * unless all of them are reassigned, to a value all of them agree on.
 * @param {Compilation} compilation compilation
 * @param {ChunkGraph=} chunkGraph the chunk graph
 * @param {Module=} module the module a reference is emitted into
 * @param {RuntimeSpec=} runtime the runtime it is generated for
 * @returns {string | undefined} the value they agree on
 */
const runtimePublicPathOverrideValue = (
	compilation,
	chunkGraph,
	module,
	runtime
) => {
	const modules = runtimePublicPathOverride.get(compilation);
	if (modules === undefined || chunkGraph === undefined) return undefined;
	// The runtime the source is generated for, never the union of the ones the
	// module belongs to: one runtime's value is no answer for its siblings.
	const own =
		runtime === undefined
			? module === undefined
				? undefined
				: runtimeKeysOf(chunkGraph.getModuleRuntimes(module))
			: runtimeKeysOf([runtime]);
	if (own === undefined || own.size === 0) return undefined;
	const placed = placedOverridingModules(compilation, chunkGraph, modules);
	/** @type {string | undefined} */
	let settled;
	/** @type {Set<string>} */
	const covered = new Set();
	for (const [overriding, keys] of placed) {
		/** @type {string | true | undefined} */
		let value = modules.get(overriding);
		// A module whose body can return before the assignment leaves the slot as it
		// was, and the parse records the return wherever it sits.
		if (
			/** @type {JavascriptModuleBuildInfo} */ (overriding.buildInfo)
				.topLevelReturn
		) {
			value = true;
		}
		for (const key of own) {
			if (!keys.has(key)) continue;
			if (typeof value !== "string") return undefined;
			if (settled === undefined) settled = value;
			else if (settled !== value) return undefined;
			// Every key it is placed in, not just the first: one module can be what
			// settles the value for several of these runtimes.
			covered.add(key);
		}
	}
	// A runtime nothing reassigns reads `output.publicPath`, which is the value its
	// siblings agreed to replace: no one specifier spells both.
	return covered.size === own.size ? settled : undefined;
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

				// A cached module skips parsing, so replay the value it recorded.
				/**
				 * Replays the public path override a kept module recorded when it was parsed.
				 * @param {Module} module the kept module
				 * @returns {void}
				 */
				const replayPublicPathOverride = (module) => {
					/** @type {JavascriptModuleBuildInfo | undefined} */
					const buildInfo = module.buildInfo;
					// Compared against `undefined`: `__webpack_public_path__ = ""` is a
					// reassignment like any other, and an empty string is falsy.
					if (buildInfo && buildInfo.usingPublicPathOverride !== undefined) {
						addRuntimePublicPathOverride(
							compilation,
							module,
							buildInfo.usingPublicPathOverride
						);
					}
				};
				// only a watch build reuses the module graph and reads the mark
				if (compilation.compiler.watchMode) {
					getRequestKeepingTaps().add(replayPublicPathOverride);
				}
				compilation.hooks.stillValidModule.tap(
					PLUGIN_NAME,
					replayPublicPathOverride
				);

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
								if (info.expr === RuntimeGlobals.require) {
									/** @type {JavascriptModuleBuildInfo} */ (
										parser.state.module.buildInfo
									).usingWebpackRequire = true;
								}

								if (key === "__non_webpack_require__" && moduleOutput) {
									if (nodeTarget) {
										parser.state.module.buildInfo.needCreateRequire = true;
									} else {
										const NonWebpackRequireTargetWarning = require("../errors/NonWebpackRequireTargetWarning");

										compilation.warnings.push(
											new NonWebpackRequireTargetWarning(
												parser.state.module,
												parser.getLocation(node)
											)
										);
									}
								}

								return dep(path, node);
							});
						if (!info.assign) {
							parser.hooks.assign
								.for(key)
								.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
									const ApiVariableAssignmentError = require("../errors/ApiVariableAssignmentError");

									throw new ApiVariableAssignmentError(
										key,
										parser.getLocation(node)
									);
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
									const left = path.field(0, Field.left, node);
									// WHY: a pattern takes one element of what the right side names, and
									// nothing spells the name inside it either, so an emitted pattern would
									// name a variable no scope declares: a module output throws where it
									// assigns, and a script output writes a global nothing reads the slot from.
									if (path.type(left) !== NodeType.Identifier) {
										const ApiVariableAssignmentError = require("../errors/ApiVariableAssignmentError");

										throw new ApiVariableAssignmentError(
											key,
											parser.getLocation(node),
											"from a pattern, which takes one element of what the right side names: assign the value to it instead"
										);
									}
									const right = path.field(0, Field.right, node);
									let assigned = parser.evaluateExpression(right);
									if (!assigned.isString()) {
										// A top-level `const` holds the string it was initialized
										// with: no statement writes the name again, and a read
										// before the declaration throws instead of reading on.
										const constant = parser.evaluateTopLevelConstant(right);
										if (constant !== undefined) assigned = constant;
									}
									// A value only the running program knows, one a branch or a call
									// may never reach, and one `+=` appends to a value this hook
									// never sees: each leaves a reference reading the slot.
									const value =
										assigned.isString() &&
										path.textOf(Part.operator, node) === "=" &&
										parser.isUnconditionalStatement(node)
											? /** @type {string} */ (assigned.string)
											: true;
									const { buildInfo } = parser.state.module;
									const known = buildInfo.usingPublicPathOverride;
									buildInfo.usingPublicPathOverride =
										known === undefined || known === value ? value : true;
									addRuntimePublicPathOverride(
										compilation,
										parser.state.module,
										value
									);
									return writePublicPath(path, left);
								});
							parser.hooks.write
								.for(key)
								.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
									const { buildInfo } = parser.state.module;
									buildInfo.usingPublicPathOverride = true;
									addRuntimePublicPathOverride(
										compilation,
										parser.state.module,
										true
									);
									const type = path.type(node);
									if (
										type !== NodeType.ForOfStatement &&
										type !== NodeType.ForInStatement
									) {
										// `x++` leaves a value no expression here names, and the read
										// walked next spells the slot itself.
										return;
									}
									// A head names its target where no assignment spells it, so the slot
									// is written here or nothing writes it at all.
									const left = path.field(0, Field.left, node);
									if (path.type(left) !== NodeType.Identifier) {
										const ApiVariableAssignmentError = require("../errors/ApiVariableAssignmentError");

										throw new ApiVariableAssignmentError(
											key,
											parser.getLocation(node),
											"from a pattern, which takes one element of what the right side names: assign the value to it instead"
										);
									}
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
							parser.state.module.buildInfo.moduleConcatenationBailout =
								"__webpack_module__.id";
							const moduleArgument = parser.state.module.moduleArgument;
							if (moduleArgument === "__webpack_module__") {
								const dep = new RuntimeRequirementsDependency([
									RuntimeGlobals.moduleId
								]);
								dep.loc = parser.getLocation(node);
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
								dep.loc = parser.getLocation(node);
								parser.state.module.addPresentationalDependency(dep);
							}
							return true;
						});

					parser.hooks.expression
						.for("__webpack_module__")
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							parser.state.module.buildInfo.moduleConcatenationBailout =
								"__webpack_module__";
							const moduleArgument = parser.state.module.moduleArgument;
							if (moduleArgument === "__webpack_module__") {
								const dep = new RuntimeRequirementsDependency([
									RuntimeGlobals.module
								]);
								dep.loc = parser.getLocation(node);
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
								dep.loc = parser.getLocation(node);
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
APIPlugin.runtimePublicPathOverrideValue = runtimePublicPathOverrideValue;
APIPlugin.usesRuntimePublicPathOverride = usesRuntimePublicPathOverride;

module.exports = APIPlugin;
