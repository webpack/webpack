/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const {
	ASSET_URL_TYPE,
	JAVASCRIPT_TYPE
} = require("../../module/ModuleSourceTypeConstants");
const {
	JAVASCRIPT_MODULE_TYPE_AUTO
} = require("../../module/ModuleTypeConstants");
const {
	getDependencyUsedByExportsCondition
} = require("../../optimize/InnerGraph");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const { getScheme } = require("../../util/URLAbsoluteSpecifier");
const { toFileUrl, toJsStringLiteral } = require("../../util/identifier");
const makeSerializable = require("../../util/makeSerializable");
const {
	PUBLIC_PATH_AUTO,
	PUBLIC_PATH_FULL_HASH
} = require("../../util/publicPathPlaceholder");
const { getReferencedRuntime } = require("../../util/runtime");
const ModuleDependency = require("../core/ModuleDependency");
const createIgnoredAssetModule = require("../helpers/createIgnoredAssetModule");

/** @import { ReplaceSource } from "webpack-sources" */
/**
 * @import Dependency, {
 * 	GetConditionFn,
 * 	UpdateHashContext,
 * 	DependencyKinds
 * } from "../../graph/Dependency.js"
 */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Module from "../../module/Module.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import Hash from "../../util/Hash.js" */
/** @import Generator from "../../module/Generator.js" */
/** @import { NormalModuleBuildInfo } from "../../module/NormalModule.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @import { UsedByExports } from "../../optimize/InnerGraph.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[Range, boolean, UsedByExports | undefined, true | undefined, true | undefined, ("high" | "low" | "auto" | undefined), string | undefined, string | undefined, string | undefined]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[Range, boolean, UsedByExports | undefined, true | undefined, true | undefined, ("high" | "low" | "auto" | undefined), string | undefined, string | undefined, string | undefined]>} ObjectSerializerContext */

/**
 * Tells whether a url resolves to the same place from any base, as a root-relative
 * `output.publicPath` does, so a literal against `import.meta.url` may carry it.
 * @param {string} url the asset url
 * @returns {boolean} true when the url may be baked into the literal
 */
const isRootedUrl = (url) =>
	url.startsWith("/") || getScheme(url) !== undefined;

/**
 * Resolves the static literal specifier (already quoted) for `new URL(<here>, import.meta.url)`,
 * or `null` when the asset url can't be determined statically (e.g. a runtime/dynamic publicPath).
 * @param {URLDependency} dep the dependency
 * @param {DependencyTemplateContext} templateContext the template context
 * @returns {string | null} a JS string literal, or `null` to fall back to the runtime form
 */
const getAnalyzableUrlSpecifier = (dep, templateContext) => {
	const {
		module: consumingModule,
		moduleGraph,
		chunkGraph,
		runtime,
		codeGenerationResults,
		runtimeTemplate
	} = templateContext;
	const assetModule = moduleGraph.getModule(dep);
	if (!assetModule) return null;
	const assetRuntime = codeGenerationResults.getReferencedRuntime(
		assetModule,
		runtime
	);
	if (!codeGenerationResults.has(assetModule, assetRuntime)) return null;
	const urlData = codeGenerationResults.getData(
		assetModule,
		assetRuntime,
		"url"
	);
	const jsUrl = urlData && urlData[JAVASCRIPT_TYPE];
	if (
		typeof jsUrl === "string" &&
		!jsUrl.includes(RuntimeGlobals.require) &&
		// An analyzable wrapper is an expression, not a value - quoting it would nest
		// one `new URL(...)` inside another. Its own literal is rebuilt below instead.
		!jsUrl.includes(runtimeTemplate.compilation.options.output.importMetaName)
	) {
		// The value is already an expression: a quoted literal from the asset
		// generators, the asset external or a data: url module. A rule's public path
		// may be relative, and then only the runtime form reads it against the base.
		if (assetModule.is("normal") && !isRootedUrl(JSON.parse(jsUrl))) {
			return null;
		}
		return jsUrl;
	}
	if (urlData && jsUrl === undefined) {
		// Wrapper dropped for an `asset-url` consumer: an absolute public path resolves
		// the same url from every chunk, so it is already a literal.
		const assetUrl = urlData[ASSET_URL_TYPE];
		// A css or html consumer drops the wrapper too, and its value carries a
		// placeholder only those assets are rendered with - so use the name below.
		if (
			typeof assetUrl === "string" &&
			!assetUrl.includes(PUBLIC_PATH_AUTO) &&
			!assetUrl.includes(PUBLIC_PATH_FULL_HASH) &&
			// A rule's own public path is what the url was built from, and the program
			// replaces `output.publicPath` alone; without one, a value this runtime
			// settled took that place, so the name below is spelled against it instead.
			(codeGenerationResults.getData(
				assetModule,
				assetRuntime,
				"rulePublicPath"
			) === true ||
				runtimeTemplate.settledPublicPath(
					"url",
					chunkGraph,
					consumingModule,
					runtime
				) === undefined)
		) {
			return isRootedUrl(assetUrl) ? toJsStringLiteral(assetUrl) : null;
		}
	}
	// The wrapper concatenates the runtime public path, or was dropped as unread -
	// either way the name is what the literal is built from.
	const filename = codeGenerationResults.getData(
		assetModule,
		assetRuntime,
		"filename"
	);
	if (typeof filename !== "string") return null;
	return runtimeTemplate.getAnalyzableAssetUrl(
		consumingModule,
		chunkGraph,
		toFileUrl(filename),
		runtime
	);
};

