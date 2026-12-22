/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { SyncBailHook } = require("tapable");
const { OriginalSource, RawSource } = require("webpack-sources");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const StaticExportsDependency = require("../dependencies/core/StaticExportsDependency");
const { UsageState } = require("../graph/ExportsInfo");
const Module = require("../module/Module");
const {
	ASSET_URL_TYPE,
	ASSET_URL_TYPES,
	CSS_IMPORT_TYPES,
	JAVASCRIPT_TYPE,
	JAVASCRIPT_TYPES,
	NO_TYPES
} = require("../module/ModuleSourceTypeConstants");
const {
	JAVASCRIPT_MODULE_TYPE_DYNAMIC
} = require("../module/ModuleTypeConstants");
const { coreModules } = require("../node/nodeBuiltins");
const ConcatenationScope = require("../optimize/ConcatenationScope");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const InitFragment = require("../template/InitFragment");
const Template = require("../template/Template");
const createHash = require("../util/createHash");
const createHooksRegistry = require("../util/createHooksRegistry");
const { toJsStringLiteral } = require("../util/identifier");
const makeSerializable = require("../util/makeSerializable");
const memoize = require("../util/memoize");
const {
	IDENTIFIER_NAME,
	SAFE_IDENTIFIER,
	propertyAccess
} = require("../util/property");
const { escapeReservedNames } = require("../util/publicPathPlaceholder");
const { register, registerLegacyRequest } = require("../util/serialization");
const extractUrlAndGlobal = require("./extractUrlAndGlobal");

const getEnvironmentNotSupportAsyncWarning = memoize(() =>
	require("../errors/EnvironmentNotSupportAsyncWarning")
);
const getUniversalBuiltinModuleWarning = memoize(() =>
	require("../errors/UniversalBuiltinModuleWarning")
);
const getCssStyleSheetImportWarning = memoize(() =>
	require("../errors/CssStyleSheetImportWarning")
);
const getMissingExternalConfigurationError = memoize(() =>
	require("../errors/MissingExternalConfigurationError")
);

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	ExternalsType,
 * 	HashFunction,
 * 	ExternalItemInterop as ExternalInterop
 * } from "../../declarations/WebpackOptions.js"
 */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph, { ModuleId } from "../graph/ChunkGraph.js" */
/** @import Compilation, { UnsafeCacheData } from "../Compilation.js" */
/** @import { UpdateHashContext } from "../graph/Dependency.js" */
/** @import ExportsInfo from "../graph/ExportsInfo.js" */
/**
 * @import {
 * 	BuildMeta,
 * 	BuildCallback,
 * 	BuildInfo,
 * 	ModuleState,
 * 	CodeGenerationContext,
 * 	CodeGenerationResult,
 * 	CodeGenerationResultData,
 * 	ConcatenationBailoutReasonContext,
 * 	LibIdentOptions,
 * 	LibIdent,
 * 	NeedBuildCallback,
 * 	NeedBuildContext,
 * 	RuntimeRequirements,
 * 	ReadOnlyRuntimeRequirements,
 * 	Sources,
 * 	SourceTypes,
 * 	ModuleKinds
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import { ConnectionState } from "../graph/ModuleGraphConnection.js" */
/** @import NormalModuleFactory from "../module/NormalModuleFactory.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/**
 * @import {
 * 	ChunkRenderContext,
 * 	ChunkRenderContext as GenerateContext
 * } from "../javascript/JavascriptModulesPlugin.js"
 */
/** @import { ImportAttributes } from "../javascript/JavascriptParser.js" */
/** @import { ImportPhaseType } from "../dependencies/core/ImportPhase.js" */
/** @typedef {GenericObjectDeserializerContext<[ExternalModuleRequest, ExternalsType, string, DependencyMeta | undefined, ExternalInterop | undefined, boolean | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[ExternalModuleRequest, ExternalsType, string, DependencyMeta | undefined, ExternalInterop | undefined, boolean | undefined]>} ObjectSerializerContext */
/** @import Hash from "../util/Hash.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

/** @typedef {{ attributes?: ImportAttributes, phase?: ImportPhaseType, externalType: "import" | "module" | undefined }} ImportDependencyMeta */
/** @typedef {{ layer?: string, supports?: string, media?: string, inline?: boolean, sheet?: boolean }} CssImportDependencyMeta */
/** @typedef {{ sourceType: "asset-url" | "css-url" }} AssetDependencyMeta */

/** @typedef {ImportDependencyMeta | CssImportDependencyMeta | AssetDependencyMeta} DependencyMeta */

/**
 * Defines the source data type used by this module.
 * @typedef {object} SourceData
 * @property {boolean=} iife
 * @property {string=} init
 * @property {string} expression
 * @property {InitFragment<ChunkRenderContext>[]=} chunkInitFragments
 * @property {ReadOnlyRuntimeRequirements=} runtimeRequirements
 * @property {[string, string][]=} specifiers
 * @property {string=} externalReexport native reexport source and attributes
 */

/** @typedef {true | [string, string][]} Imported */

/** @type {RuntimeRequirements} */
const RUNTIME_REQUIREMENTS = new Set([RuntimeGlobals.module]);
/** Names that refer to the global object itself in a script external's global */
const GLOBAL_ALIASES = new Set(["window", "self", "globalThis"]);
/** @type {RuntimeRequirements} */
const RUNTIME_REQUIREMENTS_FOR_SCRIPT = new Set([RuntimeGlobals.loadScript]);
/** @type {RuntimeRequirements} */
const RUNTIME_REQUIREMENTS_FOR_SCRIPT_OWN_GLOBAL = new Set([
	RuntimeGlobals.loadScript,
	RuntimeGlobals.hasOwnProperty,
	RuntimeGlobals.global
]);
/** @type {RuntimeRequirements} */
const RUNTIME_REQUIREMENTS_FOR_SCRIPT_OWN_GLOBAL_THIS = new Set([
	RuntimeGlobals.loadScript,
	RuntimeGlobals.hasOwnProperty
]);
/** @type {RuntimeRequirements} */
const RUNTIME_REQUIREMENTS_FOR_MODULE = new Set([
	RuntimeGlobals.definePropertyGetters
]);
/** @type {RuntimeRequirements} */
const EMPTY_RUNTIME_REQUIREMENTS = new Set();

const NODE_PREFIX = "node:";

// externals of these types are wired by the library wrapper, which does its own per-key lookup on object externals
const LIBRARY_WIRED_EXTERNAL_TYPES = new Set([
	"amd",
	"amd-require",
	"umd",
	"umd2",
	"system",
	"jsonp"
]);
// External types that emit a node.js-resolvable specifier (`require`/`import`).
const NODE_RESOLVING_EXTERNAL_TYPES = new Set([
	"commonjs",
	"commonjs2",
	"commonjs-module",
	"commonjs-static",
	"node-commonjs",
	"import",
	"module"
]);

/**
 * Normalizes a node.js core module specifier for the target. Strips `node:`
 * when the target can't resolve a prefixed request, adds `node:` for a universal
 * bundle (which may run on deno/bun where the prefix is required), and otherwise
 * keeps the author's original notation.
 * @param {string | string[]} request the external request
 * @param {ExternalsType} externalType the resolved external type
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {string | string[]} the normalized request
 */
const normalizeNodeCoreModuleRequest = (
	request,
	externalType,
	runtimeTemplate
) => {
	if (!NODE_RESOLVING_EXTERNAL_TYPES.has(externalType)) return request;
	const name = Array.isArray(request) ? request[0] : request;
	if (typeof name !== "string") return request;
	/**
	 * @param {string} next replacement specifier
	 * @returns {string | string[]} request with the specifier swapped
	 */
	const withName = (next) =>
		Array.isArray(request) ? [next, ...request.slice(1)] : next;

	if (
		runtimeTemplate.compilation.options.output.environment
			.nodePrefixForCoreModules === false
	) {
		if (!name.startsWith(NODE_PREFIX)) return request;
		const stripped = name.slice(NODE_PREFIX.length);
		return coreModules.has(stripped) ? withName(stripped) : request;
	}
	if (runtimeTemplate.isUniversalTarget() && !name.startsWith(NODE_PREFIX)) {
		return coreModules.has(name) ? withName(NODE_PREFIX + name) : request;
	}
	return request;
};

/**
 * Gets source for global variable external.
 * @param {string | string[]} variableName the variable name or path
 * @param {string} type the module system
 * @returns {SourceData} the generated source
 */
