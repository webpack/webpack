/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

/**
 * the AMD define function
 */
module.exports.amdDefine = "__webpack_require__.amdD";

/**
 * the AMD options
 */
module.exports.amdOptions = "__webpack_require__.amdO";

/**
 * Creates an async module. The body function must be a async function.
 * "module.exports" will be decorated with an AsyncModulePromise.
 * The body function will be called.
 * To handle async dependencies correctly do this: "([a, b, c] = await handleDependencies([a, b, c]));".
 * If "hasAwaitAfterDependencies" is truthy, "handleDependencies()" must be called at the end of the body function.
 * Signature: function(
 * module: Module,
 * body: (handleDependencies: (deps: AsyncModulePromise[]) => Promise<any[]> & () => void,
 * hasAwaitAfterDependencies?: boolean
 * ) => void
 */
module.exports.asyncModule = "__webpack_require__.a";

/**
 * The internal symbol that asyncModule is using.
 */
module.exports.asyncModuleDoneSymbol = "__webpack_require__.aD";

/**
 * The internal symbol that asyncModule is using.
 */
module.exports.asyncModuleExportSymbol = "__webpack_require__.aE";

/**
 * Drives an async module body written as a generator function (used when the
 * target environment supports generators but not `async`/`await`).
 * It runs the generator, resolving each `yield`ed dependency promise, so the
 * body reads like a plain `async` function without emitting `async`/`await`.
 * Signature: function(body: GeneratorFunction) => (handleDependencies, result) => void
 */
module.exports.asyncModuleGenerator = "__webpack_require__.aG";

/**
 * the baseURI of current document
 */
module.exports.baseURI = "__webpack_require__.b";

/**
 * global callback functions for installing chunks
 */
module.exports.chunkCallback = "webpackChunk";

/**
 * the chunk name of the chunk with the runtime
 */
module.exports.chunkName = "__webpack_require__.cn";

/**
 * compatibility get default export
 */
module.exports.compatGetDefaultExport = "__webpack_require__.n";

/**
 * compile a wasm module from id and hash, returning WebAssembly.Module
 */
module.exports.compileWasm = "__webpack_require__.vs";

/**
 * wrap a concatenated module body as a lazy accessor, returning its exports
 */
module.exports.concatenationWrap = "__webpack_require__.cw";

/**
 * apply the `new` return-value rule to a concatenated module's exports
 */
module.exports.constructRequire = "__webpack_require__.cr";

/**
 * create a fake namespace object
 */
module.exports.createFakeNamespaceObject = "__webpack_require__.t";

/**
 * function to promote a string to a TrustedScript using webpack's Trusted
 * Types policy
 * Arguments: (script: string) => TrustedScript
 */
module.exports.createScript = "__webpack_require__.ts";

/**
 * function to promote a string to a TrustedScriptURL using webpack's Trusted
 * Types policy
 * Arguments: (url: string) => TrustedScriptURL
 */
module.exports.createScriptUrl = "__webpack_require__.tu";

module.exports.cssInjectStyle = "__webpack_require__.is";

/**
 * The current scope when getting a module from a remote
 */
module.exports.currentRemoteGetScope = "__webpack_require__.R";

/**
 * resolve async transitive dependencies for deferred module
 */
module.exports.deferredModuleAsyncTransitiveDependencies =
	"__webpack_require__.zT";

/**
 * the internal symbol for getting the async transitive dependencies for deferred module
 */
module.exports.deferredModuleAsyncTransitiveDependenciesSymbol =
	"__webpack_require__.zS";

/**
 * cached deferred namespaces, kept on `__webpack_require__` when hot updates can replace their helper
 */
module.exports.deferredModuleNamespaceCache = "__webpack_require__.zC";

/**
 * the exported property define getters function
 */
module.exports.definePropertyGetters = "__webpack_require__.d";

/**
 * a runtime requirement if definePropertyGetters is called with an array of bindings
 */
module.exports.definePropertyGettersFromArray = "__webpack_require__.d (array)";

