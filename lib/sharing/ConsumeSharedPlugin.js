/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { parseOptions } = require("../container/options");
const { readJson } = require("../fs/fs");
const isDependencyKind = require("../graph/isDependencyKind");
const { ASSET_URL_TYPE } = require("../module/ModuleSourceTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const memoize = require("../util/memoize");
const ConsumeSharedFallbackDependency = require("./ConsumeSharedFallbackDependency");
const ConsumeSharedModule = require("./ConsumeSharedModule");
const ConsumeSharedRuntimeModule = require("./ConsumeSharedRuntimeModule");
const { addDeclaredShared } = require("./declaredShared");
const { resolveMatchedConfigs } = require("./resolveMatchedConfigs");
const { parseRange } = require("./semver");
const {
	getDependencyDeclaration,
	getDescriptionFile,
	getRequiredVersionFromDescriptionFile,
	isRequiredVersion,
	matchesRequestFilters,
	matchesVersionFilters
} = require("./utils");

const getModuleNotFoundError = memoize(() =>
	require("../errors/ModuleNotFoundError")
);

/** @import { ResolveContext } from "enhanced-resolve" */
/** @import Compiler from "../Compiler.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import { ResolveData } from "../module/NormalModuleFactory.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { ResolveOptionsWithDependencyType } from "../resolve/ResolverFactory.js" */
/** @import { SemVerRange } from "./semver.js" */
/** @import { ConsumeOptions } from "./ConsumeSharedModule.js" */
/** @import { DescriptionFile } from "./utils.js" */

/**
 * @inline
 * @minLength 1
 * @typedef {string} NonEmptyString
 */

/**
 * Modules that should be consumed from share scope.
 * @inline
 * @typedef {ConsumesItem | ConsumesObject} ConsumesBranch1Item
 */

/**
 * No fallback module.
 * @inline
 * @typedef {false} ConsumesConfigImportBranch1
 */

/**
 * No version requirement check.
 * @inline
 * @typedef {false} ConsumesConfigRequiredVersionBranch1
 */

/**
 * Version as string. Can be prefixed with '^' or '~' for minimum matches. Each part of the version should be separated by a dot '.'.
 * @inline
 * @typedef {string} ConsumesConfigRequiredVersionBranch2
 */

/**
 * Modules that should be consumed from share scope.
 * @inline
 * @typedef {ConsumesConfig | ConsumesItem} ConsumesObjectValue
 */

/**
 * Modules that should be consumed from share scope. When provided, property names are used to match requested modules in this compilation.
 * @typedef {ConsumesBranch1Item[] | ConsumesObject} Consumes
 */

/**
 * Advanced configuration for modules that should be consumed from share scope.
 * @typedef {object} ConsumesConfig
 * @property {boolean=} eager Include the fallback module directly instead behind an async request. This allows to use fallback module in initial load too. All possible shared modules need to be eager too.
 * @property {SharedModuleFilter=} exclude
 * @property {ConsumesConfigImportBranch1 | ConsumesItem=} import Fallback module if no shared module is found in share scope. Defaults to the property name.
 * @property {SharedModuleFilter=} include
 * @property {NonEmptyString=} packageName Package name to determine required version from description file. This is only needed when package name can't be automatically determined from request.
 * @property {ConsumesConfigRequiredVersionBranch1 | ConsumesConfigRequiredVersionBranch2=} requiredVersion Version requirement from module in share scope.
 * @property {NonEmptyString=} shareKey Module is looked up under this key from the share scope.
 * @property {NonEmptyString=} shareScope Share scope name.
 * @property {boolean=} singleton Allow only a single version of the shared module in share scope (disabled by default).
 * @property {boolean=} strictVersion Do not accept shared module if version is not valid (defaults to yes, if local fallback module is available and shared module is not a singleton, otherwise no, has no effect if there is no required version specified).
 */

/**
 * A module that should be consumed from share scope.
 * @typedef {NonEmptyString} ConsumesItem
 */

/**
 * Modules that should be consumed from share scope. Property names are used to match requested modules in this compilation. Relative requests are resolved, module requests are matched unresolved, absolute paths will match resolved requests. A trailing slash will match all requests with this prefix. In this case shareKey must also have a trailing slash.
 * @typedef {{ [key: string]: ConsumesObjectValue }} ConsumesObject
 */

/**
 * Filters shared modules by version or request: with 'include' only matching modules are shared, with 'exclude' matching ones are not. A filtered-out module is resolved and bundled as if it wasn't shared.
 * @since 5.112.0
 * @typedef {object} SharedModuleFilter
 * @property {RegExp | NonEmptyString=} request Request remainder after a key ending in a slash (e.g. 'get' for 'lodash/get' under 'lodash/'). Has no effect on other keys.
 * @property {NonEmptyString=} version Version range the module's version (from its description file or the 'version' option) is tested against. A consumed module is tested through its fallback module, so this has no effect on consumes without one.
 */

/**
 * Options for consuming shared modules.
 * @schema plugins/sharing/ConsumeSharedPlugin
 * @typedef {object} ConsumeSharedPluginOptions
 * @property {Consumes} consumes
 * @property {NonEmptyString=} shareScope Share scope name used for all consumed modules (defaults to 'default').
 */

/**
 * Consume options plus the filters deciding which matched requests are consumed.
 * @typedef {ConsumeOptions & { include?: SharedModuleFilter, exclude?: SharedModuleFilter }} ConsumeConfig
 */

/** @type {ResolveOptionsWithDependencyType} */
const RESOLVE_OPTIONS = { dependencyType: "esm" };
const PLUGIN_NAME = "ConsumeSharedPlugin";

/**
 * A shared module is a JavaScript module, so a stylesheet's `@import` or a
 * url (`url()`, an html `src`) keeps loading what it names.
 * @param {Dependency} dependency the dependency being resolved
 * @returns {boolean} true, when it may be a shared module
 */
const canConsumeShared = (dependency) =>
	!isDependencyKind(dependency, "sharing-request") &&
	!isDependencyKind(dependency, "css-import") &&
	!isDependencyKind(dependency, "css-url") &&
	dependency.referencedSourceType !== ASSET_URL_TYPE;

class ConsumeSharedPlugin {
	/**
	 * Creates an instance of ConsumeSharedPlugin.
	 * @param {ConsumeSharedPluginOptions} options options
	 */
	constructor(options) {
		/** @type {ConsumeSharedPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		// TODO in the next major release: remove string support
		if (typeof this.options !== "string") {
			compiler.hooks.validate.tap(PLUGIN_NAME, () => {
				compiler.validate(
					() =>
						require("../../schemas/plugins/sharing/ConsumeSharedPlugin.json"),
					this.options,
					{
						name: "Consume Shared Plugin",
						baseDataPath: "options"
					},
					(options) =>
						require("../../schemas/plugins/sharing/ConsumeSharedPlugin.check")(
							options
						)
				);
			});
		}

		/** @type {[string, ConsumeConfig][]} */
		const consumes = parseOptions(
			this.options.consumes,
			(item, key) => {
				if (Array.isArray(item)) throw new Error("Unexpected array in options");
				/** @type {ConsumeConfig} */
				const result =
					item === key || !isRequiredVersion(item)
						? // item is a request/key
							{
								import: key,
								shareScope: this.options.shareScope || "default",
								shareKey: key,
								requiredVersion: undefined,
								packageName: undefined,
								strictVersion: false,
								singleton: false,
								eager: false
							}
						: // key is a request/key
							// item is a version
							{
								import: key,
								shareScope: this.options.shareScope || "default",
								shareKey: key,
								requiredVersion: parseRange(item),
								strictVersion: true,
								packageName: undefined,
								singleton: false,
								eager: false
							};
				return result;
			},
			(item, key) => ({
				import: item.import === false ? undefined : item.import || key,
				shareScope: item.shareScope || this.options.shareScope || "default",
				shareKey: item.shareKey || key,
				requiredVersion:
					typeof item.requiredVersion === "string"
						? parseRange(item.requiredVersion)
						: item.requiredVersion,
				strictVersion:
					typeof item.strictVersion === "boolean"
						? item.strictVersion
						: item.import !== false && !item.singleton,
				packageName: item.packageName,
				singleton: Boolean(item.singleton),
				eager: Boolean(item.eager),
				include: item.include,
				exclude: item.exclude
			})
		);

		compiler.hooks.thisCompilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				compilation.dependencyFactories.set(
					ConsumeSharedFallbackDependency,
					normalModuleFactory
				);

				// A key ending in a slash shares everything under it, and the
				// modules then carry the remainder appended to the share key.
				addDeclaredShared(
					compilation,
					consumes.map(([key, config]) => ({
						name: key,
						shareKey: config.shareKey,
						prefix: key.endsWith("/")
					}))
				);

				/** @typedef {Map<string, ConsumeConfig>} ConsumeMap */

				/** @type {ConsumeMap} */
				let unresolvedConsumes;
				/** @type {ConsumeMap} */
				let resolvedConsumes;
				/** @type {ConsumeMap} */
				let prefixedConsumes;
				const promise = resolveMatchedConfigs(compilation, consumes).then(
					({ resolved, unresolved, prefixed }) => {
						resolvedConsumes = resolved;
						unresolvedConsumes = unresolved;
						prefixedConsumes = prefixed;
					}
				);

				const resolver = compilation.resolverFactory.get(
					"normal",
					RESOLVE_OPTIONS
				);

				/**
				 * What one search for the description file declaring a package found and read.
				 * @typedef {object} DescriptionLookup
				 * @property {(Error | null)=} err the error reading a description file
				 * @property {DescriptionFile=} result the description file the search stopped at
				 * @property {string[]=} checkedDescriptionFilePaths the files it read and passed over, when it found none
				 * @property {string[]} files every description file it read
				 * @property {string[]} missing the description files it looked for and didn't find
				 */

				// WHY: each import of a shared package searches from its issuer's directory,
				// so one directory's imports would read the same files again; within a
				// compilation they can't change, and the lookups end with it.
				/** @type {Map<string, Map<string, Promise<DescriptionLookup>>>} */
				const descriptionLookups = new Map();

				/**
				 * Searches up from a directory for the description file that declares a package, once per compilation.
				 * @param {string} context issuer directory
				 * @param {string} packageName the package the required version is for
				 * @returns {Promise<DescriptionLookup>} what the search found, and the files it read or didn't find
				 */
				const lookupDescriptionFile = (context, packageName) => {
					let byContext = descriptionLookups.get(packageName);
					if (byContext === undefined) {
						byContext = new Map();
						descriptionLookups.set(packageName, byContext);
					}
					let lookup = byContext.get(context);
					if (lookup !== undefined) return lookup;
					lookup = new Promise((resolve) => {
						const fs = compilation.inputFileSystem;
						/** @type {string[]} */
						const files = [];
						/** @type {string[]} */
						const missing = [];
						// WHY: a watch rebuild must see a package.json added, edited or removed
						// on the way up, as only this search may read it; one that exists but
						// doesn't parse still counts as read.
						/** @type {InputFileSystem} */
						const recordingFs = Object.create(fs);
						recordingFs.readJson = (descriptor, callback) => {
							// the search reads by path, never by file descriptor
							const file = /** @type {string} */ (descriptor);
							readJson(fs, file, (err, data) => {
								if (err && "code" in err && err.code === "ENOENT") {
									missing.push(file);
								} else {
									files.push(file);
								}
								callback(err, data);
							});
						};
						getDescriptionFile(
							recordingFs,
							context,
							["package.json"],
							(err, result, checkedDescriptionFilePaths) => {
								resolve({
									err,
									result,
									checkedDescriptionFilePaths,
									files,
									missing
								});
							},
							(result) => {
								if (!result) return false;
								// an unusable local declaration still stops the search
								return (
									result.data.name === packageName ||
									getDependencyDeclaration(result.data, packageName) !==
										undefined
								);
							}
						);
					});
					byContext.set(context, lookup);
					return lookup;
				};

				/**
				 * Creates a consume shared module.
				 * @param {string} context issuer directory
				 * @param {string} request request
				 * @param {ConsumeConfig} config options
				 * @param {ResolveData} resolveData the factory's data, which records what resolving the fallback reads
				 * @returns {Promise<ConsumeSharedModule | undefined>} create module, or undefined when filtered out
				 */
				const createConsumeSharedModule = (
					context,
					request,
					config,
					resolveData
				) => {
					/**
					 * Required version warning.
					 * @param {string} details details
					 */
					const requiredVersionWarning = (details) => {
						const MissingRequiredVersionWarning = require("../errors/MissingRequiredVersionWarning");

						compilation.warnings.push(
							new MissingRequiredVersionWarning(
								`shared module ${request}`,
								details
							)
						);
					};
					const { include, exclude, ...options } = config;
					/** @type {string | undefined} */
					let fallbackVersion;
					const directFallback =
						config.import &&
						/^(?:\.\.?(?:\/|$)|\/|[A-Z]:|\\\\)/i.test(config.import);
					return Promise.all([
						new Promise(
							/**
							 * Handles the callback logic for this hook.
							 * @param {(value?: string) => void} resolve resolve
							 */
							(resolve) => {
								if (!config.import) {
									resolve();
									return;
								}
								/** @type {ResolveContext} */
								const resolveContext = {
									fileDependencies: resolveData.fileDependencies,
									contextDependencies: resolveData.contextDependencies,
									missingDependencies: resolveData.missingDependencies
								};
								resolver.resolve(
									{},
									directFallback ? compiler.context : context,
									config.import,
									resolveContext,
									(err, result, resolveRequest) => {
										if (err) {
											compilation.errors.push(
												new (getModuleNotFoundError())(null, err, {
													name: `resolving fallback for shared module ${request}`
												})
											);
											return resolve();
										}
										const descriptionFileData =
											resolveRequest && resolveRequest.descriptionFileData;
										if (
											descriptionFileData &&
											typeof descriptionFileData.version === "string"
										) {
											fallbackVersion = descriptionFileData.version;
										}
										resolve(/** @type {string} */ (result));
									}
								);
							}
						),
						new Promise(
							/**
							 * Handles the name callback for this hook.
							 * @param {(value?: SemVerRange) => void} resolve resolve
							 */
							(resolve) => {
								if (config.requiredVersion !== undefined) {
									resolve(/** @type {SemVerRange} */ (config.requiredVersion));
									return;
								}
								let packageName = config.packageName;
								if (packageName === undefined) {
									if (/^(?:\/|[A-Z]:|\\\\)/i.test(request)) {
										// For relative or absolute requests we don't automatically use a packageName.
										// If wished one can specify one with the packageName option.
										resolve();
										return;
									}
									const match = /^(?:@[^\\/]+[\\/])?[^\\/]+/.exec(request);
									if (!match) {
										requiredVersionWarning(
											"Unable to extract the package name from request."
										);
										resolve();
										return;
									}
									packageName = match[0];
								}

								lookupDescriptionFile(context, packageName).then(
									({
										err,
										result,
										checkedDescriptionFilePaths,
										files,
										missing
									}) => {
										resolveData.fileDependencies.addAll(files);
										resolveData.missingDependencies.addAll(missing);
										if (err) {
											requiredVersionWarning(
												`Unable to read description file: ${err}`
											);
											return resolve();
										}
										const { data, path } =
											/** @type {DescriptionFile} */
											(result || {});
										if (!data) {
											if (checkedDescriptionFilePaths) {
												requiredVersionWarning(
													[
														`Unable to find required version for "${packageName}" in description file/s`,
														checkedDescriptionFilePaths.join("\n"),
														"It need to be in dependencies, devDependencies or peerDependencies."
													].join("\n")
												);
											} else {
												requiredVersionWarning(
													`Unable to find description file in ${context}.`
												);
											}

											return resolve();
										}
										if (data.name === packageName) {
											// Package self-referencing
											return resolve();
										}
										const requiredVersion =
											getRequiredVersionFromDescriptionFile(data, packageName);

										if (requiredVersion) {
											try {
												return resolve(parseRange(requiredVersion));
											} catch (err) {
												requiredVersionWarning(
													`Unable to parse required version "${requiredVersion}" for "${packageName}": ${/** @type {Error} */ (err).message}`
												);
												return resolve();
											}
										}

										const declared = getDependencyDeclaration(
											data,
											packageName
										);
										if (
											declared !== undefined &&
											typeof declared !== "string"
										) {
											requiredVersionWarning(
												`Unable to use required version for "${packageName}" from ${path}: expected a string, got ${declared === null ? "null" : typeof declared}`
											);
										}

										resolve();
									}
								);
							}
						)
					]).then(([importResolved, requiredVersion]) => {
						if (
							importResolved &&
							!matchesVersionFilters(fallbackVersion, include, exclude)
						) {
							return;
						}
						return new ConsumeSharedModule(
							directFallback ? compiler.context : context,
							{
								...options,
								importResolved,
								import: importResolved ? config.import : undefined,
								requiredVersion
							}
						);
					});
				};

				normalModuleFactory.hooks.factorize.tapPromise(
					PLUGIN_NAME,
					(resolveData) =>
						// wait for resolving to be complete
						promise.then(() => {
							const { context, request, dependencies } = resolveData;
							if (!canConsumeShared(dependencies[0])) return;
							const match = unresolvedConsumes.get(request);
							if (match !== undefined) {
								return createConsumeSharedModule(
									context,
									request,
									match,
									resolveData
								);
							}
							for (const [prefix, options] of prefixedConsumes) {
								if (request.startsWith(prefix)) {
									const remainder = request.slice(prefix.length);
									if (
										!matchesRequestFilters(
											remainder,
											options.include,
											options.exclude
										)
									) {
										continue;
									}
									return createConsumeSharedModule(
										context,
										request,
										{
											...options,
											import: options.import
												? options.import + remainder
												: undefined,
											shareKey: options.shareKey + remainder
										},
										resolveData
									);
								}
							}
						})
				);
				normalModuleFactory.hooks.createModule.tapPromise(
					PLUGIN_NAME,
					({ resource }, resolveData) => {
						const { context, dependencies } = resolveData;
						if (!canConsumeShared(dependencies[0])) {
							return Promise.resolve();
						}
						const options = resolvedConsumes.get(resource);
						if (options !== undefined) {
							return createConsumeSharedModule(
								context,
								resource,
								options,
								resolveData
							);
						}
						return Promise.resolve();
					}
				);
				compilation.hooks.additionalTreeRuntimeRequirements.tap(
					PLUGIN_NAME,
					(chunk, set) => {
						set.add(RuntimeGlobals.module);
						set.add(RuntimeGlobals.moduleCache);
						set.add(RuntimeGlobals.moduleFactoriesAddOnly);
						set.add(RuntimeGlobals.shareScopeMap);
						set.add(RuntimeGlobals.initializeSharing);
						set.add(RuntimeGlobals.hasOwnProperty);
						compilation.addRuntimeModule(
							chunk,
							new ConsumeSharedRuntimeModule(set)
						);
					}
				);
			}
		);
	}
}

module.exports = ConsumeSharedPlugin;
