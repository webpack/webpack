/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { SyncWaterfallHook } = require("tapable");
const Compilation = require("../Compilation");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const Template = require("../template/Template");
const { guessAsAttribute } = require("./parseResourceHintOptions");

/**
 * @typedef {object} ResourceHintRuntimeModulePluginHooks
 * @property {SyncWaterfallHook<[string]>} linkPrefetch
 * @property {SyncWaterfallHook<[string]>} linkPreload
 */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

/** @type {WeakMap<Compilation, ResourceHintRuntimeModulePluginHooks>} */
const compilationHooksMap = new WeakMap();

class ResourceHintRuntimeModule extends RuntimeModule {
	/**
	 * @param {Compilation} compilation the compilation
	 * @returns {ResourceHintRuntimeModulePluginHooks} hooks
	 */
	static getCompilationHooks(compilation) {
		if (!(compilation instanceof Compilation)) {
			throw new TypeError(
				"The 'compilation' argument must be an instance of Compilation"
			);
		}
		let hooks = compilationHooksMap.get(compilation);
		if (hooks === undefined) {
			hooks = {
				linkPrefetch: new SyncWaterfallHook(["source"]),
				linkPreload: new SyncWaterfallHook(["source"])
			};
			compilationHooksMap.set(compilation, hooks);
		}
		return hooks;
	}

	/**
	 * @param {"prefetch" | "preload"} rel link rel value
	 */
	constructor(rel) {
		super(`asset ${rel}`, RuntimeModule.STAGE_ATTACH);
		this._rel = rel;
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
	 * @this {Attached<ResourceHintRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const outputOptions = compilation.options.output;
		const { crossOriginLoading, environment } = outputOptions;
		// A hint is browser markup: skip it wherever a document is not certain,
		// which a worker's runtime never has.
		const entryOptions = this.chunk.getEntryOptions();
		const withDocumentCheck =
			runtimeTemplate.isNeutralPlatform() ||
			!environment.document ||
			Boolean(entryOptions && entryOptions.worker);
		const rel = this._rel;
		const fnName =
			rel === "prefetch"
				? RuntimeGlobals.prefetchAsset
				: RuntimeGlobals.preloadAsset;
		const hook =
			ResourceHintRuntimeModule.getCompilationHooks(compilation)[
				rel === "prefetch" ? "linkPrefetch" : "linkPreload"
			];

		const body = [
			"if (installed[href]) return href;",
			"installed[href] = 1;",
			hook.call(
				Template.asString([
					"var link = document.createElement('link');",
					`link.rel = ${JSON.stringify(rel)};`,
					"link.href = href;",
					"if (as) link.as = as;",
					"if (type) link.type = type;",
					"if (media) link.media = media;",
					"if (fetchPriority) {",
					Template.indent([
						'link.setAttribute("fetchpriority", fetchPriority);'
					]),
					"}",
					`if (${RuntimeGlobals.scriptNonce}) {`,
					Template.indent(
						`link.setAttribute("nonce", ${RuntimeGlobals.scriptNonce});`
					),
					"}",
					crossOriginLoading
						? crossOriginLoading === "use-credentials"
							? 'link.crossOrigin = "use-credentials";'
							: Template.asString([
									"if (link.href.indexOf(window.location.origin + '/') !== 0) {",
									Template.indent(
										`link.crossOrigin = ${JSON.stringify(crossOriginLoading)};`
									),
									"}"
								])
						: ""
				])
			),
			"document.head.appendChild(link);",
			"return href;"
		];

		const fnBody = withDocumentCheck
			? ["if (typeof document === 'undefined') return href;", ...body]
			: body;

		// `Object.create(null)` keeps the dedupe map free of inherited
		// properties (`toString`, `__proto__`, ...) so any URL string is a
		// safe key.
		return Template.asString([
			"var installed = Object.create(null);",
			`${fnName} = ${runtimeTemplate.basicFunction(
				"href, as, type, media, fetchPriority",
				fnBody
			)};`
		]);
	}
}

ResourceHintRuntimeModule.guessAsAttribute = guessAsAttribute;

module.exports = ResourceHintRuntimeModule;
