/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { AsyncSeriesWaterfallHook, SyncWaterfallHook } = require("tapable");
const ContextElementDependency = require("../dependencies/context/ContextElementDependency");
const { join } = require("../fs/fs");
const ModuleFactory = require("../module/ModuleFactory");
const LazySet = require("../util/LazySet");
const asyncLib = require("../util/async");
const { cachedSetProperty } = require("../util/cleverMerge");
const { createFakeHook } = require("../util/deprecation");
const {
	globPatternBaseReachesDir,
	globUserRequest,
	isNonExhaustiveImportMetaGlobSkippedDir,
	resolveContextModuleGlobPattern
} = require("../util/globUtils");
const {
	FILE_NAME_REQUEST_SYNTAX_REGEXP,
	WINDOWS_PATH_SEPARATOR_REGEXP,
	escapeResourcePath
} = require("../util/identifier");
const memoize = require("../util/memoize");
const { nextTick } = require("../util/nodeApi");
const testRegExp = require("../util/testRegExp");
const {
	getSubpathDirectories,
	getSubpathsOfFile
} = require("./contextSubpaths");

const getContextModule = memoize(() => require("./ContextModule"));

/** @import { ResolvedContextModuleGlobPattern } from "../util/globUtils.js" */
/**
 * @template T
 * @typedef {(err: NodeJS.ErrnoException | null, result?: T) => void} FsCallback
 */
/**
 * @template T
 * @typedef {{ callbacks: FsCallback<T>[] | undefined, err?: NodeJS.ErrnoException | null, result?: T }} FsCallEntry
 */
/** @typedef {(context: string, subResource: string, callback: () => void, resolvedGlobPatterns?: ResolvedContextModuleGlobPattern[]) => void} AddSubDirectoryFn */
/** @import { ResolveRequest } from "enhanced-resolve" */
/** @import { FileSystemDependencies } from "../Compilation.js" */
/**
 * @import {
 * 	ContextModuleOptions,
 * 	ResolveDependenciesCallback,
 * 	ContextOptions
 * } from "./ContextModule.js"
 */
/**
 * @import {
 * 	ModuleFactoryCreateData,
 * 	ModuleFactoryCallback
 * } from "../module/ModuleFactory.js"
 */
/** @import { ContextSubpaths } from "./contextSubpaths.js" */
/** @import ResolverFactory from "../resolve/ResolverFactory.js" */
/** @import ContextDependency from "../dependencies/context/ContextDependency.js" */

/** @import { IStats, InputFileSystem } from "../fs/fs.js" */
/** @import { FakeHook } from "../util/deprecation.js" */
/** @typedef {{ context: string, request: string }} ContextAlternativeRequest */

/**
 * Defines the context resolve data type used by this module.
 * @typedef {object} ContextResolveData
 * @property {string} context
 * @property {string} request
 * @property {ModuleFactoryCreateData["resolveOptions"]} resolveOptions
 * @property {FileSystemDependencies} fileDependencies
 * @property {FileSystemDependencies} missingDependencies
 * @property {FileSystemDependencies} contextDependencies
 * @property {ContextDependency[]} dependencies
 * @property {string=} issuer the module that requested the context
 */

/** @typedef {ContextResolveData & ContextOptions} BeforeContextResolveData */
/** @typedef {BeforeContextResolveData & { resource: string | string[], resourceQuery: string | undefined, resourceFragment: string | undefined, subpaths?: ContextSubpaths, resolveDependencies: ContextModuleFactory["resolveDependencies"] }} AfterContextResolveData */

const EMPTY_RESOLVE_OPTIONS = {};

/**
 * Strips the query and fragment the elements of the context carry themselves, so
 * the remainder can be joined with an element request again.
 * @param {string | undefined} request the request of the context as written by the user
 * @param {string | undefined} resourceQuery query of the resolved context
 * @param {string | undefined} resourceFragment fragment of the resolved context
 * @returns {string | undefined} the request without query and fragment
 */
const getContextRequest = (
	request,
	resourceQuery = "",
	resourceFragment = ""
) => {
	if (request === undefined) return undefined;
	const suffix = resourceQuery + resourceFragment;
	return suffix && request.endsWith(suffix)
		? request.slice(0, -suffix.length)
		: request;
};

