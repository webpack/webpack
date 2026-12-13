/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const { SyncBailHook } = require("tapable");
/** @import Compilation from "../../Compilation.js" */
const DefinePlugin = require("../../define/DefinePlugin");
const isDependencyKind = require("../../graph/isDependencyKind");
const BasicEvaluatedExpression = require("../../javascript/BasicEvaluatedExpression");
const {
	evaluateRequest,
	evaluateToIdentifier,
	evaluateToNumber,
	evaluateToString,
	toConstantDependency
} = require("../../javascript/JavascriptParserHelpers");
const { Field, Flag, NodeType } = require("../../javascript/syntax").parser;
const {
	JAVASCRIPT_MODULE_TYPE_AUTO,
	JAVASCRIPT_MODULE_TYPE_ESM
} = require("../../module/ModuleTypeConstants");
const { getInnerGraphUtils } = require("../../optimize/InnerGraph");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const Template = require("../../template/Template");
const { cachedSetProperty } = require("../../util/cleverMerge");
const createHooksRegistry = require("../../util/createHooksRegistry");
const {
	FILE_NAME_REQUEST_SYNTAX_REGEXP,
	RESOLVABLE_SPECIFIER_REGEXP
} = require("../../util/identifier");
const { pathToFileURL } = require("../../util/nodeApi");
const { propertyAccess } = require("../../util/property");
const ConstDependency = require("../core/ConstDependency");
const ModuleInitFragmentDependency = require("../core/ModuleInitFragmentDependency");
const ImportMetaResolveDependency = require("../url/ImportMetaResolveDependency");
const BuildTimeConstDependency = require("./BuildTimeConstDependency");
const ImportMetaMainDependency = require("./ImportMetaMainDependency");

// Loaded at module scope, not inside the parser handler: the async resolver
// cache tail can run that handler after a test tears down the module registry.
const WEBPACK_VERSION = Number.parseInt(
	require("../../../package.json").version,
	10
);

/**
 * @import {
 * 	MemberExpression,
 * 	Identifier,
 * 	Expression
 * } from "estree"
 */
/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../../Compiler.js" */
/** @import { ResolveOptionsWithDependencyType } from "../../resolve/ResolverFactory.js" */
/** @import { MergedDefinitionNode } from "../../define/DefinePlugin.js" */
/** @import { BuildInfo, ValueCacheVersion } from "../../module/Module.js" */
/** @import NormalModule from "../../module/NormalModule.js" */
/**
 * @import {
 * 	JavascriptModuleBuildInfo
 * } from "../../javascript/JavascriptModule.js"
 */
/**
 * @import Parser, {
 * 	Members,
 * 	DestructuringAssignmentProperty,
 * 	JavascriptNodeReader,
 * 	JavascriptParserState
 * } from "../../javascript/JavascriptParser.js"
 */
/** @import { RawRuntimeRequirements } from "../core/NullDependency.js" */

const PLUGIN_NAME = "ImportMetaPlugin";

/** @type {ResolveOptionsWithDependencyType} */
const EMPTY_RESOLVE_OPTIONS = {};

const IMPORT_META = "import.meta";
const IMPORT_META_URL = "import.meta.url";
const IMPORT_META_WEBPACK = "import.meta.webpack";
const IMPORT_META_MAIN = "import.meta.main";
const IMPORT_META_ENV = "import.meta.env";
const IMPORT_META_DIRNAME = "import.meta.dirname";
const IMPORT_META_FILENAME = "import.meta.filename";
const IMPORT_META_RESOLVE = "import.meta.resolve";

const IMPORT_META_FIELDS = new Set([
	"url",
	"webpack",
	"main",
	"env",
	"dirname",
	"filename",
	"resolve",
	"webpackContext",
	"webpackHot"
]);

// The `import.meta` accesses that exist only in ES modules, and so mark one.
// `dirname` and `filename` are resolved by NodeStuffPlugin. The webpack pragmas
// are excluded: they work in CommonJS too and must not force ESM.
const IMPORT_META_NAMES = [
	IMPORT_META,
	IMPORT_META_URL,
	IMPORT_META_WEBPACK,
	IMPORT_META_MAIN,
	IMPORT_META_ENV,
	IMPORT_META_DIRNAME,
	IMPORT_META_FILENAME,
	IMPORT_META_RESOLVE
];

// WHY: the ordering contract for the `import.meta` parser hooks across plugins.
// ESM detection (ESMDetectionParserPlugin, non-bailing) must observe every
// access before any bailing replacement, and the merged replacements here must
// run before DefinePlugin's object defines (default stage 0) and its nested
// destructuring handler (stage 100).
const IMPORT_META_STAGE_ESM_DETECTION = -1000;
const IMPORT_META_STAGE_REPLACEMENT = -100;

