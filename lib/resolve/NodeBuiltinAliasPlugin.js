/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { coreModules } = require("../node/nodeBuiltins");
const { resolveByProperty } = require("../util/cleverMerge");

/** @import Compiler from "../Compiler.js" */
/** @import { ResolveAlias } from "../../declarations/WebpackOptions.js" */
/** @typedef {Extract<ResolveAlias, { name: string }[]>} ResolveAliasList */
/** @typedef {Exclude<ResolveAlias, ResolveAliasList>} ResolveAliasMap */

const PLUGIN_NAME = "NodeBuiltinAliasPlugin";

const NODE_PREFIX = "node:";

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
	 * to the bare request, so `"node:fs": false` also covers `import "fs"`.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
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
