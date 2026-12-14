/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const LazySet = require("../util/LazySet");
const { ABSOLUTE_PATH_REGEXP } = require("../util/identifier");
const memoize = require("../util/memoize");
const { addMatchedConfig } = require("./utils");

const getModuleNotFoundError = memoize(() =>
	require("../errors/ModuleNotFoundError")
);

/** @import { ResolveContext } from "enhanced-resolve" */
/** @import Compilation, { FileSystemDependencies } from "../Compilation.js" */
/** @import { ResolveOptionsWithDependencyType } from "../resolve/ResolverFactory.js" */

/**
 * Defines the matched configs item type used by this module.
 * @template T
 * @typedef {Map<string, T[]>} MatchedConfigsItem
 */

/**
 * Defines the matched configs type used by this module.
 * @template T
 * @typedef {object} MatchedConfigs
 * @property {MatchedConfigsItem<T>} resolved
 * @property {MatchedConfigsItem<T>} unresolved
 * @property {MatchedConfigsItem<T>} prefixed
 */

/** @type {ResolveOptionsWithDependencyType} */
const RESOLVE_OPTIONS = { dependencyType: "esm" };

/**
 * Returns resolved matchers.
 * @template T
 * @param {Compilation} compilation the compilation
 * @param {[string, T][]} configs to be processed configs
 * @returns {Promise<MatchedConfigs<T>>} resolved matchers
 */
module.exports.resolveMatchedConfigs = (compilation, configs) => {
	/** @type {MatchedConfigsItem<T>} */
	const resolved = new Map();
	/** @type {MatchedConfigsItem<T>} */
	const unresolved = new Map();
	/** @type {MatchedConfigsItem<T>} */
	const prefixed = new Map();
	/** @type {ResolveContext} */
	const resolveContext = {
		fileDependencies: new LazySet(),
		contextDependencies: new LazySet(),
		missingDependencies: new LazySet()
	};
	const resolver = compilation.resolverFactory.get("normal", RESOLVE_OPTIONS);
	const context = compilation.compiler.context;

	/** @type {Promise<null>[]} */
	const promises = [];
	for (const [request, config] of configs) {
		if (/^\.\.?(?:\/|$)/.test(request)) {
			// relative request
			promises.push(
				new Promise((resolve) => {
					resolver.resolve(
						{},
						context,
						request,
						resolveContext,
						(err, result) => {
							if (err || result === false) {
								err = err || new Error(`Can't resolve ${request}`);
								compilation.errors.push(
									new (getModuleNotFoundError())(null, err, {
										name: `shared module ${request}`
									})
								);
								return resolve(null);
							}
							addMatchedConfig(
								resolved,
								/** @type {string} */ (result),
								config
							);
							resolve(null);
						}
					);
				})
			);
		} else if (ABSOLUTE_PATH_REGEXP.test(request)) {
			// absolute path
			addMatchedConfig(resolved, request, config);
		} else if (request.endsWith("/")) {
			// module request prefix
			addMatchedConfig(prefixed, request, config);
		} else {
			// module request
			addMatchedConfig(unresolved, request, config);
		}
	}
	return Promise.all(promises).then(() => {
		compilation.contextDependencies.addAll(
			/** @type {FileSystemDependencies} */
			(resolveContext.contextDependencies)
		);
		compilation.fileDependencies.addAll(
			/** @type {FileSystemDependencies} */
			(resolveContext.fileDependencies)
		);
		compilation.missingDependencies.addAll(
			/** @type {FileSystemDependencies} */
			(resolveContext.missingDependencies)
		);
		return { resolved, unresolved, prefixed };
	});
};