const getSourceForGlobalVariableExternal = (variableName, type) => {
	if (!Array.isArray(variableName)) {
		// make it an array as the look up works the same basically
		variableName = [variableName];
	}

	// needed for e.g. window["some"]["thing"]
	const objectLookup = variableName
		.map((r) => `[${JSON.stringify(r)}]`)
		.join("");
	return {
		iife: type === "this",
		expression: `${type}${objectLookup}`
	};
};

/** @typedef {string | string[]} ModuleAndSpecifiers */

/**
 * Gets source for common js external.
 * @param {ModuleAndSpecifiers} moduleAndSpecifiers the module request
 * @returns {SourceData} the generated source
 */
const getSourceForCommonJsExternal = (moduleAndSpecifiers) => {
	if (!Array.isArray(moduleAndSpecifiers)) {
		return {
			expression: `require(${JSON.stringify(moduleAndSpecifiers)})`
		};
	}
	const moduleName = moduleAndSpecifiers[0];
	return {
		expression: `require(${JSON.stringify(moduleName)})${propertyAccess(
			moduleAndSpecifiers,
			1
		)}`
	};
};

/**
 * Gets external module node commonjs init fragment.
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {boolean=} universal target may also run outside node (e.g. `["node", "web"]`)
 * @returns {InitFragment<ChunkRenderContext>} code
 */
const getExternalModuleNodeCommonjsInitFragment = (
	runtimeTemplate,
	universal = false
) => {
	const importMetaName =
		runtimeTemplate.compilation.options.output.importMetaName;
	const moduleId = runtimeTemplate.renderNodePrefixForCoreModule("module");

	if (!universal) {
		return new InitFragment(
			`import { createRequire as __WEBPACK_EXTERNAL_createRequire } from ${moduleId};\n${runtimeTemplate.renderConst()} __WEBPACK_EXTERNAL_createRequire_require = __WEBPACK_EXTERNAL_createRequire(${importMetaName}.url);\n`,
			InitFragment.STAGE_ESM_IMPORTS,
			0,
			"external module node-commonjs"
		);
	}

	// defensively obtain `createRequire` so the universal bundle still loads off node
	const content = `${runtimeTemplate.renderConst()} __WEBPACK_EXTERNAL_createRequire_require = ${runtimeTemplate.getBuiltinModule(
		moduleId,
		`.createRequire(${importMetaName}.url)`
	)};\n`;

	return new InitFragment(
		content,
		InitFragment.STAGE_ESM_IMPORTS,
		0,
		"external module node-commonjs universal"
	);
};

/**
 * Gets source for common js external in node module.
 * @param {ModuleAndSpecifiers} moduleAndSpecifiers the module request
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {boolean=} universal target may also run outside node (e.g. `["node", "web"]`)
 * @returns {SourceData} the generated source
 */
const getSourceForCommonJsExternalInNodeModule = (
	moduleAndSpecifiers,
	runtimeTemplate,
	universal = false
) => {
	const chunkInitFragments = [
		getExternalModuleNodeCommonjsInitFragment(runtimeTemplate, universal)
	];
	if (!Array.isArray(moduleAndSpecifiers)) {
		return {
			chunkInitFragments,
			expression: `__WEBPACK_EXTERNAL_createRequire_require(${JSON.stringify(
				moduleAndSpecifiers
			)})`
		};
	}
	const moduleName = moduleAndSpecifiers[0];
	return {
		chunkInitFragments,
		expression: `__WEBPACK_EXTERNAL_createRequire_require(${JSON.stringify(
			moduleName
		)})${propertyAccess(moduleAndSpecifiers, 1)}`
	};
};

/**
 * Gets the node.js core module an external request names.
 * @param {string | string[] | undefined} request the resolved request
 * @returns {string | undefined} the module name, when the request is a core module
 */
const getCoreModuleName = (request) => {
	const name = Array.isArray(request) ? request[0] : request;
	return typeof name === "string" &&
		(name.startsWith(NODE_PREFIX) || coreModules.has(name))
		? name
		: undefined;
};

/**
 * Whether the external is a node core module read through `process.getBuiltinModule()`.
 * The type keeps deciding interop; this decides the loader, for ESM output only.
 * @param {string | string[] | undefined} request the resolved request
 * @param {ExternalsType} externalType the resolved external type
 * @param {Compilation} compilation the compilation
 * @returns {boolean} true, when the builtin getter loads the external
 */
const readsThroughBuiltinGetter = (request, externalType, compilation) => {
	if (
		!compilation.options.output.module ||
		getCoreModuleName(request) === undefined
	) {
		return false;
	}
	const universal = compilation.runtimeTemplate.isUniversalTarget();
	switch (externalType) {
		case "commonjs":
		case "commonjs2":
		case "commonjs-module":
		case "commonjs-static":
		case "node-commonjs":
			// the same cases that otherwise set up `createRequire`
			return (
				(externalType === "node-commonjs" ||
					Boolean(compilation.options.externalsPresets.node)) &&
				(universal ||
					Boolean(
						compilation.options.output.environment.nodeBuiltinModuleGetter
					))
			);
		case "module":
			// a static `import "node:fs"` stops a universal bundle loading in a browser,
			// but it is the only form an older node reads, so swap only for a known getter
			return (
				universal &&
				compilation.options.output.environment.nodeBuiltinModuleGetter === true
			);
	}
	return false;
};

/**
 * Gets source for a node core module external read through `process.getBuiltinModule()`.
 * @param {ModuleAndSpecifiers} moduleAndSpecifiers the module request
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {SourceData} the generated source
 */
const getSourceForBuiltinGetterExternal = (
	moduleAndSpecifiers,
	runtimeTemplate
) => {
	if (!Array.isArray(moduleAndSpecifiers)) {
		return {
			expression: runtimeTemplate.getBuiltinModule(
				JSON.stringify(moduleAndSpecifiers)
			)
		};
	}
	return {
		expression: runtimeTemplate.getBuiltinModule(
			JSON.stringify(moduleAndSpecifiers[0]),
			propertyAccess(moduleAndSpecifiers, 1)
		)
	};
};

/**
 * A phase is syntax the target has to read, with no form to fall back to. Reported
 * like the `import()` check beside it, so the build fails rather than the bundle.
 * @param {ImportPhaseType | undefined} phase the phase the reference asks for
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {void}
 */
const checkPhaseIsSupported = (phase, runtimeTemplate) => {
	if (
		ImportPhaseUtils.isDefer(phase) &&
		!runtimeTemplate.supportsDeferImport()
	) {
		throw new Error(
			"The target environment doesn't support 'import defer', so an external cannot be imported in the defer phase. Set 'output.environment.deferImport' when the target reads it."
		);
	}
	if (
		ImportPhaseUtils.isSource(phase) &&
		!runtimeTemplate.supportsSourceImport()
	) {
		throw new Error(
			"The target environment doesn't support 'import source', so an external cannot be imported in the source phase. Set 'output.environment.sourceImport' when the target reads it."
		);
	}
};

/**
 * Gets source for import external.
 * @param {ModuleAndSpecifiers} moduleAndSpecifiers the module request
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {ImportDependencyMeta=} dependencyMeta the dependency meta
 * @returns {SourceData} the generated source
 */
