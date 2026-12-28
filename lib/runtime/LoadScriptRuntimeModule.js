/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const { SyncWaterfallHook } = require("tapable");
const Template = require("../template/Template");
const createHooksRegistry = require("../util/createHooksRegistry");
const HelperRuntimeModule = require("./HelperRuntimeModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * How `loadScript` loads: a script tag, `importScripts` or, where neither exists, not at all.
 * @typedef {"script" | "import-scripts" | "unavailable"} ScriptLoader
 */

/**
 * @typedef {object} LoadScriptCompilationHooks
 * @property {SyncWaterfallHook<[string, Chunk]>} createScript
 */
/** @import { Attached } from "./RuntimeModule.js" */

class LoadScriptRuntimeModule extends HelperRuntimeModule {
	/**
	 * @param {boolean=} withCreateScriptUrl use create script url for trusted types
	 * @param {boolean=} withFetchPriority use `fetchPriority` attribute
	 * @param {ScriptLoader=} loader how scripts are loaded, a script tag by default
	 */
	constructor(withCreateScriptUrl, withFetchPriority, loader = "script") {
		super("load script");
		/** @type {boolean | undefined} */
		this._withCreateScriptUrl = withCreateScriptUrl;
		/** @type {boolean | undefined} */
		this._withFetchPriority = withFetchPriority;
		/** @type {ScriptLoader} */
		this._loader = loader;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<LoadScriptRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		if (this._loader === "import-scripts") return this._generateImportScripts();
		if (this._loader === "unavailable") return this._generateUnavailable();
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const outputOptions = compilation.options.output;
		const {
			scriptType,
			chunkLoadTimeout: loadTimeout,
			crossOriginLoading,
			uniqueName,
			charset
		} = outputOptions;
		const fn = RuntimeGlobals.loadScript;

		const { createScript } =
			LoadScriptRuntimeModule.getCompilationHooks(compilation);

		const code = Template.asString([
			"script = document.createElement('script');",
			scriptType ? `script.type = ${JSON.stringify(scriptType)};` : "",
			charset ? "script.charset = 'utf-8';" : "",
			`if (${RuntimeGlobals.scriptNonce}) {`,
			Template.indent(
				`script.setAttribute("nonce", ${RuntimeGlobals.scriptNonce});`
			),
			"}",
			uniqueName
				? 'script.setAttribute("data-webpack", dataWebpackPrefix + key);'
				: "",
			this._withFetchPriority
				? Template.asString([
						"if(fetchPriority) {",
						Template.indent(
							'script.setAttribute("fetchpriority", fetchPriority);'
						),
						"}"
					])
				: "",
			`script.src = ${
				this._withCreateScriptUrl
					? `${RuntimeGlobals.createScriptUrl}(url)`
					: "url"
			};`,
			crossOriginLoading
				? crossOriginLoading === "use-credentials"
					? 'script.crossOrigin = "use-credentials";'
					: Template.asString([
							"if (script.src.indexOf(window.location.origin + '/') !== 0) {",
							Template.indent(
								`script.crossOrigin = ${JSON.stringify(crossOriginLoading)};`
							),
							"}"
						])
				: ""
		]);

		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const lt = runtimeTemplate.renderRuntimeDeclaration();
		const iterable =
			runtimeTemplate.supportsDomIterable() && runtimeTemplate.supportsForOf();
		return Template.asString([
			`${cst} inProgress = {};`,
			uniqueName
				? `${cst} dataWebpackPrefix = ${JSON.stringify(`${uniqueName}:`)};`
				: "// data-webpack is not used as build has no uniqueName",
			"// loadScript function to load a script via script tag",
			`${fn} = ${runtimeTemplate.basicFunction(
				`url, done, key, chunkId${
					this._withFetchPriority ? ", fetchPriority" : ""
				}`,
				[
					"if(inProgress[url]) { inProgress[url].push(done); return; }",
					`${lt} script, needAttach;`,
					"if(key !== undefined) {",
					Template.indent([
						...(iterable
							? [`for(${cst} s of document.getElementsByTagName("script")) {`]
							: [
									`${cst} scripts = document.getElementsByTagName("script");`,
									"for(var i = 0; i < scripts.length; i++) {"
								]),
						Template.indent([
							...(iterable ? [] : [`${cst} s = scripts[i];`]),
							// Only a tag that runs as script can load the chunk; a rare JavaScript
							// MIME type (`text/jscript`) takes the safe side and gets a new tag
							`if((s.getAttribute("src") == url${
								uniqueName
									? ' || s.getAttribute("data-webpack") == dataWebpackPrefix + key'
									: ""
							}) && /^(module|(text|application)\\/(x-)?(java|ecma)script)?$/i.test(s.type)) { script = s; break; }`
						]),
						"}"
					]),
					"}",
					"if(!script) {",
					Template.indent([
						"needAttach = true;",
						createScript.call(code, this.chunk)
					]),
					"}",
					"inProgress[url] = [done];",
					`${cst} onScriptComplete = ${runtimeTemplate.basicFunction(
						"prev, event",
						Template.asString([
							"// avoid mem leaks in IE.",
							"script.onerror = script.onload = null;",
							"clearTimeout(timeout);",
							`${cst} doneFns = inProgress[url];`,
							"delete inProgress[url];",
							`${runtimeTemplate.optionalChaining(
								"doneFns",
								`forEach(${runtimeTemplate.returningFunction("fn(event)", "fn")})`
							)};`,
							// Removed after the callbacks: a parent's `removeChild` can be
							// shadowed (a form with such a named input) and throw.
							// `remove()` does nothing for a script without a parent
							runtimeTemplate.supportsDomAppendRemove()
								? "script.remove();"
								: `${runtimeTemplate.optionalChaining(
										"script.parentNode",
										"removeChild(script)"
									)};`,
							"if(prev) return prev(event);"
						])
					)}`,
					`${cst} timeout = setTimeout(onScriptComplete.bind(0, 0, { type: 'timeout', target: script }), ${loadTimeout});`,
					"script.onerror = onScriptComplete.bind(0, script.onerror);",
					"script.onload = onScriptComplete.bind(0, script.onload);",
					`needAttach && document.head.${
						runtimeTemplate.supportsDomAppendRemove() ? "append" : "appendChild"
					}(script);`
				]
			)};`
		]);
	}

	/**
	 * Generates a `loadScript` that reports script-tag-like `load`/`error` events.
	 * @this {Attached<LoadScriptRuntimeModule>}
	 * @returns {string} runtime code
	 */
	_generateImportScripts() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const fn = RuntimeGlobals.loadScript;
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		const url = this._withCreateScriptUrl
			? `${RuntimeGlobals.createScriptUrl}(url)`
			: "url";
		return Template.asString([
			"// loadScript function to load a script via importScripts",
			`${fn} = ${runtimeTemplate.basicFunction("url, done", [
				`${cst} event = { type: 'load', target: { src: url } };`,
				`try { importScripts(${url}); } catch (_) { event.type = 'error'; }`,
				"done(event);"
			])};`
		]);
	}

	/**
	 * Generates a `loadScript` that throws, for a worker with neither `document` nor `importScripts`.
	 * @this {Attached<LoadScriptRuntimeModule>}
	 * @returns {string} runtime code
	 */
	_generateUnavailable() {
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		const fn = RuntimeGlobals.loadScript;
		return Template.asString([
			"// loadScript is unavailable: this worker has no document and no importScripts",
			`${fn} = ${runtimeTemplate.basicFunction("url", [
				`throw new Error(${JSON.stringify("Loading script ")} + url + ${JSON.stringify(
					' failed: this worker has neither document nor importScripts, use the "module" or "import" external type instead'
				)});`
			])};`
		]);
	}
}

LoadScriptRuntimeModule.getCompilationHooks = createHooksRegistry(
	() =>
		/** @type {LoadScriptCompilationHooks} */ ({
			createScript: new SyncWaterfallHook(["source", "chunk"])
		})
);

module.exports = LoadScriptRuntimeModule;