/**
 * Returns the request of a file found in a context directory, relative to the
 * context. A `\` in a POSIX file name is part of the name, not a separator.
 * @param {string} ctx context directory
 * @param {string} file absolute path of the file
 * @returns {string} relative request, e.g. `./dir/file.js`
 */
const toRelativeRequest = (ctx, file) => {
	const relativePath = file.slice(ctx.length);
	return `.${
		ctx.startsWith("/")
			? relativePath
			: relativePath.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/")
	}`;
};

/**
 * Escapes the characters a request reads as loader or fragment syntax, so a
 * file name found in a context directory stays a literal name.
 * @param {string} request relative request of a found file
 * @returns {string} request the resolver unescapes back to the file name
 */
const escapeFileRequest = (request) =>
	request.replace(FILE_NAME_REQUEST_SYNTAX_REGEXP, "\0$&");

/**
 * Keeps the first dependency of each user request.
 * @param {ContextElementDependency[][]} results dependencies ordered by resolve result
 * @returns {ContextElementDependency[]} dependencies with unique user requests
 */
const uniqueDependencies = (results) => {
	/** @type {Map<string, ContextElementDependency>} */
	const unique = new Map();
	for (const dependencies of results) {
		for (const dep of dependencies) {
			if (!unique.has(dep.userRequest)) unique.set(dep.userRequest, dep);
		}
	}
	return [...unique.values()];
};

class ContextModuleFactory extends ModuleFactory {
	/**
	 * Creates an instance of ContextModuleFactory.
	 * @param {ResolverFactory} resolverFactory resolverFactory
	 */
	constructor(resolverFactory) {
		super();
		/** @type {AsyncSeriesWaterfallHook<[ContextAlternativeRequest[], ContextModuleOptions]>} */
		const alternativeRequests = new AsyncSeriesWaterfallHook([
			"modules",
			"options"
		]);
		this.hooks = Object.freeze({
			/** @type {AsyncSeriesWaterfallHook<[BeforeContextResolveData], BeforeContextResolveData | false | void>} */
			beforeResolve: new AsyncSeriesWaterfallHook(["data"]),
			/** @type {AsyncSeriesWaterfallHook<[AfterContextResolveData], AfterContextResolveData | false | void>} */
			afterResolve: new AsyncSeriesWaterfallHook(["data"]),
			/** @type {SyncWaterfallHook<[string[]]>} */
			contextModuleFiles: new SyncWaterfallHook(["files"]),
			/** @type {FakeHook<Pick<AsyncSeriesWaterfallHook<[ContextAlternativeRequest[]]>, "tap" | "tapAsync" | "tapPromise" | "name">>} */
			alternatives: createFakeHook(
				{
					name: "alternatives",
					/** @type {AsyncSeriesWaterfallHook<[ContextAlternativeRequest[]]>["intercept"]} */
					intercept: (interceptor) => {
						throw new Error(
							"Intercepting fake hook ContextModuleFactory.hooks.alternatives is not possible, use ContextModuleFactory.hooks.alternativeRequests instead"
						);
					},
					/** @type {AsyncSeriesWaterfallHook<[ContextAlternativeRequest[]]>["tap"]} */
					tap: (options, fn) => {
						alternativeRequests.tap(options, fn);
					},
					/** @type {AsyncSeriesWaterfallHook<[ContextAlternativeRequest[]]>["tapAsync"]} */
					tapAsync: (options, fn) => {
						alternativeRequests.tapAsync(options, (items, _options, callback) =>
							fn(items, callback)
						);
					},
					/** @type {AsyncSeriesWaterfallHook<[ContextAlternativeRequest[]]>["tapPromise"]} */
					tapPromise: (options, fn) => {
						alternativeRequests.tapPromise(options, fn);
					}
				},
				"ContextModuleFactory.hooks.alternatives has deprecated in favor of ContextModuleFactory.hooks.alternativeRequests with an additional options argument.",
				"DEP_WEBPACK_CONTEXT_MODULE_FACTORY_ALTERNATIVES"
			),
			alternativeRequests
		});
		/** @type {ResolverFactory} */
		this.resolverFactory = resolverFactory;
	}