const getSourceForImportExternal = (
	moduleAndSpecifiers,
	runtimeTemplate,
	dependencyMeta
) => {
	const baseImportName =
		runtimeTemplate.compilation.options.output.importFunctionName;
	if (
		!runtimeTemplate.supportsDynamicImport() &&
		(baseImportName === "import" || baseImportName === "module-import")
	) {
		throw new Error(
			"The target environment doesn't support 'import()' so it's not possible to use external type 'import'"
		);
	}
	const phase = dependencyMeta && dependencyMeta.phase;
	checkPhaseIsSupported(phase, runtimeTemplate);
	// `import.defer(...)` and `import.source(...)` are forms of the native `import(...)`
	// alone, so the phase suffix is emitted only for the default name. Anything
	// else has no phase form, and dropping it would import eagerly instead.
	if (
		baseImportName !== "import" &&
		(ImportPhaseUtils.isDefer(phase) || ImportPhaseUtils.isSource(phase))
	) {
		throw new Error(
			`'import.defer' and 'import.source' are forms of the native 'import()', so an external cannot be imported in a phase while 'output.importFunctionName' is '${baseImportName}'`
		);
	}
	const importName = ImportPhaseUtils.isDefer(phase)
		? "import.defer"
		: ImportPhaseUtils.isSource(phase)
			? "import.source"
			: baseImportName;
	// TODO in the next major release: remove the legacy `assert` keyword, render `with` only
	const attributes =
		dependencyMeta && dependencyMeta.attributes
			? dependencyMeta.attributes._isLegacyAssert
				? `, { assert: ${JSON.stringify(
						dependencyMeta.attributes,
						importAssertionReplacer
					)} }`
				: `, { with: ${JSON.stringify(dependencyMeta.attributes)} }`
			: "";
	// `import.source(...)` resolves to the source object itself, while every other
	// external here resolves to a namespace. Consumers unwrap `default` to reach a
	// source, so hand them that shape rather than a value they read `default` off.
	const asNamespace = ImportPhaseUtils.isSource(phase)
		? `.then(${runtimeTemplate.returningFunction('{ "default": m }', "m")})`
		: "";
	if (!Array.isArray(moduleAndSpecifiers)) {
		return {
			expression: `${importName}(${JSON.stringify(
				moduleAndSpecifiers
			)}${attributes})${asNamespace};`
		};
	}
	if (moduleAndSpecifiers.length === 1) {
		return {
			expression: `${importName}(${JSON.stringify(
				moduleAndSpecifiers[0]
			)}${attributes})${asNamespace};`
		};
	}
	const moduleName = moduleAndSpecifiers[0];
	return {
		expression: `${importName}(${JSON.stringify(
			moduleName
		)}${attributes}).then(${runtimeTemplate.returningFunction(
			`module${propertyAccess(moduleAndSpecifiers, 1)}`,
			"module"
		)});`
	};
};

// TODO in the next major release: remove the legacy `assert` keyword and this replacer
/**
 * Import assertion replacer.
 * @param {string} key key
 * @param {ImportAttributes | string | boolean | undefined} value value
 * @returns {ImportAttributes | string | boolean | undefined} replaced value
 */
const importAssertionReplacer = (key, value) => {
	if (key === "_isLegacyAssert") {
		return;
	}

	return value;
};

/**
 * Renders the import attributes clause of a static import or reexport.
 * @param {ImportDependencyMeta | undefined} dependencyMeta import metadata
 * @returns {string} static import attributes
 */
// TODO in the next major release: remove the legacy `assert` keyword, render `with` only
const getImportAttributes = (dependencyMeta) =>
	dependencyMeta && dependencyMeta.attributes
		? dependencyMeta.attributes._isLegacyAssert
			? ` assert ${JSON.stringify(
					dependencyMeta.attributes,
					importAssertionReplacer
				)}`
			: ` with ${JSON.stringify(dependencyMeta.attributes)}`
		: "";

/**
 * Represents ModuleExternalInitFragment.
 * @extends {InitFragment<GenerateContext>}
 */
class ModuleExternalInitFragment extends InitFragment {
	/**
	 * Creates an instance of ModuleExternalInitFragment.
	 * @param {string} request import source
	 * @param {Imported} imported the imported specifiers
	 * @param {string=} ident recomputed ident
	 * @param {ImportDependencyMeta=} dependencyMeta the dependency meta
	 * @param {HashFunction=} hashFunction the hash function to use, needed without an ident
	 * @param {number=} position where the import goes among the chunk's imports: its module's evaluation order
	 */
	constructor(
		request,
		imported,
		ident,
		dependencyMeta,
		hashFunction,
		position
	) {
		if (ident === undefined) {
			ident = Template.toIdentifier(request);
			if (ident !== request) {
				ident += `_${createHash(/** @type {HashFunction} */ (hashFunction))
					.update(request)
					.digest("hex")
					.slice(0, 8)}`;
			}
			// One request in two phases is two imports, so the phase must reach the dedupe
			// key and the binding name - otherwise one silently replaces the other.
			const phase = dependencyMeta && dependencyMeta.phase;
			if (ImportPhaseUtils.isDefer(phase)) {
				ident += "_defer";
			} else if (ImportPhaseUtils.isSource(phase)) {
				ident += "_source";
			}
		}

		super(
			"",
			InitFragment.STAGE_ESM_IMPORTS,
			position || 0,
			`external module import ${ident} ${
				imported === true ? imported : imported.join(" ")
			}`
		);
		/** @type {string} */
		this._ident = ident;
		/** @type {string} */
		this._request = request;
		/** @type {ImportDependencyMeta | undefined} */
		this._dependencyMeta = dependencyMeta;
		/** @type {string} */
		this._identifier = this.buildIdentifier(ident);
		/** @type {Imported} */
		this._imported = this.buildImported(imported);
	}

	/**
	 * Returns imported.
	 * @returns {Imported} imported
	 */
	getImported() {
		return this._imported;
	}

	/**
	 * Updates imported using the provided imported.
	 * @param {Imported} imported imported
	 */
	setImported(imported) {
		this._imported = imported;
	}

	/**
	 * Returns the source code that will be included as initialization code.
	 * @param {GenerateContext} context context
	 * @returns {string | Source | undefined} the source code that will be included as initialization code
	 */
	getContent(context) {
		const {
			_dependencyMeta: dependencyMeta,
			_imported: imported,
			_request: request,
			_identifier: identifier
		} = this;
		const attributes = getImportAttributes(dependencyMeta);
		const phase = dependencyMeta && dependencyMeta.phase;
		checkPhaseIsSupported(phase, context.runtimeTemplate);
		let content = "";
		if (ImportPhaseUtils.isSource(phase) && imported === true) {
			// There is no `import source * as ns` form: the source phase binds one
			// identifier, so it stands in for the namespace the other branches build.
			content = `import source ${identifier} from ${toJsStringLiteral(
				request
			)}${attributes};\n`;
		} else if (imported === true) {
			// namespace
			const phaseKeyword = ImportPhaseUtils.isDefer(phase) ? "defer " : "";
			content = `import ${phaseKeyword}* as ${identifier} from ${toJsStringLiteral(
				request
			)}${attributes};\n`;
		} else if (imported.length === 0) {
			// just import, no use
			content = `import ${toJsStringLiteral(request)}${attributes};\n`;
		} else if (
			ImportPhaseUtils.isSource(phase) &&
			imported.length === 1 &&
			imported[0][0] === "default"
		) {
			// `import source x from "..."` - the source-phase form binds the source
			// object directly to a single identifier (no namespace, no destructuring).
			content = `import source ${imported[0][1]} from ${toJsStringLiteral(
				request
			)}${attributes};\n`;
		} else {
			content = `import { ${imported
				.map(([name, finalName]) => {
					// An export name that is not an identifier needs the ES2022 string form.
					const importName = IDENTIFIER_NAME.test(name)
						? name
						: escapeReservedNames(toJsStringLiteral(name), "\\u0040");
					if (importName !== finalName) {
						return `${importName} as ${finalName}`;
					}
					return importName;
				})
				.join(", ")} } from ${toJsStringLiteral(request)}${attributes};\n`;
		}
		return content;
	}

	getNamespaceIdentifier() {
		return this._identifier;
	}

	/**
	 * Returns identifier.
	 * @param {string} ident ident
	 * @returns {string} identifier
	 */
	buildIdentifier(ident) {
		return `__WEBPACK_EXTERNAL_MODULE_${ident}__`;
	}

	/**
	 * Returns normalized imported.
	 * @param {Imported} imported imported
	 * @returns {Imported} normalized imported
	 */
	buildImported(imported) {
		if (Array.isArray(imported)) {
			return imported.map(([name]) => {
				// Any other name is hex-encoded behind a leading digit, which an
				// identifier can't start with, so two names never share a binding.
				const ident = `${this._ident}_${
					SAFE_IDENTIFIER.test(name)
						? name
						: `0${Buffer.from(name, "utf8").toString("hex")}`
				}`;
				return [name, this.buildIdentifier(ident)];
			});
		}
		return imported;
	}
}

