/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { isAbsolute, join } = require("../fs/fs");
const { getContext } = require("../loaders/LoaderRunner");
const NormalModule = require("../module/NormalModule");

const { parseResource } = require("../util/identifier");
const memoize = require("../util/memoize");

const getModuleNotFoundError = memoize(() =>
	require("../errors/ModuleNotFoundError")
);

const DEFAULT_SCHEME = "virtual";

const PLUGIN_NAME = "VirtualUrlPlugin";

/** @import Compiler from "../Compiler.js" */
/** @import { NormalModuleBuildInfo, LoaderContext } from "../module/NormalModule.js" */

/**
 * @jsonType boolean
 * @inline
 * @typedef {true} VirtualModuleVersion
 */

/**
 * A virtual module definition.
 * @typedef {object} VirtualModule
 * @property {string=} context The context for the virtual module. A string path. Defaults to 'auto', which will try to resolve the context from the module id.
 * @property {SourceFn} source The source function that provides the virtual content.
 * @property {string=} type The module type.
 * @property {VirtualModuleVersion | string | VersionFn=} version Optional version function or value for cache invalidation.
 */

/**
 * A virtual module can be a string, a function, or a VirtualModule object.
 * @typedef {string | SourceFn | VirtualModule} VirtualModuleContent
 */

/**
 * Options for building virtual resources.
 * @typedef {object} VirtualUrlOptions
 * @property {string=} context The default context for virtual modules. A string path. Defaults to 'auto', which will try to resolve the context from the module id.
 * @property {{ [key: string]: VirtualModuleContent }} modules The virtual modules configuration.
 * @property {string=} scheme The URL scheme to use for virtual resources.
 */

/**
 * @schema plugins/schemes/VirtualUrlPlugin
 * @typedef {VirtualUrlOptions} VirtualUrlPluginOptions
 */

/**
 * @inline
 * @tsType import('./VirtualUrlPlugin').SourceFn
 * @typedef {(loaderContext: LoaderContext<LoaderOptions>) => Promise<string | Buffer> | string | Buffer} SourceFn
 */
/**
 * @inline
 * @tsType import('./VirtualUrlPlugin').VersionFn
 * @typedef {() => string} VersionFn
 */
/** @typedef {{ [key: string]: VirtualModuleContent }} VirtualModules */

/** @import { LoaderOptions } from "../loaders/LoaderRunner.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */

/**
 * Normalizes a virtual module definition into a standard format
 * @param {VirtualModuleContent} virtualConfig The virtual module to normalize
 * @returns {VirtualModule} The normalized virtual module
 */
function normalizeModule(virtualConfig) {
	if (typeof virtualConfig === "string") {
		return {
			type: "",
			source() {
				return virtualConfig;
			}
		};
	} else if (typeof virtualConfig === "function") {
		return {
			type: "",
			source: virtualConfig
		};
	}
	return virtualConfig;
}

/** @typedef {{ [key: string]: VirtualModule }} NormalizedModules */

/**
 * Normalizes all virtual modules with the given scheme
 * @param {VirtualModules} virtualConfigs The virtual modules to normalize
 * @param {string} scheme The URL scheme to use
 * @returns {NormalizedModules} The normalized virtual modules
 */
function normalizeModules(virtualConfigs, scheme) {
	return Object.keys(virtualConfigs).reduce((pre, id) => {
		pre[toVid(id, scheme)] = normalizeModule(virtualConfigs[id]);
		return pre;
	}, /** @type {NormalizedModules} */ ({}));
}

/**
 * Converts a module id and scheme to a virtual module id
 * @param {string} id The module id
 * @param {string} scheme The URL scheme
 * @returns {string} The virtual module id
 */
function toVid(id, scheme) {
	return `${scheme}:${id}`;
}

/**
 * Converts a virtual module id to a module id
 * @param {string} vid The virtual module id
 * @param {string} scheme The URL scheme
 * @returns {string} The module id
 */
function fromVid(vid, scheme) {
	return vid.replace(`${scheme}:`, "");
}

const VALUE_DEP_VERSION = `webpack/${PLUGIN_NAME}/version`;

/**
 * Converts a module id and scheme to a cache key
 * @param {string} id The module id
 * @param {string} scheme The URL scheme
 * @returns {string} The cache key
 */
function toCacheKey(id, scheme) {
	return `${VALUE_DEP_VERSION}/${toVid(id, scheme)}`;
}

