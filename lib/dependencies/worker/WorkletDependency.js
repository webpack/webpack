/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const Template = require("../../template/Template");
const { toJsStringLiteral } = require("../../util/identifier");
const makeSerializable = require("../../util/makeSerializable");
const ModuleDependency = require("../core/ModuleDependency");

/** @import { ReplaceSource } from "webpack-sources" */
/** @import AsyncDependenciesBlock from "../../graph/AsyncDependenciesBlock.js" */
/** @import { ReferencedExports, UpdateHashContext } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import Entrypoint from "../../graph/Entrypoint.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { Range } from "../../javascript/JavascriptParser.js" */
/** @typedef {GenericObjectDeserializerContext<[WorkletDependencyOptions, Range]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[WorkletDependencyOptions, Range]>} ObjectSerializerContext */
/** @import Hash from "../../util/Hash.js" */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */

/**
 * @typedef {object} WorkletDependencyOptions
 * @property {string=} publicPath public path for the worklet
 */

// The wrapper param forwarded as the module argument to the original `addModule`.
const WORKLET_MODULE = "__webpack_worklet_module__";

class WorkletDependency extends ModuleDependency {
	/**
	 * Creates an instance of WorkletDependency.
	 * @param {string} request request
	 * @param {Range} range range of the zero-width insertion point (before the call)
	 * @param {Range} callRange range of the call argument list `(<url>)`
	 * @param {WorkletDependencyOptions} workletDependencyOptions options
	 */
	constructor(request, range, callRange, workletDependencyOptions) {
		super(request);
		this.range = range;
		/** @type {Range} */
		this.callRange = callRange;
		// If options are updated, don't forget to update the hash and serialization functions
		/** @type {WorkletDependencyOptions} */
		this.options = workletDependencyOptions;
		/** Cache the hash */
		/** @type {undefined | string} */
		this._hashUpdate = undefined;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		return Dependency.NO_EXPORTS_REFERENCED;
	}

	get type() {
		return "Worklet.addModule()";
	}

	get category() {
		return "worker";
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		if (this._hashUpdate === undefined) {
			this._hashUpdate = JSON.stringify(this.options);
		}
		hash.update(this._hashUpdate);
		const { runtimeTemplate, runtime } = context;
		if (runtimeTemplate === undefined) return;
		// A relative worklet public path is read against the base the entries agree on,
		// so two runtimes that agree on different ones generate different urls.
		if (
			runtimeTemplate.analyzableWorkerUrlReadsBaseUri(this.options.publicPath)
		) {
			hash.update(
				`base:${JSON.stringify(runtimeTemplate.entryBaseUri(runtime))}`
			);
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.options).write(this.callRange);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.options = context.read();
		const rest = context.rest;
		this.callRange = rest.read();
		super.deserialize(rest.rest);
	}
}