register(
	ModuleExternalInitFragment,
	"webpack/lib/externals/ExternalModule",
	"ModuleExternalInitFragment",
	{
		/**
		 * Writes the fragment's constructor arguments in order.
		 * @param {ModuleExternalInitFragment} obj fragment
		 * @param {GenericObjectSerializerContext<[ModuleExternalInitFragment["_request"], ModuleExternalInitFragment["_imported"], ModuleExternalInitFragment["_ident"], ModuleExternalInitFragment["_dependencyMeta"], ModuleExternalInitFragment["position"]]>} context context
		 */
		serialize(obj, context) {
			context
				.write(obj._request)
				.write(obj._imported)
				.write(obj._ident)
				.write(obj._dependencyMeta)
				.write(obj.position);
		},
		/**
		 * Reads the fragment's constructor arguments in order.
		 * @param {GenericObjectDeserializerContext<[ModuleExternalInitFragment["_request"], ModuleExternalInitFragment["_imported"], ModuleExternalInitFragment["_ident"], ModuleExternalInitFragment["_dependencyMeta"], ModuleExternalInitFragment["position"]]>} context context
		 * @returns {ModuleExternalInitFragment} fragment
		 */
		deserialize(context) {
			const c1 = context.rest;
			const c2 = c1.rest;
			const c3 = c2.rest;
			return new ModuleExternalInitFragment(
				context.read(),
				c1.read(),
				c2.read(),
				c3.read(),
				undefined,
				c3.rest.read()
			);
		}
	}
);

/**
 * Generates module remapping.
 * @param {string} input input
 * @param {ExportsInfo} exportsInfo the exports info
 * @param {RuntimeSpec=} runtime the runtime
 * @param {RuntimeTemplate=} runtimeTemplate the runtime template
 * @returns {string | undefined} the module remapping
 */
const generateModuleRemapping = (
	input,
	exportsInfo,
	runtime,
	runtimeTemplate
) => {
	if (exportsInfo.otherExportsInfo.getUsed(runtime) === UsageState.Unused) {
		let needsRemapping = false;
		for (const exportInfo of exportsInfo.orderedExports) {
			const used = exportInfo.getUsedName(exportInfo.name, runtime);
			if (
				used !== false &&
				(used !== exportInfo.name || exportInfo.getNestedExportsInfo())
			) {
				needsRemapping = true;
				break;
			}
		}
		if (!needsRemapping) return;
		/** @type {string[]} */
		const properties = [];
		for (const exportInfo of exportsInfo.orderedExports) {
			const used = exportInfo.getUsedName(exportInfo.name, runtime);
			if (used === false) continue;
			const nestedInfo = exportInfo.getNestedExportsInfo();
			if (nestedInfo) {
				const nestedExpr = generateModuleRemapping(
					`${input}${propertyAccess([exportInfo.name])}`,
					nestedInfo
				);
				if (nestedExpr) {
					properties.push(`[${JSON.stringify(used)}]: y(${nestedExpr})`);
					continue;
				}
			}
			properties.push(
				`[${JSON.stringify(used)}]: ${
					/** @type {RuntimeTemplate} */ (runtimeTemplate).returningFunction(
						`${input}${propertyAccess([exportInfo.name])}`
					)
				}`
			);
		}
		return escapeReservedNames(`x({ ${properties.join(", ")} })`, "\\u0040");
	}
};

/**
 * Gets source for module external.
 * @param {ModuleAndSpecifiers} moduleAndSpecifiers the module request
 * @param {ExportsInfo} exportsInfo exports info of this module
 * @param {RuntimeSpec} runtime the runtime
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {ImportDependencyMeta} dependencyMeta the dependency meta
 * @param {number} position the module's rank in evaluation order, which orders the chunk's imports
 * @param {ConcatenationScope=} concatenationScope concatenationScope
 * @returns {SourceData} the generated source
 */
const getSourceForModuleExternal = (
	moduleAndSpecifiers,
	exportsInfo,
	runtime,
	runtimeTemplate,
	dependencyMeta,
	position,
	concatenationScope
) => {
	const phase = dependencyMeta && dependencyMeta.phase;
	/** @type {Imported} */
	let imported = true;
	if (concatenationScope) {
		const usedExports = exportsInfo.getUsedExports(runtime);
		switch (usedExports) {
			case true:
			case null:
				// unknown exports
				imported = true;
				break;
			case false:
				// no used exports
				imported = [];
				break;
			default:
				imported = [...usedExports.entries()];
		}
	}

	if (!Array.isArray(moduleAndSpecifiers)) {
		moduleAndSpecifiers = [moduleAndSpecifiers];
	}

	// Return to `namespace` when the external request includes a specific export
	if (moduleAndSpecifiers.length > 1) {
		imported = true;
	}

	// `import defer` is valid only as `import defer * as ns from "..."`, so the
	// namespace form is kept even where usage analysis would narrow it: defer and
	// concatenation are at odds, lazy against eager.
	if (ImportPhaseUtils.isDefer(phase)) {
		imported = true;
	}

	// A source phase binds `default` alone. With nothing used the list would be empty
	// and emit `import "..."`, evaluating the module whose source was asked for instead.
	if (
		ImportPhaseUtils.isSource(phase) &&
		Array.isArray(imported) &&
		imported.length === 0
	) {
		imported = [["default", "default"]];
	}

	const initFragment = new ModuleExternalInitFragment(
		moduleAndSpecifiers[0],
		imported,
		undefined,
		dependencyMeta,
		runtimeTemplate.compilation.options.output.hashFunction,
		position
	);
	const normalizedImported = initFragment.getImported();

	const baseAccess = `${initFragment.getNamespaceIdentifier()}${propertyAccess(
		moduleAndSpecifiers,
		1
	)}`;
	let expression = baseAccess;

	// A source-phase binding is not a namespace object, so nothing about it can be
	// remapped export by export - the binding itself is what the reference reads.
	const useNamespace = imported === true && !ImportPhaseUtils.isSource(phase);
	/** @type {undefined | string} */
	let moduleRemapping;
	if (useNamespace) {
		moduleRemapping = generateModuleRemapping(
			baseAccess,
			exportsInfo,
			runtime,
			runtimeTemplate
		);
		expression = moduleRemapping || baseAccess;
	}
	return {
		expression,
		externalReexport:
			moduleAndSpecifiers.length === 1 &&
			!ImportPhaseUtils.isDefer(phase) &&
			!ImportPhaseUtils.isSource(phase)
				? `from ${toJsStringLiteral(
						moduleAndSpecifiers[0]
					)}${getImportAttributes(dependencyMeta)}`
				: undefined,
		init: moduleRemapping
			? `${runtimeTemplate.renderConst()} x = ${runtimeTemplate.basicFunction(
					"y",
					`${runtimeTemplate.renderConst()} x = {}; ${
						RuntimeGlobals.definePropertyGetters
					}(x, y); return x`
				)} \n${runtimeTemplate.renderConst()} y = ${runtimeTemplate.returningFunction(
					runtimeTemplate.returningFunction("x"),
					"x"
				)}`
			: undefined,
		specifiers: normalizedImported === true ? undefined : normalizedImported,
		runtimeRequirements: moduleRemapping
			? RUNTIME_REQUIREMENTS_FOR_MODULE
			: undefined,
		chunkInitFragments: [initFragment]
	};
};

/**
 * Gets source for script external.
 * @param {string | string[]} urlAndGlobal the script request
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {SourceData} the generated source
 */
