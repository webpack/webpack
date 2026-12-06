/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const NormalModule = require("../module/NormalModule");
const LazySet = require("../util/LazySet");
const memoize = require("../util/memoize");
const WorkerPool = require("../worker/WorkerPool");

/** @import Compiler from "../Compiler.js" */
/** @import Compilation from "../Compilation.js" */
/** @import { ParseJobArgs } from "../module/NormalModule.js" */

const PLUGIN_NAME = "ParserThreadsPlugin";

const getParserWorkerPath = memoize(() => require.resolve("./parser.worker"));

/**
 * A copy of a value with only what crosses threads as data: primitives,
 * regular expressions, and arrays and plain objects of them. Anything else
 * (functions, class instances) is left out.
 * @param {EXPECTED_ANY} value a value
 * @param {Set<EXPECTED_ANY>} seen what this copy already entered
 * @returns {EXPECTED_ANY} the copy, `undefined` when left out
 */
const toPlain = (value, seen = new Set()) => {
	if (value === null || typeof value !== "object") {
		return typeof value === "function" || typeof value === "symbol"
			? undefined
			: value;
	}
	if (value instanceof RegExp) return value;
	if (seen.has(value)) return undefined;
	seen.add(value);
	/** @type {EXPECTED_ANY} */
	let copy;
	if (Array.isArray(value)) {
		copy = value.map((item) => toPlain(item, seen));
	} else {
		const proto = Object.getPrototypeOf(value);
		if (proto !== Object.prototype && proto !== null) {
			seen.delete(value);
			return undefined;
		}
		copy = {};
		for (const key of Object.keys(value)) {
			const item = toPlain(value[key], seen);
			if (item !== undefined) copy[key] = item;
		}
	}
	seen.delete(value);
	return copy;
};

/**
 * Whether a value copies to a thread as it is.
 * @param {EXPECTED_ANY} value a value
 * @param {Set<EXPECTED_ANY>} seen what this check already entered
 * @returns {boolean} true when it is plain data
 */
const isPlain = (value, seen = new Set()) => {
	if (value === null || value === undefined) return true;
	const type = typeof value;
	if (type === "function" || type === "symbol") return false;
	if (type !== "object") return true;
	if (value instanceof RegExp) return true;
	if (seen.has(value)) return false;
	const proto = Object.getPrototypeOf(value);
	if (!Array.isArray(value) && proto !== Object.prototype && proto !== null) {
		return false;
	}
	seen.add(value);
	for (const key of Object.keys(value)) {
		if (!isPlain(value[key], seen)) return false;
	}
	seen.delete(value);
	return true;
};

/**
 * @typedef {object} ShadowOptions
 * @property {EXPECTED_ANY} options the compiler's options, as plain data
 * @property {EXPECTED_ANY} platform the compiler's platform
 */

/**
 * The compiler's options as a thread gets them: plain data, no plugins, no
 * cache, no threads.
 * @param {Compiler} compiler the compiler
 * @returns {ShadowOptions} the options
 */
const getShadowOptions = (compiler) => {
	const options = toPlain(compiler.options);
	options.plugins = [];
	options.entry = {};
	options.cache = false;
	options.experiments = { ...options.experiments, threads: false };
	options.infrastructureLogging = { level: "none" };
	return { options, platform: toPlain(compiler.platform) };
};

/**
 * Creates a compiler, compilation and normal module factory from options a
 * thread got: built-in plugins only.
 * @param {ShadowOptions} data the options
 * @returns {{ compiler: Compiler, compilation: Compilation, normalModuleFactory: EXPECTED_ANY, parsers: Map<string, EXPECTED_ANY> }} the shadow
 */
const createShadow = ({ options, platform }) => {
	const Compiler = require("../Compiler");
	const WebpackOptionsApply = require("../config/WebpackOptionsApply");
	const NodeEnvironmentPlugin = require("../node/NodeEnvironmentPlugin");

	const compiler = new Compiler(options.context, options);
	new NodeEnvironmentPlugin({
		infrastructureLogging: options.infrastructureLogging
	}).apply(compiler);
	if (platform) compiler.platform = platform;
	compiler.hooks.environment.call();
	compiler.hooks.afterEnvironment.call();
	new WebpackOptionsApply().process(options, compiler);
	compiler.hooks.initialize.call();
	const params = compiler.newCompilationParams();
	const compilation = compiler.newCompilation(params);
	return {
		compiler,
		compilation,
		normalModuleFactory: params.normalModuleFactory,
		parsers: new Map()
	};
};

/**
 * The names of the taps on each of a parser's hooks.
 * @param {EXPECTED_ANY} parser a parser
 * @returns {Map<string, string>} tap names by hook
 */
const getTaps = (parser) => {
	/** @type {Map<string, string>} */
	const taps = new Map();
	for (const name of Object.keys(parser.hooks)) {
		const hook = parser.hooks[name];
		if (hook._map instanceof Map) {
			for (const [key, inner] of hook._map) {
				if (inner.taps.length > 0) {
					taps.set(
						`${name}/${String(key)}`,
						inner.taps
							.map((/** @type {EXPECTED_ANY} */ tap) => tap.name)
							.join(",")
					);
				}
			}
		} else if (Array.isArray(hook.taps) && hook.taps.length > 0) {
			taps.set(
				name,
				hook.taps.map((/** @type {EXPECTED_ANY} */ tap) => tap.name).join(",")
			);
		}
	}
	return taps;
};

/**
 * Parses JavaScript modules on webpack's worker threads
 * (`experiments.threads`). A thread runs a compiler made from the same
 * options with the built-in plugins only, so a module goes there only when
 * its parser has no taps the thread's lacks; the thread sends the parse
 * result back serialized, as the persistent cache stores it.
 */
class ParserThreadsPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		if (!WorkerPool.isThreadingAvailable()) return;
		/** @type {ShadowOptions | undefined} */
		let shadowOptions;
		/** @type {ReturnType<typeof createShadow> | undefined} */
		let shadow;
		const key = `${Date.now()}-${Math.random()}`;
		/** @type {WeakMap<EXPECTED_OBJECT, string | false>} */
		const eligible = new WeakMap();

		/**
		 * @param {NormalModule} module a module
		 * @returns {string | false} the parser key, or false when the module parses here
		 */
		const getParserKey = (module) => {
			const { parser } = module;
			const cached = eligible.get(/** @type {EXPECTED_OBJECT} */ (parser));
			if (cached !== undefined) return cached;
			/** @type {string | false} */
			let result = false;
			if (isPlain(module.parserOptions)) {
				try {
					if (shadowOptions === undefined) {
						shadowOptions = getShadowOptions(compiler);
					}
					if (shadow === undefined) shadow = createShadow(shadowOptions);
					const own = getTaps(parser);
					const theirs = getTaps(
						shadow.normalModuleFactory.getParser(
							module.type,
							module.parserOptions
						)
					);
					let same = own.size === theirs.size;
					if (same) {
						for (const [name, taps] of own) {
							if (theirs.get(name) !== taps) {
								same = false;
								break;
							}
						}
					}
					if (same) {
						result = `${module.type}\0${JSON.stringify(module.parserOptions)}`;
					}
				} catch (_err) {
					result = false;
				}
			}
			eligible.set(/** @type {EXPECTED_OBJECT} */ (parser), result);
			return result;
		};

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hooks = NormalModule.getCompilationHooks(compilation);
			hooks.parse.tap(PLUGIN_NAME, (module, args) => {
				if (!module.type.startsWith("javascript/")) return;
				if (typeof args.source !== "string") return;
				const pool = compilation.compiler._getWorkerPool();
				if (pool === undefined || pool.options.max === 0) return;
				const parserKey = getParserKey(module);
				if (parserKey === false) return;
				runParseJob(compilation, pool, module, args, parserKey);
				return true;
			});
		});

		/**
		 * @param {Compilation} compilation the compilation
		 * @param {WorkerPool} pool the pool
		 * @param {NormalModule} module the module
		 * @param {ParseJobArgs} args the parse
		 * @param {string} parserKey the parser key
		 */
		const runParseJob = (compilation, pool, module, args, parserKey) => {
			const job = {
				key,
				type: module.type,
				parserKey,
				parserOptions: module.parserOptions,
				module: {
					layer: module.layer,
					request: module.request,
					userRequest: module.userRequest,
					rawRequest: module.rawRequest,
					resource: module.resource,
					context: module.context,
					matchResource: module.matchResource,
					factoryMeta: toPlain(module.factoryMeta)
				},
				source: args.source
			};
			pool
				.runJob(
					getParserWorkerPath(),
					"parse",
					[/** @type {EXPECTED_ANY} */ (job)],
					{
						rpc: (method) => {
							if (method === "options") {
								if (shadowOptions === undefined) {
									shadowOptions = getShadowOptions(compiler);
								}
								return shadowOptions;
							}
							throw new Error(`Unknown parser worker call: ${method}`);
						}
					}
				)
				.then(
					async (reply) => {
						if (reply === null) return args.runLocal();

						const { valuesSerializer } = require("../util/serialization");

						const values = /** @type {EXPECTED_ANY[]} */ (reply);
						for (let i = 0; i < values.length; i++) {
							const item = values[i];
							if (item instanceof Uint8Array && !Buffer.isBuffer(item)) {
								values[i] = Buffer.from(
									item.buffer,
									item.byteOffset,
									item.byteLength
								);
							}
						}
						const result = await valuesSerializer.deserialize(values, {
							logger: compilation.getLogger("webpack.ParserThreads")
						});
						applyResult(module, result);
						args.finishParse();
					},
					() => args.runLocal()
				)
				.catch((err) => args.finishParse(err));
		};
	}
}

/**
 * Puts a thread's parse result on the module.
 * @param {NormalModule} module the module
 * @param {EXPECTED_ANY} result the deserialized result
 */
const applyResult = (module, result) => {
	module.dependencies = result.dependencies;
	module.blocks = result.blocks;
	for (const block of module.blocks) block.parent = module;
	if (result.presentationalDependencies !== undefined) {
		module.presentationalDependencies = result.presentationalDependencies;
	}
	if (result.codeGenerationDependencies !== undefined) {
		module.codeGenerationDependencies = result.codeGenerationDependencies;
	}
	Object.assign(
		/** @type {EXPECTED_OBJECT} */ (module.buildMeta),
		result.buildMeta
	);
	const buildInfo = /** @type {Record<string, EXPECTED_ANY>} */ (
		module.buildInfo
	);
	for (const name of Object.keys(result.buildInfo)) {
		const value = result.buildInfo[name];
		const current = buildInfo[name];
		if (value instanceof LazySet && current instanceof LazySet) {
			current.addAll(value);
		} else if (value instanceof Map && current instanceof Map) {
			for (const [k, v] of value) current.set(k, v);
		} else {
			buildInfo[name] = value;
		}
	}
	if (result.errors) for (const error of result.errors) module.addError(error);
	if (result.warnings) {
		for (const warning of result.warnings) module.addWarning(warning);
	}
};

module.exports = ParserThreadsPlugin;
module.exports.createShadow = createShadow;
