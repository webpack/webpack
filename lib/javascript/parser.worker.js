/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/** @import { RpcContext } from "../worker/protocol.js" */

/**
 * @typedef {object} ParseJob
 * @property {string} key identifies the compiler options, fetched once per thread
 * @property {string} type module type
 * @property {string} parserKey identifies the parser options
 * @property {Record<string, EXPECTED_ANY>} parserOptions parser options
 * @property {Record<string, EXPECTED_ANY>} module the module fields parser plugins read
 * @property {string} source the source to parse
 */

/** @type {Map<string, Promise<EXPECTED_ANY>>} */
const shadows = new Map();

/**
 * A compiler and compilation made from the main thread's options, with the
 * built-in plugins only: the parser plugins a thread can run.
 * @param {RpcContext} context the RPC context
 * @param {string} key the options key
 * @returns {Promise<EXPECTED_ANY>} the shadow
 */
const getShadow = (context, key) => {
	let shadow = shadows.get(key);
	if (shadow === undefined) {
		shadow = context.callMain("options", []).then((reply) => {
			const { createShadow } = require("./ParserThreadsPlugin");

			return createShadow(/** @type {EXPECTED_ANY} */ (reply));
		});
		shadows.set(key, shadow);
	}
	return shadow;
};

/**
 * Parses a module with the shadow compiler's parser and returns the build
 * result, serialized.
 * @param {RpcContext} context the RPC context
 * @param {ParseJob} job the job
 * @returns {Promise<EXPECTED_ANY[] | null>} the serialized result, or null when the main thread must parse
 */
const parse = async (context, job) => {
	const shadow = await getShadow(context, job.key);

	const NormalModule = require("../module/NormalModule");
	const LazySet = require("../util/LazySet");
	const { valuesSerializer } = require("../util/serialization");

	let parser = shadow.parsers.get(job.parserKey);
	if (parser === undefined) {
		parser = shadow.normalModuleFactory.getParser(job.type, job.parserOptions);
		shadow.parsers.set(job.parserKey, parser);
	}
	const data = job.module;
	const module = new NormalModule(
		/** @type {EXPECTED_ANY} */ ({
			type: job.type,
			layer: data.layer,
			request: data.request,
			userRequest: data.userRequest,
			rawRequest: data.rawRequest,
			loaders: [],
			resource: data.resource,
			context: data.context,
			matchResource: data.matchResource,
			parser,
			parserOptions: job.parserOptions,
			generator: /** @type {EXPECTED_ANY} */ (undefined),
			resolveOptions: undefined
		})
	);
	module.factoryMeta = data.factoryMeta;
	module.buildMeta = {};
	module.buildInfo = {
		cacheable: true,
		parsed: true,
		fileDependencies: new LazySet(),
		contextDependencies: new LazySet(),
		missingDependencies: new LazySet(),
		buildDependencies: new LazySet()
	};
	const { compilation } = shadow;
	try {
		parser.parse(job.source, {
			source: job.source,
			current: module,
			module,
			compilation,
			options: compilation.options,
			esmNamedExports: undefined,
			esmStarExports: undefined,
			lastESMImportOrder: undefined,
			localModules: undefined
		});
	} catch (_err) {
		// The main thread parses again and reports the error as it always does
		return null;
	}
	const buildInfo = /** @type {Record<string, EXPECTED_ANY>} */ (
		module.buildInfo
	);
	// The main thread's build already decided these
	if (buildInfo.cacheable === true) delete buildInfo.cacheable;
	delete buildInfo.parsed;
	for (const name of Object.keys(buildInfo)) {
		const value = buildInfo[name];
		if (value === undefined || (value instanceof LazySet && value.size === 0)) {
			delete buildInfo[name];
		}
	}
	const values = await valuesSerializer.serialize(
		{
			dependencies: module.dependencies,
			blocks: module.blocks,
			presentationalDependencies: module.presentationalDependencies,
			codeGenerationDependencies: module.codeGenerationDependencies,
			buildInfo,
			buildMeta: module.buildMeta,
			errors: module.getErrors()
				? [.../** @type {Error[]} */ (module.getErrors())]
				: undefined,
			warnings: module.getWarnings()
				? [.../** @type {Error[]} */ (module.getWarnings())]
				: undefined
		},
		{ logger: compilation.getLogger("webpack.ParserThreads") }
	);
	return /** @type {EXPECTED_ANY} */ (values);
};

module.exports.parse = parse;