const getSourceForScriptExternal = (urlAndGlobal, runtimeTemplate) => {
	if (typeof urlAndGlobal === "string") {
		urlAndGlobal = extractUrlAndGlobal(urlAndGlobal);
	}
	const url = urlAndGlobal[0];
	const globalName = urlAndGlobal[1];
	// `typeof name` alone is also satisfied by a named element (`<div id="name">`),
	// which named access on the Window object exposes for the bare identifier but
	// never as an own property of the global object, unlike a script's `var name`
	const isIdentifierPath = /^[\w$]+(?:\.[\w$]+)*$/.test(globalName);
	const hasGlobalThis = Boolean(
		runtimeTemplate.compilation.options.output.environment.globalThis
	);
	let alreadyLoaded = `typeof ${globalName} !== "undefined"`;
	let defined = alreadyLoaded;
	let needsGlobal = false;
	if (isIdentifierPath) {
		const parts = globalName.split(".");
		// every part is guarded, as a named element can stand in for any prefix
		defined = parts
			.map(
				(_, i) => `typeof ${parts.slice(0, i + 1).join(".")} !== "undefined"`
			)
			.join(" && ");
		// `window.name` is clobbered at `name`, so test the first non-alias part
		let i = 0;
		while (i < parts.length - 1 && GLOBAL_ALIASES.has(parts[i])) i++;
		needsGlobal = i === 0 && !hasGlobalThis;
		const global =
			i > 0
				? parts.slice(0, i).join(".")
				: hasGlobalThis
					? "globalThis"
					: RuntimeGlobals.global;
		const key = JSON.stringify(parts[i]);
		// A script's `var` makes the root the global's own property; its top-level
		// `let` or `const` keeps the root off the global object entirely.
		alreadyLoaded = `${defined} && (${RuntimeGlobals.hasOwnProperty}(${global}, ${key}) || !(${key} in ${global}))`;
	}
	return {
		init: `${runtimeTemplate.renderConst()} __webpack_error__ = new Error();`,
		expression: `new Promise(${runtimeTemplate.basicFunction(
			"resolve, reject",
			[
				`if(${alreadyLoaded}) return resolve();`,
				`${RuntimeGlobals.loadScript}(${JSON.stringify(
					url
				)}, ${runtimeTemplate.basicFunction("event", [
					`if(${defined}) return resolve();`,
					`${runtimeTemplate.renderConst()} errorType = event && (event.type === 'load' ? 'missing' : event.type);`,
					`${runtimeTemplate.renderConst()} realSrc = event && event.target && event.target.src;`,
					"__webpack_error__.message = 'Loading script failed.\\n(' + errorType + ': ' + realSrc + ')';",
					"__webpack_error__.name = 'ScriptExternalLoadError';",
					"__webpack_error__.type = errorType;",
					"__webpack_error__.request = realSrc;",
					"__webpack_error__.event = event;",
					"reject(__webpack_error__);"
				])}, ${JSON.stringify(globalName)});`
			]
		)}).then(${runtimeTemplate.returningFunction(
			`${globalName}${propertyAccess(urlAndGlobal, 2)}`
		)})`,
		runtimeRequirements: !isIdentifierPath
			? RUNTIME_REQUIREMENTS_FOR_SCRIPT
			: needsGlobal
				? RUNTIME_REQUIREMENTS_FOR_SCRIPT_OWN_GLOBAL
				: RUNTIME_REQUIREMENTS_FOR_SCRIPT_OWN_GLOBAL_THIS
	};
};

/**
 * Gets source for amd-async external. Loads the module at runtime via the
 * asynchronous AMD `require([...])` API and exposes it as an async module,
 * so no AMD library wrapper around the chunk is needed.
 * @param {string | string[]} request the request path
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {SourceData} the generated source
 */
const getSourceForAmdAsyncExternal = (request, runtimeTemplate) => {
	if (!Array.isArray(request)) {
		request = [request];
	}
	const { library } = runtimeTemplate.compilation.options.output;
	const amdRequire =
		library && library.amdContainer
			? `${library.amdContainer}.require`
			: "require";
	return {
		expression: `new Promise(${runtimeTemplate.basicFunction(
			"resolve, reject",
			[
				`if (typeof ${amdRequire} !== "function") return reject(new Error(${JSON.stringify(
					`AMD 'require' is not available to load external module ${request[0]}`
				)}));`,
				`${amdRequire}(${JSON.stringify([
					request[0]
				])}, ${runtimeTemplate.basicFunction(
					"module",
					`resolve(module${propertyAccess(request, 1)});`
				)}, reject);`
			]
		)})`
	};
};

/**
 * Checks external variable.
 * @param {string} variableName the variable name to check
 * @param {string} request the request path
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {string} the generated source
 */
const checkExternalVariable = (variableName, request, runtimeTemplate) =>
	`if(typeof ${variableName} === 'undefined') { ${runtimeTemplate.throwMissingModuleErrorBlock(
		{ request }
	)} }\n`;

/**
 * Gets source for amd or umd external.
 * @param {ModuleId | string} id the module id
 * @param {boolean} optional true, if the module is optional
 * @param {string | string[]} request the request path
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {SourceData} the generated source
 */
const getSourceForAmdOrUmdExternal = (
	id,
	optional,
	request,
	runtimeTemplate
) => {
	const externalVariable = `__WEBPACK_EXTERNAL_MODULE_${Template.toIdentifier(
		`${id}`
	)}__`;
	return {
		init: optional
			? checkExternalVariable(
					externalVariable,
					Array.isArray(request) ? request.join(".") : request,
					runtimeTemplate
				)
			: undefined,
		expression: externalVariable
	};
};

/**
 * Gets source for default case.
 * @param {boolean} optional true, if the module is optional
 * @param {string | string[]} request the request path
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @returns {SourceData} the generated source
 */
const getSourceForDefaultCase = (optional, request, runtimeTemplate) => {
	if (!Array.isArray(request)) {
		// make it an array as the look up works the same basically
		request = [request];
	}

	const variableName = request[0];
	const objectLookup = propertyAccess(request, 1);
	return {
		init: optional
			? checkExternalVariable(variableName, request.join("."), runtimeTemplate)
			: undefined,
		expression: `${variableName}${objectLookup}`
	};
};

/** @typedef {Record<string, string | string[]>} RequestRecord */
/** @typedef {string | string[] | RequestRecord} ExternalModuleRequest */

const createCompilationHooks = () => ({
	/**
	 * @type {SyncBailHook<[Chunk, Compilation], boolean>}
	 * @since 5.106.0
	 */
	chunkCondition: new SyncBailHook(["chunk", "compilation"])
});

/**
 * @typedef {ReturnType<typeof createCompilationHooks>} ExternalModuleHooks
 */

/**
 * Defines the build info properties specific to external modules.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownExternalModuleBuildInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownExternalModuleBuildInfo
 * @property {boolean=} javascriptModule true when emitting an ESM external (`output.module`)
 * @property {boolean=} builtinGetter true when a node core module is read through `process.getBuiltinModule()`
 */

/** @typedef {BuildInfo & KnownExternalModuleBuildInfo} ExternalModuleBuildInfo */

/** @typedef {ModuleState & { buildInfo: ExternalModuleBuildInfo }} ExternalModuleState */

/** @type {WeakMap<ChunkGraph, Map<Module, number>>} */
const moduleExternalRanks = new WeakMap();

/** @extends {Module<ExternalModuleState>} */
class ExternalModule extends Module {
	/**
	 * Creates an instance of ExternalModule.
	 * @param {ExternalModuleRequest} request request
	 * @param {ExternalsType} type type
	 * @param {string} userRequest user request
	 * @param {DependencyMeta=} dependencyMeta dependency meta
	 * @param {ExternalInterop=} interop how the external's exports interoperate with ES module imports
	 * @param {boolean=} sideEffects whether importing the external has side effects (undefined = assume it has)
	 */
	constructor(
		request,
		type,
		userRequest,
		dependencyMeta,
		interop,
		sideEffects
	) {
		super(JAVASCRIPT_MODULE_TYPE_DYNAMIC, null);

		// Info from Factory
		/** @type {ExternalModuleRequest} */
		this.request = request;
		/** @type {ExternalsType} */
		this.externalType = type;
		/** @type {string} */
		this.userRequest = userRequest;
		/** @type {DependencyMeta=} */
		this.dependencyMeta = dependencyMeta;
		/** @type {ExternalInterop | undefined} interop shape of the external's exports (undefined = importer-driven default) */
		this.interop = interop;
		/** @type {boolean | undefined} declared side-effects state (undefined = assume side effects, webpack can't analyze an external) */
		this.sideEffects = sideEffects;
		/** @type {string | undefined} */
		this._identifier = undefined;
		if (sideEffects !== undefined) {
			this.factoryMeta = { sideEffectFree: !sideEffects };
		}
	}

	/**
	 * Returns the source types this module can generate.
	 * @returns {SourceTypes} types available (do not mutate)
	 */
	getSourceTypes() {
		// resolved, so a type rendering no javascript is never reported as a
		// javascript module - that would emit a dead `false` factory in the chunk
		const type = this._resolveExternalType(this.externalType);
		// TODO in the next major release: drop "css-url" once the alias is removed
		if (type === ASSET_URL_TYPE || type === "css-url") {
			return ASSET_URL_TYPES;
		}
		if (type === "css-import") {
			// rendered into the text of the stylesheet importing it instead
			const meta = /** @type {CssImportDependencyMeta | undefined} */ (
				this.dependencyMeta
			);
			return meta && meta.inline ? NO_TYPES : CSS_IMPORT_TYPES;
		}

		return JAVASCRIPT_TYPES;
	}

	/**
	 * Gets the library identifier.
	 * @param {LibIdentOptions} options options
	 * @returns {LibIdent | null} an identifier for library inclusion
	 */
	libIdent(options) {
		return this.userRequest;
	}

