/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	AsyncSeriesBailHook,
	AsyncSeriesHook,
	HookMap,
	SyncBailHook,
	SyncHook,
	SyncWaterfallHook
} = require("tapable");
const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const { dirname, join, relative } = require("../fs/fs");
const ChunkGraph = require("../graph/ChunkGraph");
const ModuleGraph = require("../graph/ModuleGraph");
const isDependencyKind = require("../graph/isDependencyKind");
const { getContext } = require("../loaders/LoaderRunner");
const { coreModules, prefixOnlyCoreModules } = require("../node/nodeBuiltins");
const BasicEffectRulePlugin = require("../rules/BasicEffectRulePlugin");
const BasicMatcherRulePlugin = require("../rules/BasicMatcherRulePlugin");
const GlobMatcherRulePlugin = require("../rules/GlobMatcherRulePlugin");
const ObjectMatcherRulePlugin = require("../rules/ObjectMatcherRulePlugin");
const RuleSetCompiler = require("../rules/RuleSetCompiler");
const UseEffectRulePlugin = require("../rules/UseEffectRulePlugin");
const LazySet = require("../util/LazySet");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const asyncLib = require("../util/async");
const { cachedCleverMerge, cachedSetProperty } = require("../util/cleverMerge");
const {
	ABSOLUTE_PATH_REGEXP,
	WINDOWS_PATH_SEPARATOR_REGEXP,
	escapeHashInPathRequest,
	parseResource,
	parseResourceWithoutFragment
} = require("../util/identifier");
const matchAlias = require("../util/matchAlias");
const Module = require("./Module");
const ModuleFactory = require("./ModuleFactory");
const { JAVASCRIPT_MODULE_TYPE_AUTO } = require("./ModuleTypeConstants");
const NormalModule = require("./NormalModule");
const {
	applyCaseCorrections,
	findCaseMismatch,
	readdirFresh
} = require("./findCaseMismatch");

/** @typedef {Resolver["options"]["alias"]} AliasOptions */

/**
 * @typedef {object} CreateCacheResolveInfo
 * @property {number} id identifies the resolve options in factorization cache keys
 * @property {Map<string, boolean>} issuerByCategory whether the resolver for a dependency category may read the issuer
 */

/**
 * Factory hook taps whose result depends only on the cache key fields.
 * @type {Set<string>}
 */
const CACHEABLE_FACTORY_TAPS = new Set([
	"NormalModuleFactory",
	"SideEffectsFlagPlugin",
	"HotModuleReplacementPlugin",
	"ImportMetaPlugin",
	"IgnorePlugin",
	"NormalModuleReplacementPlugin",
	"ExternalModuleFactoryPlugin",
	"HttpUriPlugin",
	"ConsumeSharedPlugin",
	"ProvideSharedPlugin",
	"ContainerReferencePlugin",
	"DelegatedModuleFactoryPlugin",
	"DllPlugin",
	"CssModulesPlugin",
	"HtmlModulesPlugin",
	"AsyncWebAssemblyModulesPlugin",
	"WebAssemblyModulesPlugin",
	"JavascriptModulesPlugin",
	"JsonModulesPlugin",
	"AssetModulesPlugin",
	"DataUriPlugin",
	"FileUriPlugin"
]);

/**
 * Taps that make a factorization depend on the issuer, which turns reuse off.
 * @type {Set<string>}
 */
const ISSUER_FACTORY_TAPS = new Set([
	"HttpUriPlugin",
	"NormalModuleReplacementPlugin"
]);

/**
 * Returns whether a rule can choose a different result for another issuer.
 * @param {import("../../declarations/WebpackOptions").RuleSetRules | undefined} rules rules
 * @returns {boolean} true when a factorization may depend on the issuer
 */
const rulesDependOnIssuer = (rules) => {
	if (!rules) return false;
	for (const rule of rules) {
		if (!rule || typeof rule !== "object") continue;
		if (rule.issuer !== undefined) return true;
		if (typeof rule.use === "function" || typeof rule.loader === "function") {
			return true;
		}
		if (Array.isArray(rule.use)) {
			for (const item of rule.use) {
				if (typeof item === "function") return true;
			}
		}
		if (rulesDependOnIssuer(rule.rules) || rulesDependOnIssuer(rule.oneOf)) {
			return true;
		}
	}
	return false;
};
/** @import { ResolveContext, ResolveRequest, Resolver } from "enhanced-resolve" */
/**
 * @import {
 * 	ModuleOptionsNormalized as ModuleOptions,
 * 	RuleSetRule,
 * 	JavascriptParserOptions,
 * 	EmptyGeneratorOptions,
 * 	JsonParserOptions,
 * 	JsonGeneratorOptions,
 * 	AssetParserOptions,
 * 	EmptyParserOptions,
 * 	AssetGeneratorOptions,
 * 	CssParserOptions,
 * 	CssModuleParserOptions,
 * 	CssGeneratorOptions,
 * 	CssModuleGeneratorOptions,
 * 	EmptyParserOptions as HtmlParserOptions,
 * 	HtmlGeneratorOptions,
 * 	GeneratorOptionsByModuleTypeUnknown,
 * 	ParserOptionsByModuleTypeUnknown
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import { FileSystemDependencies } from "../Compilation.js" */
/** @import Generator from "./Generator.js" */
/**
 * @import {
 * 	ModuleFactoryCallback,
 * 	ModuleFactoryCreateData,
 * 	ModuleFactoryCreateDataContextInfo,
 * 	ModuleFactoryResult
 * } from "./ModuleFactory.js"
 */
/**
 * @import {
 * 	GeneratorOptions,
 * 	LoaderItem,
 * 	NormalModuleCreateData,
 * 	ParserOptions
 * } from "./NormalModule.js"
 */
/** @import Parser from "./Parser.js" */
/** @import ResolverFactory, { ResolverWithOptions, ResolveOptionsWithDependencyType } from "../resolve/ResolverFactory.js" */
/** @import ModuleDependency from "../dependencies/core/ModuleDependency.js" */
/**
 * @import {
 * 	ImportPhaseType,
 * 	ImportPhaseName
 * } from "../dependencies/core/ImportPhase.js"
 */
/**
 * @import JavascriptParser, {
 * 	ImportAttributes
 * } from "../javascript/JavascriptParser.js"
 */
/** @import { RuleSetRules, RuleSet } from "../rules/RuleSetCompiler.js" */
/** @import { InputFileSystem } from "../fs/fs.js" */
/** @import { AssociatedObjectForCache, ParsedResource } from "../util/identifier.js" */

/** @typedef {Pick<RuleSetRule, "type" | "sideEffects" | "parser" | "generator" | "resolve" | "layer" | "extractSourceMap" | "threads">} ModuleSettings */
/** @typedef {NormalModuleCreateData & { settings: ModuleSettings }} CreateData */

/**
 * Defines the resolve data type used by this module.
 * @typedef {object} ResolveData
 * @property {ModuleFactoryCreateData["contextInfo"]} contextInfo
 * @property {ModuleFactoryCreateData["resolveOptions"]} resolveOptions
 * @property {string} context
 * @property {string} request
 * @property {ImportPhaseName=} phase
 * @property {ImportAttributes=} attributes
 * @property {ModuleDependency[]} dependencies
 * @property {string} dependencyType
 * @property {Partial<CreateData>} createData
 * @property {FileSystemDependencies} fileDependencies
 * @property {FileSystemDependencies} missingDependencies
 * @property {FileSystemDependencies} contextDependencies
 * @property {Module=} ignoredModule
 * @property {boolean} cacheable allow to use the unsafe cache
 */

/**
 * Defines the resource data type used by this module.
 * @typedef {object} ResourceData
 * @property {string} resource
 * @property {string=} path
 * @property {string=} query
 * @property {string=} fragment
 * @property {string=} context
 */

/**
 * Defines the resource scheme data type used by this module.
 * @typedef {object} ResourceSchemeData
 * @property {string=} mimetype mime type of the resource
 * @property {string=} parameters additional parameters for the resource
 * @property {"base64" | false=} encoding encoding of the resource
 * @property {string=} encodedContent encoded content of the resource
 */

/** @typedef {ResourceData & { data: ResourceSchemeData & Partial<ResolveRequest> }} ResourceDataWithData */

/**
 * Defines the parsed loader request type used by this module.
 * @typedef {object} ParsedLoaderRequest
 * @property {string} loader loader
 * @property {string | undefined} options options
 */

/**
 * Dependencies captured while resolving a loader.
 * @typedef {object} ResolveDependencies
 * @property {LazySet<string>} fileDependencies file dependencies of the resolve
 * @property {LazySet<string>} contextDependencies context dependencies of the resolve
 * @property {LazySet<string>} missingDependencies missing dependencies of the resolve
 */

/**
 * Memoized result of resolving a loader for a given (context, request).
 * @typedef {ResolveDependencies & { loader: string | false, query: string | undefined, type: string | undefined }} LoaderResolveCacheEntry the loader a request resolved to, `false` where `resolveLoader.alias` maps it away
 */

/**
 * @import {
 * 	JAVASCRIPT_MODULE_TYPE_DYNAMIC,
 * 	JAVASCRIPT_MODULE_TYPE_ESM,
 * 	JSON_MODULE_TYPE,
 * 	ASSET_MODULE_TYPE,
 * 	ASSET_MODULE_TYPE_INLINE,
 * 	ASSET_MODULE_TYPE_RESOURCE,
 * 	ASSET_MODULE_TYPE_SOURCE,
 * 	ASSET_MODULE_TYPE_BYTES,
 * 	WEBASSEMBLY_MODULE_TYPE_ASYNC,
 * 	WEBASSEMBLY_MODULE_TYPE_SYNC,
 * 	CSS_MODULE_TYPE,
 * 	CSS_MODULE_TYPE_GLOBAL,
 * 	CSS_MODULE_TYPE_MODULE,
 * 	CSS_MODULE_TYPE_AUTO,
 * 	HTML_MODULE_TYPE
 * } from "./ModuleTypeConstants.js"
 */

/** @typedef {JAVASCRIPT_MODULE_TYPE_AUTO | JAVASCRIPT_MODULE_TYPE_DYNAMIC | JAVASCRIPT_MODULE_TYPE_ESM | JSON_MODULE_TYPE | ASSET_MODULE_TYPE | ASSET_MODULE_TYPE_INLINE | ASSET_MODULE_TYPE_RESOURCE | ASSET_MODULE_TYPE_SOURCE | ASSET_MODULE_TYPE_BYTES | WEBASSEMBLY_MODULE_TYPE_ASYNC | WEBASSEMBLY_MODULE_TYPE_SYNC | CSS_MODULE_TYPE | CSS_MODULE_TYPE_GLOBAL | CSS_MODULE_TYPE_MODULE | CSS_MODULE_TYPE_AUTO | HTML_MODULE_TYPE} KnownNormalModuleTypes */
/** @typedef {KnownNormalModuleTypes | string} NormalModuleTypes */