/**
 * import.meta definitions collected from DefinePlugin's merged view.
 * @typedef {object} ImportMetaDefinitions
 * @property {MergedDefinitionNode | undefined} envNode `import.meta.env` node (a map unless custom-defined)
 * @property {Map<string, MergedDefinitionNode>} customProps custom (non-field) property nodes
 */

/** @type {WeakMap<Compilation, ImportMetaDefinitions>} */
const compilationMetaDefinitionsMap = new WeakMap();

/**
 * Returns true if unknown import.meta properties should be preserved.
 * @param {JavascriptParserOptions["importMeta"]} importMeta parser option
 * @returns {boolean} true when unknown properties should be preserved
 */
const preserveUnknown = (importMeta) =>
	importMeta === "preserve-unknown" ||
	(Boolean(importMeta) && typeof importMeta === "object");

/**
 * Checks whether webpack should handle an import.meta field.
 * @param {JavascriptParserOptions["importMeta"]} importMeta parser option
 * @param {string} field field name
 * @returns {boolean} true when the field should be handled
 */
const isImportMetaFieldEnabled = (importMeta, field) => {
	if (importMeta === false) {
		return false;
	}
	return !(
		Boolean(importMeta) &&
		typeof importMeta === "object" &&
		/** @type {Record<string, boolean | undefined>} */ (importMeta)[field] ===
			false
	);
};

/**
 * Renders the `import.meta.main` comparison, which reads the module argument a
 * scope-hoisted module does not have. A caller that can answer the expression
 * statically for an inner module rules out only the concatenation root.
 * @param {Parser} parser the parser
 * @param {boolean} staticWhenInner whether an inner concatenated module answers it without the comparison
 * @returns {string} the comparison expression
 */
const renderImportMetaMain = (parser, staticWhenInner) => {
	const currentModule = parser.state.module;
	/** @type {JavascriptModuleBuildInfo} */
	const buildInfo = currentModule.buildInfo;
	if (staticWhenInner) {
		buildInfo.moduleConcatenationRootBailout = IMPORT_META_MAIN;
	} else {
		buildInfo.moduleConcatenationBailout = IMPORT_META_MAIN;
	}
	return `${RuntimeGlobals.moduleCache}[${RuntimeGlobals.entryModuleId}] === ${currentModule.moduleArgument}`;
};

const IMPORT_META_VAR = "__webpack_import_meta__";

/**
 * The name of the module's synthesized `import.meta` binding, stepped aside when
 * the source already spells it. Re-bundling webpack output is the case that
 * matters: the earlier binding would shadow this one and make it initialize
 * itself.
 * @param {Parser} parser the parser
 * @returns {string} a name no declaration in this module takes
 */
const importMetaVarName = (parser) => {
	const { source } = parser.state;
	if (!source || !source.includes(IMPORT_META_VAR)) return IMPORT_META_VAR;
	let index = 2;
	while (source.includes(`__webpack_import_meta_${index}__`)) index++;
	return `__webpack_import_meta_${index}__`;
};

/**
 * The binding of each parse's synthesized `import.meta`, so it is set up once per module.
 * @type {WeakMap<JavascriptParserState, string>}
 */
const importMetaObjects = new WeakMap();

/**
 * Checks whether the callee is the `import.meta.resolve` member.
 * @param {JavascriptNodeReader} path the reader of the callee
 * @param {number} callee call callee
 * @returns {boolean} true when the callee is `import.meta.resolve`
 */
const isImportMetaResolveCallee = (path, callee) => {
	if (path.type(callee) !== NodeType.MemberExpression) return false;
	const object = path.field(0, Field.object, callee);
	if (
		path.type(object) !== NodeType.MetaProperty ||
		path.name(path.field(0, Field.meta, object)) !== "import" ||
		path.name(path.field(0, Field.property, object)) !== "meta"
	) {
		return false;
	}
	const property = path.field(0, Field.property, callee);
	return path.flag(Flag.computed, callee)
		? path.type(property) === NodeType.Literal &&
				path.value(property) === "resolve"
		: path.type(property) === NodeType.Identifier &&
				path.name(property) === "resolve";
};

/**
 * Only a single statically known specifier maps to an asset.
 * @param {JavascriptNodeReader} path the reader of the call
 * @param {number} call the call expression
 * @param {Parser} parser the parser
 * @returns {string | undefined} the resolved static specifier, if any
 */
const getImportMetaResolveRequest = (path, call, parser) => {
	if (path.fieldCount(Field.arguments, call) !== 1) return undefined;
	const arg = path.field(0, Field.arguments, call);
	if (path.type(arg) === NodeType.SpreadElement) return undefined;
	return evaluateRequest(parser, parser.nodeOfPath(path, arg)).asString();
};

/**
 * Collects import.meta definitions from DefinePlugin's merged view
 * (object form and dotted keys of every instance).
 * @param {Compilation} compilation the compilation
 * @returns {ImportMetaDefinitions} collected definitions
 */