	/**
	 * Returns true if the module can be placed in the chunk.
	 * @param {Chunk} chunk the chunk which condition should be checked
	 * @param {Compilation} compilation the compilation
	 * @returns {boolean} true if the module can be placed in the chunk
	 */
	chunkCondition(chunk, compilation) {
		const { chunkCondition } = ExternalModule.getCompilationHooks(compilation);
		const condition = chunkCondition.call(chunk, compilation);
		if (condition !== undefined) return condition;

		const type = this._resolveExternalType(this.externalType);

		// For `import()` externals, keep them in the initial chunk to avoid loading
		// them asynchronously twice and to improve runtime performance.
		if (
			["css-import", "module"].includes(type) &&
			!(
				this.buildInfo &&
				/** @type {ExternalModuleBuildInfo} */ (this.buildInfo).builtinGetter
			)
		) {
			return true;
		}
		return compilation.chunkGraph.getNumberOfEntryModules(chunk) > 0;
	}

	/**
	 * Gets side effects connection state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this module should be connected to referencing modules when consumed for side-effects only
	 */
	getSideEffectsConnectionState(moduleGraph) {
		if (this.factoryMeta !== undefined) {
			if (this.factoryMeta.sideEffectFree) return false;
			if (this.factoryMeta.sideEffectFree === false) return true;
		}
		return true;
	}

	/**
	 * Returns the unique identifier used to reference this module.
	 * @returns {string} a unique identifier of the module
	 */
	identifier() {
		// Concatenation asks once per reference, and building it stringifies the request.
		if (this._identifier !== undefined) return this._identifier;
		let id = `external ${this._resolveExternalType(
			this.externalType
		)} ${JSON.stringify(this.request)}`;
		const meta = /** @type {ImportDependencyMeta | undefined} */ (
			this.dependencyMeta
		);
		if (meta) {
			if (meta.phase) {
				id += `|phase=${ImportPhaseUtils.stringify(meta.phase)}`;
			}
			if (meta.attributes) {
				id += `|attributes=${JSON.stringify(meta.attributes)}`;
			}
			// each `@import` of one url keeps its own conditions
			const cssMeta = /** @type {CssImportDependencyMeta} */ (meta);
			if (cssMeta.layer !== undefined) id += `|layer=${cssMeta.layer}`;
			if (cssMeta.supports) id += `|supports=${cssMeta.supports}`;
			if (cssMeta.media) id += `|media=${cssMeta.media}`;
			if (cssMeta.inline) id += "|inline";
			if (cssMeta.sheet) id += "|sheet";
		}
		if (this.interop) id += `|interop=${this.interop}`;
		// two externals for the same target with a different side-effects state
		// must not be merged into one module
		if (this.sideEffects !== undefined) {
			id += `|sideEffects=${this.sideEffects}`;
		}
		return (this._identifier = id);
	}

	/**
	 * Returns a human-readable identifier for this module.
	 * @param {RequestShortener} requestShortener the request shortener
	 * @returns {string} a user readable identifier of the module
	 */
	readableIdentifier(requestShortener) {
		return `external ${JSON.stringify(this.request)}`;
	}

	/**
	 * Checks whether the module needs to be rebuilt for the current build state.
	 * @param {NeedBuildContext} context context info
	 * @param {NeedBuildCallback} callback callback function, returns true, if the module needs a rebuild
	 * @returns {void}
	 */
	needBuild(context, callback) {
		return callback(null, !this.buildMeta);
	}

	/**
	 * Builds the module using the provided compilation context.
	 * @param {WebpackOptions} options webpack options
	 * @param {Compilation} compilation the compilation
	 * @param {ResolverWithOptions} resolver the resolver
	 * @param {InputFileSystem} fs the file system
	 * @param {BuildCallback} callback callback function
	 * @returns {void}
	 */
	build(options, compilation, resolver, fs, callback) {
		this.buildMeta = {
			async: false,
			exportsType: undefined
		};
		this.buildInfo = {
			strict: true,
			topLevelDeclarations: /** @type {Set<string>} */ (new Set()),
			javascriptModule: compilation.options.output.module
		};
		const { request, externalType } = this._getRequestAndExternalType();
		const builtinGetter = readsThroughBuiltinGetter(
			request,
			externalType,
			compilation
		);
		/** @type {ExternalModuleBuildInfo} */ (this.buildInfo).builtinGetter =
			builtinGetter;
		if (
			compilation.runtimeTemplate.isUniversalTarget() &&
			compilation.options.output.environment.nodeBuiltinModuleGetter !== true
		) {
			const coreModuleName = getCoreModuleName(request);
			// the getter may be missing on node; a static import breaks the browser
			if (builtinGetter || (externalType === "module" && coreModuleName)) {
				const UniversalBuiltinModuleWarning =
					getUniversalBuiltinModuleWarning();
				this.addWarning(
					new UniversalBuiltinModuleWarning(
						/** @type {string} */ (coreModuleName),
						!builtinGetter
					)
				);
			}
		}
		const cssMeta = /** @type {CssImportDependencyMeta | undefined} */ (
			this._resolveExternalType(this.externalType) === "css-import"
				? this.dependencyMeta
				: undefined
		);
		if (cssMeta && cssMeta.sheet) {
			const CssStyleSheetImportWarning = getCssStyleSheetImportWarning();
			this.addWarning(new CssStyleSheetImportWarning(String(request)));
		}
		if (
			request === undefined &&
			typeof this.request === "object" &&
			!Array.isArray(this.request) &&
			!LIBRARY_WIRED_EXTERNAL_TYPES.has(this.externalType)
		) {
			const MissingExternalConfigurationError =
				getMissingExternalConfigurationError();
			this.addError(
				new MissingExternalConfigurationError(this.externalType, this.request)
			);
		}
		this.buildMeta.exportsType = "dynamic";
		let canMangle = false;
		this.clearDependenciesAndBlocks();
		switch (externalType) {
			case "this":
				this.buildInfo.strict = false;
				break;
			case "system":
				if (!Array.isArray(request) || request.length === 1) {
					this.buildMeta.exportsType = "namespace";
					canMangle = true;
				}
				break;
			case "module":
				// the getter returns the module object, not a namespace
				if (builtinGetter) break;
				if (
					/** @type {ExternalModuleBuildInfo} */ (this.buildInfo)
						.javascriptModule
				) {
					if (!Array.isArray(request) || request.length === 1) {
						this.buildMeta.exportsType = "namespace";
						canMangle = true;
					}
				} else {
					this.buildMeta.async = true;
					getEnvironmentNotSupportAsyncWarning().check(
						this,
						compilation.runtimeTemplate,
						"external module"
					);
					if (!Array.isArray(request) || request.length === 1) {
						this.buildMeta.exportsType = "namespace";
						canMangle = false;
					}
				}
				break;
			case "script":
				this.buildMeta.async = true;
				getEnvironmentNotSupportAsyncWarning().check(
					this,
					compilation.runtimeTemplate,
					"external script"
				);
				break;
			case "promise":
				this.buildMeta.async = true;
				getEnvironmentNotSupportAsyncWarning().check(
					this,
					compilation.runtimeTemplate,
					"external promise"
				);
				break;
			case "amd-async":
				this.buildMeta.async = true;
				getEnvironmentNotSupportAsyncWarning().check(
					this,
					compilation.runtimeTemplate,
					"external amd-async"
				);
				break;
			case "import":
				this.buildMeta.async = true;
				getEnvironmentNotSupportAsyncWarning().check(
					this,
					compilation.runtimeTemplate,
					"external import"
				);
				if (!Array.isArray(request) || request.length === 1) {
					this.buildMeta.exportsType = "namespace";
					canMangle = false;
				}
				break;
		}
		if (builtinGetter) {
			// a builtin is never `__esModule`: `default` is the whole module, as in node
			this.buildMeta.exportsType = "default";
			this.buildMeta.defaultObject = "redirect";
		}
		// Opt-in override for how the external's exports interoperate with ESM
		// imports, independent of the importer's strictness (see Rollup's
		// `output.interop`). Only meaningful for a single-request external.
		if (this.interop && (!Array.isArray(request) || request.length === 1)) {
			if (this.interop === "esModule") {
				// external already is an ES module namespace: `default` unboxes to `.default`
				this.buildMeta.exportsType = "namespace";
			} else {
				// "default": treat as CommonJS, `default` is the whole exports (Node.js semantics)
				this.buildMeta.exportsType = "default";
				this.buildMeta.defaultObject = "redirect";
			}
			canMangle = false;
		}
		this.addDependency(new StaticExportsDependency(true, canMangle));
		callback();
	}