WorkletDependency.Template = class WorkletDependencyTemplate extends (
	ModuleDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const {
			module,
			chunkGraph,
			moduleGraph,
			runtimeRequirements,
			runtimeTemplate,
			runtime
		} = templateContext;
		const dep = /** @type {WorkletDependency} */ (dependency);
		const block = /** @type {AsyncDependenciesBlock} */ (
			moduleGraph.getParentBlock(dependency)
		);
		const entrypoint = /** @type {Entrypoint} */ (
			chunkGraph.getBlockChunkGroup(block)
		);

		const entryChunk = entrypoint.getEntrypointChunk();
		const runtimeChunk = entrypoint.getRuntimeChunk();
		const referencedChunks = entryChunk.getAllReferencedChunks();
		const runtimeChunkId =
			runtimeChunk && runtimeChunk.id !== null ? runtimeChunk.id : null;

		// ESM output emits the analyzable `new URL("./worklet.<name>.js",
		// import.meta.url)`, which another bundler can follow statically. Only the
		// entry chunk is named, its splits being linked by native `import`.
		const analyzableSpecifier = runtimeTemplate.getAnalyzableWorkerUrl(
			dep.options.publicPath,
			entryChunk,
			module,
			chunkGraph,
			runtime
		);
		if (analyzableSpecifier !== null) {
			source.replace(
				dep.callRange[0],
				dep.callRange[1] - 1,
				`(new URL(/* worklet import */ ${analyzableSpecifier}, ${runtimeTemplate.compilation.options.output.importMetaName}.url))`
			);
			return;
		}

		const workletImportBaseUrl = dep.options.publicPath
			? JSON.stringify(dep.options.publicPath)
			: RuntimeGlobals.publicPath;

		runtimeRequirements.add(RuntimeGlobals.publicPath);
		runtimeRequirements.add(RuntimeGlobals.baseURI);
		runtimeRequirements.add(RuntimeGlobals.getChunkScriptFilename);

		/**
		 * @param {string | number} id chunk id
		 * @returns {string} `new URL(...)` expression for the chunk file
		 */
		const toUrl = (id) =>
			`new URL(${workletImportBaseUrl} + ${
				RuntimeGlobals.getChunkScriptFilename
			}(${toJsStringLiteral(id)}), ${RuntimeGlobals.baseURI})`;

		// Module output: the worklet chunk is an ES module that links its split
		// chunks via native `import`, which `addModule` resolves - so add just the
		// entry chunk, with no worker-scope shim and no chunk pre-loading.
		if (runtimeTemplate.isModule() && entryChunk.id !== null) {
			source.replace(
				dep.callRange[0],
				dep.callRange[1] - 1,
				`(${toUrl(entryChunk.id)})`
			);
			return;
		}

		// Fast path: a self-contained worklet (a single chunk, no splits or async
		// `import()`) needs no chunk-loading runtime and no worker-scope shim, so the
		// chunk is `addModule`-d directly with no bootstrap.
		if (referencedChunks.size === 1 && runtimeChunkId !== null) {
			source.replace(
				dep.callRange[0],
				dep.callRange[1] - 1,
				`(${toUrl(runtimeChunkId)})`
			);
			return;
		}

		// A worklet loads no chunks at runtime, so every reachable one is pre-added
		// from the calling scope. The runtime chunk goes last, installing what came
		// before it and running startup with every module present.
		/** @type {(string | number)[]} */
		const restChunkIds = [];
		for (const chunk of referencedChunks) {
			if (chunk !== runtimeChunk && chunk.id !== null) {
				restChunkIds.push(chunk.id);
			}
		}

		runtimeRequirements.add(RuntimeGlobals.getWorkletBootstrap);

		const add = "__webpack_worklet_add__";
		const boot = `${add}(${RuntimeGlobals.getWorkletBootstrap}())`;
		// Non-runtime chunks have no ordering constraint, so add them concurrently.
		const addOne = runtimeTemplate.returningFunction(`${add}(u)`, "u");
		const parallel =
			restChunkIds.length > 0
				? `Promise.all([${restChunkIds.map(toUrl).join(", ")}].map(${addOne}))`
				: undefined;
		// The runtime chunk is added last: it runs entry startup with every module present.
		const runtimeAdd =
			runtimeChunkId !== null ? `${add}(${toUrl(runtimeChunkId)})` : undefined;

		// Emit `async`/`await` only where the target supports async functions;
		// otherwise fall back to an equivalent Promise chain (boot -> rest -> runtime).
		let bootstrap;
		if (runtimeTemplate.supportsAsyncFunction()) {
			bootstrap = Template.asString([
				`async function(${add}) {`,
				Template.indent(
					[
						`await ${boot};`,
						parallel ? `await ${parallel};` : "",
						runtimeAdd ? `await ${runtimeAdd};` : ""
					].filter(Boolean)
				),
				"}"
			]);
		} else {
			let chain = boot;
			if (parallel) {
				chain += `.then(${runtimeTemplate.returningFunction(parallel)})`;
			}
			if (runtimeAdd) {
				chain += `.then(${runtimeTemplate.returningFunction(runtimeAdd)})`;
			}
			bootstrap = `function(${add}) { return ${chain}; }`;
		}

		// The wrapper forwards to the original `addModule` (its callee stays in the
		// source, so the receiver is preserved); a plain function keeps it valid on
		// ES targets without arrow functions.
		source.insert(
			dep.range[0],
			`(/* worklet bootstrap */ ${bootstrap})(function(${WORKLET_MODULE}) { return `
		);
		source.replace(
			dep.callRange[0],
			dep.callRange[1] - 1,
			`(${WORKLET_MODULE}); })`
		);
	}
};

makeSerializable(WorkletDependency, [
	"webpack/lib/dependencies/worker/WorkletDependency",
	// TODO in the next major release: remove, they restore pre-move cache packs
	"webpack/lib/dependencies/WorkletDependency"
]);

WorkletDependency.WORKLET_MODULE = WORKLET_MODULE;

module.exports = WorkletDependency;