class VirtualUrlPlugin {
	/**
	 * Creates an instance of VirtualUrlPlugin.
	 * @param {VirtualModules} modules The virtual modules
	 * @param {Omit<VirtualUrlOptions, "modules"> | string=} schemeOrOptions The URL scheme to use
	 */
	constructor(modules, schemeOrOptions) {
		/** @type {VirtualUrlOptions} */
		this.options = {
			modules,
			...(typeof schemeOrOptions === "string"
				? { scheme: schemeOrOptions }
				: schemeOrOptions || {})
		};

		/** @type {string} */
		this.scheme = this.options.scheme || DEFAULT_SCHEME;
		/** @type {VirtualUrlOptions["context"]} */
		this.context = this.options.context || "auto";
		/** @type {NormalizedModules} */
		this.modules = normalizeModules(this.options.modules, this.scheme);
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/schemes/VirtualUrlPlugin.json"),
				this.options,
				{
					name: "Virtual Url Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/schemes/VirtualUrlPlugin.check")(
						options
					)
			);
		});

		const scheme = this.scheme;
		const cachedParseResource = parseResource.bindCache(compiler.root);

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.hooks.assetPath.tap(
					{ name: PLUGIN_NAME, before: "TemplatedPathPlugin" },
					(path, data) => {
						if (data.filename) {
							const {
								path: parsedPath,
								query,
								fragment
							} = cachedParseResource(data.filename);
							if (this.modules[parsedPath]) {
								/**
								 * Returns safe path.
								 * @param {string} str path
								 * @returns {string} safe path
								 */
								const toSafePath = (str) =>
									`__${str
										.replace(/:/g, "__")
										.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, "")
										.replace(/[^a-z0-9._-]+/gi, "_")}`;

								// filename: virtual:logo.svg -> __virtual__logo.svg
								data.filename =
									toSafePath(parsedPath) +
									(query ? query.replace(/[\0#]/g, "\0$&") : "") +
									fragment;
							}
						}
						return path;
					}
				);

				normalModuleFactory.hooks.resolveForScheme
					.for(scheme)
					.tap(PLUGIN_NAME, (resourceData) => {
						const { path, query, fragment } = cachedParseResource(
							resourceData.resource
						);
						const virtualConfig = this.findVirtualModuleConfigById(path);
						const type = virtualConfig.type || "";
						const context = virtualConfig.context || this.context;

						resourceData.path = path + type;
						resourceData.query = query;
						resourceData.fragment = fragment;

						if (context === "auto") {
							const context = getContext(path);
							if (context === path) {
								resourceData.context = compiler.context;
							} else {
								const resolvedContext = fromVid(context, scheme);
								resourceData.context = isAbsolute(resolvedContext)
									? resolvedContext
									: join(
											/** @type {InputFileSystem} */
											(compiler.inputFileSystem),
											compiler.context,
											resolvedContext
										);
							}
						} else if (context && typeof context === "string") {
							resourceData.context = context;
						} else {
							resourceData.context = compiler.context;
						}

						if (virtualConfig.version) {
							const cacheKey = toCacheKey(path, scheme);
							const cacheVersion = this.getCacheVersion(virtualConfig.version);
							compilation.valueCacheVersions.set(
								cacheKey,
								/** @type {string} */ (cacheVersion)
							);
						}

						return true;
					});

				const hooks = NormalModule.getCompilationHooks(compilation);
				hooks.readResource
					.for(scheme)
					.tapAsync(PLUGIN_NAME, async (loaderContext, callback) => {
						const { resourcePath } = loaderContext;
						const module = /** @type {NormalModule} */ (loaderContext._module);
						const cacheKey = toCacheKey(resourcePath, scheme);

						const addVersionValueDependency = () => {
							if (!module || !module.buildInfo) return;

							/** @type {NormalModuleBuildInfo} */
							const buildInfo = module.buildInfo;
							if (!buildInfo.valueDependencies) {
								buildInfo.valueDependencies = new Map();
							}

							const cacheVersion = compilation.valueCacheVersions.get(cacheKey);
							if (compilation.valueCacheVersions.has(cacheKey)) {
								buildInfo.valueDependencies.set(
									cacheKey,
									/** @type {string} */ (cacheVersion)
								);
							}
						};

						try {
							const virtualConfig =
								this.findVirtualModuleConfigById(resourcePath);
							const content = await virtualConfig.source(loaderContext);
							addVersionValueDependency();
							callback(null, content);
						} catch (err) {
							callback(/** @type {Error} */ (err));
						}
					});
			}
		);
	}

	/**
	 * Finds virtual module config by id.
	 * @param {string} id The module id
	 * @returns {VirtualModule} The virtual module config
	 */
	findVirtualModuleConfigById(id) {
		const config = this.modules[id];
		if (!config) {
			throw new (getModuleNotFoundError())(
				null,
				new Error(`Can't resolve virtual module ${id}`),
				{
					name: `virtual module ${id}`
				}
			);
		}
		return config;
	}

	/**
	 * Get the cache version for a given version value
	 * @param {VersionFn | true | string} version The version value or function
	 * @returns {string | undefined} The cache version
	 */
	getCacheVersion(version) {
		return version === true
			? undefined
			: (typeof version === "function" ? version() : version) || "unset";
	}
}

VirtualUrlPlugin.DEFAULT_SCHEME = DEFAULT_SCHEME;

module.exports = VirtualUrlPlugin;