	/**
	 * restore unsafe cache data
	 * @param {UnsafeCacheData} unsafeCacheData data from getUnsafeCacheData
	 * @param {NormalModuleFactory} normalModuleFactory the normal module factory handling the unsafe caching
	 */
	restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory) {
		this._restoreFromUnsafeCache(unsafeCacheData, normalModuleFactory);
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(context) {
		switch (this.externalType) {
			case "amd":
			case "amd-require":
			case "umd":
			case "umd2":
			case "system":
			case "jsonp":
				return `${this.externalType} externals can't be concatenated`;
		}
		return undefined;
	}

	/**
	 * Whether a concatenation may defer this module behind its lazy CommonJS
	 * accessor. A generator ignoring `ConcatenationScope#isWrapped` answers false.
	 * @returns {boolean} true, when it may be wrapped
	 */
	canBeWrappedInConcatenation() {
		if (/** @type {BuildMeta} */ (this.buildMeta).async) {
			return false;
		}
		// every other synchronous type is a plain expression; only "module"
		// renders as a hoisted `import` declaration, and passing it the
		// concatenation scope is what narrows it to named specifiers
		return (
			this._resolveExternalType(this.externalType) !== "module" ||
			Boolean(
				/** @type {ExternalModuleBuildInfo} */ (this.buildInfo).builtinGetter
			)
		);
	}

	/**
	 * The request this external resolves to for its own type, with the record form
	 * narrowed to its entry. An array is a module specifier plus a property path.
	 * @returns {string | string[] | undefined} the resolved request
	 */
	getResolvedRequest() {
		return /** @type {string | string[] | undefined} */ (
			this._getRequestAndExternalType().request
		);
	}

	/**
	 * Get request and external type.
	 * @private
	 * @returns {{ request: string | string[], externalType: ExternalsType }} the request and external type
	 */
	_getRequestAndExternalType() {
		let { request, externalType } = this;
		if (typeof request === "object" && !Array.isArray(request)) {
			request = request[externalType];
		}
		externalType = this._resolveExternalType(externalType);
		return { request, externalType };
	}

	/**
	 * The place of this `module` external among the compilation's ones, in the
	 * order ESM evaluates them; adding a bundled module never moves it.
	 * @param {ChunkGraph} chunkGraph the chunk graph, rebuilt on each seal
	 * @param {Iterable<Module>} modules the compilation's modules
	 * @returns {number} its rank
	 */
	_getModuleExternalRank(chunkGraph, modules) {
		let ranks = moduleExternalRanks.get(chunkGraph);
		if (ranks === undefined) {
			const { moduleGraph } = chunkGraph;
			/** @type {[Module, number][]} */
			const ordered = [];
			for (const item of modules) {
				if (
					item instanceof ExternalModule &&
					item._getRequestAndExternalType().externalType === "module"
				) {
					const index = moduleGraph.getPostOrderIndex(item);
					if (index !== null) ordered.push([item, index]);
				}
			}
			ordered.sort((a, b) => a[1] - b[1]);
			ranks = new Map();
			for (let i = 0; i < ordered.length; i++) ranks.set(ordered[i][0], i);
			moduleExternalRanks.set(chunkGraph, ranks);
		}
		const rank = ranks.get(this);
		return rank === undefined ? 0 : rank;
	}

	/**
	 * Resolve the detailed external type from the raw external type.
	 * e.g. resolve "module" or "import" from "module-import" type
	 * @param {ExternalsType} externalType raw external type
	 * @returns {ExternalsType} resolved external type
	 */
	_resolveExternalType(externalType) {
		if (externalType === "module-import") {
			const metaExternalType =
				this.dependencyMeta &&
				/** @type {ImportDependencyMeta} */
				(this.dependencyMeta).externalType;
			if (metaExternalType) {
				return metaExternalType;
			}
			return "module";
		} else if (
			// TODO in the next major release: drop "css-url" once the alias is removed
			externalType === "asset" ||
			externalType === ASSET_URL_TYPE ||
			externalType === "css-url"
		) {
			// the consumer decides: a css `url()` reads the url out of the module
			// (marked by the factory), a `new URL()` requires the `asset` wrapper
			if (
				this.dependencyMeta &&
				/** @type {AssetDependencyMeta} */
				(this.dependencyMeta).sourceType
			) {
				return /** @type {AssetDependencyMeta} */ (this.dependencyMeta)
					.sourceType;
			}

			return "asset";
		}

		return externalType;
	}

	/**
	 * Returns the source data.
	 * @private
	 * @param {string | string[]} request request
	 * @param {ExternalsType} externalType the external type
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {DependencyMeta | undefined} dependencyMeta the dependency meta
	 * @param {ConcatenationScope=} concatenationScope concatenationScope
	 * @returns {SourceData} the source data
	 */
	_getSourceData(
		request,
		externalType,
		runtimeTemplate,
		moduleGraph,
		chunkGraph,
		runtime,
		dependencyMeta,
		concatenationScope
	) {
		request = normalizeNodeCoreModuleRequest(
			request,
			externalType,
			runtimeTemplate
		);
		if (/** @type {ExternalModuleBuildInfo} */ (this.buildInfo).builtinGetter) {
			return getSourceForBuiltinGetterExternal(request, runtimeTemplate);
		}
		switch (externalType) {
			case "this":
			case "window":
			case "self":
				return getSourceForGlobalVariableExternal(request, this.externalType);
			case "global":
				return getSourceForGlobalVariableExternal(
					request,
					runtimeTemplate.globalObject
				);
			case "commonjs":
			case "commonjs2":
			case "commonjs-module":
			case "commonjs-static":
			case "node-commonjs": {
				const { node } = runtimeTemplate.compilation.options.externalsPresets;
				// ESM has no `require`; load via `createRequire` when the target is node
				const createRequireInModule =
					/** @type {ExternalModuleBuildInfo} */ (this.buildInfo)
						.javascriptModule &&
					(externalType === "node-commonjs" || Boolean(node));
				if (!createRequireInModule) {
					return getSourceForCommonJsExternal(request);
				}
				// for a universal target (e.g. `["node", "web"]`) load defensively so the browser doesn't crash
				return getSourceForCommonJsExternalInNodeModule(
					request,
					runtimeTemplate,
					runtimeTemplate.isUniversalTarget()
				);
			}
			case "amd-async":
				return getSourceForAmdAsyncExternal(request, runtimeTemplate);
			case "amd":
			case "amd-require":
			case "umd":
			case "umd2":
			case "system":
			case "jsonp": {
				const id = chunkGraph.getModuleId(this);
				return getSourceForAmdOrUmdExternal(
					id !== null ? id : this.identifier(),
					this.isOptional(moduleGraph),
					request,
					runtimeTemplate
				);
			}
			case "import":
				return getSourceForImportExternal(
					request,
					runtimeTemplate,
					/** @type {ImportDependencyMeta} */ (dependencyMeta)
				);
			case "script":
				return getSourceForScriptExternal(request, runtimeTemplate);
			case "module": {
				if (
					!(
						/** @type {ExternalModuleBuildInfo} */ (this.buildInfo)
							.javascriptModule
					)
				) {
					if (!runtimeTemplate.supportsDynamicImport()) {
						throw new Error(
							`The target environment doesn't support dynamic import() syntax so it's not possible to use external type 'module' within a script${
								runtimeTemplate.supportsEcmaScriptModuleSyntax()
									? "\nDid you mean to build a EcmaScript Module ('output.module: true')?"
									: ""
							}`
						);
					}
					return getSourceForImportExternal(
						request,
						runtimeTemplate,
						/** @type {ImportDependencyMeta} */ (dependencyMeta)
					);
				}
				if (runtimeTemplate.isClassicWorkerRuntime(runtime)) {
					throw new Error(
						'A worker with `type: "classic"` cannot use a module external, because its script cannot contain import declarations. Use a module worker or bundle the dependency.'
					);
				}
				if (!runtimeTemplate.supportsEcmaScriptModuleSyntax()) {
					throw new Error(
						"The target environment doesn't support EcmaScriptModule syntax so it's not possible to use external type 'module'"
					);
				}
				return getSourceForModuleExternal(
					request,
					moduleGraph.getExportsInfo(this),
					runtime,
					runtimeTemplate,
					/** @type {ImportDependencyMeta} */ (dependencyMeta),
					this._getModuleExternalRank(
						chunkGraph,
						runtimeTemplate.compilation.modules
					),
					concatenationScope
				);
			}
			case "var":
			case "promise":
			case "assign":
			default:
				return getSourceForDefaultCase(
					this.isOptional(moduleGraph),
					request,
					runtimeTemplate
				);
		}
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {CodeGenerationContext} context context for code generation
	 * @returns {CodeGenerationResult} result
	 */
	codeGeneration({
		runtimeTemplate,
		moduleGraph,
		chunkGraph,
		runtime,
		concatenationScope
	}) {
		const { request, externalType } = this._getRequestAndExternalType();
		switch (externalType) {
			case "asset": {
				/** @type {Sources} */
				const sources = new Map();
				sources.set(
					JAVASCRIPT_TYPE,
					new RawSource(`module.exports = ${JSON.stringify(request)};`)
				);
				/** @type {CodeGenerationResultData} */
				const data = new Map();
				// The `javascript` url is an expression, as the asset generators give it.
				data.set("url", {
					javascript: toJsStringLiteral(/** @type {string} */ (request))
				});
				return { sources, runtimeRequirements: RUNTIME_REQUIREMENTS, data };
			}
			// TODO in the next major release: remove "css-url" alias
			case "css-url":
			case "asset-url": {
				/** @type {Sources} */
				const sources = new Map();
				/** @type {CodeGenerationResultData} */
				const data = new Map();
				data.set("url", { [ASSET_URL_TYPE]: /** @type {string} */ (request) });
				return { sources, runtimeRequirements: RUNTIME_REQUIREMENTS, data };
			}
			case "css-import": {
				/** @type {Sources} */
				const sources = new Map();
				const dependencyMeta = /** @type {CssImportDependencyMeta} */ (
					this.dependencyMeta
				);
				const layer =
					dependencyMeta.layer === undefined
						? ""
						: dependencyMeta.layer
							? ` layer(${dependencyMeta.layer})`
							: " layer";
				const supports = dependencyMeta.supports
					? ` supports(${dependencyMeta.supports})`
					: "";
				const media = dependencyMeta.media ? ` ${dependencyMeta.media}` : "";
				sources.set(
					"css-import",
					new RawSource(
						`@import url(${JSON.stringify(
							request
						)})${layer}${supports}${media};`
					)
				);
				return {
					sources,
					runtimeRequirements: EMPTY_RUNTIME_REQUIREMENTS
				};
			}
			default: {
				// A wrapped external runs as a module body inside the wrapper, so it
				// renders the plain `module.exports =` form: its exports are read
				// through the wrapper accessor, not through a shared-scope binding.
				const wrapped = Boolean(
					concatenationScope && concatenationScope.isWrapped()
				);
				const sourceData = this._getSourceData(
					request,
					externalType,
					runtimeTemplate,
					moduleGraph,
					chunkGraph,
					runtime,
					this.dependencyMeta,
					wrapped ? undefined : concatenationScope
				);

				// sourceString can be empty str only when there is concatenationScope
				let sourceString = sourceData.expression;
				if (sourceData.iife) {
					sourceString = `(function() { return ${sourceString}; }())`;
				}

				const specifiers = sourceData.specifiers;
				if (specifiers) {
					sourceString = "";
					const scope = /** @type {ConcatenationScope} */ (concatenationScope);
					for (const [specifier, finalName] of specifiers) {
						// the hoisted `import { x as finalName }` binding is a top-level
						// name of the chunk, reserve it before members get renamed
						scope.usedNames.add(finalName);
						scope.registerRawExport(specifier, finalName);
					}
				} else if (concatenationScope && !wrapped) {
					sourceString = `${runtimeTemplate.renderConst()} ${
						ConcatenationScope.NAMESPACE_OBJECT_EXPORT
					} = ${sourceString};`;
					concatenationScope.registerNamespaceExport(
						ConcatenationScope.NAMESPACE_OBJECT_EXPORT
					);
				} else {
					sourceString = `module.exports = ${sourceString};`;
				}
				if (sourceData.init) {
					sourceString = `${sourceData.init}\n${sourceString}`;
				}

				/** @type {undefined | CodeGenerationResultData} */
				let data;
				if (sourceData.chunkInitFragments) {
					data = new Map();
					data.set("chunkInitFragments", sourceData.chunkInitFragments);
				}
				if (sourceData.externalReexport) {
					if (!data) data = new Map();
					data.set("externalReexport", sourceData.externalReexport);
				}

				/** @type {Sources} */
				const sources = new Map();
				if (this.useSourceMap || this.useSimpleSourceMap) {
					sources.set(
						JAVASCRIPT_TYPE,
						new OriginalSource(sourceString, this.identifier())
					);
				} else {
					sources.set(JAVASCRIPT_TYPE, new RawSource(sourceString));
				}

				let runtimeRequirements = sourceData.runtimeRequirements;
				if (!concatenationScope || wrapped) {
					if (!runtimeRequirements) {
						runtimeRequirements = RUNTIME_REQUIREMENTS;
					} else {
						const set = new Set(runtimeRequirements);
						set.add(RuntimeGlobals.module);
						runtimeRequirements = set;
					}
				}

				return {
					sources,
					runtimeRequirements:
						runtimeRequirements || EMPTY_RUNTIME_REQUIREMENTS,
					data
				};
			}
		}
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {string=} type the source type for which the size should be estimated
	 * @returns {number} the estimated size of the module (must be non-zero)
	 */
	size(type) {
		return 42;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash used to track dependencies
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		const { chunkGraph, runtimeTemplate, runtime } = context;
		// A shared external must not reuse a module worker's generation in a classic worker.
		if (
			runtimeTemplate !== undefined &&
			runtimeTemplate.isClassicWorkerRuntime(runtime)
		) {
			hash.update("classic");
		}
		const externalType = this._resolveExternalType(this.externalType);
		hash.update(
			`${externalType}${JSON.stringify(
				this.request
			)}${this.isOptional(chunkGraph.moduleGraph)}`
		);
		// The import is placed by this rank, which can move with no other change.
		if (externalType === "module") {
			hash.update(
				`|order=${
					runtimeTemplate === undefined
						? chunkGraph.moduleGraph.getPostOrderIndex(this)
						: this._getModuleExternalRank(
								chunkGraph,
								runtimeTemplate.compilation.modules
							)
				}`
			);
		}
		const meta = /** @type {ImportDependencyMeta | undefined} */ (
			this.dependencyMeta
		);
		if (meta) {
			if (meta.phase) {
				hash.update(`|phase=${ImportPhaseUtils.stringify(meta.phase)}`);
			}
			if (meta.attributes) {
				hash.update(`|attributes=${JSON.stringify(meta.attributes)}`);
			}
		}
		if (this.interop) hash.update(`|interop=${this.interop}`);
		if (this.sideEffects !== undefined) {
			hash.update(`|sideEffects=${this.sideEffects}`);
		}
		super.updateHash(hash, context);
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.request)
			.write(this.externalType)
			.write(this.userRequest)
			.write(this.dependencyMeta)
			.write(this.interop)
			.write(this.sideEffects);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.request = context.read();
		const c1 = context.rest;
		this.externalType = c1.read();
		const c2 = c1.rest;
		this.userRequest = c2.read();
		const c3 = c2.rest;
		this.dependencyMeta = c3.read();
		const c4 = c3.rest;
		this.interop = c4.read();
		const c5 = c4.rest;
		this.sideEffects = c5.read();

		super.deserialize(c5.rest);
	}
}

ExternalModule.getCompilationHooks = createHooksRegistry(
	createCompilationHooks
);

makeSerializable(ExternalModule, [
	"webpack/lib/externals/ExternalModule",
	// TODO in the next major release: remove, it restores caches written
	// before this moved into lib/externals/
	"webpack/lib/ExternalModule"
]);

// WHY: `ModuleExternalInitFragment` is registered with `register` and a
// serializer of its own, not `makeSerializable`, so the request it moved from
// cannot ride along in the array above.
// TODO in the next major release: remove, it restores caches written
// before this moved into lib/externals/
registerLegacyRequest(
	ModuleExternalInitFragment,
	"webpack/lib/ExternalModule",
	"ModuleExternalInitFragment"
);

ExternalModule.ModuleExternalInitFragment = ModuleExternalInitFragment;
ExternalModule.getExternalModuleNodeCommonjsInitFragment =
	getExternalModuleNodeCommonjsInitFragment;

/** @type {Set<keyof ModuleKinds>} */
ExternalModule.KINDS = new Set([...Module.KINDS, "external"]);

module.exports = ExternalModule;