const collectImportMetaDefinitions = (compilation) => {
	const cached = compilationMetaDefinitionsMap.get(compilation);
	if (cached) {
		return cached;
	}

	const metaNode = DefinePlugin.getMergedDefinitionNode(
		compilation,
		IMPORT_META
	);
	/** @type {MergedDefinitionNode | undefined} */
	let envNode;
	/** @type {Map<string, MergedDefinitionNode>} */
	const customProps = new Map();
	if (metaNode instanceof Map) {
		for (const [prop, node] of metaNode) {
			if (prop === "env") {
				envNode = node;
			} else if (!IMPORT_META_FIELDS.has(prop)) {
				// fields (url, webpack, ...) are handled by their own logic
				customProps.set(prop, node);
			}
		}
	}
	const result = { envNode, customProps };
	compilationMetaDefinitionsMap.set(compilation, result);
	return result;
};

/**
 * Defines the import meta plugin hooks type used by this module.
 * @typedef {object} ImportMetaPluginHooks
 * @property {SyncBailHook<[DestructuringAssignmentProperty], string | void>} propertyInDestructuring
 */

class ImportMetaPlugin {
	/**
	 * Creates an instance of ImportMetaPlugin.
	 * @param {boolean=} resolveBareSpecifiersAsImports resolve a bare `import.meta.resolve` specifier as an ESM import does (enabled by `futureDefaults`)
	 */
	constructor(resolveBareSpecifiersAsImports) {
		this._resolveBareSpecifiersAsImports = Boolean(
			resolveBareSpecifiersAsImports
		);
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				const hooks = ImportMetaPlugin.getCompilationHooks(compilation);

				compilation.dependencyTemplates.set(
					ModuleInitFragmentDependency,
					new ModuleInitFragmentDependency.Template()
				);
				compilation.dependencyFactories.set(
					ImportMetaResolveDependency,
					normalModuleFactory
				);
				compilation.dependencyTemplates.set(
					ImportMetaResolveDependency,
					new ImportMetaResolveDependency.Template()
				);
				if (this._resolveBareSpecifiersAsImports) {
					// A `url` dependency prefers a relative file, as `new URL()` does; a bare
					// specifier names a package, so it is resolved as an ESM import first.
					// Tapped after externals, which see the request as written.
					normalModuleFactory.hooks.resolve.tapAsync(
						PLUGIN_NAME,
						(resolveData, callback) => {
							const { request } = resolveData;
							if (
								!isDependencyKind(
									resolveData.dependencies[0],
									"import-meta-resolve"
								) ||
								RESOLVABLE_SPECIFIER_REGEXP.test(request) ||
								request.includes("!")
							) {
								return callback();
							}
							normalModuleFactory.resolveResource(
								resolveData.contextInfo,
								resolveData.context,
								request,
								normalModuleFactory.getResolver(
									"normal",
									cachedSetProperty(
										resolveData.resolveOptions || EMPTY_RESOLVE_OPTIONS,
										"dependencyType",
										"esm"
									)
								),
								{
									fileDependencies: resolveData.fileDependencies,
									missingDependencies: resolveData.missingDependencies,
									contextDependencies: resolveData.contextDependencies
								},
								(err, resource, resourceData) => {
									if (err) return callback(err);
									// Ignored: the module `NormalModuleFactory` gives an ignored resolve
									if (resource === false) {
										return callback(
											null,
											resolveData.dependencies[0].createIgnoredModule(
												resolveData.context
											)
										);
									}
									if (resourceData && resourceData.path) {
										resolveData.request = `${resourceData.path.replace(
											FILE_NAME_REQUEST_SYNTAX_REGEXP,
											"\0$&"
										)}${resourceData.query}${resourceData.fragment}`;
									}
									callback();
								}
							);
						}
					);
				}
				compilation.dependencyTemplates.set(
					BuildTimeConstDependency,
					new BuildTimeConstDependency.Template()
				);
				compilation.dependencyTemplates.set(
					ImportMetaMainDependency,
					new ImportMetaMainDependency.Template()
				);

				/**
				 * Returns file url.
				 * @param {NormalModule} module module
				 * @returns {string} file url
				 */
				const getUrl = (module) => pathToFileURL(module.resource).toString();
				/**
				 * Processes the provided parser.
				 * @param {Parser} parser parser parser
				 * @param {JavascriptParserOptions} parserOptions parserOptions
				 * @returns {void}
				 */
				const parserHandler = (parser, { importMeta, url }) => {
					if (importMeta === false) {
						const { importMetaName } = compilation.options.output;
						if (importMetaName === "import.meta") {
							// every access is kept as written; marked only, not handled
							const markNative = () => {
								/** @type {BuildInfo} */
								(parser.state.module.buildInfo).nativeImportMeta = true;
							};
							const tap = { name: PLUGIN_NAME, path: true };
							for (const name of IMPORT_META_NAMES) {
								parser.hooks.expression.for(name).tap(tap, markNative);
								parser.hooks.typeof.for(name).tap(tap, markNative);
							}
							parser.hooks.expressionMemberChain
								.for(IMPORT_META)
								.tap(tap, markNative);
							parser.hooks.unhandledExpressionMemberChain
								.for(IMPORT_META)
								.tap(tap, markNative);
							return;
						}

						parser.hooks.expression
							.for(IMPORT_META)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								toConstantDependency(parser, importMetaName)
							);
						return;
					}

					const { envNode, customProps: allCustomProps } =
						collectImportMetaDefinitions(compilation);
					// a non-object definition: DefinePlugin replaces the whole object
					const envIsCustom =
						envNode !== undefined && !(envNode instanceof Map);
					// per-field parser options may disable custom properties too
					/** @type {Map<string, MergedDefinitionNode>} */
					const customProps = new Map();
					for (const [prop, node] of allCustomProps) {
						if (isImportMetaFieldEnabled(importMeta, prop)) {
							customProps.set(prop, node);
						}
					}

					/** @type {Map<string, ValueCacheVersion>} */
					const definitionValueDependencies = new Map();
					/**
					 * @param {string} name value cache key
					 */
					const addDefinitionValueDependency = (name) => {
						const version = compilation.valueCacheVersions.get(name);
						// an undefined version would force a rebuild on every build
						if (version !== undefined) {
							definitionValueDependencies.set(name, version);
						}
					};
					addDefinitionValueDependency(DefinePlugin.VALUE_DEP_MAIN);
					if (isImportMetaFieldEnabled(importMeta, "env")) {
						addDefinitionValueDependency(
							DefinePlugin.VALUE_DEP_PREFIX + IMPORT_META_ENV
						);
						if (envNode instanceof Map) {
							for (const envKey of envNode.keys()) {
								addDefinitionValueDependency(
									`${DefinePlugin.VALUE_DEP_PREFIX + IMPORT_META_ENV}.${envKey}`
								);
							}
						}
					}
					for (const prop of customProps.keys()) {
						addDefinitionValueDependency(
							`${DefinePlugin.VALUE_DEP_PREFIX + IMPORT_META}.${prop}`
						);
					}
					/**
					 * Records value dependencies for every inlined definition so
					 * cached modules rebuild when a definition value changes.
					 * @returns {void}
					 */
					const addDefinitionValueDependencies = () => {
						if (definitionValueDependencies.size === 0) return;
						const buildInfo = parser.state.module.buildInfo;
						/** @type {Map<string, ValueCacheVersion>} */
						const valueDependencies =
							buildInfo.valueDependencies ||
							(buildInfo.valueDependencies = new Map());
						for (const [name, version] of definitionValueDependencies) {
							valueDependencies.set(name, version);
						}
					};
					/**
					 * Renders a merged definition node at a use site.
					 * @param {MergedDefinitionNode | undefined} node node
					 * @param {string} key definition key
					 * @param {Set<string>=} objKeys used keys
					 * @returns {string} code
					 */
					const renderDefinition = (node, key, objKeys) =>
						node === undefined
							? "{}"
							: DefinePlugin.stringifyMergedDefinition(
									compilation,
									parser,
									node,
									key,
									objKeys
								);

					// import.meta direct
					const importMetaUrl = () =>
						JSON.stringify(getUrl(parser.state.module));
					const importMetaWebpackVersion = () =>
						JSON.stringify(WEBPACK_VERSION);
					/**
					 * Initializes the module's shared import.meta object on demand.
					 * @param {Expression | number} expression expression using the object, an id in the tree walk
					 * @returns {string} the object's local binding
					 */
					const getImportMetaObject = (expression) => {
						const existing = importMetaObjects.get(parser.state);
						if (existing !== undefined) return existing;
						const varName = importMetaVarName(parser);
						/** @type {string[]} */
						const knownProps = [];
						if (isImportMetaFieldEnabled(importMeta, "url")) {
							knownProps.push(`url: ${importMetaUrl()}`);
						}
						if (isImportMetaFieldEnabled(importMeta, "webpack")) {
							knownProps.push(`webpack: ${importMetaWebpackVersion()}`);
						}
						if (isImportMetaFieldEnabled(importMeta, "main")) {
							knownProps.push(`main: ${renderImportMetaMain(parser, false)}`);
						}
						if (isImportMetaFieldEnabled(importMeta, "env")) {
							addDefinitionValueDependencies();
							knownProps.push(
								`env: ${renderDefinition(envNode, IMPORT_META_ENV)}`
							);
						}
						for (const [prop, node] of customProps) {
							addDefinitionValueDependencies();
							knownProps.push(
								`${DefinePlugin.toPropertyKey(prop)}: ${renderDefinition(
									node,
									`${IMPORT_META}.${prop}`
								)}`
							);
						}
						const plainInitCode = `var ${varName} = {${knownProps.join(
							", "
						)}};\n`;
						// Each module owns its `import.meta`: it copies the bundle's one
						// and inherits from it, so later host writes stay visible.
						const initCode = preserveUnknown(importMeta)
							? `var ${varName} = Object.assign(Object.create(import.meta), import.meta, {${knownProps.join(
									", "
								)}});\n`
							: plainInitCode;
						/** @type {RawRuntimeRequirements} */
						const initRuntimeRequirements = [
							RuntimeGlobals.moduleCache,
							RuntimeGlobals.entryModuleId,
							RuntimeGlobals.module
						];
						const initCodeRequirements =
							DefinePlugin.getRuntimeRequirements(initCode);
						if (initCodeRequirements) {
							initRuntimeRequirements.push(...initCodeRequirements);
						}
						const initDep = new ModuleInitFragmentDependency(
							initCode,
							initRuntimeRequirements,
							varName,
							// native `import.meta` does not parse in the build-time vm
							initCode === plainInitCode ? undefined : plainInitCode
						);
						initDep.loc = parser.getLocation(expression);
						parser.state.module.addPresentationalDependency(initDep);
						importMetaObjects.set(parser.state, varName);
						return varName;
					};
					/**
					 * Import meta unknown property.
					 * @param {Members} members members
					 * @param {Expression | number} expression expression using the property, an id in the tree walk
					 * @returns {string} property access
					 */
					const importMetaUnknownProperty = (members, expression) => {
						if (
							preserveUnknown(importMeta) &&
							!IMPORT_META_FIELDS.has(members[0])
						) {
							return `${getImportMetaObject(expression)}${propertyAccess(
								members,
								0
							)}`;
						}
						if (
							preserveUnknown(importMeta) ||
							(IMPORT_META_FIELDS.has(members[0]) &&
								!isImportMetaFieldEnabled(importMeta, members[0]))
						) {
							/** @type {BuildInfo} */
							(parser.state.module.buildInfo).nativeImportMeta = true;
							return `import.meta${propertyAccess(members, 0)}`;
						}
						return `${Template.toNormalComment(
							`unsupported import.meta.${members.join(".")}`
						)} undefined${propertyAccess(members, 1)}`;
					};
					/**
					 * @param {string} field field name
					 * @param {Expression | number} expression expression using the property, an id in the tree walk
					 * @returns {string} generated property
					 */
					const importMetaRuntimeProperty = (field, expression) =>
						`[${JSON.stringify(field)}]: ${importMetaUnknownProperty(
							[field],
							expression
						)},`;
					/**
					 * Import meta runtime property for build-time execution.
					 * @param {string} field field name
					 * @returns {string} generated property
					 */
					const importMetaBuildTimeProperty = (field) =>
						`[${JSON.stringify(field)}]: ${Template.toNormalComment(
							`unsupported import.meta.${field}`
						)} undefined,`;

					parser.hooks.typeof
						.for(IMPORT_META)
						.tap(
							{ name: PLUGIN_NAME, path: true },
							toConstantDependency(parser, JSON.stringify("object"))
						);
					parser.hooks.collectDestructuringAssignmentProperties.tap(
						{ name: PLUGIN_NAME, path: true },
						(path, node) => {
							if (path.type(node) === NodeType.MetaProperty) return true;
						}
					);
					// `import.meta` is always replaced by the synthesized object, so it
					// must never become a variable alias: the alias declaration would keep
					// the raw MetaProperty. Staged before DefinePlugin's canRename taps.
					parser.hooks.canRename.for(IMPORT_META).tap(
						{
							name: PLUGIN_NAME,
							stage: IMPORT_META_STAGE_REPLACEMENT,
							path: true
						},
						() => false
					);
					parser.hooks.expression
						.for(IMPORT_META)
						.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
							/** @type {RawRuntimeRequirements} */
							const runtimeRequirements = [];
							const metaProperty = parser.nodeOfPath(path, node);
							const range = path.range(node);

							const referencedPropertiesInDestructuring =
								parser.destructuringAssignmentPropertiesFor(metaProperty);
							if (!referencedPropertiesInDestructuring) {
								const varName = getImportMetaObject(metaProperty);
								const dep = new ConstDependency(
									varName,
									range,
									runtimeRequirements
								);
								dep.loc = parser.getLocation(metaProperty);
								parser.state.module.addPresentationalDependency(dep);
								return true;
							}

							let str = "";
							let strBuildTime = "";
							/**
							 * Appends a property shared by both variants.
							 * @param {string} code generated property
							 */
							const append = (code) => {
								str += code;
								strBuildTime += code;
							};
							/**
							 * Appends a runtime property with its build-time fallback.
							 * @param {string} field field name
							 */
							const appendRuntimeProperty = (field) => {
								str += importMetaRuntimeProperty(field, metaProperty);
								strBuildTime += importMetaBuildTimeProperty(field);
							};
							for (const prop of referencedPropertiesInDestructuring) {
								const fieldEnabled = isImportMetaFieldEnabled(
									importMeta,
									prop.id
								);
								const value = fieldEnabled
									? hooks.propertyInDestructuring.call(prop)
									: undefined;

								if (value) {
									append(value);
									continue;
								}

								switch (prop.id) {
									case "url":
										if (fieldEnabled) {
											append(`url: ${importMetaUrl()},`);
										} else {
											appendRuntimeProperty(prop.id);
										}
										break;
									case "webpack":
										if (fieldEnabled) {
											append(`webpack: ${importMetaWebpackVersion()},`);
										} else {
											appendRuntimeProperty(prop.id);
										}
										break;
									case "main":
										if (fieldEnabled) {
											append(`main: ${renderImportMetaMain(parser, false)},`);
											runtimeRequirements.push(
												RuntimeGlobals.moduleCache,
												RuntimeGlobals.entryModuleId,
												RuntimeGlobals.module
											);
										} else {
											appendRuntimeProperty(prop.id);
										}
										break;
									case "env":
										if (fieldEnabled) {
											addDefinitionValueDependencies();
											append(
												`env: ${renderDefinition(envNode, IMPORT_META_ENV)},`
											);
										} else {
											appendRuntimeProperty(prop.id);
										}
										break;
									default: {
										const node = customProps.get(prop.id);
										if (node !== undefined) {
											addDefinitionValueDependencies();
											append(
												`${DefinePlugin.toPropertyKey(
													prop.id
												)}: ${renderDefinition(
													node,
													`${IMPORT_META}.${prop.id}`
												)},`
											);
										} else {
											appendRuntimeProperty(prop.id);
										}
										break;
									}
								}
							}
							const strCode = `({${str}})`;
							const codeRequirements =
								DefinePlugin.getRuntimeRequirements(strCode);
							if (codeRequirements) {
								runtimeRequirements.push(...codeRequirements);
							}
							const dep =
								strBuildTime === str
									? new ConstDependency(strCode, range, runtimeRequirements)
									: new BuildTimeConstDependency(
											strCode,
											`({${strBuildTime}})`,
											range,
											runtimeRequirements
										);
							dep.loc = parser.getLocation(metaProperty);
							parser.state.module.addPresentationalDependency(dep);
							return true;
						});
					parser.hooks.evaluateTypeof
						.for(IMPORT_META)
						.tap({ name: PLUGIN_NAME, path: true }, evaluateToString("object"));
					parser.hooks.evaluateIdentifier.for(IMPORT_META).tap(
						{ name: PLUGIN_NAME, path: true },
						evaluateToIdentifier(IMPORT_META, IMPORT_META, () => [], true)
					);

					// custom import.meta properties defined only via nested dotted keys,
					// e.g. reading `import.meta.build` with `"import.meta.build.time"` defined
					if (customProps.size > 0) {
						parser.hooks.expressionMemberChain
							.for(IMPORT_META)
							.tap({ name: PLUGIN_NAME, path: true }, (path, expr, members) => {
								const node = customProps.get(members[0]);
								if (node === undefined) return;
								addDefinitionValueDependencies();
								const strCode = `(${renderDefinition(
									node,
									`${IMPORT_META}.${members[0]}`
								)})${propertyAccess(members, 1)}`;
								return toConstantDependency(
									parser,
									strCode,
									DefinePlugin.getRuntimeRequirements(strCode)
								)(path, expr);
							});
					}

					// import.meta.resolve - resolve a static specifier to the emitted
					// asset URL string (the string form of `new URL(x, import.meta.url)`).
					if (isImportMetaFieldEnabled(importMeta, "resolve")) {
						const relative = url === "relative";
						parser.hooks.call
							.for(IMPORT_META_RESOLVE)
							.tap({ name: PLUGIN_NAME, path: true }, (path, call) => {
								// Non-static forms are left untouched for runtime evaluation.
								const request = getImportMetaResolveRequest(path, call, parser);
								if (request === undefined) return;
								const range = path.range(call);
								const dep = new ImportMetaResolveDependency(
									request,
									range,
									range,
									relative
								);
								dep.loc = parser.getLocation(parser.nodeOfPath(path, call));
								parser.state.current.addDependency(dep);
								// The asset drops its wrapper in module output, as for `new URL()`,
								// so its name must be generated before this module reads it
								if (parser.state.compilation.options.output.module) {
									parser.state.module.addCodeGenerationDependency(dep);
								}
								getInnerGraphUtils(parser.state.compilation).onUsage(
									parser.state,
									(e) => (dep.usedByExports = e)
								);
								return true;
							});
						// Computing a URL string is side-effect free, so an unused result
						// can be tree-shaken (matching `new URL(..., import.meta.url)`).
						// every call `isPure` asks about reaches this tap, so it reads ids
						parser.hooks.isPure
							.for("CallExpression")
							.tap({ name: PLUGIN_NAME, path: true }, (path, expr) => {
								const callee = path.field(0, Field.callee, expr);
								if (!isImportMetaResolveCallee(path, callee)) return;
								if (
									getImportMetaResolveRequest(path, expr, parser) !== undefined
								) {
									return true;
								}
							});
					}

					// import.meta.url
					if (isImportMetaFieldEnabled(importMeta, "url")) {
						parser.hooks.typeof
							.for(IMPORT_META_URL)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								toConstantDependency(parser, JSON.stringify("string"))
							);
						parser.hooks.expression
							.for(IMPORT_META_URL)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
								toConstantDependency(parser, importMetaUrl())(path, node)
							);
						parser.hooks.evaluateTypeof
							.for(IMPORT_META_URL)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								evaluateToString("string")
							);
						parser.hooks.evaluateIdentifier
							.for(IMPORT_META_URL)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
								new BasicEvaluatedExpression()
									.setString(getUrl(parser.state.module))
									.setRange(path.range(node))
							);
					}

					// import.meta.webpack
					if (isImportMetaFieldEnabled(importMeta, "webpack")) {
						parser.hooks.expression.for(IMPORT_META_WEBPACK).tap(
							{ name: PLUGIN_NAME, path: true },
							// the space keeps a following `.x` a property read, not a
							// part of the number
							toConstantDependency(parser, `${importMetaWebpackVersion()} `)
						);
						parser.hooks.typeof
							.for(IMPORT_META_WEBPACK)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								toConstantDependency(parser, JSON.stringify("number"))
							);
						parser.hooks.evaluateTypeof
							.for(IMPORT_META_WEBPACK)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								evaluateToString("number")
							);
						parser.hooks.evaluateIdentifier
							.for(IMPORT_META_WEBPACK)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								evaluateToNumber(WEBPACK_VERSION)
							);
					}

					if (isImportMetaFieldEnabled(importMeta, "main")) {
						parser.hooks.expression
							.for(IMPORT_META_MAIN)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) => {
								const dep = new ImportMetaMainDependency(
									renderImportMetaMain(parser, true),
									"false",
									path.range(node),
									[
										RuntimeGlobals.moduleCache,
										RuntimeGlobals.entryModuleId,
										RuntimeGlobals.module
									]
								);
								dep.loc = parser.getLocation(parser.nodeOfPath(path, node));
								parser.state.module.addPresentationalDependency(dep);
								return true;
							});
						parser.hooks.typeof
							.for(IMPORT_META_MAIN)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								toConstantDependency(parser, JSON.stringify("boolean"))
							);
						parser.hooks.evaluateTypeof
							.for(IMPORT_META_MAIN)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								evaluateToString("boolean")
							);
					}

					// import.meta.env
					if (isImportMetaFieldEnabled(importMeta, "env")) {
						parser.hooks.typeof
							.for(IMPORT_META_ENV)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								toConstantDependency(parser, JSON.stringify("object"))
							);
						parser.hooks.expressionMemberChain
							.for(IMPORT_META)
							.tap({ name: PLUGIN_NAME, path: true }, (path, expr, members) => {
								if (members[0] === "env" && members[1]) {
									// members of a custom definition resolve on it at runtime
									if (envIsCustom) return;
									if (!(envNode instanceof Map) || !envNode.has(members[1])) {
										// a local binding may shadow `undefined`
										const strCode = parser.isAsiPosition(path.start(expr))
											? ";(void 0)"
											: "(void 0)";
										return toConstantDependency(parser, strCode)(path, expr);
									}
								}
							});
						parser.hooks.expression.for(IMPORT_META_ENV).tap(
							// before DefinePlugin object defines: merge every definition source
							{
								name: PLUGIN_NAME,
								stage: IMPORT_META_STAGE_REPLACEMENT,
								path: true
							},
							(path, expr) => {
								// a custom definition replaces the whole object via DefinePlugin
								if (envIsCustom) return;
								addDefinitionValueDependencies();
								const destructured =
									parser.destructuringAssignmentPropertiesFor(
										parser.nodeOfPath(path, expr)
									);
								const objKeys =
									destructured &&
									new Set([...destructured].map((prop) => prop.id));
								const code = renderDefinition(
									envNode,
									IMPORT_META_ENV,
									objKeys
								);
								const strCode = parser.isAsiPosition(path.start(expr))
									? `;(${code})`
									: `(${code})`;
								return toConstantDependency(
									parser,
									strCode,
									DefinePlugin.getRuntimeRequirements(strCode)
								)(path, expr);
							}
						);
						parser.hooks.evaluateTypeof
							.for(IMPORT_META_ENV)
							.tap(
								{ name: PLUGIN_NAME, path: true },
								evaluateToString("object")
							);
						parser.hooks.evaluateIdentifier
							.for(IMPORT_META_ENV)
							.tap({ name: PLUGIN_NAME, path: true }, (path, node) =>
								new BasicEvaluatedExpression()
									.setTruthy()
									.setSideEffects(false)
									.setRange(path.range(node))
							);
					}

					// Unknown properties
					parser.hooks.unhandledExpressionMemberChain
						.for(IMPORT_META)
						.tap({ name: PLUGIN_NAME, path: true }, (path, node, members) => {
							const expr = parser.nodeOfPath(path, node);
							// keep import.meta.env unknown property
							// don't evaluate import.meta.env.UNKNOWN_PROPERTY -> undefined.UNKNOWN_PROPERTY
							// `dirname` and `filename` logic in NodeStuffPlugin
							if (
								members[0] === "env" ||
								members[0] === "dirname" ||
								members[0] === "filename"
							) {
								// a disabled `env` is kept as written
								if (
									members[0] === "env" &&
									!isImportMetaFieldEnabled(importMeta, "env")
								) {
									/** @type {BuildInfo} */
									(parser.state.module.buildInfo).nativeImportMeta = true;
								}
								return true;
							}

							// unknown import.meta properties should be determined at runtime
							if (
								preserveUnknown(importMeta) ||
								(IMPORT_META_FIELDS.has(members[0]) &&
									!isImportMetaFieldEnabled(importMeta, members[0]))
							) {
								// Runtime properties are unavailable in the build-time vm.
								const dep = new BuildTimeConstDependency(
									importMetaUnknownProperty(members, expr),
									`${Template.toNormalComment(
										`unsupported import.meta.${members.join(".")}`
									)} undefined${propertyAccess(members, 1)}`,
									path.range(node)
								);
								dep.loc = parser.getLocation(expr);
								parser.state.module.addPresentationalDependency(dep);
								return true;
							}
							const dep = new ConstDependency(
								importMetaUnknownProperty(members, expr),
								path.range(node)
							);
							dep.loc = parser.getLocation(expr);
							parser.state.module.addPresentationalDependency(dep);
							return true;
						});

					// every member reaches this tap, so it reads ids: most reject at once
					parser.hooks.evaluate
						.for("MemberExpression")
						.tap({ name: PLUGIN_NAME, path: true }, (path, expr) => {
							const object = path.field(0, Field.object, expr);
							if (
								path.type(object) !== NodeType.MetaProperty ||
								path.name(path.field(0, Field.meta, object)) !== "import" ||
								path.name(path.field(0, Field.property, object)) !== "meta"
							) {
								return;
							}
							const property = path.field(0, Field.property, expr);
							const computed = path.flag(Flag.computed, expr);
							if (
								path.type(property) !==
								(computed ? NodeType.Literal : NodeType.Identifier)
							) {
								return;
							}
							const prop = String(
								computed ? path.value(property) : path.name(property)
							);
							if (
								!isImportMetaFieldEnabled(importMeta, prop) ||
								(preserveUnknown(importMeta) && !IMPORT_META_FIELDS.has(prop))
							) {
								return;
							}
							if (IMPORT_META_FIELDS.has(prop)) {
								return;
							}
							// custom-defined properties evaluate via DefinePlugin/runtime
							if (customProps.has(prop)) {
								return;
							}
							return new BasicEvaluatedExpression()
								.setUndefined()
								.setRange(path.range(expr));
						});
				};

				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_AUTO)
					.tap(PLUGIN_NAME, parserHandler);
				normalModuleFactory.hooks.parser
					.for(JAVASCRIPT_MODULE_TYPE_ESM)
					.tap(PLUGIN_NAME, parserHandler);
			}
		);
	}
}

ImportMetaPlugin.getCompilationHooks = createHooksRegistry(
	() =>
		/** @type {ImportMetaPluginHooks} */ ({
			propertyInDestructuring: new SyncBailHook(["property"])
		})
);

ImportMetaPlugin.IMPORT_META_DIRNAME = IMPORT_META_DIRNAME;
ImportMetaPlugin.IMPORT_META_FILENAME = IMPORT_META_FILENAME;
ImportMetaPlugin.IMPORT_META_NAMES = IMPORT_META_NAMES;
ImportMetaPlugin.IMPORT_META_STAGE_ESM_DETECTION =
	IMPORT_META_STAGE_ESM_DETECTION;
ImportMetaPlugin.isImportMetaFieldEnabled = isImportMetaFieldEnabled;

module.exports = ImportMetaPlugin;