/**
 * the chunk ensure function
 */
/**
 * function to dynamically resolve public path at runtime
 */
module.exports.dynamicPublicPath = "__webpack_require__.dp";

module.exports.ensureChunk = "__webpack_require__.e";

/**
 * an object with handlers to ensure a chunk
 */
module.exports.ensureChunkHandlers = "__webpack_require__.f";

/**
 * a runtime requirement if ensureChunkHandlers should include loading of chunk needed for entries
 */
module.exports.ensureChunkIncludeEntries =
	"__webpack_require__.f (include entries)";

/**
 * the module id of the entry point
 */
module.exports.entryModuleId = "__webpack_require__.s";

/**
 * esm module ids
 */
module.exports.esmIds = "__webpack_esm_ids__";

/**
 * esm module decorator
 */
module.exports.esmModuleDecorator = "__webpack_require__.hmd";

/**
 * esm modules
 */
module.exports.esmModules = "__webpack_esm_modules__";

/**
 * esm runtime
 */
module.exports.esmRuntime = "__webpack_esm_runtime__";

/**
 * the internal exports object
 */
module.exports.exports = "__webpack_exports__";

/**
 * method to install a chunk that was loaded somehow
 * Signature: ({ id, ids, modules, runtime }) => void
 */
module.exports.externalInstallChunk = "__webpack_require__.C";

/**
 * the filename of the css part of the chunk
 */
module.exports.getChunkCssFilename = "__webpack_require__.k";

/**
 * the filename of the script part of the chunk
 */
module.exports.getChunkScriptFilename = "__webpack_require__.u";

/**
 * the filename of the css part of the hot update chunk
 */
module.exports.getChunkUpdateCssFilename = "__webpack_require__.hk";

/**
 * the filename of the script part of the hot update chunk
 */
module.exports.getChunkUpdateScriptFilename = "__webpack_require__.hu";

/**
 * function returning the CSS collected while rendering without a DOM as a
 * single string; empty when the styles went into the document instead
 * Arguments: () => string
 */
module.exports.getCssServerStyles = "__webpack_require__.cs";

/**
 * the webpack hash
 */
module.exports.getFullHash = "__webpack_require__.h";

/**
 * function to return webpack's Trusted Types policy
 * Arguments: () => TrustedTypePolicy
 */
module.exports.getTrustedTypesPolicy = "__webpack_require__.tt";

/**
 * the filename of the HMR manifest
 */
module.exports.getUpdateManifestFilename = "__webpack_require__.hmrF";

/**
 * the object url of the worklet bootstrap script (sets up `self`, `location` and
 * a throwing `importScripts` before worklet chunks are added)
 */
module.exports.getWorkletBootstrap = "__webpack_require__.wb";

/**
 * the global object
 */
module.exports.global = "__webpack_require__.g";

/**
 * esm module decorator
 * @deprecated use `esmModuleDecorator` - TODO in the next major release: remove
 */
module.exports.harmonyModuleDecorator = "__webpack_require__.hmd";

/**
 * a flag when a deferred startup callback carries a priority
 */
module.exports.hasChunkPriority = "has chunk priority";

/**
 * a flag when a module/chunk/tree has css modules
 */
module.exports.hasCssModules = "has css modules";

/**
 * a flag when a chunk has a fetch priority
 */
module.exports.hasFetchPriority = "has fetch priority";

/**
 * the shorthand for Object.prototype.hasOwnProperty
 * using of it decreases the compiled bundle size
 */
module.exports.hasOwnProperty = "__webpack_require__.o";

/**
 * a flag when a deferred namespace is built from a known export list
 */
module.exports.hasSealedDeferredNamespace = "has sealed deferred namespace";

/**
 * a flag when a server render may already have put the stylesheets in the
 * document, so the css runtime has to wait for one that has not applied yet
 */
module.exports.hasServerRenderedStylesheets = "has server rendered stylesheets";