class URLDependency extends ModuleDependency {
	/**
	 * Creates an instance of URLDependency.
	 * @param {string} request request
	 * @param {Range} range range of the arguments of new URL( |> ... <| )
	 * @param {Range} outerRange range of the full |> new URL(...) <|
	 * @param {boolean=} relative use relative urls instead of absolute with base uri
	 */
	constructor(request, range, outerRange, relative = false) {
		super(request);
		this.range = range;
		this.outerRange = outerRange;
		/** @type {boolean} */
		this.relative = relative;
		/** @type {UsedByExports | undefined} */
		this.usedByExports = undefined;
		/** @type {true | undefined} */
		this.prefetch = undefined;
		/** @type {true | undefined} */
		this.preload = undefined;
		/** @type {"high" | "low" | "auto" | undefined} */
		this.fetchPriority = undefined;
		/** @type {string | undefined} */
		this.asAttribute = undefined;
		/** @type {string | undefined} */
		this.typeAttribute = undefined;
		/** @type {string | undefined} */
		this.mediaAttribute = undefined;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		super.updateHash(hash, context);
		const { chunkGraph, runtimeTemplate, runtime } = context;
		// ESM output bakes the asset's url into the consumer, so its code generation
		// cache entry follows what the url is made of: the asset's content and what its
		// generator hashes, e.g. a `publicPath` callback's result.
		if (runtimeTemplate !== undefined && runtimeTemplate.isModule()) {
			const module = chunkGraph.moduleGraph.getModule(this);
			if (module !== null && module.is("normal")) {
				const buildInfo = /** @type {NormalModuleBuildInfo} */ (
					module.buildInfo
				);
				if (buildInfo.hash) hash.update(buildInfo.hash);
				/** @type {Generator} */ (module.generator).updateHash(hash, {
					...context,
					module,
					runtime: getReferencedRuntime(
						[...chunkGraph.getModuleRuntimes(module)],
						runtime
					)
				});
			}
		}
		// A classic worker's runtime gets the runtime form, so it is generated apart.
		if (
			runtimeTemplate !== undefined &&
			!this.relative &&
			runtimeTemplate.isModule() &&
			runtimeTemplate.isClassicWorkerRuntime(runtime)
		) {
			hash.update("classic");
		}
		// Only a baked url reads the base; the runtime form is the same text under every
		// base, so hashing one there would cost the code generation cache for nothing.
		if (
			runtimeTemplate === undefined ||
			this.relative ||
			!runtimeTemplate.analyzableUrlReadsBaseUri()
		) {
			return;
		}
		const base = runtimeTemplate.entryBaseUri(runtime);
		// Disagreeing entries keep the runtime form, different code again from the
		// base-less literal `undefined` bakes; an empty base must differ from both.
		if (base === null) hash.update("|");
		// Left out entirely where no entry sets one, so ordinary builds hash as before.
		else if (typeof base === "string") hash.update(`=${base}`);
	}

