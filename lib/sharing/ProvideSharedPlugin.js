/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra and Zackary Jackson @ScriptedAlchemy
*/

"use strict";

const { parseOptions } = require("../container/options");
const WebpackError = require("../errors/WebpackError");
const {
	ABSOLUTE_PATH_REGEXP,
	escapeUrlRequest
} = require("../util/identifier");
const ProvideForSharedDependency = require("./ProvideForSharedDependency");
const ProvideSharedDependency = require("./ProvideSharedDependency");
const ProvideSharedModuleFactory = require("./ProvideSharedModuleFactory");
const {
	addMatchedConfig,
	findMatchingConfig,
	matchesRequestFilters,
	matchesVersionFilters
} = require("./utils");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { NormalModuleCreateData } from "../module/NormalModule.js" */
/** @import { SharedModuleFilter } from "./SharePlugin.js" */

/**
 * @inline
 * @minLength 1
 * @typedef {string} NonEmptyString
 */

/**
 * Modules that should be provided as shared modules to the share scope.
 * @inline
 * @typedef {ProvidesItem | ProvidesObject} ProvidesBranch1Item
 */

/**
 * Don't provide a version.
 * @inline
 * @typedef {false} ProvidesConfigVersionBranch1
 */

/**
 * Version as string. Each part of the version should be separated by a dot '.'.
 * @inline
 * @typedef {string} ProvidesConfigVersionBranch2
 */

/**
 * Modules that should be provided as shared modules to the share scope.
 * @inline
 * @typedef {ProvidesConfig | ProvidesItem} ProvidesObjectValue
 */

/**
 * Modules that should be provided as shared modules to the share scope. When provided, property name is used to match modules, otherwise this is automatically inferred from share key.
 * @typedef {ProvidesBranch1Item[] | ProvidesObject} Provides
 */

/**
 * Advanced configuration for modules that should be provided as shared modules to the share scope.
 * @typedef {object} ProvidesConfig
 * @property {boolean=} eager Include the provided module directly instead behind an async request. This allows to use this shared module in initial load too. All possible shared modules need to be eager too.
 * @property {SharedModuleFilter=} exclude
 * @property {SharedModuleFilter=} include
 * @property {NonEmptyString=} issuerLayer Match only modules imported from the specified layer.
 * @property {NonEmptyString=} layer Layer in which the provided shared module should be placed.
 * @property {NonEmptyString=} shareKey Key in the share scope under which the shared modules should be stored.
 * @property {NonEmptyString=} shareScope Share scope name.
 * @property {ProvidesConfigVersionBranch1 | ProvidesConfigVersionBranch2=} version Version of the provided module. Will replace lower matching versions, but not higher.
 */

/**
 * Request to a module that should be provided as shared module to the share scope (will be resolved when relative).
 * @typedef {NonEmptyString} ProvidesItem
 */

/**
 * Modules that should be provided as shared modules to the share scope. Property names are used as share keys.
 * @typedef {{ [key: string]: ProvidesObjectValue }} ProvidesObject
 */

/**
 * Filters shared modules by version or request: with 'include' only matching modules are shared, with 'exclude' matching ones are not. A filtered-out module is resolved and bundled as if it wasn't shared.
 * @since 5.112.0
 * @typedef {object} SharedModuleFilter
 * @property {RegExp | NonEmptyString=} request Request remainder after a key ending in a slash (e.g. 'get' for 'lodash/get' under 'lodash/'). Has no effect on other keys.
 * @property {NonEmptyString=} version Version range the module's version (from its description file or the 'version' option) is tested against. A consumed module is tested through its fallback module, so this has no effect on consumes without one.
 */

/**
 * @schema plugins/sharing/ProvideSharedPlugin
 * @typedef {object} ProvideSharedPluginOptions
 * @property {Provides} provides
 * @property {NonEmptyString=} shareScope Share scope name used for all provided modules (defaults to 'default').
 */