	/**
	 * Processes the provided data.
	 * @param {ModuleFactoryCreateData} data data object
	 * @param {ModuleFactoryCallback} callback callback
	 * @returns {void}
	 */
	create(data, callback) {
		const context = data.context;
		const dependencies = /** @type {ContextDependency[]} */ (data.dependencies);
		const resolveOptions = data.resolveOptions;
		const dependency = dependencies[0];
		/** @type {FileSystemDependencies} */
		const fileDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		const missingDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		const contextDependencies = new LazySet();
		this.hooks.beforeResolve.callAsync(
			{
				context,
				dependencies,
				layer: data.contextInfo.issuerLayer,
				issuer: data.contextInfo.issuer,
				resolveOptions,
				fileDependencies,
				missingDependencies,
				contextDependencies,
				...dependency.options
			},
			(err, beforeResolveResult) => {
				if (err) {
					return callback(err, {
						fileDependencies,
						missingDependencies,
						contextDependencies
					});
				}

				// Ignored
				if (!beforeResolveResult) {
					return callback(null, {
						fileDependencies,
						missingDependencies,
						contextDependencies
					});
				}

				const context = beforeResolveResult.context;
				const request = beforeResolveResult.request;
				const resolveOptions = beforeResolveResult.resolveOptions;

				/** @type {undefined | string[]} */
				let loaders;
				/** @type {undefined | string} */
				let resource;
				let loadersPrefix = "";
				let idx = request.lastIndexOf("!");
				// A `\0!` is a literal `!` in a path, which the resolver unescapes.
				while (idx > 0 && request.charCodeAt(idx - 1) === 0) {
					idx = request.lastIndexOf("!", idx - 2);
				}
				if (idx >= 0) {
					let loadersRequest = request.slice(0, idx + 1);
					/** @type {number} */
					let i;
					for (
						i = 0;
						i < loadersRequest.length && loadersRequest[i] === "!";
						i++
					) {
						loadersPrefix += "!";
					}
					loadersRequest = loadersRequest
						.slice(i)
						.replace(/!+$/, "")
						.replace(/!{2,}/g, "!");
					loaders = loadersRequest === "" ? [] : loadersRequest.split("!");
					resource = request.slice(idx + 1);
				} else {
					loaders = [];
					resource = request;
				}

				const contextResolver = this.resolverFactory.get(
					"context",
					dependencies.length > 0
						? cachedSetProperty(
								resolveOptions || EMPTY_RESOLVE_OPTIONS,
								"dependencyType",
								dependencies[0].category
							)
						: resolveOptions
				);
				const loaderResolver = this.resolverFactory.get("loader");

				asyncLib.parallel(
					[
						(callback) => {
							/** @type {ResolveRequest[]} */
							const results = [];
							/**
							 * Processes the provided obj.
							 * @param {ResolveRequest} obj obj
							 * @returns {void}
							 */
							const yield_ = (obj) => {
								results.push(obj);
							};

							contextResolver.resolve(
								{},
								context,
								resource,
								{
									fileDependencies,
									missingDependencies,
									contextDependencies,
									yield: yield_
								},
								(err) => {
									if (err) return callback(err);
									callback(null, results);
								}
							);
						},
						(callback) => {
							// eslint-disable-next-line unicorn/no-unused-builtin-method-return
							asyncLib.map(
								loaders,
								/**
								 * Resolves a loader, to `false` where `resolveLoader.alias` maps it away.
								 * @param {string} loader the loader request
								 * @param {(err?: Error | null, result?: string | false) => void} callback callback
								 */
								(loader, callback) => {
									loaderResolver.resolve(
										{},
										context,
										loader,
										{
											fileDependencies,
											missingDependencies,
											contextDependencies
										},
										(err, result) => {
											if (err) return callback(err);
											callback(null, result);
										}
									);
								},
								(err, results) => {
									if (err) return callback(err);
									/** @type {string[]} */
									const resolvedLoaders = [];
									// a loader aliased to `false` is skipped
									for (const result of /** @type {(string | false | undefined)[]} */ (
										results
									)) {
										if (result) resolvedLoaders.push(result);
									}
									callback(null, resolvedLoaders);
								}
							);
						}
					],
					/**
					 * @param {Error | null=} err error of the first failed resolve
					 * @param {(ResolveRequest[] | string[] | undefined)[]=} result resolved context and resolved loaders
					 * @returns {void}
					 */
					(err, result) => {
						if (err) {
							return callback(err, {
								fileDependencies,
								missingDependencies,
								contextDependencies
							});
						}
						let [contextResult, loaderResult] =
							/** @type {[ResolveRequest[], string[]]} */ (result);
						if (contextResult.length > 1) {
							const first =
								contextResult.find((r) => r.path) || contextResult[0];
							// the module takes one query and fragment for all directories, so a result
							// that split them off elsewhere (`dir#1` read as `dir` + `#1`) is another request
							contextResult = contextResult.filter(
								(r) =>
									r.path &&
									r.query === first.query &&
									r.fragment === first.fragment
							);
							if (contextResult.length === 0) contextResult.push(first);
						}
						const { query, fragment } = contextResult[0];
						/** @type {ContextSubpaths | undefined} */
						let subpaths;
						const mapped = contextResult.findIndex((r) => r.subpathMappings);
						if (mapped !== -1) {
							const { path: root, subpathMappings } = contextResult[mapped];
							// A request stops at the first package, mapped or not
							subpaths = {
								context,
								request: /** @type {string} */ (
									getContextRequest(resource, query, fragment)
								).replace(/\/$/, ""),
								root: /** @type {string} */ (root),
								mappings: /** @type {ContextSubpaths["mappings"]} */ (
									subpathMappings
								),
								directories: /** @type {string[]} */ (
									contextResult.slice(0, mapped).map((r) => r.path)
								)
							};
						}
						const contextResource = subpaths
							? [
									...subpaths.directories,
									...getSubpathDirectories(
										/** @type {InputFileSystem} */
										(contextResolver.fileSystem),
										subpaths
									)
								]
							: contextResult.length > 1
								? /** @type {string[]} */ (contextResult.map((r) => r.path))
								: /** @type {string} */ (contextResult[0].path);
						this.hooks.afterResolve.callAsync(
							{
								addon:
									loadersPrefix +
									loaderResult.join("!") +
									(loaderResult.length > 0 ? "!" : ""),
								resource: contextResource,
								resolveDependencies: this.resolveDependencies.bind(this),
								resourceQuery: query,
								resourceFragment: fragment,
								subpaths,
								...beforeResolveResult
							},
							(err, result) => {
								if (err) {
									return callback(err, {
										fileDependencies,
										missingDependencies,
										contextDependencies
									});
								}

								// Ignored
								if (!result) {
									return callback(null, {
										fileDependencies,
										missingDependencies,
										contextDependencies
									});
								}

								// a plugin chose another directory
								if (result.resource !== contextResource) {
									result.subpaths = undefined;
								}

								// a resolved directory is a plain path, so a `?` or `#` in its name must not
								// read as a query or fragment, unlike in a resource a plugin set
								if (
									typeof result.resource === "string" &&
									result.resource === contextResult[0].path
								) {
									result.resource = escapeResourcePath(result.resource);
								}
								const ContextModule = getContextModule();
								return callback(null, {
									module: new ContextModule(result.resolveDependencies, result),
									fileDependencies,
									missingDependencies,
									contextDependencies
								});
							}
						);
					}
				);
			}
		);
	}