const EMPTY_RESOLVE_OPTIONS = {};
/** @type {ParserOptions} */
const EMPTY_PARSER_OPTIONS = {};
/** @type {GeneratorOptions} */
const EMPTY_GENERATOR_OPTIONS = {};
/** @type {ParsedLoaderRequest[]} */
const EMPTY_ELEMENTS = [];
// `"node:".length`
const NODE_PREFIX_LENGTH = 5;

/**
 * Whether a `node:` request names a Node.js core module.
 * @param {string} request a request starting with `node:`
 * @returns {boolean} true for a core module, with or without a bare name
 */
const isNodeCoreModuleRequest = (request) => {
	const name = request.slice(NODE_PREFIX_LENGTH);
	return coreModules.has(name) || prefixOnlyCoreModules.has(name);
};

const MATCH_RESOURCE_REGEX = /^([^!]+)!=!/;
const LEADING_DOT_EXTENSION_REGEX = /^[^.]/;
// Nothing in `util/identifier` matches a request (as opposed to a path) shape.
const RELATIVE_REQUEST_REGEXP = /^\.\.?[\\/]/;
const LOADER_SEPARATOR_REGEXP = /!+/;
const ESCAPED_LOADER_SEPARATOR_REGEXP = /(?<!\0)!+/;

/**
 * Computes the edit distance of two strings, counting swapped neighbors as one
 * edit and giving up as soon as the distance exceeds `max`.
 * @param {string} a first string
 * @param {string} b second string
 * @param {number} max largest distance worth distinguishing
 * @returns {number} the distance, or a value greater than `max` when it exceeds `max`
 */
const editDistance = (a, b, max) => {
	if (a === b) return 0;
	if (Math.abs(a.length - b.length) > max) return max + 1;
	/** @type {number[] | undefined} */
	let rowBeforePrevious;
	/** @type {number[]} */
	let previousRow = [];
	for (let column = 0; column <= b.length; column++) previousRow.push(column);
	for (let row = 1; row <= a.length; row++) {
		const currentRow = [row];
		let rowMinimum = row;
		for (let column = 1; column <= b.length; column++) {
			let distance = Math.min(
				previousRow[column - 1] + (a[row - 1] === b[column - 1] ? 0 : 1),
				previousRow[column] + 1,
				currentRow[column - 1] + 1
			);
			if (
				rowBeforePrevious &&
				a[row - 1] === b[column - 2] &&
				a[row - 2] === b[column - 1]
			) {
				distance = Math.min(distance, rowBeforePrevious[column - 2] + 1);
			}
			currentRow.push(distance);
			if (distance < rowMinimum) rowMinimum = distance;
		}
		if (rowMinimum > max) return max + 1;
		rowBeforePrevious = previousRow;
		previousRow = currentRow;
	}
	return previousRow[b.length];
};

/**
 * Names an entry of a directory can be requested by: as written, and without
 * the extension the resolver would have appended.
 * @param {string} entry name of a directory entry
 * @param {Set<string>} extensions the resolvable extensions
 * @returns {string[]} names the entry answers to
 */
const namesForEntry = (entry, extensions) => {
	const names = [entry];
	for (const extension of extensions) {
		if (entry.length > extension.length && entry.endsWith(extension)) {
			names.push(entry.slice(0, -extension.length));
		}
	}
	return names;
};

/**
 * Picks the entry of a directory a failed request most likely meant. Ties are
 * broken by name so the hint does not depend on the order the directory lists.
 * @param {string} requested the requested file name
 * @param {string[]} entries names in the directory
 * @param {Set<string>} extensions the resolvable extensions
 * @returns {{ entry: string, distance: number } | undefined} the closest entry and how far it is from the request
 */
const findClosestEntry = (requested, entries, extensions) => {
	// A typo is only distinguishable from an unrelated name once the name is
	// long enough, so short requests are matched by casing alone.
	let allowedDistance = requested.length < 4 ? 0 : requested.length < 8 ? 1 : 2;
	const lowerCaseRequested = requested.toLowerCase();
	/** @type {{ entry: string, distance: number } | undefined} */
	let best;
	for (const entry of entries) {
		// The entry exists as requested, so the request failed for another reason.
		if (entry === requested) return;
		for (const name of namesForEntry(entry, extensions)) {
			const distance = editDistance(
				lowerCaseRequested,
				name.toLowerCase(),
				allowedDistance
			);
			if (distance > allowedDistance) continue;
			if (best && distance === allowedDistance && entry >= best.entry) continue;
			allowedDistance = distance;
			best = { entry, distance };
		}
	}
	return best;
};

/** Bounds the walk up the context when a module request is looked up. */
const MAX_MODULE_LOOKUP_DIRECTORIES = 10;

/** Bounds the paths a failed request is looked for under, aliases included. */
const MAX_SUGGESTION_CANDIDATES = 20;

/**
 * Directories a module request is looked up in, nearest first.
 * @param {InputFileSystem} fs input file system
 * @param {string} context directory the request comes from
 * @param {Iterable<string | string[]>} modules the `resolve.modules` entries
 * @returns {string[]} absolute directories
 */
const moduleLookupDirectories = (fs, context, modules) => {
	/** @type {string[]} */
	const relativeNames = [];
	/** @type {string[]} */
	const directories = [];
	for (const entry of modules) {
		for (const name of Array.isArray(entry) ? entry : [entry]) {
			if (ABSOLUTE_PATH_REGEXP.test(name)) {
				directories.push(name);
			} else {
				relativeNames.push(name);
			}
		}
	}
	let current = context;
	while (
		relativeNames.length > 0 &&
		directories.length < MAX_MODULE_LOOKUP_DIRECTORIES
	) {
		for (const name of relativeNames) directories.push(join(fs, current, name));
		const parent = dirname(fs, current);
		if (parent === current) break;
		current = parent;
	}
	return directories;
};

/**
 * Requests an alias could have turned this one into, so a hint can look where
 * the resolver looked. Mirrors `AliasPlugin`: a name matches the whole request
 * or a leading segment of it, and `onlyModule` restricts it to the former.
 * @param {string} request the request as written
 * @param {AliasOptions} aliases the `resolve.alias` entries
 * @returns {string[]} the requests the aliases map this one to
 */
const aliasedRequests = (request, aliases) => {
	/** @type {string[]} */
	const requests = [];
	for (const { name, alias, onlyModule } of aliases) {
		if (!matchAlias(request, name, onlyModule)) continue;
		const tail = request.slice(name.length);
		for (const target of Array.isArray(alias) ? alias : [alias]) {
			// `false` tells the resolver to ignore the request, so it names no path
			if (typeof target === "string") requests.push(target + tail);
		}
	}
	return requests;
};

/**
 * Whether a `resolve.alias` or `resolve.fallback` entry applies to a request.
 * Mirrors `AliasPlugin`, including a single "*" matching by prefix and suffix.
 * @param {string} request the request as written
 * @param {AliasOptions} aliases the normalized entries
 * @returns {boolean} true when an entry applies to the request
 */
