/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Ivan Kopeykin @vankop
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const { resourceHintsOff } = require("../../prefetch/parseResourceHintOptions");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const { toJsStringLiteral } = require("../../util/identifier");
const makeSerializable = require("../../util/makeSerializable");
const ModuleDependency = require("../core/ModuleDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import AsyncDependenciesBlock from "../../graph/AsyncDependenciesBlock.js" */
/** @import { ReferencedExports, UpdateHashContext, DependencyKinds } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Entrypoint from "../../graph/Entrypoint.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @typedef {GenericObjectDeserializerContext<[WorkerDependencyOptions]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[WorkerDependencyOptions]>} ObjectSerializerContext */
/** @import Hash from "../../util/Hash.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

/**
 * @typedef {object} ResourceHint
 * @property {true=} prefetch emit `<link rel="prefetch">`
 * @property {true=} preload emit `<link rel="preload">` (wins over prefetch when both are set)
 * @property {("high" | "low" | "auto")=} fetchPriority value for the `fetchpriority` attribute
 * @property {string=} as override for the `as` attribute (defaults to `"script"`)
 * @property {string=} type value for the `type` attribute
 * @property {string=} media value for the `media` attribute
 */

/**
 * Represents the worker dependency runtime component.
 * @typedef {object} WorkerDependencyOptions
 * @property {string=} publicPath public path for the worker
 * @property {boolean=} needNewUrl true when need generate `new URL(...)`, otherwise false
 * @property {Range=} workerConstructorRange range of the global `Worker` constructor, set only for the `new Worker()` global syntax that needs a node-target rewrite
 * @property {ResourceHint=} resourceHint resource hint to inject for the worker chunk
 */

class WorkerDependency extends ModuleDependency {
	/**
	 * Creates an instance of WorkerDependency.
	 * @param {string} request request
	 * @param {Range} range range
	 * @param {WorkerDependencyOptions} workerDependencyOptions options
	 */
	constructor(request, range, workerDependencyOptions) {
		super(request);
		this.range = range;
		// If options are updated, don't forget to update the hash and serialization functions
		/** @type {WorkerDependencyOptions} */
		this.options = workerDependencyOptions;
		/** Cache the hash */
		/** @type {undefined | string} */
		this._hashUpdate = undefined;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		return Dependency.NO_EXPORTS_REFERENCED;
	}

	get type() {
		return "new Worker()";
	}

	get category() {
		return "worker";
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		if (this._hashUpdate === undefined) {
			this._hashUpdate = JSON.stringify(this.options);
		}
		hash.update(this._hashUpdate);
		const { runtimeTemplate, runtime } = context;
		if (runtimeTemplate === undefined || !runtimeTemplate.isModule()) return;
		// A classic worker's runtime gets the runtime form, so it is generated apart.
		if (runtimeTemplate.isClassicWorkerRuntime(runtime)) {
			hash.update("classic");
		}
		// A relative worker public path is read against the base the entries agree on,
		// so two runtimes that agree on different ones generate different urls.
		if (
			runtimeTemplate.analyzableWorkerUrlReadsBaseUri(this.options.publicPath)
		) {
			hash.update(
				`base:${JSON.stringify(runtimeTemplate.entryBaseUri(runtime))}`
			);
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.options);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.options = context.read();
		super.deserialize(context.rest);
	}
}

WorkerDependency.Template = class WorkerDependencyTemplate extends (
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
		const { chunkGraph, moduleGraph, runtimeRequirements, runtimeTemplate } =
			templateContext;
		const dep = /** @type {WorkerDependency} */ (dependency);
		const block = /** @type {AsyncDependenciesBlock} */ (
			moduleGraph.getParentBlock(dependency)
		);
		const entrypoint = /** @type {Entrypoint} */ (
			chunkGraph.getBlockChunkGroup(block)
		);
		const chunk = entrypoint.getEntrypointChunk();

		// WHY: ESM module output emits the analyzable
		// `new URL("./worker.<name>.js", import.meta.url)` form - a literal specifier,
		// no runtime helpers - so other bundlers and webpack itself can statically
		// follow the worker. A resource hint does not block it: the `<link>` is
		// emitted at chunk startup instead of wrapping the href, which would turn the
		// specifier into a non-analyzable expression.
		const analyzableSpecifier = runtimeTemplate.getAnalyzableWorkerUrl(
			dep.options.publicPath,
			chunk,
			templateContext.module,
			chunkGraph,
			templateContext.runtime
		);

		if (analyzableSpecifier !== null) {
			// No `<link>` helper is asked for here: this form emits no call, and
			// `ResourceHintPlugin` - which spells the one that fires at startup -
			// declares what that one reads while requirements are still open.
			const urlArgs = `/* worker import */ ${analyzableSpecifier}, ${runtimeTemplate.compilation.options.output.importMetaName}.url`;
			source.replace(
				dep.range[0],
				dep.range[1] - 1,
				dep.options.needNewUrl ? `new URL(${urlArgs})` : urlArgs
			);
		} else {
			// We use the workerPublicPath option if provided, else we fallback to the RuntimeGlobal publicPath
			const workerImportBaseUrl = dep.options.publicPath
				? toJsStringLiteral(dep.options.publicPath)
				: RuntimeGlobals.publicPath;

			runtimeRequirements.add(RuntimeGlobals.publicPath);
			runtimeRequirements.add(RuntimeGlobals.baseURI);
			runtimeRequirements.add(RuntimeGlobals.getChunkScriptFilename);

			const hrefExpr = `${workerImportBaseUrl} + ${
				RuntimeGlobals.getChunkScriptFilename
			}(${toJsStringLiteral(chunk.id)})`;

			// A hard off switch takes every `<link>` out, wherever it was asked for, so a
			// magic comment cannot put a tag in the DOM the configuration forbids -
			// `ResourceHintPlugin` reads the same value before rendering the startup form.
			const hint = resourceHintsOff(runtimeTemplate.compilation.options.output)
				? undefined
				: dep.options.resourceHint;
			const rel =
				hint && hint.preload
					? "preload"
					: hint && hint.prefetch
						? "prefetch"
						: null;
			let wrappedHref;
			if (rel && hint) {
				const fn =
					rel === "preload"
						? RuntimeGlobals.preloadAsset
						: RuntimeGlobals.prefetchAsset;
				runtimeRequirements.add(fn);
				const as = hint.as || "script";
				const args = [
					// The helper writes `link.href`, which the document base resolves - the base
					// this url is read against instead, so the hint names the same file.
					`new URL(${hrefExpr}, ${RuntimeGlobals.baseURI}).href`,
					JSON.stringify(as),
					hint.type ? JSON.stringify(hint.type) : "undefined",
					hint.media ? JSON.stringify(hint.media) : "undefined",
					hint.fetchPriority ? JSON.stringify(hint.fetchPriority) : "undefined"
				];
				wrappedHref = `${fn}(${args.join(", ")})`;
			} else {
				wrappedHref = hrefExpr;
			}

			const workerImportStr = `/* worker import */ ${wrappedHref}, ${RuntimeGlobals.baseURI}`;

			source.replace(
				dep.range[0],
				dep.range[1] - 1,
				dep.options.needNewUrl ? `new URL(${workerImportStr})` : workerImportStr
			);
		}

		// `Worker` is global only on the web, so route node (universal or node-only) through `worker_threads`
		const { platform } = runtimeTemplate.compilation.compiler;
		const ctorRange = dep.options.workerConstructorRange;
		if (
			ctorRange &&
			(runtimeTemplate.isUniversalTarget() || (platform.node && !platform.web))
		) {
			// `__webpack_require__.wc` attaches to `__webpack_require__`; the analyzable
			// branch adds no other requirement that would emit it, so require it here.
			runtimeRequirements.add(RuntimeGlobals.require);
			runtimeRequirements.add(RuntimeGlobals.worker);
			source.replace(ctorRange[0], ctorRange[1] - 1, RuntimeGlobals.worker);
		}
	}
};

makeSerializable(WorkerDependency, [
	"webpack/lib/dependencies/worker/WorkerDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/WorkerDependency"
]);

/** @type {Set<keyof DependencyKinds>} */
WorkerDependency.KINDS = new Set([...ModuleDependency.KINDS, "worker"]);

module.exports = WorkerDependency;