	get type() {
		return "new URL()";
	}

	get category() {
		return "url";
	}

	/**
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {import("../../errors/WebpackError")[] | null} warnings
	 */
	getWarnings(moduleGraph) {
		const target = moduleGraph.getModule(this);
		if (
			!target ||
			target.type !== JAVASCRIPT_MODULE_TYPE_AUTO ||
			!target.buildMeta ||
			target.buildMeta.exportsType !== "namespace"
		) {
			return null;
		}

		// A namespace can supply its own string conversion through a re-export.
		const exportsInfo = moduleGraph.getExportsInfo(target);
		if (
			exportsInfo.isExportProvided("toString") !== false ||
			exportsInfo.isExportProvided("valueOf") !== false
		) {
			return null;
		}

		const URLNamespaceWarning = require("../../errors/URLNamespaceWarning");

		return [new URLNamespaceWarning(this.request)];
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		return getDependencyUsedByExportsCondition(this, moduleGraph);
	}

	/**
	 * Creates an ignored module.
	 * @param {string} context context directory
	 * @returns {Module} ignored module
	 */
	createIgnoredModule(context) {
		return createIgnoredAssetModule();
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.outerRange)
			.write(this.relative)
			.write(this.usedByExports)
			.write(this.prefetch)
			.write(this.preload)
			.write(this.fetchPriority)
			.write(this.asAttribute)
			.write(this.typeAttribute)
			.write(this.mediaAttribute);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.outerRange = context.read();
		const c1 = context.rest;
		this.relative = c1.read();
		const c2 = c1.rest;
		this.usedByExports = c2.read();
		const c3 = c2.rest;
		this.prefetch = c3.read();
		const c4 = c3.rest;
		this.preload = c4.read();
		const c5 = c4.rest;
		this.fetchPriority = c5.read();
		const c6 = c5.rest;
		this.asAttribute = c6.read();
		const c7 = c6.rest;
		this.typeAttribute = c7.read();
		const c8 = c7.rest;
		this.mediaAttribute = c8.read();
		super.deserialize(c8.rest);
	}
}