const someAliasApplies = (request, aliases) => {
	for (const { name, onlyModule } of aliases) {
		const starIndex = onlyModule ? -1 : name.indexOf("*");
		if (
			starIndex !== -1 && !name.includes("*", starIndex + 1)
				? request.startsWith(name.slice(0, starIndex)) &&
					request.endsWith(name.slice(starIndex + 1))
				: matchAlias(request, name, onlyModule)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Whether the resolver's `alias` or `fallback` option maps a request.
 * @param {string} request the request as written
 * @param {Resolver["options"]} options the normalized resolver options
 * @returns {boolean} true when an alias or fallback entry applies
 */
const isMappedByOptions = (request, options) =>
	someAliasApplies(request, options.alias) ||
	someAliasApplies(request, options.fallback);

/**
 * Whether a request spells out directories of its own, as opposed to naming an
 * entry of the directory it is resolved against.
 * @param {string} prefix the request without its last segment
 * @returns {boolean} true when the prefix names at least one directory
 */
const namesDirectories = (prefix) =>
	prefix
		.replace(WINDOWS_PATH_SEPARATOR_REGEXP, "/")
		.split("/")
		.some((segment) => segment !== "" && segment !== "." && segment !== "..");

/**
 * Replays the file/context/missing dependencies captured by a loader resolve
 * into a resolve context, so memoized loaders still record everything needed
 * for watch invalidation.
 * @param {ResolveContext} resolveContext resolve context to add dependencies to
 * @param {ResolveDependencies} source captured resolve dependencies
 * @returns {void}
 */
const replayResolveDependencies = (resolveContext, source) => {
	// On this path resolveContext always carries the three LazySet dependency
	// sets built in the `resolve` hook, so they are safe to treat as LazySet.
	/** @type {LazySet<string>} */
	(resolveContext.fileDependencies).addAll(source.fileDependencies);
	/** @type {LazySet<string>} */
	(resolveContext.contextDependencies).addAll(source.contextDependencies);
	/** @type {LazySet<string>} */
	(resolveContext.missingDependencies).addAll(source.missingDependencies);
};

/**
 * A loader item whose options keep the loader's own type, which the factory
 * only passes on.
 * @template OptionsType
 * @typedef {Omit<LoaderItem, "options"> & { options: string | null | undefined | OptionsType }} LoaderItemWithOptions
 */

/**
 * Replaces options given as `?ident` with the rule set's options of that ident.
 * @template OptionsType
 * @param {LoaderItemWithOptions<OptionsType>} item loader item, updated in place
 * @param {Map<string, string | OptionsType>} references options by ident
 * @returns {void}
 */
const resolveOptionsIdent = (item, references) => {
	if (typeof item.options === "string" && item.options[0] === "?") {
		const ident = item.options.slice(1);
		if (ident === "[[missing ident]]") {
			throw new Error(
				"No ident is provided by referenced loader. " +
					"When using a function for Rule.use in config you need to " +
					"provide an 'ident' property for referenced loader options."
			);
		}
		item.options = references.get(ident);
		if (item.options === undefined) {
			throw new Error("Invalid ident is provided by referenced loader");
		}
		item.ident = ident;
	}
};

/**
 * Returns the item for a resolved loader, its options taken from the query of
 * the loader request when the item has none.
 * @template OptionsType
 * @param {LoaderItemWithOptions<OptionsType>} item the item as requested
 * @param {string} loader the resolved loader path
 * @param {string | undefined} type the loader's module type
 * @param {string | undefined} query the query of the loader request
 * @returns {LoaderItemWithOptions<OptionsType>} the resolved item
 */
const toResolvedLoaderItem = (item, loader, type, query) => {
	/** @type {LoaderItemWithOptions<OptionsType>} */
	const resolved = {
		loader,
		type,
		options:
			item.options === undefined
				? query
					? query.slice(1)
					: undefined
				: item.options,
		ident: item.options === undefined ? undefined : item.ident
	};
	// Set only when used, so other loaders' items keep their size.
	if (item.sourceTest !== undefined) {
		resolved.sourceTest = item.sourceTest;
	}
	return resolved;
};

/**
 * Returns ident.
 * @template OptionsType
 * @param {LoaderItemWithOptions<OptionsType>} data data
 * @returns {string} ident
 */
const loaderToIdent = (data) => {
	if (!data.options) {
		return data.loader;
	}
	if (typeof data.options === "string") {
		return `${data.loader}?${data.options}`;
	}
	if (typeof data.options !== "object") {
		throw new Error("loader options must be string or object");
	}
	if (data.ident) {
		return `${data.loader}??${data.ident}`;
	}
	return `${data.loader}?${JSON.stringify(data.options)}`;
};

/**
 * Stringify loaders and resource.
 * @param {LoaderItem[]} loaders loaders
 * @param {string} resource resource
 * @returns {string} stringified loaders and resource
 */
const stringifyLoadersAndResource = (loaders, resource) => {
	let str = "";
	for (const loader of loaders) {
		str += `${loaderToIdent(loader)}!`;
	}
	return str + resource;
};

/**
 * Checks whether it needs calls.
 * @param {number} times times
 * @param {(err?: null | Error) => void} callback callback
 * @returns {(err?: null | Error) => void} callback
 */
const needCalls = (times, callback) => (err) => {
	if (--times === 0) {
		return callback(err);
	}
	if (err && times > 0) {
		times = Number.NaN;
		return callback(err);
	}
};

/**
 * Merges global options.
 * @template T
 * @template O
 * @param {T} globalOptions global options
 * @param {string} type type
 * @param {O} localOptions local options
 * @returns {T & O | T | O} result
 */
const mergeGlobalOptions = (globalOptions, type, localOptions) => {
	const parts = type.split("/");
	/** @type {undefined | T} */
	let result;
	let current = "";
	for (const part of parts) {
		current = current ? `${current}/${part}` : part;
		const options =
			/** @type {T} */
			(globalOptions[/** @type {keyof T} */ (current)]);
		if (typeof options === "object") {
			result =
				result === undefined ? options : cachedCleverMerge(result, options);
		}
	}
	if (result === undefined) {
		return localOptions;
	}
	return cachedCleverMerge(result, localOptions);
};

// TODO in the next major release: remove
/**
 * Deprecation changed hook message.
 * @param {string} name name
 * @param {{ taps: FullTap[] }} hook hook
 * @returns {string} result
 */
const deprecationChangedHookMessage = (name, hook) => {
	const names = hook.taps.map((tapped) => tapped.name).join(", ");

	return (
		`NormalModuleFactory.${name} (${names}) is no longer a waterfall hook, but a bailing hook instead. ` +
		"Do not return the passed object, but modify it instead. " +
		"Returning false will ignore the request and results in no module created."
	);
};

const ruleSetCompiler = new RuleSetCompiler([
	new BasicMatcherRulePlugin("test", "resource"),
	new GlobMatcherRulePlugin("glob", "resource"),
	new BasicMatcherRulePlugin("scheme"),
	new BasicMatcherRulePlugin("mimetype"),
	new BasicMatcherRulePlugin("dependency"),
	new BasicMatcherRulePlugin("include", "resource"),
	new BasicMatcherRulePlugin("exclude", "resource", true),
	new BasicMatcherRulePlugin("resource"),
	new BasicMatcherRulePlugin("resourceQuery"),
	new BasicMatcherRulePlugin("resourceFragment"),
	new BasicMatcherRulePlugin("realResource"),
	new BasicMatcherRulePlugin("issuer"),
	new BasicMatcherRulePlugin("compiler"),
	new BasicMatcherRulePlugin("issuerLayer"),
	new BasicMatcherRulePlugin("phase"),
	// TODO in the next major release: remove the `assert` rule condition, its declaration
	// in `declarations/WebpackOptions.ts` and the default rules using it
	new ObjectMatcherRulePlugin("assert", "attributes", (value) => {
		if (value) {
			return (
				/** @type {ImportAttributes} */ (value)._isLegacyAssert !== undefined
			);
		}

		return false;
	}),
	new ObjectMatcherRulePlugin("with", "attributes", (value) => {
		if (value) {
			return !(/** @type {ImportAttributes} */ (value)._isLegacyAssert);
		}
		return false;
	}),
	new ObjectMatcherRulePlugin("descriptionData"),
	new BasicMatcherRulePlugin("descriptionRelativePath"),
	new BasicEffectRulePlugin("type"),
	new BasicEffectRulePlugin("sideEffects"),
	new BasicEffectRulePlugin("parser"),
	new BasicEffectRulePlugin("resolve"),
	new BasicEffectRulePlugin("generator"),
	new BasicEffectRulePlugin("layer"),
	new BasicEffectRulePlugin("extractSourceMap"),
	new BasicEffectRulePlugin("threads"),
	new UseEffectRulePlugin()
]);

/** @import JavascriptGenerator from "../javascript/JavascriptGenerator.js" */

/** @import JsonParser from "../json/JsonParser.js" */
/** @import JsonGenerator from "../json/JsonGenerator.js" */

/** @import AssetParser from "../asset/AssetParser.js" */
/** @import AssetSourceParser from "../asset/AssetSourceParser.js" */
/** @import AssetBytesParser from "../asset/AssetBytesParser.js" */
/** @import AssetGenerator from "../asset/AssetGenerator.js" */
/** @import AssetSourceGenerator from "../asset/AssetSourceGenerator.js" */
/** @import AssetBytesGenerator from "../asset/AssetBytesGenerator.js" */

/** @import AsyncWebAssemblyParser from "../wasm/AsyncWebAssemblyParser.js" */
/** @import WebAssemblyParser from "../wasm-sync/WebAssemblyParser.js" */

/** @import CssParser from "../css/CssParser.js" */
/** @import CssGenerator from "../css/CssGenerator.js" */

/** @import HtmlParser from "../html/HtmlParser.js" */
/** @import HtmlGenerator from "../html/HtmlGenerator.js" */
/** @import { Callback } from "../Compiler.js" */
/** @import { FullTap, HookMapInterceptor } from "tapable" */

/* eslint-disable jsdoc/type-formatting */
/**
 * The parser and generator of each module type, with the options each is created from: `[parser, parser options, generator, generator options]`.
 * A plugin types its own module type by declaration merging: `declare module "webpack" { interface ParsersAndGeneratorsByModuleType { "my-type": [MyParser, MyParserOptions, MyGenerator, MyGeneratorOptions] } }`.
 * @augmentable
 * @typedef {{
 * "javascript/auto": [JavascriptParser, JavascriptParserOptions, JavascriptGenerator, EmptyGeneratorOptions],
 * "javascript/dynamic": [JavascriptParser, JavascriptParserOptions, JavascriptGenerator, EmptyGeneratorOptions],
 * "javascript/esm": [JavascriptParser, JavascriptParserOptions, JavascriptGenerator, EmptyGeneratorOptions],
 * "json": [JsonParser, JsonParserOptions, JsonGenerator, JsonGeneratorOptions],
 * "asset": [AssetParser, AssetParserOptions, AssetGenerator, AssetGeneratorOptions],
 * "asset/inline": [AssetParser, EmptyParserOptions, AssetGenerator, AssetGeneratorOptions],
 * "asset/resource": [AssetParser, EmptyParserOptions, AssetGenerator, AssetGeneratorOptions],
 * "asset/source": [AssetSourceParser, EmptyParserOptions, AssetSourceGenerator, EmptyGeneratorOptions],
 * "asset/bytes": [AssetBytesParser, EmptyParserOptions, AssetBytesGenerator, EmptyGeneratorOptions],
 * "webassembly/async": [AsyncWebAssemblyParser, EmptyParserOptions, Generator, EmptyGeneratorOptions],
 * "webassembly/sync": [WebAssemblyParser, EmptyParserOptions, Generator, EmptyGeneratorOptions],
 * "css": [CssParser, CssParserOptions, CssGenerator, CssGeneratorOptions],
 * "css/auto": [CssParser, CssModuleParserOptions, CssGenerator, CssModuleGeneratorOptions],
 * "css/module": [CssParser, CssModuleParserOptions, CssGenerator, CssModuleGeneratorOptions],
 * "css/global": [CssParser, CssModuleParserOptions, CssGenerator, CssModuleGeneratorOptions],
 * "html": [HtmlParser, HtmlParserOptions, HtmlGenerator, HtmlGeneratorOptions],
 * }} ParsersAndGeneratorsByModuleType
 */
/* eslint-enable jsdoc/type-formatting */

/**
 * The parser and generator of a module type, with their options: its `ParsersAndGeneratorsByModuleType` entry, else any parser and generator over the options the configuration gives that type.
 * @template {string} T
 * @typedef {T extends keyof ParsersAndGeneratorsByModuleType ? ParsersAndGeneratorsByModuleType[T] : [Parser, ParserOptions, Generator, GeneratorOptions]} ParserAndGeneratorOf
 */

/**
 * The parser options a rule may set: those of a module type in `ParsersAndGeneratorsByModuleType`, or of one a plugin adds without registering it.
 * @typedef {ParsersAndGeneratorsByModuleType[keyof ParsersAndGeneratorsByModuleType][1] | ParserOptionsByModuleTypeUnknown[string]} RuleSetParserOptions
 */

/**
 * The generator options a rule may set: those of a module type in `ParsersAndGeneratorsByModuleType`, or of one a plugin adds without registering it.
 * @typedef {ParsersAndGeneratorsByModuleType[keyof ParsersAndGeneratorsByModuleType][3] | GeneratorOptionsByModuleTypeUnknown[string]} RuleSetGeneratorOptions
 */

/**
 * The `createParser` hook of a module type `ParsersAndGeneratorsByModuleType` does not name.
 * @typedef {SyncBailHook<[ParserOptions], Parser>} AnyCreateParserHook
 */
/**
 * The createParser hook of a module type: over its `ParsersAndGeneratorsByModuleType` entry, else over any parser or generator and the options the configuration gives that type.
 * @template {string} T
 * @typedef {T extends keyof ParsersAndGeneratorsByModuleType ? SyncBailHook<[ParsersAndGeneratorsByModuleType[T][1]], ParsersAndGeneratorsByModuleType[T][0]> : AnyCreateParserHook} CreateParserHook
 */
/**
 * The `createParser` hooks, each over its module type's `ParsersAndGeneratorsByModuleType` entry.
 * @typedef {{ name: string | undefined, for<T extends string>(key: T): CreateParserHook<T>, get<T extends string>(key: T): CreateParserHook<T> | undefined, intercept(interceptor: HookMapInterceptor<AnyCreateParserHook, string>): void }} CreateParserHookMap
 */
/**
 * The `parser` hook of a module type `ParsersAndGeneratorsByModuleType` does not name.
 * @typedef {SyncHook<[Parser, ParserOptions]>} AnyParserHook
 */
/**
 * The parser hook of a module type: over its `ParsersAndGeneratorsByModuleType` entry, else over any parser or generator and the options the configuration gives that type.
 * @template {string} T
 * @typedef {T extends keyof ParsersAndGeneratorsByModuleType ? SyncHook<[ParsersAndGeneratorsByModuleType[T][0], ParsersAndGeneratorsByModuleType[T][1]]> : AnyParserHook} ParserHook
 */
/**
 * The `parser` hooks, each over its module type's `ParsersAndGeneratorsByModuleType` entry.
 * @typedef {{ name: string | undefined, for<T extends string>(key: T): ParserHook<T>, get<T extends string>(key: T): ParserHook<T> | undefined, intercept(interceptor: HookMapInterceptor<AnyParserHook, string>): void }} ParserHookMap
 */
/**
 * The `createGenerator` hook of a module type `ParsersAndGeneratorsByModuleType` does not name.
 * @typedef {SyncBailHook<[GeneratorOptions], Generator>} AnyCreateGeneratorHook
 */
/**
 * The createGenerator hook of a module type: over its `ParsersAndGeneratorsByModuleType` entry, else over any parser or generator and the options the configuration gives that type.
 * @template {string} T
 * @typedef {T extends keyof ParsersAndGeneratorsByModuleType ? SyncBailHook<[ParsersAndGeneratorsByModuleType[T][3]], ParsersAndGeneratorsByModuleType[T][2]> : AnyCreateGeneratorHook} CreateGeneratorHook
 */
/**
 * The `createGenerator` hooks, each over its module type's `ParsersAndGeneratorsByModuleType` entry.
 * @typedef {{ name: string | undefined, for<T extends string>(key: T): CreateGeneratorHook<T>, get<T extends string>(key: T): CreateGeneratorHook<T> | undefined, intercept(interceptor: HookMapInterceptor<AnyCreateGeneratorHook, string>): void }} CreateGeneratorHookMap
 */
/**
 * The `generator` hook of a module type `ParsersAndGeneratorsByModuleType` does not name.
 * @typedef {SyncHook<[Generator, GeneratorOptions]>} AnyGeneratorHook
 */
/**
 * The generator hook of a module type: over its `ParsersAndGeneratorsByModuleType` entry, else over any parser or generator and the options the configuration gives that type.
 * @template {string} T
 * @typedef {T extends keyof ParsersAndGeneratorsByModuleType ? SyncHook<[ParsersAndGeneratorsByModuleType[T][2], ParsersAndGeneratorsByModuleType[T][3]]> : AnyGeneratorHook} GeneratorHook
 */
/**
 * The `generator` hooks, each over its module type's `ParsersAndGeneratorsByModuleType` entry.
 * @typedef {{ name: string | undefined, for<T extends string>(key: T): GeneratorHook<T>, get<T extends string>(key: T): GeneratorHook<T> | undefined, intercept(interceptor: HookMapInterceptor<AnyGeneratorHook, string>): void }} GeneratorHookMap
 */

class NormalModuleFactory extends ModuleFactory {
	/**
	 * Creates an instance of NormalModuleFactory.
	 * @param {object} param params
	 * @param {string=} param.context context
	 * @param {InputFileSystem} param.fs file system
	 * @param {ResolverFactory} param.resolverFactory resolverFactory
	 * @param {ModuleOptions} param.options options
	 * @param {AssociatedObjectForCache} param.associatedObjectForCache an object to which the cache will be attached
	 */
	constructor({
		context = "",
		fs,
		resolverFactory,
		options,
		associatedObjectForCache
	}) {
		super();
		this.hooks = Object.freeze({
			/** @type {AsyncSeriesBailHook<[ResolveData], Module | false | void>} */
			resolve: new AsyncSeriesBailHook(["resolveData"]),
			/** @type {HookMap<AsyncSeriesBailHook<[ResourceDataWithData, ResolveData], true | void>>} */
			resolveForScheme: new HookMap(
				() => new AsyncSeriesBailHook(["resourceData", "resolveData"])
			),
			/**
			 * @type {HookMap<AsyncSeriesBailHook<[ResourceDataWithData, ResolveData], true | void>>}
			 * @since 5.49.0
			 */
			resolveInScheme: new HookMap(
				() => new AsyncSeriesBailHook(["resourceData", "resolveData"])
			),
			/** @type {AsyncSeriesBailHook<[ResolveData], Module | undefined>} */
			factorize: new AsyncSeriesBailHook(["resolveData"]),
			/** @type {AsyncSeriesBailHook<[ResolveData], false | void>} */
			beforeResolve: new AsyncSeriesBailHook(["resolveData"]),
			/** @type {AsyncSeriesBailHook<[ResolveData], false | void>} */
			afterResolve: new AsyncSeriesBailHook(["resolveData"]),
			/** @type {AsyncSeriesBailHook<[CreateData, ResolveData], Module | void>} */
			createModule: new AsyncSeriesBailHook(["createData", "resolveData"]),
			/** @type {SyncWaterfallHook<[Module, CreateData, ResolveData]>} */
			module: new SyncWaterfallHook(["module", "createData", "resolveData"]),
			/**
			 * @type {HookMap<AsyncSeriesHook<[]>>}
			 * @since 5.110.0
			 */
			prepareModuleType: new HookMap(() => new AsyncSeriesHook([])),
			// Each module type's hooks are typed by its registry entry, which the
			// factory of a plain `HookMap` cannot know.
			createParser: /** @type {CreateParserHookMap} */ (
				new HookMap(() => new SyncBailHook(["parserOptions"]))
			),
			parser: /** @type {ParserHookMap} */ (
				new HookMap(() => new SyncHook(["parser", "parserOptions"]))
			),
			createGenerator: /** @type {CreateGeneratorHookMap} */ (
				new HookMap(() => new SyncBailHook(["generatorOptions"]))
			),
			generator: /** @type {GeneratorHookMap} */ (
				new HookMap(() => new SyncHook(["generator", "generatorOptions"]))
			),
			/**
			 * @type {HookMap<SyncBailHook<[CreateData, ResolveData], Module | void>>}
			 * @since 5.81.0
			 */
			createModuleClass: new HookMap(
				() => new SyncBailHook(["createData", "resolveData"])
			)
		});
		/** @type {ResolverFactory} */
		this.resolverFactory = resolverFactory;
		/** @type {RuleSet} */
		this.ruleSet = ruleSetCompiler.compile([
			{
				rules: /** @type {RuleSetRules} */ (options.defaultRules)
			},
			{
				rules: /** @type {RuleSetRules} */ (options.rules)
			}
		]);
		/** @type {string} */
		this.context = context;
		/** @type {InputFileSystem} */
		this.fs = fs;
		this._globalParserOptions = options.parser;
		this._globalGeneratorOptions = options.generator;
		/** @type {Map<string, WeakMap<ParserOptions, Parser>>} */
		this.parserCache = new Map();
		/** @type {Map<string, WeakMap<GeneratorOptions, Generator>>} */
		this.generatorCache = new Map();
		// `true` once a type is prepared, otherwise the calls waiting on the
		// in-flight `prepareModuleType` for it
		/** @type {Map<string, true | Callback<void>[]>} */
		this._moduleTypePreparation = new Map();
		/** @type {Set<Module>} */
		this._restoredUnsafeCacheEntries = new Set();
		/** @type {Map<string, LoaderResolveCacheEntry>} */
		this._loaderResolveCache = new Map();
		/** @type {import("../../declarations/WebpackOptions").RuleSetRules} */
		this._defaultRules = options.defaultRules || [];
		/** @type {import("../../declarations/WebpackOptions").RuleSetRules} */
		this._rules = options.rules || [];
		/** @type {Map<string, ModuleFactoryResult>} */
		this._createResultCache = new Map();
		/** @type {Map<string, ModuleFactoryCallback[]>} */
		this._createResultPending = new Map();
		/** @type {WeakMap<ResolveOptionsWithDependencyType, CreateCacheResolveInfo>} */
		this._createCacheResolveInfo = new WeakMap();
		/** @type {number} */
		this._resolveOptionsIdCounter = 0;
		/** @type {boolean | undefined} */
		this._createCacheEnabled = undefined;

		/** @type {(resource: string) => ParsedResource} */
		const cacheParseResource = parseResource.bindCache(
			associatedObjectForCache
		);
		const cachedParseResourceWithoutFragment =
			parseResourceWithoutFragment.bindCache(associatedObjectForCache);
		this._parseResourceWithoutFragment = cachedParseResourceWithoutFragment;

		this.hooks.factorize.tapAsync(
			{
				name: "NormalModuleFactory",
				stage: 100
			},
			(resolveData, callback) => {
				this.hooks.resolve.callAsync(resolveData, (err, result) => {
					if (err) return callback(err);

					// Ignored
					if (result === false) return callback();

					// direct module
					if (result instanceof Module) return callback(null, result);

					if (typeof result === "object") {
						throw new Error(
							`${deprecationChangedHookMessage(
								"resolve",
								this.hooks.resolve
							)} Returning a Module object will result in this module used as result.`
						);
					}

					this.hooks.afterResolve.callAsync(resolveData, (err, result) => {
						if (err) return callback(err);

						if (typeof result === "object") {
							throw new Error(
								deprecationChangedHookMessage(
									"afterResolve",
									this.hooks.afterResolve
								)
							);
						}

						// Ignored
						if (result === false) return callback();

						const createData =
							/** @type {CreateData} */
							(resolveData.createData);

						this.hooks.createModule.callAsync(
							createData,
							resolveData,
							(err, createdModule) => {
								if (err) return callback(err);

								if (!createdModule) {
									if (!resolveData.request) {
										return callback(new Error("Empty dependency (no request)"));
									}

									// TODO in the next major release: make it required and move javascript/wasm/asset properties to own module
									createdModule = this.hooks.createModuleClass
										.for(createData.settings.type)
										.call(createData, resolveData);

									if (!createdModule) {
										createdModule = /** @type {Module} */ (
											new NormalModule(createData)
										);
									}
								}

								createdModule = this.hooks.module.call(
									createdModule,
									createData,
									resolveData
								);

								return callback(null, createdModule);
							}
						);
					});
				});
			}
		);
		this.hooks.resolve.tapAsync(
			{
				name: "NormalModuleFactory",
				stage: 100
			},
			(data, callback) => {
				const {
					contextInfo,
					context,
					dependencies,
					dependencyType,
					request,
					phase,
					attributes,
					resolveOptions,
					fileDependencies,
					missingDependencies,
					contextDependencies
				} = data;
				const loaderResolver = this.getResolver("loader");

				/** @type {ResourceData | undefined} */
				let matchResourceData;
				/** @type {string} */
				let unresolvedResource;
				/** @type {ParsedLoaderRequest[]} */
				let elements;
				let noPreAutoLoaders = false;
				let noAutoLoaders = false;
				let noPrePostAutoLoaders = false;

				const contextScheme = getScheme(context);
				/** @type {string | undefined} */
				let scheme = getScheme(request);

				if (!scheme) {
					/** @type {string} */
					let requestWithoutMatchResource = request;
					const matchResourceMatch = MATCH_RESOURCE_REGEX.exec(request);
					if (matchResourceMatch) {
						let matchResource = matchResourceMatch[1];
						// Check if matchResource starts with ./ or ../
						if (matchResource.charCodeAt(0) === 46) {
							// 46 is "."
							const secondChar = matchResource.charCodeAt(1);
							if (
								secondChar === 47 || // 47 is "/"
								(secondChar === 46 && matchResource.charCodeAt(2) === 47) // "../"
							) {
								// Resolve relative path against context
								matchResource = join(this.fs, context, matchResource);
							}
						}

						matchResourceData = {
							...cacheParseResource(matchResource),
							resource: matchResource
						};
						requestWithoutMatchResource = request.slice(
							matchResourceMatch[0].length
						);
					}

					scheme = getScheme(requestWithoutMatchResource);

					if (!scheme && !contextScheme) {
						const firstChar = requestWithoutMatchResource.charCodeAt(0);
						const secondChar = requestWithoutMatchResource.charCodeAt(1);
						noPreAutoLoaders = firstChar === 45 && secondChar === 33; // startsWith "-!"
						noAutoLoaders = noPreAutoLoaders || firstChar === 33; // startsWith "!"
						noPrePostAutoLoaders = firstChar === 33 && secondChar === 33; // startsWith "!!";
						const loadersAndResource = requestWithoutMatchResource.slice(
							noPreAutoLoaders || noPrePostAutoLoaders
								? 2
								: noAutoLoaders
									? 1
									: 0
						);
						// An escaped `\0!` is a literal `!` in a path, which the resolver unescapes.
						const rawElements = loadersAndResource.split(
							loadersAndResource.includes("\0")
								? ESCAPED_LOADER_SEPARATOR_REGEXP
								: LOADER_SEPARATOR_REGEXP
						);
						unresolvedResource = /** @type {string} */ (rawElements.pop());
						elements = rawElements.map((el) => {
							const { path, query } = cachedParseResourceWithoutFragment(el);
							return {
								loader: path,
								options: query ? query.slice(1) : undefined
							};
						});
						scheme = getScheme(unresolvedResource);
					} else {
						// A request in a scheme has no loaders, so an escaped `!` is a plain one.
						unresolvedResource = requestWithoutMatchResource.includes("\0!")
							? requestWithoutMatchResource.replace(/\0!/g, "!")
							: requestWithoutMatchResource;
						elements = EMPTY_ELEMENTS;
					}
				} else {
					unresolvedResource = request;
					elements = EMPTY_ELEMENTS;
				}

				/** @type {ResolveContext} */
				const resolveContext = {
					fileDependencies,
					missingDependencies,
					contextDependencies
				};

				/** @type {ResourceDataWithData} */
				let resourceData;

				/** @type {undefined | LoaderItem[]} */
				let loaders;

				const continueCallback = needCalls(2, (err) => {
					if (err) return callback(err);

					// translate option idents
					try {
						for (const item of /** @type {LoaderItem[]} */ (loaders)) {
							resolveOptionsIdent(item, this.ruleSet.references);
						}
					} catch (identErr) {
						return callback(/** @type {Error} */ (identErr));
					}

					if (!resourceData) {
						// ignored
						return callback(null, dependencies[0].createIgnoredModule(context));
					}

					const userRequest =
						(matchResourceData !== undefined
							? `${matchResourceData.resource}!=!`
							: "") +
						stringifyLoadersAndResource(
							/** @type {LoaderItem[]} */ (loaders),
							resourceData.resource
						);

					/** @type {ModuleSettings} */
					const settings = {};
					/** @type {LoaderItem[]} */
					const useLoadersPost = [];
					/** @type {LoaderItem[]} */
					const useLoaders = [];
					/** @type {LoaderItem[]} */
					const useLoadersPre = [];

					// handle .webpack[] suffix
					/** @type {string} */
					let resource;
					/** @type {RegExpExecArray | null} */
					let match;
					if (
						matchResourceData &&
						typeof (resource = matchResourceData.resource) === "string" &&
						(match = /\.webpack\[([^\]]+)\]$/.exec(resource))
					) {
						settings.type = match[1];
						matchResourceData.resource = matchResourceData.resource.slice(
							0,
							-settings.type.length - 10
						);
					} else {
						settings.type = JAVASCRIPT_MODULE_TYPE_AUTO;
						const resourceDataForRules = matchResourceData || resourceData;

						const result = this.ruleSet.exec({
							resource: resourceDataForRules.path,
							realResource: resourceData.path,
							resourceQuery: resourceDataForRules.query,
							resourceFragment: resourceDataForRules.fragment,
							scheme,
							phase,
							attributes,
							mimetype: matchResourceData
								? ""
								: resourceData.data.mimetype || "",
							dependency: dependencyType,
							descriptionData: matchResourceData
								? undefined
								: resourceData.data.descriptionFileData,
							descriptionRelativePath: matchResourceData
								? undefined
								: resourceData.data.relativePath,
							issuer: contextInfo.issuer,
							compiler: contextInfo.compiler,
							issuerLayer: contextInfo.issuerLayer || ""
						});
						for (const r of result) {
							// https://github.com/webpack/webpack/issues/16466
							// if a request exists PrePostAutoLoaders, should disable modifying Rule.type
							if (r.type === "type" && noPrePostAutoLoaders) {
								continue;
							}
							// a loader for a `use` effect, else the rule's value of the setting the
							// effect is named for, which is only merged and handed on
							const value = r.value;
							if (r.type === "use") {
								if (!noAutoLoaders && !noPrePostAutoLoaders) {
									useLoaders.push(/** @type {LoaderItem} */ (value));
								}
							} else if (r.type === "use-post") {
								if (!noPrePostAutoLoaders) {
									useLoadersPost.push(/** @type {LoaderItem} */ (value));
								}
							} else if (r.type === "use-pre") {
								if (!noPreAutoLoaders && !noPrePostAutoLoaders) {
									useLoadersPre.push(/** @type {LoaderItem} */ (value));
								}
							} else {
								const type = /** @type {keyof ModuleSettings} */ (r.type);
								const current = settings[type];
								/** @type {Record<keyof ModuleSettings, ModuleSettings[keyof ModuleSettings]>} */
								(settings)[type] =
									typeof value === "object" &&
									value !== null &&
									typeof current === "object" &&
									current !== null
										? cachedCleverMerge(current, value)
										: value;
							}
						}
					}

					/** @type {undefined | LoaderItem[]} */
					let postLoaders;
					/** @type {undefined | LoaderItem[]} */
					let normalLoaders;
					/** @type {undefined | LoaderItem[]} */
					let preLoaders;

					const continueCallback = needCalls(3, (err) => {
						if (err) {
							return callback(err);
						}
						const allLoaders = /** @type {LoaderItem[]} */ (postLoaders);
						if (matchResourceData === undefined) {
							for (const loader of /** @type {LoaderItem[]} */ (loaders)) {
								allLoaders.push(loader);
							}
							for (const loader of /** @type {LoaderItem[]} */ (
								normalLoaders
							)) {
								allLoaders.push(loader);
							}
						} else {
							for (const loader of /** @type {LoaderItem[]} */ (
								normalLoaders
							)) {
								allLoaders.push(loader);
							}
							for (const loader of /** @type {LoaderItem[]} */ (loaders)) {
								allLoaders.push(loader);
							}
						}
						for (const loader of /** @type {LoaderItem[]} */ (preLoaders)) {
							allLoaders.push(loader);
						}
						const type = /** @type {NormalModuleTypes} */ (settings.type);
						const resolveOptions = settings.resolve;
						const layer = settings.layer;

						const applyCreateData = () => {
							try {
								Object.assign(data.createData, {
									layer:
										layer === undefined
											? contextInfo.issuerLayer || null
											: layer,
									request: stringifyLoadersAndResource(
										allLoaders,
										resourceData.resource
									),
									userRequest,
									rawRequest: request,
									loaders: allLoaders,
									resource: resourceData.resource,
									context:
										resourceData.context || getContext(resourceData.resource),
									matchResource: matchResourceData
										? matchResourceData.resource
										: undefined,
									resourceResolveData: resourceData.data,
									settings,
									type,
									parser: this.getParser(type, settings.parser),
									parserOptions: settings.parser,
									generator: this.getGenerator(type, settings.generator),
									generatorOptions: settings.generator,
									resolveOptions,
									extractSourceMap: settings.extractSourceMap || false,
									threads: settings.threads === true
								});
							} catch (createDataErr) {
								return callback(/** @type {Error} */ (createDataErr));
							}
							callback();
						};

						this._prepareModuleType(type, (err) => {
							if (err) return callback(err);
							applyCreateData();
						});
					});
					this.resolveRequestArray(
						contextInfo,
						this.context,
						useLoadersPost,
						loaderResolver,
						resolveContext,
						(err, result) => {
							postLoaders = result;
							continueCallback(err);
						}
					);
					this.resolveRequestArray(
						contextInfo,
						this.context,
						useLoaders,
						loaderResolver,
						resolveContext,
						(err, result) => {
							normalLoaders = result;
							continueCallback(err);
						}
					);
					this.resolveRequestArray(
						contextInfo,
						this.context,
						useLoadersPre,
						loaderResolver,
						resolveContext,
						(err, result) => {
							preLoaders = result;
							continueCallback(err);
						}
					);
				});

				this.resolveRequestArray(
					contextInfo,
					contextScheme ? this.context : context,
					/** @type {LoaderItem[]} */ (elements),
					loaderResolver,
					resolveContext,
					(err, result) => {
						if (err) return continueCallback(err);
						loaders = result;
						continueCallback();
					}
				);

				/**
				 * Returns the resolver for this request's resolve options.
				 * @returns {ResolverWithOptions} the normal resolver
				 */
				const getNormalResolver = () =>
					this.getResolver(
						"normal",
						dependencyType
							? cachedSetProperty(
									resolveOptions || EMPTY_RESOLVE_OPTIONS,
									"dependencyType",
									dependencyType
								)
							: resolveOptions
					);

				/**
				 * Resolves the resource with the normal resolver.
				 * @param {string} context context
				 */
				const defaultResolve = (context) => {
					if (/^(?:$|\?)/.test(unresolvedResource)) {
						resourceData = {
							...cacheParseResource(unresolvedResource),
							resource: unresolvedResource,
							data: {}
						};
						continueCallback();
					}

					// resource without scheme and with path
					else {
						const normalResolver = getNormalResolver();
						this.resolveResource(
							contextInfo,
							context,
							escapeHashInPathRequest(unresolvedResource),
							normalResolver,
							resolveContext,
							(err, _resolvedResource, resolvedResourceResolveData) => {
								if (err) return continueCallback(err);
								if (_resolvedResource !== false) {
									const resolvedResource =
										/** @type {string} */
										(_resolvedResource);
									resourceData = {
										...cacheParseResource(resolvedResource),
										resource: resolvedResource,
										data:
											/** @type {ResolveRequest} */
											(resolvedResourceResolveData)
									};
								}
								continueCallback();
							}
						);
					}
				};

				/**
				 * Hands the resource to the plugins handling its scheme.
				 * @returns {void}
				 */
				const schemeResolve = () => {
					resourceData = {
						resource: unresolvedResource,
						data: {},
						path: undefined,
						query: undefined,
						fragment: undefined,
						context: undefined
					};
					this.hooks.resolveForScheme
						.for(/** @type {string} */ (scheme))
						.callAsync(resourceData, data, (err) => {
							if (err) return continueCallback(err);
							continueCallback();
						});
				};

				// resource with scheme
				if (scheme) {
					// WHY: on a target without built-ins, `resolve.alias` or `resolve.fallback`
					// may map a Node.js core module such as `node:fs`; any other request,
					// including an unmapped core module, stays with the scheme plugins.
					if (
						scheme === "node" &&
						isNodeCoreModuleRequest(unresolvedResource) &&
						isMappedByOptions(unresolvedResource, getNormalResolver().options)
					) {
						defaultResolve(context);
					} else {
						schemeResolve();
					}
				}

				// resource within scheme
				else if (contextScheme) {
					resourceData = {
						resource: unresolvedResource,
						data: {},
						path: undefined,
						query: undefined,
						fragment: undefined,
						context: undefined
					};
					this.hooks.resolveInScheme
						.for(contextScheme)
						.callAsync(resourceData, data, (err, handled) => {
							if (err) return continueCallback(err);
							if (!handled) return defaultResolve(this.context);
							continueCallback();
						});
				}

				// resource without scheme and without path
				else {
					defaultResolve(context);
				}
			}
		);
	}

	/**
	 * Turns off factorization reuse, for a plugin whose result may depend on the issuer.
	 * @returns {void}
	 */
	disableCreateResultCache() {
		this._createCacheEnabled = false;
	}

	/**
	 * Drops factorization results retained for the current make phase.
	 * @returns {void}
	 */
	clearCreateResultCache() {
		this._createResultCache.clear();
	}

	/**
	 * Decides whether this factory can reuse factorization results.
	 * Unknown hook taps and issuer-sensitive rules or plugins disable the cache.
	 * @returns {void}
	 */
	_prepareCreateCache() {
		if (this._createCacheEnabled !== undefined) return;
		let issuerSensitive =
			rulesDependOnIssuer(this._defaultRules) ||
			rulesDependOnIssuer(this._rules);
		const hooks = [
			this.hooks.beforeResolve,
			this.hooks.factorize,
			this.hooks.resolve,
			this.hooks.afterResolve,
			this.hooks.createModule,
			this.hooks.module
		];
		for (const hook of hooks) {
			if (hook.interceptors.length > 0) {
				this._createCacheEnabled = false;
				return;
			}
			for (const tap of hook.taps) {
				if (!CACHEABLE_FACTORY_TAPS.has(tap.name)) {
					this._createCacheEnabled = false;
					return;
				}
				if (ISSUER_FACTORY_TAPS.has(tap.name)) issuerSensitive = true;
			}
		}
		for (const hookMap of [
			this.hooks.createModuleClass,
			this.hooks.resolveForScheme,
			this.hooks.resolveInScheme
		]) {
			const { _map: hooksByKey, _interceptors: interceptors } =
				/** @type {typeof hookMap & { _map: Map<string, ReturnType<typeof hookMap.for>>, _interceptors: Parameters<typeof hookMap.intercept>[0][] }} */ (
					hookMap
				);
			if (interceptors.length > 0) {
				this._createCacheEnabled = false;
				return;
			}
			for (const hook of hooksByKey.values()) {
				if (hook.interceptors.length > 0) {
					this._createCacheEnabled = false;
					return;
				}
				for (const tap of hook.taps) {
					if (!CACHEABLE_FACTORY_TAPS.has(tap.name)) {
						this._createCacheEnabled = false;
						return;
					}
					if (ISSUER_FACTORY_TAPS.has(tap.name)) issuerSensitive = true;
				}
			}
		}
		// a resolver plugin receives the issuer in its request context; for()
		// runs any factory interceptor that would tap the hook only later
		for (const type of ["normal", "loader"]) {
			const hook = this.resolverFactory.hooks.resolver.for(type);
			if (
				hook.interceptors.length > 0 ||
				hook.taps.some((tap) => tap.name !== "ResolverCachePlugin")
			) {
				issuerSensitive = true;
			}
		}
		if (this.getResolver("loader").options.plugins.length > 0) {
			issuerSensitive = true;
		}
		// Compilation already groups one issuer's repeated requests, so an
		// issuer-keyed entry would almost never be read again
		// a resolveOptions hook may have called disableCreateResultCache above
		this._createCacheEnabled =
			this._createCacheEnabled !== false && !issuerSensitive;
	}

	/**
	 * Returns whether the resolver for this request may depend on the issuer.
	 * @param {ResolveOptionsWithDependencyType} resolveOptions resolve options
	 * @param {string} dependencyType dependency category
	 * @returns {boolean} true when a resolver plugin may read the issuer
	 */
	_resolverDependsOnIssuer(resolveOptions, dependencyType) {
		const options = dependencyType
			? cachedSetProperty(resolveOptions, "dependencyType", dependencyType)
			: resolveOptions;
		return this.getResolver("normal", options).options.plugins.length > 0;
	}

	/**
	 * Builds the factorization cache key, or undefined when this request is not cached.
	 * @param {ModuleFactoryCreateData} data factory data
	 * @returns {string | undefined} cache key
	 */
	_getCreateCacheKey(data) {
		this._prepareCreateCache();
		if (!this._createCacheEnabled) return undefined;
		const dependencies = data.dependencies;
		const dependency = /** @type {ModuleDependency | undefined} */ (
			dependencies[0]
		);
		if (!dependency || isDependencyKind(dependency, "css-import")) {
			return undefined;
		}
		const context = data.context || this.context;
		const request = dependency.request;
		const attributes =
			/** @type {ModuleDependency & { attributes?: ImportAttributes }} */
			(dependency).attributes;
		const phase =
			typeof (
				/** @type {ModuleDependency & { phase?: ImportPhaseType }} */
				(dependency).phase
			) === "number"
				? ImportPhaseUtils.stringify(
						/** @type {ModuleDependency & { phase?: ImportPhaseType }} */
						(dependency).phase
					)
				: "evaluation";
		const dependencyType = dependency.category || "";
		const contextInfo = data.contextInfo;
		const resolveOptions = data.resolveOptions || EMPTY_RESOLVE_OPTIONS;
		let resolveInfo = this._createCacheResolveInfo.get(resolveOptions);
		if (resolveInfo === undefined) {
			resolveInfo = {
				id: ++this._resolveOptionsIdCounter,
				issuerByCategory: new Map()
			};
			this._createCacheResolveInfo.set(resolveOptions, resolveInfo);
		}
		let attributesKey = "";
		if (attributes) {
			try {
				attributesKey = JSON.stringify(attributes);
			} catch (_err) {
				return undefined;
			}
		}
		const issuerLayer =
			contextInfo && contextInfo.issuerLayer ? contextInfo.issuerLayer : "";
		let issuerDependent = resolveInfo.issuerByCategory.get(dependencyType);
		if (issuerDependent === undefined) {
			issuerDependent = this._resolverDependsOnIssuer(
				resolveOptions,
				dependencyType
			);
			resolveInfo.issuerByCategory.set(dependencyType, issuerDependent);
		}
		if (issuerDependent) return undefined;
		const originalRequest =
			/** @type {ModuleDependency & { originalRequest?: string }} */ (
				dependency
			).originalRequest || "";
		const dependencyKind = dependency.type || "";
		return `${context}\0${request}\0${originalRequest}\0${dependencyType}\0${dependencyKind}\0${phase}\0${issuerLayer}\0${attributesKey}\0${resolveInfo.id}`;
	}

	cleanupForCache() {
		for (const module of this._restoredUnsafeCacheEntries) {
			ChunkGraph.clearChunkGraphForModule(module);
			ModuleGraph.clearModuleGraphForModule(module);
			module.cleanupForCache();
		}
	}

	/**
	 * Processes the provided data.
	 * @param {ModuleFactoryCreateData} data data object
	 * @param {ModuleFactoryCallback} callback callback
	 * @returns {void}
	 */
	create(data, callback) {
		const cacheKey = this._getCreateCacheKey(data);
		if (cacheKey !== undefined) {
			const cachedResult = this._createResultCache.get(cacheKey);
			if (cachedResult !== undefined) {
				return callback(null, cachedResult);
			}
			const pending = this._createResultPending.get(cacheKey);
			if (pending !== undefined) {
				pending.push(callback);
				return;
			}
			this._createResultPending.set(cacheKey, []);
			const callbackWithoutCache = callback;
			callback = (err, factoryResult) => {
				const waiters = this._createResultPending.get(cacheKey) || [];
				this._createResultPending.delete(cacheKey);
				if (
					!err &&
					factoryResult &&
					factoryResult.cacheable !== false &&
					factoryResult.module &&
					factoryResult.module.is("normal")
				) {
					this._createResultCache.set(cacheKey, factoryResult);
				}
				callbackWithoutCache(err, factoryResult);
				for (const waiter of waiters) waiter(err, factoryResult);
			};
		}
		const dependencies = /** @type {ModuleDependency[]} */ (data.dependencies);
		const context = data.context || this.context;
		const resolveOptions = data.resolveOptions || EMPTY_RESOLVE_OPTIONS;
		const dependency = dependencies[0];
		const request = dependency.request;
		const attributes =
			/** @type {ModuleDependency & { attributes: ImportAttributes }} */
			(dependency).attributes;
		const phase =
			typeof (
				/** @type {ModuleDependency & { phase?: ImportPhaseType }} */
				(dependency).phase
			) === "number"
				? ImportPhaseUtils.stringify(
						/** @type {ModuleDependency & { phase?: ImportPhaseType }} */
						(dependency).phase
					)
				: "evaluation";
		const dependencyType = dependency.category || "";
		const contextInfo = data.contextInfo;
		/** @type {FileSystemDependencies} */
		const fileDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		const missingDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		const contextDependencies = new LazySet();
		/** @type {ResolveData} */
		const resolveData = {
			contextInfo,
			resolveOptions,
			context,
			request,
			phase,
			attributes,
			dependencies,
			dependencyType,
			fileDependencies,
			missingDependencies,
			contextDependencies,
			createData: {},
			cacheable: true
		};
		this.hooks.beforeResolve.callAsync(resolveData, (err, result) => {
			if (err) {
				return callback(err, {
					fileDependencies,
					missingDependencies,
					contextDependencies,
					cacheable: false
				});
			}

			// Ignored
			if (result === false) {
				/** @type {ModuleFactoryResult} * */
				const factoryResult = {
					fileDependencies,
					missingDependencies,
					contextDependencies,
					cacheable: resolveData.cacheable
				};

				if (resolveData.ignoredModule) {
					factoryResult.module = resolveData.ignoredModule;
				}

				return callback(null, factoryResult);
			}

			if (typeof result === "object") {
				throw new Error(
					deprecationChangedHookMessage(
						"beforeResolve",
						this.hooks.beforeResolve
					)
				);
			}

			this.hooks.factorize.callAsync(resolveData, (err, module) => {
				if (err) {
					return callback(err, {
						fileDependencies,
						missingDependencies,
						contextDependencies,
						cacheable: false
					});
				}

				/** @type {ModuleFactoryResult} * */
				const factoryResult = {
					module,
					fileDependencies,
					missingDependencies,
					contextDependencies,
					cacheable: resolveData.cacheable
				};

				callback(null, factoryResult);
			});
		});
	}

	/**
	 * Processes the provided context info.
	 * @param {ModuleFactoryCreateDataContextInfo} contextInfo context info
	 * @param {string} context context
	 * @param {string} unresolvedResource unresolved resource
	 * @param {ResolverWithOptions} resolver resolver
	 * @param {ResolveContext} resolveContext resolver context
	 * @param {(err: null | Error, res?: string | false, req?: ResolveRequest) => void} callback callback
	 */
	resolveResource(
		contextInfo,
		context,
		unresolvedResource,
		resolver,
		resolveContext,
		callback
	) {
		resolver.resolve(
			contextInfo,
			context,
			unresolvedResource,
			resolveContext,
			(err, resolvedResource, resolvedResourceResolveData) => {
				if (err) {
					return this._resolveResourceErrorHints(
						err,
						contextInfo,
						context,
						unresolvedResource,
						resolver,
						resolveContext,
						(err2, hints) => {
							if (err2) {
								err.message += `
A fatal error happened during resolving additional hints for this error: ${err2.message}`;
								err.stack += `

A fatal error happened during resolving additional hints for this error:
${err2.stack}`;
								return callback(err);
							}
							if (hints && hints.length > 0) {
								err.message += `
${hints.join("\n\n")}`;
							}

							// Check if the extension is missing a leading dot (e.g. "js" instead of ".js")
							let appendResolveExtensionsHint = false;
							const specifiedExtensions = [...resolver.options.extensions];
							const expectedExtensions = specifiedExtensions.map(
								(extension) => {
									if (LEADING_DOT_EXTENSION_REGEX.test(extension)) {
										appendResolveExtensionsHint = true;
										return `.${extension}`;
									}
									return extension;
								}
							);
							if (appendResolveExtensionsHint) {
								err.message += `\nDid you miss the leading dot in 'resolve.extensions'? Did you mean '${JSON.stringify(
									expectedExtensions
								)}' instead of '${JSON.stringify(specifiedExtensions)}'?`;
							}

							callback(err);
						}
					);
				}
				callback(err, resolvedResource, resolvedResourceResolveData);
			}
		);
	}

	/**
	 * Resolve resource error hints.
	 * @param {Error} error error
	 * @param {ModuleFactoryCreateDataContextInfo} contextInfo context info
	 * @param {string} context context
	 * @param {string} unresolvedResource unresolved resource
	 * @param {ResolverWithOptions} resolver resolver
	 * @param {ResolveContext} resolveContext resolver context
	 * @param {Callback<string[]>} callback callback
	 * @private
	 */
	_resolveResourceErrorHints(
		error,
		contextInfo,
		context,
		unresolvedResource,
		resolver,
		resolveContext,
		callback
	) {
		/**
		 * Names the entry of the request's directory it comes closest to, for
		 * requests that failed over a typo or the casing of a file name. A module
		 * request is looked up in the module directories, so a wrongly cased
		 * package name is named too, and a directory the request spells out is
		 * itself matched by casing.
		 * @param {(hint?: string) => void} callback callback
		 * @returns {void}
		 */
		const suggestClosestEntry = (callback) => {
			const {
				path: requestPath,
				query,
				fragment
			} = parseResource(unresolvedResource);

			/**
			 * Absolute paths the resolver would have tried for a request, in the
			 * order it tries them.
			 * @param {string} request a request
			 * @returns {string[]} absolute paths
			 */
			const lookupPaths = (request) => {
				if (ABSOLUTE_PATH_REGEXP.test(request)) {
					const paths = [request];
					const firstChar = request.charCodeAt(0);
					// A request rooted at '/' is looked up under 'resolve.roots' as well
					if (firstChar === 47 /* "/" */ || firstChar === 92 /* "\\" */) {
						for (const root of resolver.options.roots) {
							paths.push(join(this.fs, root, request.slice(1)));
						}
					}
					return paths;
				}
				if (RELATIVE_REQUEST_REGEXP.test(request)) {
					return [join(this.fs, context, request)];
				}
				/** @type {string[]} */
				const paths = [];
				// 'preferRelative' lets a module request resolve next to its origin too
				if (resolver.options.preferRelative) {
					paths.push(join(this.fs, context, request));
				}
				for (const directory of moduleLookupDirectories(
					this.fs,
					context,
					resolver.options.modules
				)) {
					paths.push(join(this.fs, directory, request));
				}
				return paths;
			};

			const absoluteRequests = lookupPaths(requestPath);
			// Each path costs a readdir, a casing walk and a resolve, so a large
			// alias map must not turn one failed request into unbounded work
			for (const aliased of aliasedRequests(
				requestPath,
				resolver.options.alias
			)) {
				if (absoluteRequests.length >= MAX_SUGGESTION_CANDIDATES) break;
				for (const path of lookupPaths(aliased)) absoluteRequests.push(path);
			}
			if (absoluteRequests.length > MAX_SUGGESTION_CANDIDATES) {
				absoluteRequests.length = MAX_SUGGESTION_CANDIDATES;
			}

			/**
			 * @param {string} prefix the request without its last segment, with the real casing
			 * @param {string} requestedName the last segment of the request
			 * @param {string[]} entries entries of the directory it was looked up in
			 * @param {boolean} directoryCorrected whether the casing of `prefix` had to be corrected
			 * @param {() => void} giveUp continues the search when nothing is close enough
			 * @returns {void}
			 */
			const suggest = (
				prefix,
				requestedName,
				entries,
				directoryCorrected,
				giveUp
			) => {
				const closest =
					directoryCorrected && entries.includes(requestedName)
						? { entry: requestedName, distance: 0 }
						: findClosestEntry(
								requestedName,
								entries,
								resolver.options.extensions
							);
				if (!closest) return giveUp();
				const existing = prefix + closest.entry;
				// The query and fragment select what to do with the file, so they
				// belong in a request the user is meant to copy - but not in a
				// sentence about what is on disk
				const suggestion = existing + query + fragment;
				const characters =
					closest.distance === 1
						? "1 character"
						: `${closest.distance} characters`;
				// A corrected directory is not part of `entry`, so the whole path has
				// to be named for the sentence to account for every difference
				const difference =
					closest.distance === 0
						? directoryCorrected
							? `'${existing}' exists and differs from the request only in casing. Case-sensitive filesystems (most Linux ones) fail to resolve it, even when the same build succeeds on a case-insensitive one.`
							: `'${closest.entry}' exists in that directory and differs from the request only in casing. Case-sensitive filesystems (most Linux ones) fail to resolve it, even when the same build succeeds on a case-insensitive one.`
						: directoryCorrected
							? `'${prefix}' differs from the request only in casing, and '${closest.entry}' is the closest name in it. It differs from the request by ${characters}, ignoring case and file extension.`
							: `'${closest.entry}' is the closest name in that directory. It differs from the request by ${characters}, ignoring case and file extension.`;
				// Offering a request that fails too would only be a second error, so the
				// resolver has the last word. That keeps the hint aligned with every
				// resolve option, not just the ones consulted to find the entry.
				resolver.resolve(
					contextInfo,
					context,
					suggestion,
					resolveContext,
					(suggestionError, resolved) => {
						if (suggestionError || !resolved) return giveUp();
						callback(`Did you mean '${suggestion}'?
${difference}`);
					}
				);
			};

			/**
			 * @param {number} index index into `absoluteRequests`
			 * @returns {void}
			 */
			const next = (index) => {
				if (index >= absoluteRequests.length) return callback();
				const absoluteRequest = absoluteRequests[index];
				const directory = dirname(this.fs, absoluteRequest);
				const requestedName = relative(this.fs, directory, absoluteRequest);
				// A request ending in '.' or '..' names a directory, not an entry in one.
				if (!requestPath.endsWith(requestedName)) return next(index + 1);
				const prefix = requestPath.slice(
					0,
					requestPath.length - requestedName.length
				);
				readdirFresh(this.fs, directory, (err, entries) => {
					if (!err && entries) {
						return suggest(prefix, requestedName, entries, false, () =>
							next(index + 1)
						);
					}
					// The directory is missing, so only a directory the request spells
					// out itself can be the wrongly cased one
					if (!namesDirectories(prefix)) return next(index + 1);
					findCaseMismatch(this.fs, directory, (mismatch) => {
						if (!mismatch) return next(index + 1);
						const fixedPrefix = applyCaseCorrections(
							prefix,
							mismatch.corrections
						);
						if (fixedPrefix === undefined) return next(index + 1);
						readdirFresh(this.fs, mismatch.path, (realError, realEntries) => {
							if (realError || !realEntries) return next(index + 1);
							suggest(fixedPrefix, requestedName, realEntries, true, () =>
								next(index + 1)
							);
						});
					});
				});
			};
			next(0);
		};

		asyncLib.parallel(
			[
				(callback) => {
					if (!resolver.options.fullySpecified) return callback();
					resolver
						.withOptions({
							fullySpecified: false
						})
						.resolve(
							contextInfo,
							context,
							unresolvedResource,
							resolveContext,
							(err, resolvedResource) => {
								if (!err && resolvedResource) {
									const resource = parseResource(resolvedResource).path.replace(
										/^.*[\\/]/,
										""
									);
									return callback(
										null,
										`Did you mean '${resource}'?
BREAKING CHANGE: The request '${unresolvedResource}' failed to resolve only because it was resolved as fully specified
(probably because the origin is strict EcmaScript Module, e. g. a module with javascript mimetype, a '*.mjs' file, or a '*.js' file where the package.json contains '"type": "module"').
The extension in the request is mandatory for it to be fully specified.
Add the extension to the request.`
									);
								}
								callback();
							}
						);
				},
				(callback) => {
					if (!resolver.options.enforceExtension) return callback();
					resolver
						.withOptions({
							enforceExtension: false,
							extensions: []
						})
						.resolve(
							contextInfo,
							context,
							unresolvedResource,
							resolveContext,
							(err, resolvedResource) => {
								if (!err && resolvedResource) {
									let hint = "";
									const match = /\.[^.]+(?:\?|$)/.exec(unresolvedResource);
									if (match) {
										const fixedRequest = unresolvedResource.replace(
											/(\.[^.]+)(\?|$)/,
											"$2"
										);
										hint = resolver.options.extensions.has(match[1])
											? `Did you mean '${fixedRequest}'?`
											: `Did you mean '${fixedRequest}'? Also note that '${match[1]}' is not in 'resolve.extensions' yet and need to be added for this to work?`;
									} else {
										hint =
											"Did you mean to omit the extension or to remove 'resolve.enforceExtension'?";
									}
									return callback(
										null,
										`The request '${unresolvedResource}' failed to resolve only because 'resolve.enforceExtension' was specified.
${hint}
Including the extension in the request is no longer possible. Did you mean to enforce including the extension in requests with 'resolve.extensions: []' instead?`
									);
								}
								callback();
							}
						);
				},
				(callback) => {
					if (
						/^\.\.?\//.test(unresolvedResource) ||
						resolver.options.preferRelative
					) {
						return callback();
					}
					resolver.resolve(
						contextInfo,
						context,
						`./${unresolvedResource}`,
						resolveContext,
						(err, resolvedResource) => {
							if (err || !resolvedResource) return callback();
							const moduleDirectories = resolver.options.modules
								.map((m) => (Array.isArray(m) ? m.join(", ") : m))
								.join(", ");
							callback(
								null,
								`Did you mean './${unresolvedResource}'?
Requests that should resolve in the current directory need to start with './'.
Requests that start with a name are treated as module requests and resolve within module directories (${moduleDirectories}).
If changing the source code is not an option there is also a resolve options called 'preferRelative' which tries to resolve these kind of requests in the current directory too.`
							);
						}
					);
				}
			],
			(
				/** @type {Error | null | undefined} */ err,
				/** @type {string[] | undefined} */ hints
			) => {
				if (err) return callback(err);
				const resolveHints = /** @type {string[]} */ (hints).filter(Boolean);
				// The hints above explain why an existing file was rejected and name it
				// themselves, so only look for a similar name when none of them applied.
				if (resolveHints.length > 0) return callback(null, resolveHints);
				suggestClosestEntry((hint) => callback(null, hint ? [hint] : []));
			}
		);
	}

	/**
	 * Resolves request array.
	 * @param {ModuleFactoryCreateDataContextInfo} contextInfo context info
	 * @param {string} context context
	 * @param {LoaderItem[]} array array
	 * @param {ResolverWithOptions} resolver resolver
	 * @param {ResolveContext} resolveContext resolve context
	 * @param {Callback<LoaderItem[]>} callback callback
	 * @returns {void} result
	 */
	resolveRequestArray(
		contextInfo,
		context,
		array,
		resolver,
		resolveContext,
		callback
	) {
		if (array.length === 0) return callback(null, array);
		this._resolveLoaders(
			contextInfo,
			context,
			array,
			resolver,
			resolveContext,
			callback
		);
	}

	/**
	 * Keeps the asynchronous loader callbacks off the empty request path.
	 * @param {ModuleFactoryCreateDataContextInfo} contextInfo context info
	 * @param {string} context context
	 * @param {LoaderItem[]} array nonempty loader requests
	 * @param {ResolverWithOptions} resolver resolver
	 * @param {ResolveContext} resolveContext resolve context
	 * @param {Callback<LoaderItem[]>} callback callback
	 * @private
	 */
	_resolveLoaders(
		contextInfo,
		context,
		array,
		resolver,
		resolveContext,
		callback
	) {
		// eslint-disable-next-line unicorn/no-unused-builtin-method-return
		asyncLib.map(
			array,
			/**
			 * Resolves a loader, to `null` where `resolveLoader.alias` maps it to `false`, which skips it.
			 * @param {LoaderItem} item item
			 * @param {Callback<LoaderItem | null>} callback callback
			 * @returns {void}
			 */
			(item, callback) => {
				// Loaders resolve identically for a given (context, request), so memoize
				// the result and the resolve's dependencies to skip repeated resolves.
				const cacheKey = `${context}\n${item.loader}`;
				const cached = this._loaderResolveCache.get(cacheKey);
				if (cached !== undefined) {
					replayResolveDependencies(resolveContext, cached);
					if (cached.loader === false) return callback(null, null);
					return callback(
						null,
						toResolvedLoaderItem(item, cached.loader, cached.type, cached.query)
					);
				}
				// Capture this resolve's dependencies in dedicated sets so a future hit
				// can replay them; also feed them back into the caller's resolveContext.
				const captureContext = {
					...resolveContext,
					fileDependencies: /** @type {LazySet<string>} */ (new LazySet()),
					contextDependencies: /** @type {LazySet<string>} */ (new LazySet()),
					missingDependencies: /** @type {LazySet<string>} */ (new LazySet())
				};
				resolver.resolve(
					contextInfo,
					context,
					item.loader,
					captureContext,
					(err, result, resolveRequest) => {
						// Merge the captured dependencies back so a failed or successful
						// resolve records them for watch invalidation just like before.
						replayResolveDependencies(resolveContext, captureContext);
						if (
							err &&
							/^[^/]*$/.test(item.loader) &&
							!item.loader.endsWith("-loader")
						) {
							return resolver.resolve(
								contextInfo,
								context,
								`${item.loader}-loader`,
								resolveContext,
								(err2) => {
									if (!err2) {
										err.message =
											`${err.message}\n` +
											"BREAKING CHANGE: It's no longer allowed to omit the '-loader' suffix when using loaders.\n" +
											`                 You need to specify '${item.loader}-loader' instead of '${item.loader}',\n` +
											"                 see https://webpack.js.org/migrate/3/#automatic-loader-module-name-extension-removed";
									}
									callback(err);
								}
							);
						}
						if (err) return callback(err);

						if (result === false) {
							this._loaderResolveCache.set(cacheKey, {
								loader: false,
								query: undefined,
								type: undefined,
								fileDependencies: captureContext.fileDependencies,
								contextDependencies: captureContext.contextDependencies,
								missingDependencies: captureContext.missingDependencies
							});
							return callback(null, null);
						}

						const parsedResult = this._parseResourceWithoutFragment(
							/** @type {string} */
							(result)
						);

						const type = /\.mjs$/i.test(parsedResult.path)
							? "module"
							: /\.cjs$/i.test(parsedResult.path)
								? "commonjs"
								: /** @type {ResolveRequest} */
									(resolveRequest).descriptionFileData === undefined
									? undefined
									: /** @type {string} */
										(
											/** @type {ResolveRequest} */
											(resolveRequest).descriptionFileData.type
										);

						this._loaderResolveCache.set(cacheKey, {
							loader: parsedResult.path,
							query: parsedResult.query,
							type,
							fileDependencies: captureContext.fileDependencies,
							contextDependencies: captureContext.contextDependencies,
							missingDependencies: captureContext.missingDependencies
						});

						return callback(
							null,
							toResolvedLoaderItem(
								item,
								parsedResult.path,
								type,
								parsedResult.query
							)
						);
					}
				);
			},
			(err, value) => {
				if (err) return callback(err);
				/** @type {LoaderItem[]} */
				const loaders = [];
				for (const loader of /** @type {(LoaderItem | null | undefined)[]} */ (
					value
				)) {
					if (loader) loaders.push(loader);
				}
				callback(null, loaders);
			}
		);
	}

	/**
	 * Runs `prepareModuleType` for a type once, so a plugin can load what its
	 * synchronous `createParser`/`createGenerator` tap needs. Calls back
	 * synchronously for a type nothing taps or that is already prepared.
	 * @param {string} type module type
	 * @param {Callback<void>} callback signals the type is ready
	 * @returns {void}
	 */
	_prepareModuleType(type, callback) {
		const state = this._moduleTypePreparation.get(type);
		if (state === true) return callback(null);
		if (state !== undefined) {
			state.push(callback);
			return;
		}
		const hook = this.hooks.prepareModuleType.get(type);
		if (hook === undefined) {
			this._moduleTypePreparation.set(type, true);
			return callback(null);
		}
		/** @type {Callback<void>[]} */
		const waiting = [];
		this._moduleTypePreparation.set(type, waiting);
		hook.callAsync((err) => {
			// a failed preparation must not be remembered as done
			if (err) this._moduleTypePreparation.delete(type);
			else this._moduleTypePreparation.set(type, true);
			// every queued factorize must be resumed, so one callback throwing
			// cannot starve the rest - the first throw is rethrown afterwards
			waiting.unshift(callback);
			const error = err || null;
			/** @type {Error | undefined} */
			let thrown;
			for (const waitingCallback of waiting) {
				try {
					waitingCallback(error);
				} catch (err_) {
					if (thrown === undefined) {
						thrown = /** @type {Error} */ (err_);
					}
				}
			}
			if (thrown !== undefined) throw thrown;
		});
	}

	/**
	 * Returns parser.
	 * @template {string} T
	 * @param {T} type type
	 * @param {ParserAndGeneratorOf<T>[1]} parserOptions parser options of that module type
	 * @returns {ParserAndGeneratorOf<T>[0]} parser
	 */
	getParser(type, parserOptions = EMPTY_PARSER_OPTIONS) {
		let cache = this.parserCache.get(type);

		if (cache === undefined) {
			cache = new WeakMap();
			this.parserCache.set(type, cache);
		}

		let parser = cache.get(parserOptions);

		if (parser === undefined) {
			parser = this.createParser(type, parserOptions);
			cache.set(parserOptions, parser);
		}

		return /** @type {ParserAndGeneratorOf<T>[0]} */ (parser);
	}

	/**
	 * Creates a parser from the provided type.
	 * @template {string} T
	 * @param {T} type type
	 * @param {ParserAndGeneratorOf<T>[1]} parserOptions parser options of that module type
	 * @returns {ParserAndGeneratorOf<T>[0]} parser
	 */
	createParser(type, parserOptions = {}) {
		parserOptions = mergeGlobalOptions(
			this._globalParserOptions,
			type,
			parserOptions
		);
		const parser = this.hooks.createParser.for(type).call(parserOptions);
		if (!parser) {
			throw new Error(`No parser registered for ${type}`);
		}
		// `T` is generic here, so its hook is called as one over any parser.
		/** @type {ParserHook<string>} */
		(this.hooks.parser.for(type)).call(parser, parserOptions);
		return /** @type {ParserAndGeneratorOf<T>[0]} */ (parser);
	}

	/**
	 * Returns generator.
	 * @template {string} T
	 * @param {T} type type of generator
	 * @param {ParserAndGeneratorOf<T>[3]} generatorOptions generator options of that module type
	 * @returns {ParserAndGeneratorOf<T>[2]} generator
	 */
	getGenerator(type, generatorOptions = EMPTY_GENERATOR_OPTIONS) {
		let cache = this.generatorCache.get(type);

		if (cache === undefined) {
			cache = new WeakMap();
			this.generatorCache.set(type, cache);
		}

		let generator = cache.get(generatorOptions);

		if (generator === undefined) {
			generator = this.createGenerator(type, generatorOptions);
			cache.set(generatorOptions, generator);
		}

		return /** @type {ParserAndGeneratorOf<T>[2]} */ (generator);
	}

	/**
	 * Creates a generator.
	 * @template {string} T
	 * @param {T} type type of generator
	 * @param {ParserAndGeneratorOf<T>[3]} generatorOptions generator options of that module type
	 * @returns {ParserAndGeneratorOf<T>[2]} generator
	 */
	createGenerator(type, generatorOptions = {}) {
		generatorOptions = mergeGlobalOptions(
			this._globalGeneratorOptions,
			type,
			generatorOptions
		);
		const generator = this.hooks.createGenerator
			.for(type)
			.call(generatorOptions);
		if (!generator) {
			throw new Error(`No generator registered for ${type}`);
		}
		this.hooks.generator.for(type).call(generator, generatorOptions);
		return /** @type {ParserAndGeneratorOf<T>[2]} */ (generator);
	}

	/**
	 * Returns the resolver.
	 * @param {Parameters<ResolverFactory["get"]>[0]} type type of resolver
	 * @param {Parameters<ResolverFactory["get"]>[1]=} resolveOptions options
	 * @returns {ReturnType<ResolverFactory["get"]>} the resolver
	 */
	getResolver(type, resolveOptions) {
		return this.resolverFactory.get(type, resolveOptions);
	}
}

module.exports = NormalModuleFactory;