	/**
	 * Resolves dependencies.
	 * @param {InputFileSystem} fs file system
	 * @param {ContextModuleOptions} options options
	 * @param {ResolveDependenciesCallback} callback callback function
	 * @returns {void}
	 */
	resolveDependencies(fs, options, callback) {
		const cmf = this;
		const {
			resource,
			resourceQuery,
			resourceFragment,
			recursive,
			regExp,
			patterns,
			requestContext,
			exhaustive,
			caseSensitive,
			include,
			exclude,
			referencedExports,
			category,
			typePrefix,
			attributes,
			phase,
			subpaths
		} = options;
		const isImportMetaGlob = Boolean(patterns && requestContext);
		if ((!regExp && !isImportMetaGlob) || !resource) return callback(null, []);
		// the request the user wrote (`#configs`, `./dir`, ...) before it was resolved
		// to a directory - elements keep it so they can report an original request
		const contextRequest = getContextRequest(
			options.request,
			resourceQuery,
			resourceFragment
		);

		/** @type {Set<string>} */
		const addedSubpaths = new Set();

		/**
		 * @param {string} subpath subpath of the context mapped by a package.json
		 * @returns {ContextElementDependency | undefined} dependency, when the context takes the subpath and doesn't have it yet
		 */
		const createSubpathDependency = (subpath) => {
			if (
				addedSubpaths.has(subpath) ||
				(!recursive && subpath.includes("/", 2)) ||
				!testRegExp(/** @type {RegExp} */ (regExp), subpath)
			) {
				return;
			}
			addedSubpaths.add(subpath);
			// The package.json maps the full request, so it is resolved like a static one
			const dep = new ContextElementDependency(
				`${
					/** @type {ContextSubpaths} */ (subpaths).request
				}${escapeFileRequest(
					subpath.slice(1)
				)}${resourceQuery}${resourceFragment}`,
				subpath,
				typePrefix,
				/** @type {string} */
				(category),
				referencedExports,
				/** @type {ContextSubpaths} */ (subpaths).context,
				attributes,
				contextRequest,
				phase
			);
			dep.optional = true;
			return dep;
		};

		// Symlinks can reach one directory through many paths: key the file
		// system calls on the real path so each runs once for all its aliases.
		/** @type {Map<string, string>} */
		const fsKeys = new Map();
		/** @type {Map<string, FsCallEntry<string>>} */
		const realpathCalls = new Map();
		/** @type {Map<string, FsCallEntry<string[]>>} */
		const readdirCalls = new Map();
		/** @type {Map<string, FsCallEntry<IStats>>} */
		const statCalls = new Map();

		/**
		 * Makes a file system call once per key, sharing its result.
		 * @template T
		 * @param {Map<string, FsCallEntry<T>>} calls the calls made so far
		 * @param {string} key key naming the real path
		 * @param {(callback: FsCallback<T>) => void} call makes the call
		 * @param {FsCallback<T>} callback callback
		 * @returns {void}
		 */
		const callFs = (calls, key, call, callback) => {
			const entry = calls.get(key);
			if (entry !== undefined) {
				if (entry.callbacks === undefined) {
					// The file system answered asynchronously; a cached answer does too,
					// so a deep tree reached again doesn't descend on one stack.
					const err = entry.err === undefined ? null : entry.err;
					const { result } = entry;
					nextTick(() => callback(err, result));
					return;
				}
				entry.callbacks.push(callback);
				return;
			}
			/** @type {FsCallback<T>[]} */
			const callbacks = [callback];
			/** @type {FsCallEntry<T>} */
			const newEntry = { callbacks };
			calls.set(key, newEntry);
			call((err, result) => {
				newEntry.callbacks = undefined;
				newEntry.err = err;
				newEntry.result = result;
				for (const cb of callbacks) cb(err, result);
			});
		};

		/**
		 * Adds directory checked.
		 * @param {string} ctx context
		 * @param {string} directory directory
		 * @param {Set<string>} visited visited
		 * @param {ResolveDependenciesCallback} callback callback
		 * @param {ResolvedContextModuleGlobPattern[] | undefined} resolvedGlobPatterns resolved glob patterns
		 */
		const addDirectoryChecked = (
			ctx,
			directory,
			visited,
			callback,
			resolvedGlobPatterns
		) => {
			const key = fsKeys.get(directory) || directory;
			callFs(
				realpathCalls,
				key,
				(cb) =>
					/** @type {NonNullable<InputFileSystem["realpath"]>} */ (fs.realpath)(
						directory,
						cb
					),
				(err, _realPath) => {
					if (err) return callback(err);
					const realPath = /** @type {string} */ (_realPath);
					if (visited.has(realPath)) return callback(null, []);
					fsKeys.set(directory, realPath);
					/** @type {Set<string> | undefined} */
					let recursionStack;
					addDirectory(
						ctx,
						directory,
						(_, dir, callback) => {
							if (recursionStack === undefined) {
								recursionStack = new Set(visited);
								recursionStack.add(realPath);
							}
							addDirectoryChecked(
								ctx,
								dir,
								recursionStack,
								callback,
								resolvedGlobPatterns
							);
						},
						callback,
						resolvedGlobPatterns
					);
				}
			);
		};

		/**
		 * Adds the provided ctx to the context module factory.
		 * @param {string} ctx context
		 * @param {string} directory directory
		 * @param {AddSubDirectoryFn} addSubDirectory addSubDirectoryFn
		 * @param {ResolveDependenciesCallback} callback callback
		 * @param {ResolvedContextModuleGlobPattern[] | undefined} resolvedGlobPatterns resolved glob patterns
		 * @returns {void}
		 */
		const addDirectory = (
			ctx,
			directory,
			addSubDirectory,
			callback,
			resolvedGlobPatterns
		) => {
			const directoryKey = fsKeys.get(directory) || directory;
			callFs(
				readdirCalls,
				directoryKey,
				(cb) => fs.readdir(directory, cb),
				(err, files) => {
					if (err) return callback(err);
					const processedFiles = cmf.hooks.contextModuleFiles.call(
						/** @type {string[]} */ (files).map((file) => file.normalize("NFC"))
					);
					if (!processedFiles || processedFiles.length === 0) {
						return callback(null, []);
					}
					/** @type {ContextAlternativeRequest[]} */
					const fileObjs = [];
					/** @type {ContextElementDependency[]} */
					const globDeps = [];
					/** @type {Set<string>} */
					const globUserRequests = new Set();
					// eslint-disable-next-line unicorn/no-unused-builtin-method-return
					asyncLib.map(
						isImportMetaGlob
							? processedFiles
							: processedFiles.filter((p) => !p.startsWith(".")),
						(segment, callback) => {
							const subResource = join(fs, directory, segment);

							if (!exclude || !testRegExp(exclude, subResource)) {
								const subResourceKey = `${directoryKey}\0${segment}`;
								callFs(
									statCalls,
									subResourceKey,
									(cb) => fs.stat(subResource, cb),
									(err, _stat) => {
										if (err) {
											if (err.code === "ENOENT") {
												// ENOENT is ok here because the file may have been deleted between
												// the readdir and stat calls.
												return callback();
											}
											return callback(err);
										}

										const stat = /** @type {IStats} */ (_stat);

										if (stat.isDirectory()) {
											// A subpath without a slash can lead to a nested file
											if (!recursive && !subpaths) return callback();
											// A package.json can't map to a nested package
											if (subpaths && segment === "node_modules") {
												return callback();
											}
											if (
												isImportMetaGlob &&
												!exhaustive &&
												isNonExhaustiveImportMetaGlobSkippedDir(segment) &&
												!(
													resolvedGlobPatterns &&
													globPatternBaseReachesDir(
														resolvedGlobPatterns,
														subResource
													)
												)
											) {
												return callback();
											}
											fsKeys.set(subResource, subResourceKey);
											addSubDirectory(
												ctx,
												subResource,
												callback,
												resolvedGlobPatterns
											);
										} else if (
											stat.isFile() &&
											(!include || testRegExp(include, subResource))
										) {
											if (
												isImportMetaGlob &&
												patterns &&
												requestContext &&
												resolvedGlobPatterns
											) {
												const relativePath = toRelativeRequest(
													ctx,
													subResource
												);
												const exposedUserRequest = globUserRequest(
													resolvedGlobPatterns,
													subResource,
													exhaustive === true,
													caseSensitive !== false
												);
												if (
													exposedUserRequest &&
													!globUserRequests.has(exposedUserRequest)
												) {
													globUserRequests.add(exposedUserRequest);
													const dep = new ContextElementDependency(
														`${escapeFileRequest(
															relativePath
														)}${resourceQuery}${resourceFragment}`,
														exposedUserRequest,
														typePrefix,
														/** @type {string} */
														(category),
														referencedExports,
														ctx,
														attributes,
														contextRequest,
														phase
													);
													dep.optional = true;
													globDeps.push(dep);
												}
												return callback();
											}
											if (subpaths) {
												/** @type {ContextElementDependency[]} */
												const subpathDeps = [];
												for (const subpath of getSubpathsOfFile(
													subpaths,
													toRelativeRequest(subpaths.root, subResource)
												)) {
													const dep = createSubpathDependency(subpath);
													if (dep) subpathDeps.push(dep);
												}
												return callback(null, subpathDeps);
											}
											// Collected for one batched `alternativeRequests` call per
											// directory: calling the hook per file would pay its overhead
											// across the whole context, the bulk of a rebuild.
											fileObjs.push({
												context: ctx,
												request: toRelativeRequest(ctx, subResource)
											});
											callback();
										} else {
											callback();
										}
									}
								);
							} else {
								callback();
							}
						},
						/**
						 * @param {Error | null=} err error of the first failed entry
						 * @param {(ContextElementDependency[] | undefined)[]=} result dependencies per entry
						 * @returns {void}
						 */
						(err, result) => {
							if (err) return callback(err);

							/** @type {ContextElementDependency[]} */
							const flattenedResult = [];

							for (const item of result || []) {
								if (item) flattenedResult.push(...item);
							}

							if (isImportMetaGlob) {
								/** @type {Set<string>} */
								const mergedUserRequests = new Set();
								/** @type {ContextElementDependency[]} */
								const merged = [];
								for (const dep of [...flattenedResult, ...globDeps]) {
									if (mergedUserRequests.has(dep.userRequest)) continue;
									mergedUserRequests.add(dep.userRequest);
									merged.push(dep);
								}
								return callback(null, merged);
							}

							if (fileObjs.length === 0) {
								return callback(null, flattenedResult);
							}

							this.hooks.alternativeRequests.callAsync(
								fileObjs,
								options,
								(err, alternatives) => {
									if (err) return callback(err);
									for (const alt of /** @type {ContextAlternativeRequest[]} */ (
										alternatives
									)) {
										if (
											!(regExp instanceof RegExp) ||
											!testRegExp(regExp, alt.request)
										) {
											continue;
										}
										const dep = new ContextElementDependency(
											`${escapeFileRequest(
												alt.request
											)}${resourceQuery}${resourceFragment}`,
											alt.request,
											typePrefix,
											/** @type {string} */
											(category),
											referencedExports,
											alt.context,
											attributes,
											contextRequest,
											phase
										);
										dep.optional = true;
										flattenedResult.push(dep);
									}
									callback(null, flattenedResult);
								}
							);
						}
					);
				}
			);
		};

		/**
		 * Adds sub directory.
		 * @param {string} ctx context
		 * @param {string} dir dir
		 * @param {ResolveDependenciesCallback} callback callback
		 * @param {ResolvedContextModuleGlobPattern[] | undefined} resolvedGlobPatterns resolved glob patterns
		 * @returns {void}
		 */
		const addSubDirectory = (ctx, dir, callback, resolvedGlobPatterns) =>
			addDirectory(ctx, dir, addSubDirectory, callback, resolvedGlobPatterns);

		/**
		 * Processes the provided resource.
		 * @param {string} resource resource
		 * @param {ResolveDependenciesCallback} callback callback
		 */
		const visitResource = (resource, callback) => {
			/** @type {ResolvedContextModuleGlobPattern[] | undefined} */
			const resolvedGlobPatterns =
				isImportMetaGlob && patterns && requestContext
					? patterns.map((pattern) =>
							resolveContextModuleGlobPattern(pattern, requestContext, resource)
						)
					: undefined;
			if (typeof fs.realpath === "function") {
				addDirectoryChecked(
					resource,
					resource,
					/** @type {Set<string>} */
					new Set(),
					callback,
					resolvedGlobPatterns
				);
			} else {
				addDirectory(
					resource,
					resource,
					addSubDirectory,
					callback,
					resolvedGlobPatterns
				);
			}
		};

		if (subpaths && subpaths.directories.length > 0) {
			const { directories } = subpaths;
			/** @type {ContextModuleOptions} */
			const plain = { ...options, resource: directories, subpaths: undefined };
			// eslint-disable-next-line unicorn/no-unused-builtin-method-return
			asyncLib.map(
				[
					plain,
					{
						...options,
						resource: resource.slice(directories.length),
						subpaths: { ...subpaths, directories: [] }
					},
					// Files the filters reject still come before those of the package
					...(include || exclude
						? [{ ...plain, include: undefined, exclude: undefined }]
						: [])
				],
				/**
				 * @param {ContextModuleOptions} options options of one part
				 * @param {ResolveDependenciesCallback} callback callback
				 * @returns {void}
				 */
				(options, callback) => cmf.resolveDependencies(fs, options, callback),
				(err, _result) => {
					if (err) return callback(err);
					const [own, mapped, all = []] =
						/** @type {ContextElementDependency[][]} */ (_result);
					const taken = new Set(all.map((dep) => dep.userRequest));
					callback(
						null,
						uniqueDependencies([
							own,
							mapped.filter((dep) => !taken.has(dep.userRequest))
						])
					);
				}
			);
		} else if (subpaths) {
			/** @type {ContextElementDependency[]} */
			const dependencies = [];
			// `./*.js` also maps `./.js` below a directory, mostly without such a file,
			// so the search has to find it. An exact key with the same name may
			// instead map to a different file, which is not the wildcard's target.
			/** @type {Map<string, Set<string>>} */
			const searchedTargets = new Map();
			for (const { key, targets } of subpaths.mappings) {
				if (!key.includes("*")) continue;
				const exact = key.replace(/\*/g, "");
				if (exact.endsWith("/")) continue;
				let searched = searchedTargets.get(exact);
				if (!searched) {
					searched = new Set();
					searchedTargets.set(exact, searched);
				}
				for (const target of targets) {
					searched.add(target.replace(/\*/g, ""));
				}
			}
			// Any other subpath leading to one file needs no search
			for (const { key, targets } of subpaths.mappings) {
				if (key.includes("*")) continue;
				const searched = searchedTargets.get(key);
				const isTaken = targets.some((target) => {
					if (searched && searched.has(target)) return false;
					const file = join(fs, subpaths.root, target);
					const files = cmf.hooks.contextModuleFiles.call([
						target.slice(target.lastIndexOf("/") + 1).normalize("NFC")
					]);
					return (
						files &&
						files.length > 0 &&
						(!include || testRegExp(include, file)) &&
						(!exclude || !testRegExp(exclude, file))
					);
				});
				if (!isTaken) continue;
				const dep = createSubpathDependency(key);
				if (dep) dependencies.push(dep);
			}
			// eslint-disable-next-line unicorn/no-unused-builtin-method-return
			asyncLib.map(
				/** @type {string[]} */ (resource),
				/**
				 * @param {string} directory directory of a target
				 * @param {ResolveDependenciesCallback} callback callback
				 */
				(directory, callback) => {
					visitResource(directory, (err, deps) => {
						// A package.json can name a directory the package doesn't ship
						if (
							err &&
							/** @type {NodeJS.ErrnoException} */ (err).code === "ENOENT"
						) {
							return callback(null, []);
						}
						callback(err, deps);
					});
				},
				(err, result) => {
					if (err) return callback(err);
					for (const deps of /** @type {ContextElementDependency[][]} */ (
						result
					)) {
						dependencies.push(...deps);
					}
					callback(null, dependencies);
				}
			);
		} else if (typeof resource === "string") {
			visitResource(resource, callback);
		} else {
			// eslint-disable-next-line unicorn/no-unused-builtin-method-return
			asyncLib.map(resource, visitResource, (err, _result) => {
				if (err) return callback(err);
				callback(
					null,
					uniqueDependencies(
						/** @type {ContextElementDependency[][]} */ (_result)
					)
				);
			});
		}
	}
}

module.exports = ContextModuleFactory;
