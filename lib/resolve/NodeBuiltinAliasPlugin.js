/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { coreModules, prefixOnlyCoreModules } = require("../node/nodeBuiltins");
const { cachedSetProperty, resolveByProperty } = require("../util/cleverMerge");
const { parseResource } = require("../util/identifier");
const matchAlias = require("../util/matchAlias");

/** @import { ResolveRequest, Resolver } from "enhanced-resolve" */
/** @import Compiler from "../Compiler.js" */
/** @import { ResolveOptionsWithDependencyType } from "./ResolverFactory.js" */
/** @import { ResolveAlias } from "../../declarations/WebpackOptions.js" */
/** @typedef {Extract<ResolveAlias, { name: string }[]>} ResolveAliasList */
/** @typedef {Exclude<ResolveAlias, ResolveAliasList>} ResolveAliasMap */

const PLUGIN_NAME = "NodeBuiltinAliasPlugin";

const NODE_PREFIX = "node:";

/** @type {ResolveOptionsWithDependencyType} */
const EMPTY_RESOLVE_OPTIONS = {};

/**
 * Whether a `node:` request names a Node.js core module.
 * @param {string} request a request starting with `node:`
 * @returns {boolean} true for a core module, with or without a bare name
 */
const isNodeCoreModuleRequest = (request) => {
	const name = request.slice(NODE_PREFIX.length);
	return coreModules.has(name) || prefixOnlyCoreModules.has(name);
};

/**
 * Whether a `resolve.alias` or `resolve.fallback` entry applies to a request.
 * Mirrors `AliasPlugin`, including a single "*" matching by prefix and suffix.
 * @param {string} request the request as written
 * @param {Resolver["options"]["alias"]} aliases the normalized entries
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
 * Returns the bare name a `node:` alias name stands for, when it names a
 * Node.js core module that also loads without the prefix.
 * @param {string} name the alias name, without a trailing `$`
 * @returns {string | undefined} the name without `node:`, or undefined
 */
const bareBuiltinName = (name) => {
	if (!name.startsWith(NODE_PREFIX)) return;
	const bare = name.slice(NODE_PREFIX.length);
	return coreModules.has(bare) ? bare : undefined;
};

/**
 * Appends a bare twin, such as `fs`, for each `node:` core module entry, such
 * as `node:fs`, that has none. Twins go last, so an entry written for the bare
 * name wins, as the resolver applies the first entry that matches.
 * @param {ResolveAlias | undefined} alias the `alias` or `fallback` option
 * @returns {ResolveAlias | undefined} the option with the twins, or the same value when none was added
 */
const addBareBuiltinEntries = (alias) => {
	if (!alias) return alias;

	if (Array.isArray(alias)) {
		/** @type {ResolveAliasList} */
		const twins = [];
		for (const entry of alias) {
			const bare = bareBuiltinName(entry.name);
			if (
				bare !== undefined &&
				alias.every(
					(other) =>
						!(
							other.name === bare &&
							Boolean(other.onlyModule) === Boolean(entry.onlyModule)
						)
				)
			) {
				twins.push({ ...entry, name: bare });
			}
		}
		return twins.length > 0 ? [...alias, ...twins] : alias;
	}

	/** @type {ResolveAliasMap | undefined} */
	let result;
	for (const key of Object.keys(alias)) {
		const onlyModule = key.endsWith("$");
		const bare = bareBuiltinName(onlyModule ? key.slice(0, -1) : key);
		if (bare === undefined) continue;
		const twinKey = onlyModule ? `${bare}$` : bare;
		if (twinKey in alias) continue;
		if (result === undefined) result = { ...alias };
		result[twinKey] = alias[key];
	}
	return result || alias;
};

class NodeBuiltinAliasPlugin {
	/**
	 * Applies `node:` core module keys of `resolve.alias` and `resolve.fallback`
	 * to `node:` and bare requests, so `"node:fs": false` also covers `import "fs"`.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				// WHY: a `node:` request skips the resolver, so on a target without
				// built-ins it goes through it here when an alias or fallback maps it;
				// any other request stays with the scheme handling.
				normalModuleFactory.hooks.resolveForScheme
					.for("node")
					// before other `node:` handlers, so the configured mapping wins
					.tapAsync(
						{ name: PLUGIN_NAME, stage: -100 },
						(resourceData, resolveData, callback) => {
							const request = resourceData.resource;
							if (!isNodeCoreModuleRequest(request)) return callback();
							const { dependencyType, resolveOptions } = resolveData;
							const resolver = normalModuleFactory.getResolver(
								"normal",
								dependencyType
									? cachedSetProperty(
											resolveOptions || EMPTY_RESOLVE_OPTIONS,
											"dependencyType",
											dependencyType
										)
									: resolveOptions
							);
							if (
								!someAliasApplies(request, resolver.options.alias) &&
								!someAliasApplies(request, resolver.options.fallback)
							) {
								return callback();
							}
							normalModuleFactory.resolveResource(
								resolveData.contextInfo,
								resolveData.context,
								request,
								resolver,
								{
									fileDependencies: resolveData.fileDependencies,
									missingDependencies: resolveData.missingDependencies,
									contextDependencies: resolveData.contextDependencies
								},
								(err, resolved, resolveRequest) => {
									if (err) return callback(err);
									if (resolved === false) return callback(null, false);
									const resource = /** @type {string} */ (resolved);
									Object.assign(
										resourceData,
										parseResource(resource, compiler.root),
										{
											resource,
											data: /** @type {ResolveRequest} */ (resolveRequest)
										}
									);
									callback(null, true);
								}
							);
						}
					);
			}
		);

		compiler.resolverFactory.hooks.resolveOptions
			.for("normal")
			.tap(PLUGIN_NAME, (resolveOptions) => {
				// A `node:` key may sit in `byDependency`, so merge it in first.
				const options = resolveByProperty(
					resolveOptions,
					"byDependency",
					resolveOptions.dependencyType
				);
				const alias = addBareBuiltinEntries(options.alias);
				const fallback = addBareBuiltinEntries(options.fallback);
				if (alias === options.alias && fallback === options.fallback) {
					return resolveOptions;
				}
				return { ...options, alias, fallback };
			});
	}
}

module.exports = NodeBuiltinAliasPlugin;