/**
 * Defines the provide options type used by this module.
 * @typedef {object} ProvideOptions
 * @property {string} shareKey
 * @property {string} shareScope
 * @property {string | undefined | false} version
 * @property {boolean} eager
 * @property {SharedModuleFilter=} include
 * @property {SharedModuleFilter=} exclude
 * @property {string=} issuerLayer
 * @property {string=} layer
 */

/** @typedef {Map<string, { config: ProvideOptions, version: string | undefined | false, request: string, layer: string | null }>} ResolvedProvideMap */

const PLUGIN_NAME = "ProvideSharedPlugin";

/**
 * Builds the key distinguishing provided entries across resources, layers, scopes, and share keys.
 * @param {string} resource resolved resource path or request
 * @param {string | null} layer effective provide layer
 * @param {ProvideOptions} config provide config
 * @returns {string} lookup key
 */
const getProvideMapKey = (resource, layer, config) =>
	`${resource}\0${layer || ""}\0${config.shareScope}\0${config.shareKey}`;

class ProvideSharedPlugin {
	/**
	 * Creates an instance of ProvideSharedPlugin.
	 * @param {ProvideSharedPluginOptions} options options
	 */
	constructor(options) {
		/** @type {ProvideSharedPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/sharing/ProvideSharedPlugin.json"),
				this.options,
				{
					name: "Provide Shared Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/sharing/ProvideSharedPlugin.check")(
						options
					)
			);
		});

		/** @type {[string, ProvideOptions][]} */
		const provides = parseOptions(
			this.options.provides,
			(item) => {
				if (Array.isArray(item)) {
					throw new Error("Unexpected array of provides");
				}
				/** @type {ProvideOptions} */
				const result = {
					shareKey: item,
					version: undefined,
					shareScope: this.options.shareScope || "default",
					eager: false,
					include: undefined,
					exclude: undefined,
					issuerLayer: undefined,
					layer: undefined
				};
				return result;
			},
			(item, key) => ({
				shareKey: item.shareKey || key,
				version: item.version,
				shareScope: item.shareScope || this.options.shareScope || "default",
				eager: Boolean(item.eager),
				include: item.include,
				exclude: item.exclude,
				issuerLayer: item.issuerLayer,
				layer: item.layer
			})
		).sort(([a], [b]) => {
			if (a < b) return -1;
			if (b < a) return 1;
			return 0;
		});

		/** @type {WeakMap<Compilation, ResolvedProvideMap>} */
		const compilationData = new WeakMap();

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				/** @type {ResolvedProvideMap} */
				const resolvedProvideMap = new Map();
				/** @type {Map<string, ProvideOptions[]>} */
				const matchProvides = new Map();
				/** @type {Map<string, ProvideOptions[]>} */
				const prefixMatchProvides = new Map();
				for (const [request, config] of provides) {
					if (
						/^\.\.?(?:\/|$)/.test(request) ||
						ABSOLUTE_PATH_REGEXP.test(request)
					) {
						// relative request or absolute path
						if (
							matchesVersionFilters(
								config.version,
								config.include,
								config.exclude
							)
						) {
							const layer =
								config.layer !== undefined
									? config.layer
									: config.issuerLayer || null;
							resolvedProvideMap.set(getProvideMapKey(request, layer, config), {
								config,
								version: config.version,
								request,
								layer
							});
						}
					} else if (request.endsWith("/")) {
						// module request prefix
						addMatchedConfig(prefixMatchProvides, request, config);
					} else {
						// module request
						addMatchedConfig(matchProvides, request, config);
					}
				}
				compilationData.set(compilation, resolvedProvideMap);
				/**
				 * Provide shared module.
				 * @param {string} provideKey resolved map key
				 * @param {string} key key
				 * @param {ProvideOptions} config config
				 * @param {NormalModuleCreateData["resource"]} resource resource
				 * @param {NormalModuleCreateData["resourceResolveData"]} resourceResolveData resource resolve data
				 * @param {string | null} layer layer for the provided shared module
				 */
				const provideSharedModule = (
					provideKey,
					key,
					config,
					resource,
					resourceResolveData,
					layer
				) => {
					let version = config.version;
					if (version === undefined) {
						let details = "";
						if (!resourceResolveData) {
							details = "No resolve data provided from resolver.";
						} else {
							const descriptionFileData =
								resourceResolveData.descriptionFileData;
							if (!descriptionFileData) {
								details =
									"No description file (usually package.json) found. Add description file with name and version, or manually specify version in shared config.";
							} else if (!descriptionFileData.version) {
								details = `No version in description file (usually package.json). Add version to description file ${resourceResolveData.descriptionFilePath}, or manually specify version in shared config.`;
							} else {
								version = /** @type {string | false | undefined} */ (
									descriptionFileData.version
								);
							}
						}
						if (!version) {
							const error = new WebpackError(
								`No version specified and unable to automatically determine one. ${details}`
							);
							error.file = `shared module ${key} -> ${resource}`;
							compilation.warnings.push(error);
						}
					}
					if (!matchesVersionFilters(version, config.include, config.exclude)) {
						return;
					}
					resolvedProvideMap.set(provideKey, {
						config,
						version,
						// A resolved path re-enters as a request, where `!` splits loaders.
						request: escapeUrlRequest(resource, compiler.context),
						layer
					});
				};
				normalModuleFactory.hooks.module.tap(
					PLUGIN_NAME,
					(module, { resource, resourceResolveData }, resolveData) => {
						const { request, contextInfo } = resolveData;
						const issuerLayer = contextInfo ? contextInfo.issuerLayer : null;
						/**
						 * @param {string} key key for warning reporting
						 * @param {ProvideOptions} config matched config
						 */
						const handleMatch = (key, config) => {
							const layer =
								config.layer !== undefined
									? config.layer
									: issuerLayer || module.layer || null;
							const provideKey = getProvideMapKey(resource, layer, config);
							if (!resolvedProvideMap.has(provideKey)) {
								provideSharedModule(
									provideKey,
									key,
									config,
									resource,
									resourceResolveData,
									layer
								);
							}
							resolveData.cacheable = false;
						};
						const matchConfigs = matchProvides.get(request);
						if (matchConfigs !== undefined) {
							const config = findMatchingConfig(matchConfigs, issuerLayer);
							if (config !== undefined) {
								handleMatch(request, config);
							}
						}
						for (const [prefix, configs] of prefixMatchProvides) {
							if (request.startsWith(prefix)) {
								const remainder = request.slice(prefix.length);
								const config = findMatchingConfig(
									configs,
									issuerLayer,
									(item) =>
										matchesRequestFilters(remainder, item.include, item.exclude)
								);
								if (config !== undefined) {
									handleMatch(resource, {
										...config,
										shareKey: config.shareKey + remainder
									});
								}
							}
						}
						return module;
					}
				);
			}
		);
		compiler.hooks.finishMake.tapPromise(PLUGIN_NAME, (compilation) => {
			const resolvedProvideMap = compilationData.get(compilation);
			if (!resolvedProvideMap) return Promise.resolve();
			return Promise.all(
				Array.from(
					resolvedProvideMap,
					([, { config, version = false, request, layer }]) =>
						new Promise((resolve, reject) => {
							compilation.addInclude(
								compiler.context,
								new ProvideSharedDependency(
									config.shareScope,
									config.shareKey,
									version,
									request,
									config.eager,
									layer
								),
								{
									name: undefined
								},
								(err) => {
									if (err) return reject(err);
									resolve(null);
								}
							);
						})
				)
			).then(() => {});
		});

		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.dependencyFactories.set(
					ProvideForSharedDependency,
					normalModuleFactory
				);

				compilation.dependencyFactories.set(
					ProvideSharedDependency,
					new ProvideSharedModuleFactory()
				);
			}
		);
	}
}

module.exports = ProvideSharedPlugin;