/**
 * a flag when a deferred namespace is synthesized from the module's exports
 */
module.exports.hasSynthesizedDeferredNamespace =
	"has synthesized deferred namespace";

/**
 * function holding a chunk loaded by a hot module until the chunk fits the running code
 */
module.exports.hmrCheckChunkVersions = "__webpack_require__.hmrK";

/**
 * object with the sibling chunks loaded for each async chunk group
 */
module.exports.hmrChunkGroups = "__webpack_require__.hmrG";

/**
 * object with the version of each async chunk in the build the runtime runs
 */
module.exports.hmrChunkVersions = "__webpack_require__.hmrV";

/**
 * function downloading the update manifest
 */
module.exports.hmrDownloadManifest = "__webpack_require__.hmrM";

/**
 * array with handler functions to download chunk updates
 */
module.exports.hmrDownloadUpdateHandlers = "__webpack_require__.hmrC";

/**
 * array with handler functions when a module should be invalidated
 */
module.exports.hmrInvalidateModuleHandlers = "__webpack_require__.hmrI";

/**
 * object with the version of each loaded async chunk, as its file states it
 */
module.exports.hmrLoadedChunkVersions = "__webpack_require__.hmrL";

/**
 * object with all hmr module data for all modules
 */
module.exports.hmrModuleData = "__webpack_require__.hmrD";

/**
 * the prefix for storing state of runtime modules when hmr is enabled
 */
module.exports.hmrRuntimeStatePrefix = "__webpack_require__.hmrS";

/**
 * The sharing init sequence function (only runs once per share scope).
 * Has one argument, the name of the share scope.
 * Creates a share scope if not existing
 */
module.exports.initializeSharing = "__webpack_require__.I";

/**
 * instantiate a wasm instance from module exports object, id, hash and importsObject
 */
module.exports.instantiateWasm = "__webpack_require__.v";

/**
 * interceptor for module executions
 */
module.exports.interceptModuleExecution = "__webpack_require__.i";

/**
 * the setters a module library registers for the bindings it exports from hot modules,
 * keyed by module id and local name; an updated module writes through them.
 */
module.exports.liveExportSetters = "__webpack_require__.lE";

/**
 * function to load a script tag.
 * Arguments: (url: string, done: (event) => void), key?: string | number, chunkId?: string | number) => void
 * done function is called when loading has finished or timeout occurred.
 * It will attach to existing script tags with data-webpack == uniqueName + ":" + key or src == url.
 */
module.exports.loadScript = "__webpack_require__.l";

/**
 * make a deferred namespace object
 */
module.exports.makeDeferredNamespaceObject = "__webpack_require__.z";

/**
 * define compatibility on export
 */
module.exports.makeNamespaceObject = "__webpack_require__.r";

/**
 * make a optimized deferred namespace object
 */
module.exports.makeOptimizedDeferredNamespaceObject = "__webpack_require__.zO";

/**
 * the internal module object
 */
module.exports.module = "module";

/**
 * the module cache
 */
module.exports.moduleCache = "__webpack_require__.c";

/**
 * the module functions
 */
module.exports.moduleFactories = "__webpack_require__.m";

/**
 * the module functions, with only write access
 */
module.exports.moduleFactoriesAddOnly = "__webpack_require__.m (add only)";

/**
 * the internal module object
 */
module.exports.moduleId = "module.id";

/**
 * the internal module object
 */
module.exports.moduleLoaded = "module.loaded";

/**
 * node.js module decorator
 */
module.exports.nodeModuleDecorator = "__webpack_require__.nmd";

/**
 * register deferred code, which will run when certain
 * chunks are loaded.
 * Signature: (chunkIds: Id[], fn: () => any, priority: int >= 0 = 0) => any
 * Returned value will be returned directly when all chunks are already loaded
 * When (priority & 1) it will wait for all other handlers with lower priority to
 * be executed before itself is executed
 */
module.exports.onChunksLoaded = "__webpack_require__.O";