URLDependency.Template = class URLDependencyTemplate extends (
	ModuleDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const {
			chunkGraph,
			moduleGraph,
			runtimeRequirements,
			runtimeTemplate,
			runtime
		} = templateContext;
		const dep = /** @type {URLDependency} */ (dependency);
		const connection = moduleGraph.getConnection(dep);
		// Skip rendering depending when dependency is conditional
		if (connection && !connection.isTargetActive(runtime)) {
			source.replace(
				dep.outerRange[0],
				dep.outerRange[1] - 1,
				"undefined /* unused asset import */"
			);
			return;
		}

		// WHY: ESM module output emits the analyzable
		// `new URL("./asset", import.meta.url)` form - a literal specifier, no runtime
		// helpers - so other bundlers and webpack itself can statically follow the
		// asset, while `url: "relative"` keeps the runtime form. A prefetch or preload
		// hint does not force it: the `<link>` is emitted separately at chunk startup
		// (`StartupAssetHintRuntimeModule`), independent of the call site.
		if (
			!dep.relative &&
			runtimeTemplate.supportsAnalyzable(
				"url",
				chunkGraph,
				templateContext.module
			) &&
			!runtimeTemplate.classicWorkerBailout(templateContext.module, runtime)
		) {
			const specifier = getAnalyzableUrlSpecifier(dep, templateContext);
			if (specifier !== null) {
				source.replace(
					dep.range[0],
					dep.range[1] - 1,
					`/* asset import */ ${specifier}, ${runtimeTemplate.compilation.options.output.importMetaName}.url`
				);
				return;
			}
		}

		const moduleRaw = this.getUrlExpression(dep, templateContext);

		if (dep.relative) {
			runtimeRequirements.add(RuntimeGlobals.relativeUrl);
			source.replace(
				dep.outerRange[0],
				dep.outerRange[1] - 1,
				// no leading comment, which a `/` before the expression would turn into `//`
				`new /* asset import */ ${RuntimeGlobals.relativeUrl}(${moduleRaw})`
			);
		} else {
			runtimeRequirements.add(RuntimeGlobals.baseURI);
			source.replace(
				dep.range[0],
				dep.range[1] - 1,
				`/* asset import */ ${moduleRaw}, ${RuntimeGlobals.baseURI}`
			);
		}
	}

	/**
	 * Renders the expression of the url string an asset dependency points to.
	 * @param {URLDependency} dep the dependency
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {string} the url expression, resolved against the base URI
	 */
	getUrlExpression(dep, templateContext) {
		const {
			chunkGraph,
			moduleGraph,
			runtimeRequirements,
			runtimeTemplate,
			codeGenerationResults,
			runtime
		} = templateContext;
		const module = moduleGraph.getModule(dep);
		const assetRuntime =
			module === null
				? runtime
				: codeGenerationResults.getReferencedRuntime(module, runtime);
		// ESM reaches here for a url the literal can't carry: the url the wrapper
		// exports is escaped, unlike a Node wrapper's file path for fs callers.
		if (
			module !== null &&
			runtimeTemplate.isModule() &&
			codeGenerationResults.has(module, assetRuntime)
		) {
			const url = codeGenerationResults.getData(module, assetRuntime, "url");
			const jsUrl = url && url[JAVASCRIPT_TYPE];
			if (typeof jsUrl === "string" && jsUrl.startsWith('"')) return jsUrl;
		}
		// A wrapper-less asset has no exports to require, so concatenate what the wrapper
		// would have - `AssetModulesPlugin` emulates the same for build-time execution.
		const wrapperLess =
			module !== null && !module.getSourceTypes().has(JAVASCRIPT_TYPE);
		const generated =
			wrapperLess && codeGenerationResults.has(module, assetRuntime);
		const filename = generated
			? codeGenerationResults.getData(module, assetRuntime, "filename")
			: undefined;
		const urlData = generated
			? codeGenerationResults.getData(module, assetRuntime, "url")
			: undefined;
		// a generator `publicPath` wins over `output.publicPath`; otherwise `.p` reads it,
		// as an override of `__webpack_public_path__` (e.g. `importModule`) needs
		const assetUrl = urlData && urlData[ASSET_URL_TYPE];
		const { publicPath } = runtimeTemplate.compilation.options.output;
		const urlFilename =
			typeof filename === "string" ? toFileUrl(filename) : undefined;
		let moduleRaw;
		if (
			typeof assetUrl === "string" &&
			urlFilename !== undefined &&
			!assetUrl.includes(PUBLIC_PATH_AUTO) &&
			!assetUrl.includes(PUBLIC_PATH_FULL_HASH) &&
			(publicPath === "auto" ||
				codeGenerationResults.getData(
					/** @type {Module} */ (module),
					assetRuntime,
					"rulePublicPath"
				) ||
				(typeof publicPath === "string" &&
					!publicPath.includes("[") &&
					assetUrl !== `${publicPath}${urlFilename}`))
		) {
			moduleRaw = toJsStringLiteral(assetUrl);
		} else if (wrapperLess && urlFilename !== undefined) {
			runtimeRequirements.add(RuntimeGlobals.publicPath);
			moduleRaw = `${RuntimeGlobals.publicPath} + ${toJsStringLiteral(
				urlFilename
			)}`;
		} else {
			runtimeRequirements.add(RuntimeGlobals.require);
			if (wrapperLess) runtimeRequirements.add(RuntimeGlobals.publicPath);
			moduleRaw = runtimeTemplate.moduleRaw({
				chunkGraph,
				module,
				request: dep.request,
				runtimeRequirements,
				weak: false
			});
		}
		return moduleRaw;
	}
};

makeSerializable(URLDependency, [
	"webpack/lib/dependencies/url/URLDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/URLDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
URLDependency.KINDS = new Set([...ModuleDependency.KINDS, "url"]);

module.exports = URLDependency;