/**
 * the asset prefetch function: injects a
 * `<link rel="prefetch">` for an asset module URL
 */
module.exports.prefetchAsset = "__webpack_require__.PA";

/**
 * the chunk prefetch function
 */
module.exports.prefetchChunk = "__webpack_require__.E";

/**
 * an object with handlers to prefetch a chunk
 */
module.exports.prefetchChunkHandlers = "__webpack_require__.F";

/**
 * the asset preload function: injects a
 * `<link rel="preload">` for an asset module URL
 */
module.exports.preloadAsset = "__webpack_require__.LA";

/**
 * the chunk preload function
 */
module.exports.preloadChunk = "__webpack_require__.G";

/**
 * an object with handlers to preload a chunk
 */
module.exports.preloadChunkHandlers = "__webpack_require__.H";

/**
 * the bundle public path
 */
module.exports.publicPath = "__webpack_require__.p";

/**
 * a RelativeURL class when relative URLs are used
 */
module.exports.relativeUrl = "__webpack_require__.U";

/**
 * the internal require function
 */
module.exports.require = "__webpack_require__";

/**
 * access to properties of the internal require function/object
 */
module.exports.requireScope = "__webpack_require__.*";

/**
 * runtime need to return the exports of the last entry module
 */
module.exports.returnExportsFromRuntime = "return-exports-from-runtime";

/**
 * the runtime id of the current runtime
 */
module.exports.runtimeId = "__webpack_require__.j";

/**
 * the script nonce
 */
module.exports.scriptNonce = "__webpack_require__.nc";

/**
 * set .name to "default" for anonymous default exports per ES spec
 */
module.exports.setAnonymousDefaultName = "__webpack_require__.dn";

/**
 * an object with all share scopes
 */
module.exports.shareScopeMap = "__webpack_require__.S";

/**
 * wrap an exports object in a spec Module Namespace Exotic Object
 */
module.exports.specNamespaceObject = "__webpack_require__.ns";

/**
 * startup signal from runtime
 * This will be called when the runtime chunk has been loaded.
 */
module.exports.startup = "__webpack_require__.x";

/**
 * marker requirement that adds the startup runtime module which fires
 * `<link rel="prefetch|preload">` for `new URL(..., import.meta.url)`
 * assets with `webpackPrefetch` / `webpackPreload` hints, before any
 * chunk module evaluates
 */
module.exports.startupAssetHints = "__webpack_require__.SAH";

/**
 * method to startup an entrypoint with needed chunks.
 * Signature: (moduleId: Id, chunkIds: Id[]) => any.
 * Returns the exports of the module or a Promise
 */
module.exports.startupEntrypoint = "__webpack_require__.X";

/**
 * Describes how this item operation behaves.
 * @deprecated
 * creating a default startup function with the entry modules
 */
module.exports.startupNoDefault = "__webpack_require__.x (no default handler)";

/**
 * startup signal from runtime but only used to add logic after the startup
 */
module.exports.startupOnlyAfter = "__webpack_require__.x (only after)";

/**
 * startup signal from runtime but only used to add sync logic before the startup
 */
module.exports.startupOnlyBefore = "__webpack_require__.x (only before)";

/**
 * the System polyfill object
 */
module.exports.system = "__webpack_require__.System";

/**
 * the System.register context object
 */
module.exports.systemContext = "__webpack_require__.y";

/**
 * top-level this need to be the exports object
 */
module.exports.thisAsExports = "top-level-this-exports";

/**
 * to binary helper, convert base64 to Uint8Array
 */
module.exports.toBinary = "__webpack_require__.tb";

/**
 * the uncaught error handler for the webpack runtime
 */
module.exports.uncaughtErrorHandler = "__webpack_require__.oe";

/**
 * an object containing all installed WebAssembly.Instance export objects keyed by module id
 */
module.exports.wasmInstances = "__webpack_require__.w";

/**
 * the Worker constructor for universal targets (global Worker or worker_threads)
 */
module.exports.worker = "__webpack_require__.wc";
